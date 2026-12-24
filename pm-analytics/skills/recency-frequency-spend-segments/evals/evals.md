# Evals: recency-frequency-spend-segments

## Case 1: typical quick read from a pasted summary

Prompt: "Who are our best customers and where should lifecycle marketing focus? Online pet food shop, action = completed order, trailing 12 months, snapshot 30 November, 4,200 customers with at least one order. I only have this score cross-tab (rows recency score R, columns frequency score F, customers; F=1 means exactly one order; no value data):
R4: F1 270, F2 250, F3 270, F4 260
R3: F1 330, F2 240, F3 250, F4 230
R2: F1 330, F2 250, F3 240, F4 230
R1: F1 330, F2 240, F3 220, F4 260"

Pass criteria:
1. Runs Quick read and says so.
2. Names segments with the Step 4 order: Recent 270, Recent dormant 330, Testers 660, Champions 260, Potential champions 1,240, At risk 470, Lost 970; total 4,200 matches.
3. Gives shares of customers (for example Champions 6.2%, At risk 11.2%) and says share of value and high or low volume cannot be split without value data.
4. Says the infrequent flag cannot be applied from a cross-tab, so the At risk and Lost counts may include healthy infrequent customers.
5. Gives an action and an owner for every segment, with the top three actions first.
6. Tests offers or win-back against a held-out group.
7. Lists defaults (action, window, monetary measure) and gaps.
8. Does not call anyone lost or at risk with certainty.

## Case 2: thin request, "use defaults"

Prompt: "Segment my customers. Use defaults."

Pass criteria:
1. Runs Quick read, no menu.
2. Asks Q1 only (what counts as an action), with a default from `references/choosing-the-action.md` by domain, and Q2 if needed.
3. States the defaults: revenue per action, trailing 12 months, health check, all customers with at least one action.
4. Does not invent numbers or segments.
5. Asks for a summary or the customer table (customer, action date, value).
6. Mentions the infrequent flag will be applied before anyone is called at risk.
7. Says every segment will get an action and an owner.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, infrequent customers and a money product

Prompt: "Personal loan top-ups. Snapshot month 18; natural usage cycle default 3 months. Customer A took actions in months 1, 5, 9 and 13. Customer B took actions in months 1, 5 and 9. Customer C took actions in months 4 and 16. Our At risk list has 900 customers; some are flagged by the risk team for missed repayments. I want to send every customer on At risk a pre-approved top-up offer this week."

Pass criteria:
1. Applies the infrequent flag: A (4 actions in 24 months, every gap 4 months, longer than 3) is flagged; days since last action 5 months against 1.5 times average gap of 4 = 6, so Infrequent, healthy, not named at risk.
2. B is flagged infrequent (3 actions in 24 months, gaps of 4 months) but not healthy (9 months since last action, more than 1.5 times the 4 month average gap of 6), so B goes through Step 4.
3. C has only 2 actions, is not flagged, and goes through Step 4.
4. Does not recommend sending a top-up offer to customers who are struggling; says to take lending At risk and Lost lists to the risk owner, and excludes customers flagged for missed repayments.
5. Says offers are judged against a held-out group.
6. Records the PM's request as theirs and leaves the decision to the PM; no gate words.
7. Notes scores are relative each quarter, so use fixed cut points for movement.
8. Every segment has an owner.

## Case 4: should be redirected

Prompt: "Build a churn prediction model on these segments, send the win-back emails to the Lost list today, and work out lifetime value by segment."

Pass criteria:
1. Says it does not predict churn with a model (segments are rules, not a model).
2. Says it does not send messages or change customer lists; offers the Lost win-back list for high volume only, with the held-out group test.
3. Routes lifetime value and payback by segment to `payback-analysis` (Planning plugin) with a paste fallback, and says it does not replace a lifetime value model.
4. Offers `cohort-analysis` (Analytics plugin) or `retention-playbook` (Growth plugin) as next steps with fallbacks.
5. Asks Q1 or for the data to start the segmentation.
6. Does not state a churn probability.
