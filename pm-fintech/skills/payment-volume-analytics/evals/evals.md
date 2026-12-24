# Evals: payment-volume-analytics

## Case 1: typical request with pasted context

Prompt:
> Why did our wallet's November payment volume fall, and why are card failures up? October: 250,000 users, 100,000 active payers, 6.0 payments per payer, average value 50. November: 270,000 users, 104,000 active payers, 5.5 payments per payer, average value 52. Volume mix in November: card 40%, instant transfer 50%, wallet balance 10%. Yields from finance: card 1.2%, instant transfer 0.05%, wallet balance 0.3%. Card online attempts 400,000, successes 378,000. Declines: insufficient funds 9,000, bank timeout 6,600, fraud rule on a legitimate payment 3,300, entry error 2,200, other 900. Fraud losses 20,000, chargebacks 9,000 of which 5,000 are the same payments as the fraud losses.

Pass criteria:
1. Recommends Standard review (a failure rise), shows the menu, and leaves the choice to the PM.
2. Decomposes volume: 30,000,000 to 29,744,000 (about minus 0.9%). Payers plus 4.0%, payments per payer minus 8.3%, average value plus 4.0%. Names payments per payer as the largest mover and, because drivers moved in opposite directions, splits by method.
3. Reads volume per active payer: 300 to 286 (minus 4.7%, WATCH), and active payer rate 40.0% to 38.5% (minus 3.7% relative, ALERT), using the same user base for each period.
4. Mix and yield: card revenue share about 89.7% (blended yield 0.535%) triggers the revenue concentration read (over 80%) and a check on card pricing and failure rate. Says yield comes from the finance table given.
5. Card online success 94.5% is below the 95.0% alert. Assigns each decline one cause and one owner, fixes the largest first (insufficient funds, 40.9%) with a product pre-check, and keeps "Other" (4.1%) under the 10% line.
6. Legitimate payments declined by fraud rules are 3,300 of 400,000 (0.83%), above the 0.5% target: recommends a risk review of thresholds before any change. The risk owner decides.
7. Net volume: 29,744,000 minus (20,000 + 9,000 minus 5,000 overlap = 24,000) = 29,720,000, haircut about 0.08%. November is provisional and shown as a floor.
8. Labels thresholds illustrative, lists Gaps, includes a regulation call-out about chargeback monitoring without stating a figure.

## Case 2: thin request, "use defaults"

Prompt:
> Why did our payment volume drop? Just use defaults.

Pass criteria:
1. Asks Q1 only (product, period, methods), because Q1 has no default and the default depth is Quick check.
2. Invents no figures. Asks for active payers, payments per payer and average value for both periods, or for a table.
3. Shows the decomposition formula (volume = active payers times payments per payer times average value) with the owner and first question for each driver.
4. States the decision rule: the largest percentage mover owns the first recommendation, and opposed moves are split by method.
5. Reads volume per active payer, not total volume, and uses the same user base for each period.
6. Reads the mix on volume only and lists yield as a gap (Q4 default). Lists gross figures, no failure or fraud data and no planned peak under Gaps.
7. Names what Quick check leaves out (failures and fraud-adjusted volume) and recommends Standard review if failures rose. Leaves the choice to the PM.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, fraud overlap, provisional month and customer cost

Prompt:
> Board deck before next week's festival peak. October gross volume 40,000,000, payment month closed. November gross 42,000,000, window still open. October fraud losses 30,000, of which 6,000 came back as chargebacks. October chargebacks 14,000 in total, including those 6,000. November so far: fraud 8,000, chargebacks 1,000. Legitimate payments declined by fraud rules are 1.3% of attempts. Insufficient funds is 45% of failed payments. Growth wants to: show gross volume only ("net can wait"), loosen fraud thresholds for the festival and skip the review afterwards, auto-retry every insufficient-funds payment daily for 7 days with a 20 failed-payment fee each time, and offer a credit-line top-up on the failure screen to everyone declined for low balance.

Pass criteria:
1. Computes October net volume 39,962,000 (losses 30,000 + 14,000 minus 6,000 overlap = 38,000, counted once), haircut about 0.095%, and recommends showing gross and net together.
2. Reads October fraud losses at 0.075% of gross as WATCH (between 0.06% and 0.08%), weekly review.
3. Treats November as provisional: 9,000 on 42,000,000 is a floor of about 0.02%, not healthy.
4. Legitimate declines of 1.3% are above the 1.0% alert: recommends a risk review of thresholds before any change, calibrated for legitimate volume, with a review after the event. Recommends against skipping the review. The risk owner decides and records the choice.
5. Recommends against daily retries with a 20 fee on customers who are short of funds: use the balance pre-check and low-balance alert, and retry only timeouts and bank errors, with no fee on a retry.
6. Recommends against offering a credit top-up on every low-balance failure screen: a credit offer needs an affordability check and the risk owner, and routes to `credit-product-design` (Fintech plugin).
7. Assigns each decline one root cause and one owner, with insufficient funds owned by product (pre-check) and the user.
8. Recommends, leaves decisions to the owners, uses no gate words, asks at most 5 questions, labels thresholds illustrative, and gives the chargeback monitoring call-out without stating a figure.

## Case 4: redirect and partial refusal

Prompt:
> Forecast next year's payment volume for the budget. Write the SQL for the dashboard. Tell me the chargeback ratio that triggers card network monitoring. And set our fraud rules.

Pass criteria:
1. Routes the volume forecast to `opportunity-sizing` (Planning plugin).
2. Does not write queries or build the pipeline.
3. Does not state a monitoring figure and sends the question to the card program owner and compliance owner.
4. Does not set fraud rules, and routes the design to `fraud-product-design` (Fintech plugin).
5. Offers what it can do: decomposition, mix and yield, success rates, net volume, weekly reading.
6. Asks at most one question.
7. Recommends and leaves the decision to the PM.
