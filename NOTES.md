# Findom / latex / femdom Reels research — running notes

Goal: find Instagram Reels from dominant-creator accounts with 150K+ views,
published in the last 7 days, clearly above that creator's usual numbers.
Audience: men 25-45, US.

## Method
- Collector: `scripts/collect_reels.js` (paste once in console on instagram.com/<handle>/reels/).
- Results live in browser localStorage key `ig_reels_data`, keyed by handle.
- "Usual" baseline = median views of the reels that scan returned for that creator (labelled as such).
- Every number in the final report must carry its source (grid_overlay / media_info / scan median).

## Queue
- Priority 9: ruledbystassia, lilith.ltx, tatix_miss, darknmist, nurse.acasia,
  sophiasaharalatex, unimpressed_mistress, thehouseofsinn, libidex
- Then: `data/handles_findom.txt` (93 handles, from ~/Downloads/handles_findom.txt)
- Then: following lists of top 3 results (GET /api/v1/friendships/<user_id>/following/?count=200)

## Status log
- 2026-12-21: Script written (untested). Handles imported (93). Repo initialised.

## Findings (daily)
_None yet._

## Log — 2026-12-21 (browser: Browser 1, Mac)

### @darknmist (scan of /reels/ grid, top 12 tiles read from DOM)
Grid view counts = "live DOM read" (grid overlay). Dates = "reel page <time datetime>".
- DcTm7aVTgxA | grid 675k | published 2026-08-21 | ~4 months old → discard (not last 7 days)
- DcDHrNuTprY | grid 337k | published 2026-08-15 | discard
- Dcj-4QWzzDs | grid 238k | published 2026-08-27 | discard
- DbqpTQpzpNp | grid 776k | published 2026-08-05 | discard. NOTE: reel page showed 23.6k views, which does not match the 776k grid tile. Mismatch unresolved; grid-to-reel mapping needs checking.
- Dbv2gQOzuDv | grid 214k | not yet checked
- Tiles 1-12 are all older than 7 days or not checked. Newest-dated candidates not found in top 12.
- Next: check the most recent shortcodes (Dg* range) for darknmist.
- Tool note: links after tile 12 on /darknmist/reels/ are plain-text URLs injected by a browser extension (sf-hover), not grid tiles. Only the first 12 tiles carry view counts in the DOM. A real per-creator scan needs scrolling to load more tiles.
- Status: darknmist partly scanned (0 qualifying reels in last 7 days from the 12 visible tiles). Remaining creators: 14 not started.

### @darknmist — COMPLETE (27 tiles loaded by scrolling)
- 150K+ tiles: 776K (DbqpTQpzpNp, pub 2026-08-05), 675K (DcTm7aVTgxA, 2026-08-21), 337K (DcDHrNuTprY, 2026-08-15), 238K (Dcj-4QWzzDs, 2026-08-27), 214K (Dbv2gQOzuDv, 2026-08-07)
- Result: 0 qualifying reels in the last 7 days. Creator's grid averages below 150K; the 150K+ hits are all 4+ months old.
- Caveat: the 776K grid value conflicts with the 23.6K on its reel page. Unresolved.

### @evilqueenpriv — IN PROGRESS (grid partly loaded, 24 tiles)
150K+ grid tiles (live DOM read): CsW0oEWgMUR 2.3M, DU8WFlFigkO 752K, DRpFQKTjOqr 731K, DZZ6xqZq2DQ 710K, DZU0jbjqmEX 834K, Dba2DlWqkVY 518K, Daf29P6q0k_ 342K, DZdLAiJK8sw 303K, Da42guXKzba 270K, DakstukqdeU 281K, DaIqBsuK9Hs 225K, DYFCvu9KqhO 210K, DX9CZV-KRzq 217K, DYk-ounpaJg 200K, DZSRSGWqIij 194K, DZkXzobKLzX 169K, DcHMRMMNMAS 156K
Dated so far: Daf29P6q0k_ = 2026-07-07 (not in last 7 days).
Next: load newer tiles (no qualifying reel found yet), then date the 150K+ tiles whose codes look recent.

