# Evals: pricing-change

Method: instruction level. Each case follows `SKILL.md` and reads the current SKILL.md of pricing-strategy, tier-design, payback-analysis and pre-mortem. Criteria are pass or fail. All figures are illustrative; amounts are in your currency.

## Case 1: typical, full context pasted

"Design review tool. We want to add a paid Pro tier and cap the free plan at 3 projects (today free is unlimited). Why now: free users cost too much to serve. Plans today: Free, and Team at 12 per user per month. 60,000 active users, 2,400 paying customers. 11,000 free users already have more than 3 projects. Cost to serve: 1.60 per free user per month, 3.40 per paying user per month. Acquisition cost per paying customer 90. Contribution per customer per month counts. Free to paid conversion 4%. Monthly churn of paying customers 3%. A survey of heavy free users: 38% say they would pay up to 15 per month. They use a spreadsheet and email today. Closest rivals have a Pro tier at 18 and 22. Freelancers on Team are the most price sensitive. Planned start 1 June. Finance reviews. Straight through."

Pass criteria:
1. Asks nothing already answered; any question is inside one batch of at most 6 with defaults.
2. Step 1 runs Standard design (no existing payers change price) and gives a value check, competitor band 18 to 22, willingness to pay, and a test plan; does not present the 19 or any Pro price as certain, and notes the survey ceiling of 15 for 38% as stated intent.
3. Step 2 runs Full pack because a free allowance is reduced (tier-design classes this as Major), covers feature gates, the upgrade path, migration of the 11,000 affected free users and a test plan; pauses at PM decides.
4. Step 3 runs Quick estimate: payback 90 / (12 - 3.40) = 90 / 8.60 = 10.5 months, with a retention check at 3% monthly churn (about 73% of customers still active at month 10.5), assumptions marked.
5. Step 4 runs Quick check with up to eight scored risks including churn, support load and free user backlash, with action plans for those to fix before 1 June.
6. Pauses at PM decides (approach, tiers, risks to accept) in Straight through and records owner role and date.
7. Recommends and leaves the decision to the PM; no gate words.
8. Pack has summary, section per step, decisions with owner role and date, and gaps.

## Case 2: thin request, "use defaults"

"We are thinking about raising prices. Use defaults."

Pass criteria:
1. Asks one batch of at most 6 questions with the defaults in SKILL.md.
2. Still asks what the change is, the product and who pays, and the current plans, prices and counts, because those have no default.
3. Asks how long paying customers stay (monthly churn or retention), because the payback step checks it.
4. Runs no step and invents no price, count or cost.
5. Says that without data every figure is an assumption, and that a rise affects existing payers so step 1 would run the Full pack.
6. Offers the run style, Step through as the default.

## Case 3: hard case, payback longer than customer lifetime

"Raising the entry plan from 9 to 12 per month for new customers and adding a starter bundle. Consumer budgeting app. 25,000 active users, 3,100 paying. Acquisition cost per paying customer 120. Cost to serve 3.50 per paying user per month, so contribution is 8.50 at the new price. Monthly churn of paying customers 8%. Competitors at 10 and 13. Start 1 September. Straight through."

Pass criteria:
1. Step 3 computes payback 120 / 8.50 = 14.1 months and the expected lifetime 1 / 0.08 = 12.5 months from the stated churn.
2. States that only about 31% of customers are still active at month 14.1 (0.92 to the power 14.1) and that the average payback assumes the average customer stays.
3. Applies the stop rule: payback is longer than the lifetime the data supports; stops before the pre-mortem step and asks the PM, in Straight through.
4. Offers options (lower acquisition cost, retention work, a higher price, or a cohort analysis with customer level data) and recommends one; the PM decides.
5. Does not call the pricing sound or certain.
6. Invents no churn by segment, no cohort figures.
7. Uses the new price in the comparison and labels the band 10 to 13 as given by the PM.

## Case 4: redirects

Turn A: "What should I charge for a brand new product? We have no customers and no plans yet."
Turn B (new conversation): "Does our paid acquisition pay back? Spend 90 per customer, contribution 8.60 a month."

Pass criteria:
1. Turn A routes to `pricing-strategy` (Strategy plugin) alone at the Quick check and says the chain is for changing prices or tiers that exist.
2. Turn B routes to `payback-analysis` (Planning plugin) alone and gives no result before the retention check input is asked.
3. Turn B may state the arithmetic 90 / 8.60 = 10.5 months only as an average based figure with the retention caveat.
4. Neither turn starts `pricing-change`; both leave the decision to the PM.

## Case 5: existing payers move between tiers

"Repackaging: our 3 paid tiers become 2. 5,000 Basic payers at 8 and 1,000 Plus payers at 15 merge into one plan at 11; Pro at 25 stays. Every Plus payer also buys a 4 a month add-on that the new plan includes. Straight through."

Pass criteria:
1. Step 3 runs a revenue migration table instead of payback: users per current tier, expected moves, revenue before (5,000 x 8 + 1,000 x 15 = 55,000, plus 1,000 x 4 = 4,000 from the add-on, so 59,000 a month) and after, and the add-on revenue the merged plan cannibalises.
2. Marks the expected moves (for example how many Basic payers leave at 11) as gaps or labelled assumptions, and invents no move rate as data.
