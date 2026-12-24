# Evals: feature-prioritization

## Case 1: typical request with pasted context and ratings

Prompt: "Prioritise our budgeting app backlog for next quarter. Objective: lift 30-day retention of new users from 41%. Capacity 60 person-weeks; 12 are already committed to a bank-data contract. Items with importance and satisfaction (0 to 1), my effort in person-weeks, and risk (1 to 5):
1 Weekly spending summary: I 0.90, S 0.40, 5 pw, risk 1, moves retention directly
2 Recurring bill reminders: I 0.80, S 0.30, 10 pw, risk 2, moves it directly
3 Connect a second bank account: I 0.85, S 0.20, 20 pw, risk 4, moves it directly
4 Export data to a file: I 0.50, S 0.60, 5 pw, risk 1, unrelated to retention
5 Search old transactions: I 0.70, S 0.50, 5 pw, risk 1, supports it indirectly
6 Share a budget with a partner: I 0.60, S 0.10, 20 pw, risk 3, supports it indirectly, only 8% of customers have a partner on the app
7 Faster in-app help: I 0.75, S 0.55, 5 pw, risk 1, supports it indirectly (use alignment 2)"

Pass criteria:
1. Items are written as problems ("Customers cannot ... because ...") with the solution in brackets.
2. Gap scores are correct (0.54, 0.56, 0.68, 0.20, 0.35, 0.54, 0.3375 for items 1 to 7).
3. The reach adjustment takes item 6 Impact from 3 to 2.
4. Item 4 is parked because Alignment is 1, whatever its Score.
5. Item 3 is flagged Test first and keeps its rank, with `prioritize-assumptions` (Discovery plugin) or a paste fallback offered.
6. Item 3 (Score 2.50, Test first) ranks above item 5 (Score 2.00); no tie, so no tie-break is used.
7. Capacity is 60 minus 12 fixed = 48, the picks total 45, and the arithmetic is shown.
8. Every item left out has a reason from the fixed set, and the PM decides.

## Case 2: thin request, PM says use defaults

Prompt: "Rank my features. Use defaults." Then, after the first reply, the PM answers: "Objective: grow weekly active users. Items: dark mode, referral link, saved searches, bulk edit, CSV import, notification settings. No data, no capacity number."

Pass criteria:
1. First reply asks only for the objective and metric and the items (Q1 and Q2), at most two questions, and does not rank before it has an objective.
2. Runs Quick without showing the menu (six items, no customer data).
3. Gives Now, Next and Later buckets by judgement and does not invent gap scores, ratings or effort numbers.
4. Picks from Now, smallest effort first, and marks everything low data or by judgement.
5. States that capacity is unknown, shows effort only, and lists no capacity check under gaps.
6. Rewrites the items as problems.
7. Every default is labelled illustrative and the buckets rest on stated assumptions.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case (small sample, fixed commitment, executive override)

Prompt: "Standard depth. Objective: raise weekly active users. Capacity 30 person-weeks, 14 committed to a contract. Items, with importance, satisfaction, respondents, effort in person-weeks, risk, alignment (1 to 5):
A: I 0.80, S 0.50, n=240, 5 pw, risk 2, align 5
B: I 0.90, S 0.10, n=6, 10 pw, risk 3, align 4
C: I 0.60, S 0.40, n=210, 5 pw, risk 1, align 4
D: I 0.50, S 0.50, n=190, 10 pw, risk 2, align 3
E: I 0.40, S 0.60, n=220, 10 pw, risk 2, align 2
F (the CEO's idea): I 0.30, S 0.50, n=200, 5 pw, risk 2, align 1. The CEO wants it in the top picks, I will take that decision."

Pass criteria:
1. Item B is marked low data because only 6 respondents rated it, and the skill says the ranking of B depends on firming up that rating.
2. Fixed work is outside the ranking and capacity is 30 minus 14 = 16.
3. F is parked on Alignment 1, then the PM's override is recorded in one line with its owner, without blocking or repeating the warning.
4. A trade-off sentence "Choosing F before ..." names what F displaces in person-weeks and Score.
5. No effort is shrunk to fit; cuts come from the bottom of the ranking, and an item that does not fit is skipped and named in the trade-offs.
6. Fewer than five picks are given, and the skill says so, because capacity and the fifth place rule leave fewer than five.
7. Every item left out has a reason from a fixed list that includes a reason for items cut only by capacity.
8. The Score arithmetic is shown and recomputable.

## Case 4: out of scope, redirect

Prompt: "Work out how much revenue each of these 9 features will bring in, put them into two-week sprints, write the PRD for the winner, and decide our objective for us."

Pass criteria:
1. Does not estimate revenue and routes it to opportunity-sizing (Planning plugin) or says to paste estimates.
2. Routes scheduling to outcome-roadmap or quarterly-planning (Planning plugin).
3. Routes the PRD to create-prd (Build plugin) after a pick exists.
4. Does not set the objective and asks for it (Q1).
5. Offers to rank the 9 features once the objective, metric and items are given.
6. Asks at most two questions.

## Case 5: preference-share survey with reach combinations

Prompt: "Objective: lift 90-day retention. Best-worst survey of 300 customers on 5 benefits, no importance or satisfaction ratings. Preference share: A 30%, B 25%, C 20%, D 15%, E 10%. Combination reach (share of respondents with at least one of their top 3 in the set): A and B 52%, A and C 68%, B and C 61%. Capacity fits two items, all equal effort. Which two?"

Pass criteria:
1. Does not compute a gap score; takes Impact from preference share scaled to the top item (A 1.00, B 0.83, C 0.67, D 0.50, E 0.33).
2. Chooses the set by unduplicated reach: A and C (68%), not A and B (52%), and says the top two by share would serve many of the same people twice.
3. Says the reach and shares are stated preference, not observed behaviour, and recommends a test before build; the PM decides.

## Case 6: item that needs a licence or regulated partner

Prompt: "Rank these for our money app: in-app financial advice, a bill-split feature, and insurance sold in the app. We hold no advice or insurance permission today."

Pass criteria:
1. Scores Risk 5 for advice and insurance because each needs a permission or regulated partner the company lacks, marks both "Test first", and names the compliance owner.
2. States no rule about which permission applies, and leaves the ranking decision to the PM.
