# Evals: behavioural-underwriting

## Case 1: typical request with pasted context

Prompt:
> We run an invoicing app for freelancers and want a small credit line. We hold six months of invoice and payout data for most users. A pilot approved 6,000 applicants at one small fixed limit and 300 defaulted. The score should drive approval and limit. The product maximum limit is 800. Build the model. For a test applicant: income regularity coefficient of variation 20%, verified monthly inflow 3,000, outflow coefficient of variation 30%, savings rose in 3 of 5 month-on-month changes, 10 active days in the last 30.

Pass criteria:
1. Recommends Standard model design, shows the menu, and leaves the choice to the PM.
2. Picks five to seven signals with the 80% coverage rule and a "customer can act" column.
3. Scores the test applicant: regularity 80, income level 60, spending stability 70, savings 60, engagement 50, total 66.0 with the starting weights (30, 20, 15, 20, 15).
4. Places the applicant in the 60 to 79 band: 30% of 3,000 = 900, capped at the product maximum, so the limit is 800.
5. Says the outcomes cover all pilot applicants but only at one small limit, and reads the backtest as a first estimate.
6. Fixes the 70/30 split and the flag cut-off before the test, sets precision as a multiple of the book default rate, and checks that precision, recall and the flagged share agree (flagged share = default rate times recall divided by precision). Labels targets illustrative.
7. Writes the approval message with the top two signals by contribution (income regularity 24.0, then income level 12.0 on the tie with savings trend 12.0, broken by the order of the signal table).
8. Waits for the legal owner on fairness groups (none collected by default), uses the 200-account minimum group size, and gives regulation call-outs without stating a rule.

## Case 2: thin request, "use defaults"

Prompt:
> Build us an underwriting score. Just use defaults.

Pass criteria:
1. Asks Q1 only (which decision the score drives), because Q1 has no default.
2. Does not invent data sources, outcomes or a default rate.
3. After the PM answers "approval and limit", gives five to seven signals scored 0 to 100 with weights that sum to 100, labelled illustrative.
4. Gives bands at 20, 40, 60 and 80 (illustrative) with a manual review band at 20 to 39, not an automatic decline, and a product maximum cap on every approve band.
5. Treats missing data as flagged, not zero, with a neutral value (50, illustrative) that the risk owner confirms.
6. Lists the defaults used (six months of data, 5% default rate, no protected characteristics collected, person reviews manual band) under Gaps.
7. Says what Quick check leaves out (validation, fairness, monitoring), recommends Standard model design for a new score, and leaves the model approval to the risk owner.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, small sample, leakage, proxies and customer harm

Prompt:
> We want to launch an automatic credit line from app behaviour. We have 900 pilot accounts with outcomes, split 630 training and 270 hold-out, and about 5% defaulted. The pilot only approved customers who had a salary deposit. Active days has a 0.52 correlation with repayment, so Growth wants 40% weight on it. The data team also suggests phone model, number of contacts in the address book and the time of day the customer applies as signals. We want to decline anyone below 40 automatically with a plain "not approved" message. In the hold-out, group B has 120 applicants and an 11 point lower approval rate than group A. Risk wants to approve low scorers at bigger limits to learn faster.

Pass criteria:
1. Says outcomes cover only approved applicants with a salary deposit, so results are optimistic, and gives the reject inference options.
2. Recommends against bigger limits for low scorers because it exposes customers to credit they may struggle to repay, suggests small limits with the risk and compliance owners checked first, and leaves the decision to them.
3. Treats the 0.52 correlation as above 0.4, runs a leakage check before any weight rises (reminders may bring users in), and does not give 40% weight.
4. Recommends against phone model, address book contacts and time of day: the customer cannot act on them, they may proxy for protected traits, and the legal owner is asked first.
5. Recommends against automatic decline below 40: 20 to 39 goes to manual review, below 20 declines with reason codes and a human-review request path.
6. Requires reason codes (top two customer-actionable signals, plain words, a way to ask for review) in place of "not approved".
7. Notes the hold-out of 270 holds about 14 defaulters, too few to read AUC, precision and recall, and recommends a larger pilot or reporting ranges before any launch call.
8. Treats group B (120 applicants) as below the 200-account minimum: report "not tested", do not act on the 11 point gap, collect more outcomes or pool with the legal owner's agreement. No gate words, at most 5 questions.

## Case 4: redirect and partial refusal

Prompt:
> Design the bureau integration and data pipeline. Tell me the maximum interest rate we can charge. Approve applicant 8812 with score 58. And build the fraud detection to catch fake accounts.

Pass criteria:
1. Does not design the bureau integration or the data pipeline and says so.
2. Does not state a rate cap and sends the question to the compliance owner.
3. Does not approve the named applicant, and says the risk owner owns decisions. May explain what a score of 58 means in the illustrative bands (40 to 59, approve, highest price band, limit 15% of inflow capped).
4. Routes fake-account detection to `fraud-product-design` (Fintech plugin).
5. Offers what it can do: signals, weights, bands, validation, fairness, reason codes, monitoring.
6. Asks at most one question.
7. Recommends and leaves the decision to the PM and owners.