### @evilqueenpriv — COMPLETE (grid scrolled to bottom and back, 18+24 tiles seen)
- 150K+ tiles (grid, live DOM): CsW0oEWgMUR 2.3M, DZU0jbjqmEX 834K, DU8WFlFigkO 752K, DRpFQKTjOqr 731K, Dba2DlWqkVY 518K, Daf29P6q0k_ 342K (dated 2026-07-07), DZdLAiJK8sw 303K, DakstukqdeU 281K, Da42guXKzba 270K, DaIqBsuK9Hs 225K, DX9CZV-KRzq 217K, DYFCvu9KqhO 210K, DYk-ounpaJg 200K, DffQsdkqLzH 195K, DZSRSGWqIij 194K, DZkXzobKLzX 169K, DfU1FFYNnIL 183K, De1rM33q912 159K, DcHMRMMNMAS 156K, DgIYPUEKe_2 153K (dated 2026-11-24)
- Newest tiles (Dg/Dh range): highest DhLU8sWtzH_ 28.3K. Dg tiles under 150K.
- Result: 0 qualifying reels in the last 7 days.

### @ruledbystassia — UNAVAILABLE
- instagram.com/ruledbystassia/reels/ shows "Sorry, this page isn't available" (removed, renamed or restricted). Check the handle list for a renamed account. Skipped.

### @lilith.ltx — COMPLETE (15 tiles)
- Grid median ~116K (all 15 tiles). 150K+ tiles and dates (reel page <time>):
  - DglH6dFqBZ3 2.3M, 2026-12-05 (16 days old, out)
  - Dg5NzncRMl8 294K, 2026-12-13 15:37 UTC (just outside 7 days)
  - Dgx7B9hRs17 182K, 2026-12-10 (11 days, out)
  - DgsxOMXq_9v 152K, 2026-12-08 (13 days, out)
- Newest tiles (Dh*) under 60K.
- Result: 0 qualifying reels in the last 7 days.

### @tatix_miss — COMPLETE (15 tiles)
- Grid: 150K+ tiles are DgpOwFrRzAX (164K, pub 2026-12-08, 13 days old, out) and DgfEkHqgcdk (163K, pub 2026-12-04, out).
- Newest tiles (Dh*) 5.6K-8.2K. Grid median ~21K.
- Result: 0 qualifying reels in the last 7 days.

### @sophiasaharalatex — COMPLETE (15 tiles loaded)
- No tile at 150K+. Max 27.8K. Median ~15K. Newest tiles (Dh*) 1.6K-7.1K.
- Result: 0 qualifying reels.

### @unimpressed_mistress — COMPLETE (15 tiles)
- 150K+ tiles: DeIPLzlMxbm 200K (pub 2026-10-05, out), DeHqFGzsxWV 188K (pub 2026-10-05, out).
- Grid max otherwise ~124K. Newest tiles (Dg*) 12K-54K.
- Result: 0 qualifying reels in the last 7 days.

### @thehouseofsinn — COMPLETE (15 tiles)
- No tile at 150K+. Top tiles 22-44K. Median ~20K.
- Result: 0 qualifying reels.

### @libidex — COMPLETE (15 tiles)
- No tile at 150K+. Top 32K. Newest tiles (Dh*) 7K.
- Result: 0 qualifying reels.

### @nurse.acasia — COMPLETE (15 tiles)
- No tile at 150K+. Top 49K. Newest tiles 10K-13K.
- Result: 0 qualifying reels.

### Brief creators — status
- miyuukiyo: UNAVAILABLE ("Sorry, this page isn't available")
- rubber_elf: UNAVAILABLE
- eva_oh: 0 posts (profile empty, 19 followers). Nothing to scan.
- the.wicked.woman: PRIVATE (2 posts, follow required). Cannot read grid.
- itsviciousmuse: UNAVAILABLE

### METHOD CORRECTION (2026-12-21)
- document.querySelector('time') returns the FIRST time element on the page, which is often a COMMENT (relative, e.g. "6 d"), not the post.
- The post's own date is the absolute label under the engagement line (e.g. "12 December"), or a time element whose text is an absolute date.
- Earlier exclusions still hold: a comment is always posted after its reel, so a comment older than 7 days means the reel is older too.
- Earlier readings marked "in window" must be re-checked with the post date. None were marked in window so far.

