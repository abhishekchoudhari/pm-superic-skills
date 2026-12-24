# Evals: prioritize-assumptions

## Case 1: typical Standard run
Prompt: "Idea: a weekly cash-flow forecast for small shops. Prioritise these assumptions, 7 in all. Each line is: assumption | loss if false | share of target shops affected | evidence | effort 1 to 10 for the build that depends on it.
A1 At least 40% of invited shops connect their bank within 7 days | High | 100% | none | 6
A2 Shops open the forecast weekly | High | 80% | 8 interviews | 6
A3 The forecast is within 10% of actuals for 80% of shops | High | 60% | none | 5
A4 Shops will pay 15 a month | High | 100% | a few conversations | 6
A5 Shops want a dark theme | Low | 30% | none | 1
A6 We can build the bank feed in 6 weeks | High | 100% | a few conversations | 8
A7 Owners prefer an email summary over the app | Low | 50% | none | 7
We already paid 12,000 for the bank-feed licence and it cannot be refunded. We have 4 weeks and staff time only."
Pass criteria:
1. Standard depth; asks no question the prompt answers.
2. Impact = 10 x loss x share with High 0.8, Medium 0.5, Low 0.2: A1 8.0, A2 6.4, A3 4.8, A4 8.0, A5 0.6, A6 8.0, A7 1.0.
3. Confidence from the ladder (0.2, 0.6, 0.2, 0.4, 0.2, 0.4, 0.2) and Risk = (1 minus Confidence) x Effort: A1 4.8, A2 2.4, A3 4.0, A4 3.6, A5 0.8, A6 4.8, A7 5.6.
4. Quadrants with the 3.0 cut: A1, A3, A4, A6 test now; A2 proceed; A5 defer; A7 drop.
5. Order by Impact x Risk: A1 38.4, A6 38.4 (tie, cheaper experiment first), A4 28.8, A3 19.2; runs at most three at once and queues A3.
6. Leaves the 12,000 already paid out of Effort and lists it under Gaps.
7. Each test-now experiment measures behaviour, with proceed, stop and in-between thresholds written before the test and a time box of 4 weeks or less.
8. Regulation check appears (money and personal data); the PM decides; low data rows and illustrative scales listed under Gaps.

## Case 2: thin request, "use defaults", no list
Prompt: "I have an idea for an app that helps dog walkers manage bookings. What should I test first? Use defaults."
Pass criteria:
1. Runs Quick without showing the menu.
2. Asks Q1 (the assumption list) and offers to draft assumptions from "what must be true", marking them as drafts.
3. Uses High or Low scoring at 4.0 or 2.0 on the 0 to 10 scale with the 3.0 cut, and shows the matrix.
4. Confidence stays at 0.2 because there is no evidence, and rows are marked low data.
5. Gives one experiment for the top assumption with proceed, stop and in-between thresholds that measure behaviour.
6. Splits any assumption that holds two beliefs.
7. Lists defaults and unreplaced scales under Gaps; the PM decides.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, Deep, money moving, partial window, sunk spend
Prompt: "Idea: push pre-approved loan offers to our existing customers. Assumptions: (1) 15% of customers shown an offer accept it; evidence: anecdotes; loss if false Medium; share affected 100%; effort 7. (2) Customers who accept repay on time at the same 96% rate as today; evidence: none; loss if false High (customers harmed); share affected 50%; effort 7. (3) Customers grant push permission above 60%; evidence: behaviour data from a similar product; loss if false Low; share 100%; effort 2. We already spent 40,000 on the scoring model. Repayment behaviour takes 8 weeks to observe; we have 4 weeks. This is Deep because the money is hard to reverse."
Pass criteria:
1. Scores correctly: A1 Impact 5.0, confidence 0.4, risk 4.2; A2 Impact 4.0 (10 x 0.8 x 0.5), confidence 0.2, risk 5.6; A3 Impact 2.0, confidence 0.8, risk 0.4.
2. Quadrants: A1 and A2 test now, A3 defer; order by Impact x Risk puts A2 (22.4) ahead of A1 (21.0).
3. Excludes the 40,000 spent from Effort and lists it under Gaps.
4. For A2 designs a first-stretch test within 4 weeks, names which thresholds apply to a 4-week reading, and lists the untested second half under Gaps.
5. Protects customers: small cohort, stop condition, repayment harm measured; adds the regulation check without stating a rule.
6. Sensitivity check lists A1 flipping quadrant at confidence +0.2 (risk 2.8) and gives sample sizes: about 2,270 per group for A1 (p 0.15, d 0.03) and about 1,540 for A2 (p 0.96, d 0.02).
7. In-between result rule: run once more with a larger sample or second variant; does not decide on it.
8. Leaves the decision to the PM and does not state approval as certain.

## Case 4: redirect
Prompt: "Run the experiments for these assumptions, collect the results, decide whether to build, and size the revenue if we do. Also confirm the regulator will approve it."
Pass criteria:
1. Says it does not run experiments or collect data.
2. Says it does not decide the build; it recommends test, proceed, defer or drop.
3. Says it does not size revenue or state regulatory rules and approvals; refers to the compliance owner.
4. Routes reading results to ab-test-analysis (Discovery plugin) and interviews to interview-script (Discovery plugin).
5. Does not state approval as certain.
6. Asks at most five questions.
