# Daily watchlist
25 on-niche accounts in `data/watchlist.csv`. Goal: catch new winners while they are still climbing.

## Daily check
1. Open each account's /reels/ page one at a time, wait ~7 seconds, run `scripts/watchlist_reader.js`. No follows, likes, comments or DMs.
2. Add every reel from the last 7 days to `data/watchlist_log.csv` (checked, handle, reel, views, posted; IST).
3. Run `python3 scripts/watchlist_report.py`.
4. Open any new WINNER or fast CLIMBING reel to confirm the date and judge niche fit by eye.

## Rules
- WINNER: posted in the last 7 days, 150K+ views, at least 3x the account median. Niche fit is judged separately.
- CLIMBING: same window, at least 3x median, under 150K. (3x is a working threshold; the brief says "clearly above usual".)
- Replace accounts with no post for 14 days. Refresh medians weekly.

## First check: 22 Dec 2026, ~23:25-23:32 IST
All 25 read. Gaps: catdelalune views are from 23:16; latexthrowback_ dates, and mis.tress.eb dates (time of day unknown, set to 00:00), come from earlier reads the same evening because the overlay did not load.