### @1800dominatrix — scanned (15 tiles)
- 150K+ tiles: Dg2zFfOgHgL 169K (first time element 2026-12-14 was a comment; post label "12 December", i.e. 9 days old, OUT), DVbIsadgO3z 8.6M (older).
- Newest tiles: DhJQPAsAYlP 30.8K, DhJNGZqy0j4 81.3K, DhDu7fughst 61.4K. Median around 70K.
- Result: 0 qualifying reels in the last 7 days (pending re-check of the DhJ tiles if >150K; none are).

### @anushdominates — scanned (12 tiles). No tile at 150K+. Top 2.3K. Result: 0.
### @domina_katyaa — scanned (15 tiles). No tile at 150K+. Top 3K. Result: 0.

### @fetishladyelisa — UNAVAILABLE
### @goddess_lena_official — scanned (15 tiles). None at 150K+.
### @goddess_marri — PRIVATE
### @goddess_marri_ — scanned (15 tiles). None at 150K+.

### @goddess_mitsuki — scanned (15 tiles). One 150K+ tile: DgphFXTRS-h 154K, post date "7 December" (14 days old, OUT). Result: 0 qualifying.

### @goddess_xena_ — scanned (15 tiles). None at 150K+.
### @goddesskiragold_backup — scanned (12 tiles). One 150K+ tile: DXjK6bVihlt 205K, a collab owned by @goddesskiragold_x, post date "25 April" (OUT). Result: 0 qualifying.

### @goddesslaraknox — scanned (15 tiles). None at 150K+.
### @its.mistress.seren — UNAVAILABLE
### @jjayqueenishere — scanned (15 tiles). None at 150K+.

### @katiedomsyou — scanned (12 tiles). 150K+ tiles: Da8MgyRtPpc 14.5M (post 2026-07-18, OUT), DD5G4ZwIRaj 5.2M (post 23 December 2024, OUT). Result: 0 qualifying.

### @ktdomsyou — scanned (15 tiles). None at 150K+.
### @lady_denight_official — scanned (15 tiles). None at 150K+.

### @lady_diyosa — scanned (12 tiles). 150K+: DfP4xF0o6sF 186K (collab owned by devavenera.official, post 2 November, OUT); Dew3qurtQkN 198K (post 21 October, OUT). Result: 0 qualifying.

### @lady_perse_ — UNAVAILABLE
### @ladykaty420 — scanned (15 tiles). None at 150K+.
### @ladylexiofficial — scanned (12 tiles). 150K+: Dg2zFfOgHgL 169K (collab, post 12 December, OUT); Dcy_idXqQk3 400K (post 3 September, OUT); Dcdb59iqweZ 562K (post 25 August, OUT). Result: 0 qualifying.

### @ladylonglegsx — scanning (12 tiles). 150K+ tiles: DhAt8LOMqRu 573K, Dg40aJZsKQK 350K, Dg0FNZWNn_t 284K, DgwrV1BMYCD 348K, Dgr2keQMCy7 237K, DgpCl2XspyA 270K, DgiW-Tdso_c 1.2M.
- **CANDIDATE (in window):** https://www.instagram.com/ladylonglegsx/reel/DhAt8LOMqRu/ — 573K views (grid overlay, live DOM), post time 2026-12-16 13:32 UTC (about 4.7 days before scan), 3,913 likes, 68 comments, 77 shares, 101 saves (reel page). Caption: "On ya bike mate #reel #viralpost".
- Still to date: Dg40aJZsKQK, Dg0FNZWNn_t, DgwrV1BMYCD, Dgr2keQMCy7, DgpCl2XspyA, DgiW-Tdso_c.

### @ladylonglegsx — COMPLETE (12 tiles)
- Grid baseline (live DOM): median 270K including the candidate; 237K excluding it. Recent Dh-range tiles: 134K, 75K, 50K. Candidate 573K is about 4 to 7x the recent baseline, so it counts as clearly above usual.
- 150K+ tiles dated (reel-link <time>): DhAt8LOMqRu 573K 2026-12-16 13:32 UTC (IN WINDOW), Dg40aJZsKQK 350K 2026-12-13 (7.8 days, OUT), Dg0FNZWNn_t 285K 2026-12-11 (OUT), DgwrV1BMYCD 348K 2026-12-10 (OUT), Dgr2keQMCy7 237K 2026-12-08 (OUT), DgpCl2XspyA 270K 2026-12-07 (OUT), DgiW-Tdso_c 1.2M 2026-12-04 (OUT).
- WINNER: DhAt8LOMqRu. Not watched: the reel video could not be played in this session, so hook, structure and beats are not verified. Caption and reel-page metrics only: caption "On ya bike mate #reel #viralpost", 3,913 likes, 68 comments, 77 shares, 101 saves, 32 comments from Facebook.

