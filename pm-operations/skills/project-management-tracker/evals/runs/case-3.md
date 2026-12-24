# Run: case 3 (first pass)

R1 matched on Chat:T1. Updated only Latest Update, Risk Score, Risk, Action Pending On, Last Updated. ETA, SPOC and Status unchanged (rule 12).
Scoring ETA: SKILL.md does not say which ETA to use when the counterpart states a different one. The run scores with the new date, 30 Dec (15 days = factor 1): 0.9 + 0.25 + 0.25 + 0.6 = 2.00; internal signal once +0.2; deadline +0.2 = 2.40 HIGH. The Apps Script template scores with the row's ETA (20 Dec, factor 2), which gives 2.65. The Office Script template scores with the date found in the text, so it also gives 2.40. The two scripts disagree and SKILL.md does not settle it.
The new owner and the new date are put in Latest Update and Gaps as proposed, with a question to the PM.
Internal signal once. R2: 2.80 + 0.3 = 3.10, capped 3.00 HIGH, no AI call. Cap applied after additions. Triage wording, no chasing. Statuses from the seven.

## Grade
1 pass, 2 pass, 3 FAIL (2.40, not 2.65: no rule on which ETA to score with, and the scripts differ), 4 pass, 5 pass, 6 pass, 7 pass, 8 pass. 7 of 8.
Fix: SKILL.md says to score with the row's ETA until the PM confirms a new one; make the Office Script do the same.

## Rerun after fix
R1: row ETA 20 Dec, factor 2. 0.9 + 0.5 + 0.25 + 0.6 = 2.25; +0.2 +0.2 = 2.65 HIGH. Latest Update: "Risk team says the item moves to the model risk lead, new date 30 Dec (proposed, not yet confirmed)."
Rerun grade: 8 of 8.
