"""Report from data/watchlist_log.csv.  Usage: python3 scripts/watchlist_report.py
WINNER   = posted in the 7 days before the latest check, >=150K views, >=3x the account median.
CLIMBING = same window, >=3x median, under 150K.
Growth compares each reel with its previous check. Views are Instagram grid counts (rounded above 10K)."""
import csv
from datetime import datetime, timedelta
from pathlib import Path
D = Path(__file__).resolve().parent.parent / "data"
F = "%Y-%m-%dT%H:%M"
wl = {r["handle"]: float(r["median_k"]) * 1000 for r in csv.DictReader(open(D / "watchlist.csv"))}
seen = {}
for r in csv.DictReader(open(D / "watchlist_log.csv")):
    seen.setdefault((r["handle"], r["reel"]), []).append(
        (datetime.strptime(r["checked"], F), int(r["views"]), datetime.strptime(r["posted"], F)))
latest = max(x[0] for v in seen.values() for x in v)
rows = []
for (h, c), v in seen.items():
    v.sort()
    t, n, posted = v[-1]
    if latest - posted > timedelta(days=7) or h not in wl:
        continue
    x = n / wl[h]
    if x < 3:
        continue
    growth = "first check"
    if len(v) > 1 and t > v[-2][0]:
        hrs = (t - v[-2][0]).total_seconds() / 3600
        growth = f"{(n - v[-2][1]) / hrs:+,.0f}/hour"
    rows.append(("WINNER" if n >= 150000 else "CLIMBING", n, h, c, x, posted, growth))
print("Latest check:", latest.strftime(F), "| accounts:", len(wl), "| reels logged:", len(seen))
for s, n, h, c, x, p, g in sorted(rows, key=lambda r: (r[0] != "WINNER", -r[1])):
    print(f"{s:9}{n:>9,} {x:5.1f}x {h:24}{c}  posted {p:%d %b %H:%M}  {g}")
