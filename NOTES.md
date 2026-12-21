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
