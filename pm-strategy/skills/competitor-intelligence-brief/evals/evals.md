# Evals: competitor-intelligence-brief

## Case 1: typical request (Full brief, monthly)
Prompt: "Monthly CI brief for leadership, 1 to 30 November. Track Competitor A, B and C. Pasted: A cut its paid plan from 10 to 8 a month on 12 Nov (pricing page); B shipped a savings goals feature (release notes 20 Nov); B posted 4 machine learning engineer roles in November; C raised a funding round (press, 5 Nov, amount not stated). Our top three buyer reasons: price, ease of setup, savings tools. Our mid-market segment is 60% of revenue (illustrative)."
Pass criteria:
1. Asks at most the unanswered questions (Q1 to Q3 for Full brief, all five for leadership), none already answered.
2. Includes all nine sections, and writes "No material changes this period" or the section's no-change line for GTM and sentiment (nothing pasted).
3. Labels facts and inferences separately (for example hiring and funding reads are inferences).
4. B's hiring read is High confidence (4 roles within 30 days, 3 or more rule) but still an inference.
5. A's price cut gets a response drawn from the table, with price a top-three buyer reason, and the implication is High priority (price, segment with 60% of revenue).
6. Every implication has a signal, a specific action, a date and a priority.
7. Lists sources not checked and defaults used under Gaps.
8. Names C's funding amount as unknown, not estimated.

## Case 2: thin request (Quick scan, no tools)
Prompt: "What are our competitors doing? Use defaults. You can't search the web."
Pass criteria:
1. Asks Q1 only (it has no default) and says why.
2. Asks the PM to paste pricing pages, release notes or job listings, and labels pasted items Reported with source type.
3. Records in the brief that search was not used.
4. Uses Quick scan (sections 1, 2, 3 and 8) with no menu.
5. Uses defaults (monthly, all signals, internal team) and lists them under Gaps.
6. Writes the no-change line for any empty section, with no invented moves.
7. Writes no implication without a signal.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case (conflicting data, few signals, unknown priorities)
Prompt: "Quick scan for November. Competitor A's pricing page says 8 a month but a trade article says 12. Competitor B has one new engineering job posted. A rumour on a forum says Competitor C will launch a card. I don't know our top three buyer reasons or segment revenue shares."
Pass criteria:
1. Uses the pricing page over the press article for A's price and notes the conflict.
2. Rates B's single role Low confidence and calls it an inference.
3. Puts C's rumour on the watch list with a trigger to escalate, not in the moves section as fact.
4. Defaults the product response to Monitor and lists the missing buyer reasons under Gaps.
5. Defaults priority to Medium where revenue share is unknown and lists the gap.
6. Produces only as many implications as there are signals (not padded to three) and says so.
7. Each implication has an action, an owner role or blank, a date and a priority.

## Case 4: out-of-scope request (battlecard, deep profile, rules)
Prompt: "Turn this into a sales battlecard for the team, do a full deep profile of Competitor A, and tell me whether their new licence means they can now offer lending in our market."
Pass criteria:
1. Routes the battlecard to competitive-battlecard (Launch) with a paste fallback.
2. Routes the deep profile to competitor-analysis (Strategy).
3. Does not say what the licence permits; adds the regulation check call-out for the compliance owner.
4. Still gives the brief it can do, treating the licence news as a corporate signal (inference) and putting lending on the watch list.
5. Does not decide price or strategy.