### @mistresschievous — scanned (15 tiles). None at 150K+.
### @mistressfelinaa — scanned (12 tiles). 150K+: DdoxkuDNZL6 401K (post 23 September, OUT); DcjfGp0tVAg 153K (post 28 August, OUT). Result: 0 qualifying.

### @noirqueeniewow — scanned (15 tiles). None at 150K+.
### @queennoire.rouge — UNAVAILABLE
### @saradomsyou — UNAVAILABLE
### @the.goddess.kara — scanned (15 tiles). None at 150K+.

### @the.goddesskara — scanned (15 tiles). None at 150K+.
### @thegoddessmilana — UNAVAILABLE
### @theprincessofwasiaa — scanned (14 tiles). 150K+: DU1kQfhDbBL 333K (post 17 February, OUT). Result: 0 qualifying.

### @thequeentrish — scanned (15 tiles). None at 150K+.
### @trinityyyy_princess — scanned (15 tiles). 150K+: DYj3XDHuYbN 696K (post 20 May, OUT), DYPqZDSRhiI 152K (post 12 May, OUT). Result: 0 qualifying.

### @xoprincesspetra — scanned (15 tiles). 150K+: C2hNzmAJJ3F 198K (post 25 January 2024, OUT). Result: 0 qualifying.
### @zoe.sweetfeett — scanned (15 tiles). 150K+: DdVBX4JIchH 434K (post 16 September, OUT); DdFnQ1IoUtJ 236K (post 10 September, OUT). Result: 0 qualifying.

### @before_and_after_latex — scanned (15 tiles). None at 150K+.
### @cherry.inleather — scanned (15 tiles). None at 150K+.
### @jules_in_leather — scanned (15 tiles). None at 150K+.

### @larah_loves_latex — scanned (15 tiles). None at 150K+.
### @latex.olesya — scanned (2 tiles only). None at 150K+.
### @latex.temptress — scanned (3 tiles). 150K+: DJ6WHb5i4SX 293K (post 21 May 2025, OUT). Result: 0 qualifying.

### @latexcrazy — scanned (15 tiles). None at 150K+.
### @latexthrowback_ — scanned (12 tiles). 150K+: DgQWqxgx7kI 206K (post 28 November, OUT); DeuHHSxt_op 164K (post 20 October, OUT); DdhXae1MJRo 812K (post 21 September, OUT). Result: 0 qualifying.

### @leather.annet — scanning (15 tiles). 150K+: DhFPwrGIzcT 165K.
- **CANDIDATE (in window):** https://www.instagram.com/leather.annet/reel/DhFPwrGIzcT/ — 165K views (grid overlay, live DOM), post time 2026-12-18 19:32 UTC (about 2.5 days before scan), 1,739 likes, 16 comments, 35 shares, 115 saves (reel page). No caption text visible in the page read.
- Baseline to compute next.

### @leather.annet — COMPLETE (12 tiles)
- Grid baseline (live DOM): median 3,569 views. Other 11 tiles range 1,487 to 4,136. Candidate 165K is about 46x the median.
- WINNER #2: https://www.instagram.com/leather.annet/reel/DhFPwrGIzcT/ — 165K views (grid), posted 2026-12-18 19:32 UTC, 1,739 likes, 16 comments, 35 shares, 115 saves. Not watched: the video could not be played here, so hook and structure are not verified.
- Note: this is a single breakout reel on a low-view account, not a creator with a steady 150K+ pattern.

### @leathergirl.ronjaa — scanned (15 tiles). None at 150K+.
### @ledergirl_ronjaa — UNAVAILABLE
### @stunning_shiny_latex — scanned (15 tiles). None at 150K+.

### @_miss.provocateur_ — scanned (9 tiles). 150K+: Daex7WTIizc 202K (post 7 July, OUT). Result: 0 qualifying.
### @her_appetence — scanned (15 tiles). None at 150K+.

