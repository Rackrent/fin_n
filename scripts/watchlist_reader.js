// Run on instagram.com/<handle>/reels/ about 7s after it opens. Reads only what is on screen.
// Views = Instagram's grid count. Dates = Sort Feed overlay (IST). Set SINCE to 7 days ago.
(() => {
  const SINCE = '2026-12-15T23:25';
  const h = location.pathname.split('/')[1];
  const k = s => s ? Math.round(parseFloat(s.replace(/,/g, '')) * ({K: 1e3, M: 1e6}[s.slice(-1).toUpperCase()] || 1)) : 0;
  const R = [...document.querySelectorAll('a[href^="/' + h + '/reel/"]')].map(a => {
    const e = [...a.querySelectorAll('*')].find(x => x.shadowRoot && /Reels date/.test(x.shadowRoot.textContent));
    const m = e ? e.shadowRoot.textContent.match(/Reels date: (\d\d)\/(\d\d)\/(\d{4}), (\d\d:\d\d)/) : null;
    const s = [...a.querySelectorAll('span.html-span')].find(x => x.offsetParent);
    return {c: a.getAttribute('href').split('/')[3].slice(0, 11), n: k(s ? s.textContent.trim() : ''), d: m ? `${m[3]}-${m[2]}-${m[1]}T${m[4]}` : ''};
  });
  const v = R.map(r => r.n).filter(Boolean).sort((a, b) => a - b);
  return h + '|tiles' + R.length + '|undated' + R.filter(r => !r.d).length + '|med' + v[v.length >> 1] + '|' +
    R.filter(r => r.d >= SINCE || (!r.d && r.n >= 5e4)).map(r => [r.c, r.n, r.d].join(',')).join(';');
})()
