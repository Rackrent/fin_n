/*
 * Instagram Reels collector for competitor research.
 * Paste ONCE into the DevTools console while on instagram.com/<handle>/reels/
 * Scrolls the grid, reads view counts from the grid overlay, fetches each reel's
 * publish date (taken_at) via the media info endpoint, and merges everything into
 * localStorage["ig_reels_data"], keyed by handle. Stops on its own.
 */
(async () => {
  const SLEEP = (ms) => new Promise((r) => setTimeout(r, ms));
  const STORE = 'ig_reels_data';
  const THRESHOLD = 150000;
  const WEEK_MS = 7 * 24 * 3600 * 1000;
  const MAX_STEPS = 80;          // scroll cap
  const STALE_STEPS = 3;         // stop after 3 scroll steps with no new reels
  const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';

  const handle = location.pathname.split('/').filter(Boolean)[0];
  if (!handle) { console.log('Open instagram.com/<handle>/reels/ first, then paste again.'); return; }

  // "152K" / "1.2M" / "1,234" -> number
  function parseCount(s) {
    const m = /([\d.,]+)\s*([KMB])?/i.exec(s || '');
    if (!m) return null;
    const n = parseFloat(m[1].replace(/,/g, ''));
    const mult = { K: 1e3, M: 1e6, B: 1e9 }[(m[2] || '').toUpperCase()] || 1;
    return Number.isFinite(n) ? Math.round(n * mult) : null;
  }

  // Shortcode (base64url alphabet) -> media pk (BigInt)
  function shortcodeToPk(code) {
    let n = 0n;
    for (const ch of code) {
      const i = ALPHABET.indexOf(ch);
      if (i < 0) throw new Error('bad shortcode char: ' + ch);
      n = n * 64n + BigInt(i);
    }
    return n.toString();
  }

  // Read the view count from the grid overlay aria-label / title ("View Count Icon 152K")
  function viewsFromAnchor(a) {
    const texts = [
      a.getAttribute('aria-label') || '',
      ...[...a.querySelectorAll('[aria-label]')].map((e) => e.getAttribute('aria-label') || ''),
      ...[...a.querySelectorAll('title')].map((t) => t.textContent || ''),
    ];
    for (const t of texts) {
      const m = /View Count Icon\s*([\d.,]+\s*[KMB]?)/i.exec(t);
      if (m) return parseCount(m[1]);
    }
    return null;
  }

  const reels = new Map(); // shortcode -> { views, views_src }
  function collect() {
    for (const a of document.querySelectorAll('a[href*="/reel/"]')) {
      const m = /\/reel\/([A-Za-z0-9_-]+)/.exec(a.getAttribute('href') || '');
      if (!m) continue;
      const v = viewsFromAnchor(a);
      const cur = reels.get(m[1]);
      if (!cur) reels.set(m[1], { views: v, views_src: v != null ? 'grid_overlay' : null });
      else if (cur.views == null && v != null) { cur.views = v; cur.views_src = 'grid_overlay'; }
    }
  }

  // 1) Scroll in 60%-viewport steps, 1500ms apart
  console.log(`[${handle}] scrolling grid...`);
  let last = -1, stale = 0;
  for (let step = 0; step < MAX_STEPS && stale < STALE_STEPS; step++) {
    collect();
    window.scrollBy(0, Math.floor(window.innerHeight * 0.6));
    await SLEEP(1500);
    if (reels.size === last) stale++;
    else { stale = 0; last = reels.size; }
  }
  collect();
  console.log(`[${handle}] reels found on grid: ${reels.size}`);

  // 2) Fetch publish date (and a fallback view count) per reel, 2000ms apart
  const csrf = (document.cookie.match(/csrftoken=([^;]+)/) || [])[1] || '';
  const headers = { 'X-IG-App-ID': '936619743392459', 'X-CSRFToken': csrf, 'X-Requested-With': 'XMLHttpRequest' };
  let i = 0;
  for (const [code, r] of reels) {
    i++;
    try {
      const res = await fetch(`/api/v1/media/${shortcodeToPk(code)}/info/`, { credentials: 'include', headers });
      if (res.ok) {
        const it = ((await res.json()).items || [])[0];
        if (it) {
          r.taken_at = it.taken_at;                 // unix seconds
          if (r.views == null && (it.play_count ?? it.view_count) != null) {
            r.views = it.play_count ?? it.view_count;
            r.views_src = 'media_info';
          }
        }
      } else {
        r.error = 'HTTP ' + res.status;
      }
    } catch (e) {
      r.error = String(e);
    }
    console.log(`[${handle}] ${i}/${reels.size} ${code}`);
    await SLEEP(2000);
  }

  // 3) Merge into localStorage (never overwrite other handles or older reels)
  const all = JSON.parse(localStorage.getItem(STORE) || '{}');
  const prev = (all[handle] && all[handle].reels) || {};
  const merged = { ...prev };
  for (const [code, r] of reels) {
    merged[code] = { ...(prev[code] || {}), ...r, url: `https://www.instagram.com/reel/${code}/`, seen: new Date().toISOString() };
  }
  all[handle] = { scanned_at: new Date().toISOString(), reels: merged };
  localStorage.setItem(STORE, JSON.stringify(all));

  // 4) Summary
  const dated = Object.entries(merged).filter(([, r]) => r.views != null && r.taken_at);
  const sorted = dated.map(([, r]) => r.views).sort((a, b) => a - b);
  const median = sorted.length ? sorted[Math.floor(sorted.length / 2)] : null;
  const now = Date.now();
  const candidates = Object.entries(merged)
    .filter(([, r]) => r.views != null && r.views >= THRESHOLD)
    .map(([code, r]) => ({
      url: `https://www.instagram.com/reel/${code}/`,
      views: r.views,
      date: r.taken_at ? new Date(r.taken_at * 1000).toISOString().slice(0, 10) : 'unknown',
      in_last_7_days: r.taken_at ? now - r.taken_at * 1000 <= WEEK_MS : false,
      vs_median: median ? (r.views / median).toFixed(1) + 'x' : 'n/a',
      views_src: r.views_src,
    }))
    .sort((a, b) => b.views - a.views);

  console.log(`=== DONE: @${handle} ===`);
  console.log(`Reels scanned: ${reels.size} | with views: ${sorted.length} | with date: ${dated.length}`);
  console.log(`Median views of scanned reels (the "usual" baseline): ${median ?? 'n/a'}  [source: this scan]`);
  console.log(`Candidates >= 150K: ${candidates.length} (in last 7 days: ${candidates.filter((c) => c.in_last_7_days).length})`);
  console.table(candidates);
  console.log('Saved to localStorage["ig_reels_data"]. Export with: copy(localStorage.getItem("ig_reels_data"))');
})();
