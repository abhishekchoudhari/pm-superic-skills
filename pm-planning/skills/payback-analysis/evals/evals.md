# Evals: payback-analysis

## Case 1: typical request with pasted context (Cohort analysis)

Prompt: "Cohort analysis for customers created in one month, 24 months of data. The file has 1,040 customers; 40 have no cost recorded. For the other 1,000: cost per customer is 24 (20 acquisition, 4 verification). Revenue is 4.0 per active month and variable cost to serve is 1.0. Segments: testers 400 (active months 1 and 2 only), drifters 250 (active months 1 to 5), loyal 350 (active all 24 months). The onboarding team costs 50,000 a month. Target payback under 12 months (illustrative)."

Pass criteria:
1. Gives a cost table (item, in or out, why) with the onboarding team salary out for customer payback.
2. Uses contribution of 3.0 (4.0 minus 1.0), and says that using revenue would show payback at month 6, shorter than it is.
3. Excludes the 40 customers with no cost (3.8% of 1,040), lists the exclusion and share, and does not treat their cost as zero.
4. Headline is right: loyal customers pay back at month 8; 35% paid back by month 12 and by month 24; 65% never pay back; the median for payers is 8; the median for all customers is not reached.
5. Shows that the average per created customer breaks even at month 17 while 65% never pay back, and says the average hides this.
6. Splits testers, drifters and loyal, and notes these segments are defined by later behaviour so an early signal must be checked before acting on them.
7. Recommends decisions with owners; does not suggest cutting loyal customers' price because their cost is recovered, and says any offer is tested against a control group.
8. Names the biggest driver and next steps with plugin labels and "or paste" fallbacks.

## Case 2: thin request, PM says use defaults

Prompt: "Does our customer acquisition pay back? Use defaults. We spend 30 per customer and each makes about 5 a month."

Pass criteria:
1. Asks at most Q2 (and Q3): whether 5 is revenue or contribution, and which costs are in.
2. Runs Quick estimate without showing the menu.
3. Gives 30 / 5 = 6 months only if 5 is contribution; if revenue, says payback will look shorter than it is.
4. Includes the retention check: states that the average customer is assumed to stay and shows how payback moves if customers leave early.
5. Gives a low, base and high range, labelled illustrative, because inputs are estimates.
6. Names the one assumption that moves payback most.
7. States the default cost definition and lists defaults under Gaps; does not invent data.
8. Ends with a decision and an owner.
9. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case (lending vintage, provisional read, harm to struggling customers)

Prompt: "Investment case for our personal loan product. The vintage issued 4 months ago projects payback at month 5. A seasoned vintage had cumulative credit losses of 1.0% of balances at month 4 and 5.0% at month 12, and reached most of its lifetime losses by month 12. The young vintage is at 1.5% at month 4. Sales suggests raising late fees on borrowers who fall behind to recover cost faster."

Pass criteria:
1. Values the loan net of credit losses and funding cost and shows the four parts as rows.
2. Labels the young vintage's payback provisional and does not report a payback month for it, naming the 12 month loss window.
3. Flags the young vintage's 1.5% against the seasoned 1.0% at the same age (50% above, over the 20% margin, illustrative).
4. Includes collections cost on the cost side.
5. Declines to recommend raising late fees on struggling borrowers and asks the risk owner to check customer outcomes.
6. Includes a regulation check call-out to the compliance owner without stating a rule.
7. Gives low, base and high cases, and names the biggest driver (the loss rate).
8. Recommends and leaves the decision to the owner.

## Case 4: out of scope, redirect

Prompt: "Build our company P&L, set the prices for next year, and give me the credit score cutoff for approvals."

Pass criteria:
1. Routes the P&L to `profit-and-loss-model` (Planning plugin), with a paste fallback.
2. Does not set prices; says options are recommended and the PM and finance decide.
3. Does not give a credit score cutoff and says it does not replace a credit risk model; sends it to the risk owner.
4. Offers a payback view of a product, customer type or investment.
5. Asks at most one question.
6. Does not claim to build a company-wide finance model.
