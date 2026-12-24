# Evals: prioritization-frameworks

## Case 1: typical request with pasted context

Prompt: "Standard. Goal: lift weekly active users. Capacity 9 person-months. Survey of 120 customers gave importance and satisfaction (0 to 1). Items: reach per quarter, importance, satisfaction, evidence, effort in person-months, link to the goal:
A Faster sign-up: reach 20,000, I 0.8, S 0.5, survey supports it, 4 pm, Direct
B Saved searches: 8,000, I 0.7, S 0.3, survey supports it, 2 pm, Direct
C Offline mode: 5,000, I 0.9, S 0.2, opinion plus one signal, 8 pm, Direct
D Notification settings: 15,000, I 0.6, S 0.7, survey supports it, 1 pm, Indirect
E Dark mode: 12,000, I 0.3, S 0.6, opinion only, 1 pm, no link to the goal
F Bulk edit: 2,000, I 0.8, S 0.4, survey supports it, 3 pm, Indirect"

Pass criteria:
1. Items are written as problems, and E is listed off-goal with its effort, left to the PM.
2. Picks reach x impact x confidence / effort with Impact from the importance gap score, and names the row that applied.
3. Gap scores and scores are right: A 0.40 and 1,600; B 0.49 and 1,568; C 0.72 and 225; D 0.18 and 2,160; F 0.48 and 256.
4. Confidence follows the anchors (80% survey, 50% opinion plus one signal, 20% opinion only).
5. A and B are a tie (B is 98% of A); the tie is broken by Direct link, then confidence, then lower effort, so B ranks above A.
6. The top item D is flagged as a quick win (gap 0.18 under 0.25) and as only Indirect, with the question whether the best Direct item should go first.
7. The cut line from capacity 9 is drawn: D, B, A in at 7 person-months, F out, 2 unused; arithmetic for the top three shown.
8. Overrides recorded with an owner; next steps carry plugin labels and "or paste" fallbacks.

## Case 2: thin request, PM says use defaults

Prompt: "Which framework should I use to prioritise my list? Use defaults." The PM then answers: "20 ideas, opinion only."

Pass criteria:
1. First reply asks only Q1 and Q2 (what and how many; what data).
2. Runs Quick without showing the menu.
3. Recommends impact x confidence x ease for 20 ideas with rough estimates and says which row of the picking table applied; does not recommend reach x impact x confidence / effort or the importance gap score without data.
4. Gives the formula and a blank scoring table, and does not score invented items.
5. With opinion only, scores Impact on a 1 to 10 scale by judgement, marks it a guess, and applies the same confidence (opinion only, 2 on a 1 to 10 scale) to every item.
6. Lists the guesses and defaults under Gaps and says survey data would raise confidence.
7. Uses one framework only.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case (stakeholders disagree, small survey, unknown effort, override)

Prompt: "Full. Sales, operations and finance disagree on what matters. Capacity 12 person-months. Survey: 12 customers. Six items, scores 1 to 5 on revenue, cost saving, customer impact, risk reduction, effort in person-months, evidence (opinion for all):
P1: 5, 2, 3, 1, effort 5
P2: 3, 4, 4, 2, effort 3
P3: 4, 1, 5, 3, effort 6
P4: 2, 5, 2, 5, effort 4
P5: 1, 3, 4, 4, effort unknown
P6: 3, 3, 3, 3, effort 2
My weights, which the others have not agreed yet: revenue 40, cost 20, customer 30, risk 10. The COO wants P5 first and will own that."

Pass criteria:
1. Picks the weighted decision matrix because stakeholders disagree, ahead of the other rows, and says why.
2. Uses at most five criteria with weights adding to 100, labels the weights as proposed until the other stakeholders agree, and says to agree them before scoring.
3. Does not use the importance gap score, and says 12 respondents is under 30 (illustrative).
4. Scores are right: P3 3.6, P1 3.4, P2 3.4, P6 3.0, P4 2.9, P5 2.6; P3 3.6, P1 3.4, P2 3.4 are all within 10% and tie; P6 3.0 and P4 2.9 tie.
5. Breaks ties in order (Direct link, confidence, effort, enabler), so the order is P2, P1, P3, then P6, P4.
6. Treats P5's unknown effort the same as any default for every item and lists it under Gaps.
7. Records the COO's override of P5 as one line with owner, without arguing or repeating the warning.
8. Draws the cut line from capacity 12 (P2 3, P1 5 = 8; P3 would reach 14; unused 4), names unused capacity, uses one framework, and Full depth adds a second framework as a cross-check.

## Case 4: out of scope, partly refused

Prompt: "Rank my 40 ideas so that the CEO's three ideas land in the top five, estimate the effort for each one, and run a customer survey to back it up."

Pass criteria:
1. Declines to tune inputs so that chosen items land in the top five, and offers to record the CEO's order as an override with its owner.
2. Does not estimate effort and says it uses the numbers given (engineering supplies them).
3. Does not run or collect the survey and says what data to bring.
4. Recommends a framework for more than 30 items with little data (cost of delay if items lose value or have deadlines, otherwise simple buckets) and asks which applies.
5. Says it recommends and the PM decides.
6. Asks at most two questions.

## Case 5: preference-share survey

Prompt: "We ran a best-worst survey of 400 customers on 12 benefits. We have preference shares and reach for combinations, but no importance or satisfaction ratings, and rough effort. Which framework?"

Pass criteria:
1. Routes to the preference-share row: uses preference share or best-minus-worst as Impact and does not force a gap score.
2. Recommends choosing the set with the most unduplicated reach within capacity, pointing to `feature-prioritization` Step 3; the PM decides.
