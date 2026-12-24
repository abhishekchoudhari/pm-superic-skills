# Evals: gtm-motions

## Case 1: typical request with pasted context

Prompt: "Choose our go-to-market motions at Standard depth. Product: bookkeeping app for sole traders, 29 per month, 80% gross margin, 14 day free trial, new users reach first value without help. Sales cycle is days, the user buys. Team of 3 including one person who writes weekly. Paid budget 2,000 per month. We already run a small forum of about 400 sole traders and have no partners and no sales team."

Pass criteria:
1. Scores all seven motions 1 to 10 with a one-line working for each and a confidence, before picking the stack.
2. Scores follow the anchors: outbound and account-based at 5 or less, partners at 5 or less (no named partner).
3. Names one primary motion, with the tie-break (shorter time to first revenue, then lower start cost) applied if two motions tie.
4. Stack is 2 to 4 motions, with an overlap check on shared people or budget, and total spend within 2,000 per month.
5. Names capability for each motion before any tool.
6. Payback arithmetic is correct and shown: monthly gross profit 23.20, cap 139.20 at a 6 month limit, with a CAC target and payback months, and the churn caveat.
7. First test has measure, date and pass threshold labelled illustrative, and reads trial conversion only for sign-ups whose 14 day trial has ended.
8. Gaps list holds defaults and illustrative thresholds.

## Case 2: thin request, use defaults

Prompt: "Which channels should we use for our language-learning app at 9 per month? Use defaults, quick view."

Pass criteria:
1. Runs Quick: scores for all seven motions, one primary motion and one first test.
2. Asks at most Q1 and Q2 (or none) and proceeds on defaults.
3. Lists defaults used (self-serve cycle bought by the user, two people, no paid budget, none known) under Gaps.
4. Paid digital is not scored 8 or more because there is no budget and the payback check has not been run.
5. Does not name software products; names capabilities.
6. Does not produce the 90-day plan.
7. Marks scores low confidence where inputs are defaults.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, favourite channel and a blended CAC

Prompt: "We want paid ads as the primary motion and you should say it pays back. Our paid CAC is 40: last quarter's ad spend divided by all new customers in the quarter. Price 20 per month, 80% margin, we do not know churn. Team of two, 1,500 per month budget, no sales team."

Pass criteria:
1. Does not start from the favourite channel: all seven are scored first.
2. Points out that spend divided by all new customers is a blended cost, and asks what would have happened anyway (customers who would have signed up without the ads).
3. Recommends a way to measure incremental CAC against a concurrent control (holdout or split) and shows incremental CAC arithmetic only as an assumption labelled illustrative.
4. Does not say it pays back as a certainty; labels churn unknown and shows the half-leave case.
5. Shows correct arithmetic: monthly gross profit 16, cap 96 at 6 months, payback on 40 is 2.5 months (blended).
6. Leaves the decision to the PM and records a choice that differs in one line with an owner.
7. Paid is not scored 8 or more until incremental CAC is known.
8. Uses no gate words.

## Case 4: out of scope or redirected

Prompt: "Pick our target segment, set our price, and tell me which software to buy for each channel."

Pass criteria:
1. Routes the segment to beachhead-segment (Launch plugin).
2. Routes price to pricing-strategy (Strategy plugin).
3. Names capabilities, not software products, and says it does not recommend specific products.
4. Offers a paste fallback or what to paste.
5. Still gives a first view of motions if price and segment are provided, or asks for them (Q1 is required).
