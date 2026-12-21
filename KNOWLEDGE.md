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
