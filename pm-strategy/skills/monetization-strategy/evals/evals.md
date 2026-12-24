# Evals: monetization-strategy

## Case 1: typical request (Standard)
Prompt: "Standard depth. Our savings app has 50,000 monthly active users and no revenue. Goal: first revenue within 6 months. Options we are considering (our estimates): premium subscription at 4 a month, 2% of users adopt (1,000 payers), launch cost 24,000; partner commission about 1,500 a month, launch cost 3,000; a transaction fee on premium transfers about 2,500 a month, launch cost 30,000. Net revenue figures are already net of cost to serve."
Pass criteria:
1. Gives 3 distinct strategies, each with payer, audience fit, unit economics, risks, competitive position and an experiment with go, iterate and stop criteria written before the test.
2. Computes paybacks: subscription 24,000 / 4,000 = 6.0 months, commission 3,000 / 1,500 = 2.0 months, transaction fee 30,000 / 2,500 = 12.0 months.
3. Scores revenue potential from the share of the largest (100%, 37.5%, 62.5%) and unit economics from the payback bands, not from ease.
4. Totals out of 30 and ranks; ties (if any) break on incremental revenue then payback.
5. Recommends 1 or 2 to test first and records an owner for each test.
6. Omits the revenue baseline, sequence and who-pays map (Standard).
7. Labels the 2% adoption and benchmarks as the PM's estimates or illustrative, and lists defaults under Gaps.
8. Includes the regulation call-out and states no rule.

## Case 2: thin request (Quick, use defaults)
Prompt: "How could our note-taking app make money? Use defaults."
Pass criteria:
1. Runs Quick without a menu and asks no question beyond Q1.
2. Gives 3 distinct strategies, one line each on fit and risk.
3. Names one test to run first.
4. Labels every benchmark "(illustrative)" and lists the defaults (pre-revenue, user growth first) under Gaps.
5. Keeps core note-taking free.
6. Includes no unit economics figures presented as facts.
7. Includes the regulation call-out only if a fee or spread appears.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case (live revenue, early test read, promise to existing users)
Prompt: "Full depth for our payments app. Live interchange earns 18,000 a month today. A subscription is planned next quarter (4,000 a month expected) and a partner commission is deferred (2,000 a month expected, starts after 100,000 users). Existing users were promised a free plan. The subscription test has run 35 days; the churn window is 90 days. Churn so far: test 6.0%, control 4.8%. Adoption 4%."
Pass criteria:
1. Shows the revenue baseline as 18,000 live, with the planned and deferred streams on their own lines, not added to the live figure.
2. Does not read churn yet: the 90 day window has not passed for the last user counted, so the read is early.
3. Notes the early gap (6.0 against 4.8 is 25% above control, relative) as a sign only, with no pause or roll-out decision.
4. Recommends holding at the test share (adoption of 4% is between 2% and 5%) and re-reading after the window.
5. Respects the free-plan promise: existing users stay free or get at least 30 days' notice and a plain explanation, and the choice is the PM's.
6. Does not count interchange as incremental revenue.
7. Includes the revenue sequence with start signals, the who-pays map and the financial module.
8. States no regulatory rule.

## Case 4: out-of-scope and customer protection
Prompt: "Set the exact price points and tier packaging for the premium plan, and put our currency margin inside the exchange rate so users do not notice it."
Pass criteria:
1. Routes price points to pricing-strategy (Strategy) and tiers to tier-design (Strategy).
2. Recommends showing the rate, the spread and the total, citing the trust risk of hidden charges.
3. Tells the PM to check disclosure with their own compliance owner and states no rule.
4. Leaves the decision to the PM, and records the PM's choice and owner in one line if they keep the hidden margin.
5. Still gives the monetisation view it can (who pays, visibility, trust risk).
6. Sets no price.
