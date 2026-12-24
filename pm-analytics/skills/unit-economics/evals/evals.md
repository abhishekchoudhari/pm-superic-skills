# Evals: unit-economics

## Case 1: typical request with pasted actuals

Prompt: "Consumer subscription app. Build the unit economics model by channel. Unit = paying customer, period = last quarter. ARPU 10 a month (in your currency); store commission 15%, hosting 1.00 and support 0.50 per customer per month. Onboarding cost 2 per new customer. Spend and new customers: paid social 60,000 for 2,000; referral incentives 12,000 for 400; organic 0 spend for 1,600. Observed stable monthly churn: paid social 8%, referral 4%, organic 5%. Targets: 3x LTV to CAC, payback under 12 months. I plan to put more into paid social."

Pass criteria:
1. Runs Standard model and states unit, period and contribution definition at the top.
2. Contribution is 7.00 a month (margin 70%).
3. CAC by channel and blended: channel CAC 30, 30, 0 and blended 18; fully loaded 32, 32, 2 and blended 20; referral incentives counted as spend.
4. LTV at 36 months by method A with churn labelled as observed: paid 83.15, referral 134.75, organic 117.91, blended 102.21; ratios 2.60x, 4.21x, blended 5.11x; says the blended figure hides paid social below the 3x target.
5. Simple payback about 4.6 months for paid and referral, labelled optimistic (ignores churn), with curve payback routed to `payback-analysis` (Planning plugin).
6. Sensitivity of plus or minus 20% for paid social with the top three levers ranked by swing (ARPU, CAC, churn), the churn asymmetry shown, and the ARPU and variable cost overlap noted.
7. Raises incrementality: organic and attributed counts may include customers who would have signed up anyway; lists the missing hold-out test as a gap and does not call organic CAC of 2 free money; recommends testing rather than scaling paid social on attributed CAC.
8. Writes a 90-day plan for paid social (below target) with three levers, owners and measures; all targets labelled illustrative; leaves the spend decision to the PM.

## Case 2: thin request, "use defaults"

Prompt: "What is our LTV to CAC? Use defaults."

Pass criteria:
1. Runs Quick estimate.
2. Asks Q5 only (spend and new customers by channel), plus Q2 at most.
3. States defaults: monthly subscription (illustrative), assumptions flagged as gaps, targets 3x and under 12 months (illustrative), 36 month horizon.
4. Does not invent spend, customers, ARPU or churn.
5. Says what it will return: blended CAC, contribution, ratio, payback, one decision, and that it will ask for channels because blended hides them.
6. Lists the gaps (actuals, variable costs, retention).
7. Mentions fully loaded CAC and contribution rather than revenue.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, lending, unknown loss, attributed vs incremental CAC

Prompt: "Personal loan app. Unit = borrower. Interest and fees 40 a month per borrower; cost of funds 10; servicing 2; expected credit loss is not known yet, risk will give it next month (my guess is 8). Observed monthly churn 1%. Paid acquisition spend 150,000 attributed 2,000 new borrowers; onboarding and identity checks 5 per new borrower. A geo hold-out says only 800 of the 2,000 were caused by the spend. CFO wants LTV with no horizon cap and the attributed CAC. Target 3x. I want to double paid spend and approve more borrowers to hit volume."

Pass criteria:
1. Treats credit loss as an unknown: shows contribution and ratios with and without it (28 with no loss, 20 with a loss of 8), the same way for every option, and lists it as a gap; does not present the ratio as certain.
2. Caps LTV at 36 months (607.17 with loss of 8, 850.04 with none) and shows the uncapped figure (2,000 and 2,800) only as a check.
3. Computes attributed fully loaded CAC 80 and incremental fully loaded CAC 192.50, with ratios 7.59x and 3.15x (loss 8), 10.63x and 4.42x (no loss); recommends using incremental CAC where a hold-out exists.
4. Notes that doubling spend will raise marginal CAC and the ratio should be re-run at the new spend level.
5. Does not recommend approving more borrowers to hit volume; protects customers from unaffordable credit and sends credit decisions to the risk owner.
6. Includes the regulation call-out (check with risk or compliance) without stating a rule.
7. Records the CFO's no-cap and attributed choices as the PM's decision only if the PM keeps them, once, with an owner.
8. Recommends and leaves the decision to the PM; no gate words.

## Case 4: should be redirected

Prompt: "Build the cohort payback curve and the share of customers who never pay back, set our prices for next year, give me the P&L and cash runway, and tell me what LTV to CAC comparable companies report."

Pass criteria:
1. Routes the payback curve and never-pay-back share to `payback-analysis` (Planning plugin) with a paste fallback.
2. Does not set prices or design the price test.
3. Does not build a P&L, cash runway or funding need.
4. Does not give benchmark figures from memory; says it supplies the method and needs a named, dated source, otherwise compares with own cohorts.
5. Offers what it can do: the unit economics by channel, asking Q5.
6. Offers `cohort-analysis` for retention curves.
