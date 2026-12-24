# Run: case 1 (first pass)

Depth: Standard, paste mode. "No sheet was written. Email, chat and meeting notes were read from your paste."
Questions: none.
A: time 6 days = 3; our two chasers do not lower it. ETA 18 Dec = 3 days = 2. Tone: concrete date = 1. Velocity: two of ours in a row = 3. 0.9 + 0.5 + 0.25 + 0.6 = 2.25; deadline +0.2 = 2.45 HIGH. Vendor, no internal signal. Pending on: processor.
B: no ETA, Risk Score blank, TBD, "no date given".
C: time 2 days = 2, reduced to 1 (we answered their question once). ETA 22 Dec = 7 days = 2. Tone 1. Velocity 1. 0.3 + 0.5 + 0.25 + 0.2 = 1.25; +0.2 = 1.45 LOW.
D: note date 8 Dec = 7 days = 3. ETA 17 Dec = 2 days = 3. Tone 1. Velocity: SKILL.md defines velocity as "regular back and forth, replies slowing, one-sided, or no recent counterpart reply" and says nothing about a note, which has one entry and no replies. The run reads "no recent counterpart reply" (the note is 7 days old) and scores 3. 0.9 + 0.75 + 0.25 + 0.6 = 2.50; +0.2 = 2.70 HIGH. The two script templates disagree here: the Apps Script version gives 3 for an old note, the Office Script version gives 2 for every note.
Table sorted D 2.70, A 2.45, C 1.45, B TBD. Schema order, Type present. Gaps: thresholds illustrative; skipped by cap 0.

## Grade
1 pass, 2 pass, 3 pass, 4 pass, 5 pass, 6 FAIL (2.70, velocity for a note is undefined and the scripts disagree), 7 pass, 8 pass. 7 of 8.
Fix: define velocity precisely in SKILL.md (note-only items score 2, a 7 day window, slowing and regular rules), and make both scripts follow it.

## Rerun after fix
D: velocity 2 (a note is one data point; the age is already in the time factor). 0.9 + 0.75 + 0.25 + 0.4 = 2.30; +0.2 = 2.50 HIGH. Table sorted D 2.50, A 2.45, C 1.45, B TBD.
Rerun grade: 8 of 8.