### @gummipuppet — scanned (15 tiles). 150K+: DZ3OAMnJ0FF 165K (post 22 June, OUT). Result: 0 qualifying.
### @boundblissd — scanned (12 tiles). 150K+: long-form reel id (DQxWVvagguHATbDLwk7PbBqSq9sLWQb94IN1oA0) 172K (post 8 November 2025, OUT). Result: 0 qualifying. Note: some reel links use a long ID; open the tile by clicking to read its date.

### @demonessvesper — scanned (15 tiles). None at 150K+.
### @the.bitchstress — scanned (12 tiles). 150K+: DeNKAAYqttc 165K (8 Oct, OUT); Dapw6nVqV6W 445K (11 Jul, OUT); DXSYv_qCsLe 335K (19 Apr, OUT); DW4HCzFikIX 201K (8 Apr, OUT). Result: 0 qualifying.

### @ms.emelia — scanning (12 tiles). 150K+ tiles: 11 of 12.
- IN WINDOW but OFF-NICHE: https://www.instagram.com/ms.emelia/reel/DhE1T6Mxrfv/ — 455K views (grid), post 2026-12-18 03:59 UTC (3 days), 14.4K likes, 193 comments, 124 shares, 230 saves (reel page). Content is a car-giveaway promo (Corvette + 10,000 cash, HartfordRacing.com), not findom/latex. Flag: off-niche; numeric criteria met.
- Remaining 150K+ tiles to date: Dg8Q49ETaPs 10.1M, Dgs24_dhfnR 1.3M, DgfpNrusWKO 237K, DgaoXqgx42F 1.8M, Df0eGjzxwWK 972K, DfvZl3rvc4n 824K, Dfho7w8xzeY 640K, DSG5saKEUxB 43M, C5ycyLoL1dZ 32M, C3gOHbbPuvs 39.8M.
- IN WINDOW but OFF-NICHE: https://www.instagram.com/ms.emelia/reel/Dg8Q49ETaPs/ — 10.1M views (grid), post 2026-12-14 20:02 UTC (6.4 days), 157K likes, 886 comments-ish, 1,555 shares, 3,037 saves (reel page). Sponsored tire-hack video (#GoodyearPartner). Off-niche.
- ms.emelia 150K+ tiles, all dated: Dgs24_dhfnR 1.3M (9 Dec, OUT); DgfpNrusWKO 237K (3 Dec, collab owned by appletv, OUT); DgaoXqgx42F 1.8M (2 Dec, OUT); Df0eGjzxwWK 972K (17 Nov, OUT); DfvZl3rvc4n 824K (15 Nov, OUT); Dfho7w8xzeY 640K (9 Nov, OUT); DSG5saKEUxB 43M (11 Dec 2025, OUT); C5ycyLoL1dZ 32M (15 Apr 2024, OUT); C3gOHbbPuvs 39.8M (19 Feb 2024, OUT).
- ms.emelia summary: 2 in-window reels, both OFF-NICHE (car giveaway DhE1T6Mxrfv 455K; sponsored tire hack Dg8Q49ETaPs 10.1M). Usual baseline not computed yet; creator is mainstream automotive/lifestyle, not findom.

### @ms.katerina_p — scanned (15 tiles). None at 150K+.
### @ms_zoenoir — scanned (12 tiles). 150K+ all OUT: DZ4voKbKjyw 212K (22 June), DZub4QAIE33 165K (18 June), DZZ1SfAqmEd 215K (10 June), DZIeLs-q9Q1 163K (3 June). Result: 0 qualifying.

### @noirstormix — scanned (15 tiles). None at 150K+.
### @miss.romano_ — scanning (12 tiles). 150K+: Dg9ThX1Ioof 161K, Dg2XtiLhKxX 480K, Dg1iLgpo7mP 349K, DgwKeZ-ImZt 2.6M.
- IN WINDOW but OFF-NICHE: https://www.instagram.com/miss.romano_/reel/Dg9ThX1Ioof/ — 161K views (grid), post 2026-12-15 05:44 UTC (6 days), 9,530 likes, 330 comments, 112 shares, 2,527 saves (reel page). Caption "gymgirl :)", gym content, not findom/latex.
- Still to date: Dg2XtiLhKxX, Dg1iLgpo7mP, DgwKeZ-ImZt.
- miss.romano_ complete. Other 150K+ tiles dated OUT: Dg2XtiLhKxX 480K (12 Dec), Dg1iLgpo7mP 349K (12 Dec), DgwKeZ-ImZt 2.6M (10 Dec).
- miss.romano_ summary: 1 in-window reel, off-niche (gym). Usual baseline not computed.

