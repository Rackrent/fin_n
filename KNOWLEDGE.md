# Knowledge base — findom / latex / femdom Reels

Built from per-creator logs in NOTES.md. Update after each creator.

## Method (what works)
- Open /<handle>/reels/, scrollTo(bottom), then run a JS read of a[href*="/<handle>/reel/"]. Grid shows view counts for the tiles loaded (12 at first load, ~15-27 after scroll).
- Dates: open each 150K+ tile's reel page and read <time datetime>. Never derive dates from shortcode.
- Shortcode prefixes are NOT dates; use page <time> only.
- Pages that say "Sorry, this page isn't available" are skipped; profiles that are private or have 0 posts are noted.
- Background tabs throttle timers, so do not rely on long async scrolls. Scroll with synchronous calls.

## Creator status (as of 2026-12-21)
| Creator | Status | Tiles read | 150K+ tiles | Qualifying (last 7 days) |
|---|---|---|---|---|
| darknmist | done | 27 | 5 (776K, 675K, 337K, 238K, 214K) | 0 (all 4+ months old) |
| evilqueenpriv | done | 33 | 17 | 0 (newest 150K+: 153K, dated 2026-11-24) |
| ruledbystassia | unavailable | - | - | - |
| lilith.ltx | done | 15 | 4 | 0 (newest 150K+: 294K, 2026-12-13, borderline out) |
| tatix_miss | done | 15 | 2 | 0 (164K, 2026-12-08; 163K, 2026-12-04) |
| sophiasaharalatex | done | 15 | 0 | 0 |
| unimpressed_mistress | done | 15 | 2 | 0 (both 2026-10-05) |
| thehouseofsinn | done | 15 | 0 | 0 |
| libidex | done | 15 | 0 | 0 |
| nurse.acasia | done | 15 | 0 | 0 |
| miyuukiyo | unavailable | - | - | - |
| rubber_elf | unavailable | - | - | - |
| eva_oh | empty (0 posts) | - | - | - |
| the.wicked.woman | private | - | - | - |
| itsviciousmuse | unavailable | - | - | - |

## Patterns so far (after 10 creators with data)
- No qualifying winner found yet: 0 reels at 150K+ published in the last 7 days across ~140 tiles read.
- The 150K+ hits cluster in the 2-4 months before the scan, so the last-7-day filter is the binding constraint, not the views threshold.
- Each creator's grid median is roughly 15K-120K. A 150K reel is usually 2-5x a creator's median, not 10x.
- Shortcode order is roughly newest-first within the grid, but not strictly. Do not rely on it.

## Open questions
- Reconcile darknmist 776K grid value (DbqpTQpzpNp) with its reel page value of 23.6K.
- The 93-handle list in data/handles_findom.txt has not been scanned yet. Only the 15 brief creators have been.

## Status after full 93-handle pass (2026-12-21)
- Winners (in window 7 days AND clearly above usual, all views from grid):
  1. ladylonglegsx — DhAt8LOMqRu, 573K, posted 2026-12-16 (~4.7 days), usual median ~237K excl. candidate; recent tiles 50K–134K. Niche: findom/femdom-adjacent creator (on-niche).
  2. leather.annet — DhFPwrGIzcT, 165K, posted 2026-12-18 (~2.5 days), usual median ~3.6K (about 46x). Latex (on-niche).
  3. misscass2025 — DhFbxCjojOl, 164K, posted 2026-12-18 (~2.9 days), usual median ~50K (about 3x). Niche-adjacent (heels/footwear), not explicitly findom or latex.
- Off-niche in-window 150K+ (flagged, not counted as niche winners): ms.emelia DhE1T6Mxrfv 455K (car giveaway promo), Dg8Q49ETaPs 10.1M (sponsored tire content); miss.romano_ Dg9ThX1Ioof 161K (gym).
- Not watched: every winner. Video could not be played in this session.
- Not visible (re-check needed): stephadaviess, rachellekhloe.
- Unavailable/private: ruledbystassia, miyuukiyo, rubber_elf, itsviciousmuse, fetishladyelisa, its.mistress.seren, queennoire.rouge, saradomsyou, thegoddessmilana, lady_perse_, miss_nyu, ledergirl_ronjaa, sknyadesar, godess_rspct, victory.reign. Private: the.wicked.woman, goddess_marri.
- Unresolved: darknmist DbqpTQpzpNp grid 776K vs reel page 23.6K.

## Patterns (updated)
- Qualifying in-window outliers are rare: 3 on-niche-or-adjacent out of ~80 scanned creators.
- Most 150K+ hits cluster 1–4 months back; the in-window ones come from creators whose recent median is low (leather.annet, misscass2025), so a low baseline plus a spike is the strongest signal.
- Shortcode prefixes do not predict date (e.g. Dg-prefix spans Nov–Dec 2025 and Nov 2026); always read the date from the reel page.

## Correction (2026-12-21 12:27 IST)
- ladylonglegsx and misscass2025 are NOT findom niche per user. Remove from niche winners.
- Remaining niche winner: leather.annet (DhFPwrGIzcT, 165K, 18 Dec, latex niche).
