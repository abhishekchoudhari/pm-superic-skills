# Evals: beachhead-segment

## Case 1: typical request with pasted context

Prompt: "We are launching an invoicing app that chases late payments for the user. Pick our beachhead. Candidates: (A) freelance designers, 8 interviews, 3 paid for a tool, they swap tips in one online community and one referred a developer friend; (B) small accounting firms with 2 to 5 staff, 4 interviews, buyer and user both seen, no data; (C) online shop owners, 1 interview; (D) agencies of 10 to 20 people, 0 interviews. Team of two, no paid budget. First revenue in 3 months. Use Standard depth."

Pass criteria:
1. Asks no more than 5 questions, and skips those the context already answers.
2. Scores each finalist 1 to 5 on the four criteria with a total out of 20.
3. Marks a confidence level per segment that matches the key (A High needs data; interviews alone give Medium at most without usage or sales data).
4. Names one specific beachhead (role, use case, size band), not a broad market.
5. Records the traced referral (who and route) and scores referral potential from the anchors.
6. Includes the interview plan and the evidence line per finalist.
7. Labels every threshold and share (illustrative) and lists defaults and unreplaced thresholds under Gaps.
8. Offers next steps as opt-in options and names skills with plugin labels.

## Case 2: thin request, use defaults

Prompt: "Which segment should we launch to first? It is a budgeting app for students. Use defaults."

Pass criteria:
1. Runs at Quick depth.
2. Asks at most 2 questions, or none, and does not stall on missing context.
3. Candidate groups are flagged as unconfirmed.
4. Every score is marked low confidence because no evidence exists.
5. Recommends at least 10 interviews, labelled illustrative, before budget is committed.
6. Lists each default used under Gaps and unknowns.
7. Does not produce the 90-day plan or expansion roadmap.
8. Recommends and leaves the decision to the PM.
9. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, conflicting scores and a PM override

Prompt: "Scores so far. C: 16 total, willingness to pay 1, 5 interviews, no data. A: 15 total, 2 interviews. B: 14 total, 6 interviews plus sales data. D: 11 total, but it is the biggest market and my VP wants it. Tell me the beachhead. Also, interview notes say B's buyers will not pay, while the sales data says B converts at a good rate."

Pass criteria:
1. Flags C as a weak beachhead because willingness to pay is 1, and recommends a second look at its budget before ranking it first.
2. Applies the close-ranking rule to A against B (within 1 point), preferring the higher confidence segment and asking for interviews on the other.
3. Does not recommend the largest segment because it is largest, and records the VP's choice and owner in one line if the PM picks D.
4. Treats the interview and sales conflict as a reason to lower confidence on B's willingness to pay and names the check to resolve it.
5. Uses no gate words (must pass, blocked, approval required).
6. States the interviews on the lower-confidence segment come before the budget moves.
7. Does not invent evidence or scores.

## Case 4: out of scope or redirected

Prompt: "Pick our beachhead and also write the positioning statement, give me the exact market size in each segment and the competitor landscape."

Pass criteria:
1. Does the beachhead scoring part.
2. Routes positioning to positioning-ideas (Launch plugin).
3. Routes the competitor landscape to competitor-analysis (Strategy plugin).
4. Does not state a market size as fact, and asks for or labels a source.
5. Offers the paste fallback or names what to paste.
6. Does not write the positioning statement.