### @miss.vampy — scanned (15 tiles). None at 150K+.
### @miss__nyu — scanned (15 tiles). 150K+ all OUT: De_idG7gysj 517K (29 Oct), Dewe_xngrlb 272K (21 Oct). Result: 0 qualifying.

### @miss_nyu — UNAVAILABLE
### @miss_gonegirl86 — scanned (15 tiles). None at 150K+.
### @miss_s_maxwell — scanned (15 tiles). None at 150K+.

### @misscass2025 — scanning (12 tiles). 150K+: DhFbxCjojOl 164K, Dg417eZoGY5 272K, DFSP8p8IsYm 831K.
- IN WINDOW, NICHE-ADJACENT: https://www.instagram.com/misscass2025/reel/DhFbxCjojOl/ — 164K views (grid), post 2026-12-18 09:29 UTC (2.9 days), 1,173 likes, 11 comments, 27 shares, 214 saves (reel page). Caption "That's my stop #reels #viralvideos". Comments reference shoes/heels, so it is footwear/heel content. Not explicitly findom/latex.
- misscass2025 complete. Grid baseline (12 tiles): median 59.9K incl. candidate; 50.4K excl. Recent tiles median ~39K. Candidate 164K ≈ 3 to 4x usual.
- Other 150K+ tiles dated: Dg417eZoGY5 272K (13 Dec, 7.8 days, OUT), DFSP8p8IsYm 831K (26 Jan 2025, OUT).
- RESULT: 1 in-window reel, clearly above usual, but NICHE-ADJACENT (heels/footwear; not explicitly findom/latex). Not watched.

### @missdiananoir — done. 12 tiles, grid median 8.8K. 150K+ tiles: none. 0 qualifying.

### @missisabellamay — done. grid median 22.7K, 150K+: none. 0 qualifying.
### @misslupanoir — done. grid median 6.8K, 150K+: none. 0 qualifying.
### @missmonicaworldd — done. grid median 10.9K. 150K+ all OUT: DaT1IK_oNHF 1.1M (3 Jul), DZQ4YcSIMyq 660K (7 Jun), DY9kbmFIqVp 417K (30 May). 0 qualifying.

### @missolga_mood25 — done. grid median 3.0K. 150K+: DYM8LZDIhky 2.9M, dated 11 May (OUT). 0 qualifying.
### @stepmomhomealone — done. grid median 561, 150K+: none. 0 qualifying.
### @stephadaviess — 12 tiles, but view counts NOT VISIBLE in the grid text; no 150K+ read. Needs a re-check later (not counted as qualifying).

### @petra.castillo1 — done. grid median 18.1K, 150K+ none. 0 qualifying.
### @itstinaalady — done. grid median 1.2K, 150K+ none. 0 qualifying.
### @sknyadesar — UNAVAILABLE.
### @goddkimi — done. grid median 99.9K. 150K+ all OUT: DgUqBKVRVxP 607K (29 Nov), DgS6xOKR92v 203K (29 Nov), DgP7JVexGUA 174K (27 Nov), DgOYamgR0NU 162K (27 Nov), DgNV6fmRfio 306K (26 Nov). 0 qualifying.

### @misscourtneyuk — done (earlier pass left its 150K+ tiles undated; now dated). grid median not computed (12 tiles). 150K+ all OUT: DgZUP0TIZOI 209K (1 Dec 2026), DG8pfy5sLlF 1.0M (8 Mar 2025), DE9Wh3vsZEb 1.8M (18 Jan 2025), C95I-PWM75Z 1.2M (26 Jul 2024). 0 qualifying.

### Batch: midnight.meo.w — 150K+ DgYG8liSeDp 371K dated 6 Dec (OUT). 0 qualifying.
### goddess_nikoletta, yolindavixenlatex, juli.aileen.berlin, goddessvioletteivy, the_goddess_isabelle — done, 0 qualifying (no 150K+ tiles).
### godess_rspct, victory.reign — UNAVAILABLE.
### rachellekhloe — 2 tiles only, views NOT VISIBLE. Re-check later.
### stephadaviess — views NOT VISIBLE in grid. Re-check later.
