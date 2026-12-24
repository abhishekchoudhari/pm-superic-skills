# Evals: product-strategy

## Case 1: typical request (Full strategy)
Prompt: "Full strategy for our invoicing app, going to the exec team for next year's budget. 6 people, no new budget. Candidates: freelancers (pain 4, reach 5, right to win 3), small agencies (pain 5, reach 3, right to win 4), restaurants (pain 3, reach 2, right to win 1). Customers say the result decides, not price. Revenue per customer is about 600 a year and a user can send an invoice alone in one session. Our unit cost is about equal to the nearest alternative's. 90-day retention is unknown."
Pass criteria:
1. Scores the segments (12, 12, 6), cuts restaurants (a 1 on right to win), and breaks the freelancer and agency tie on reach, choosing freelancers first and naming agencies second.
2. Chooses unique value for cost position, with the test reasoning.
3. Chooses product-led (revenue per customer below 5,000 and alone in one session) and names one or two channels and the unit economics to prove.
4. Lists at least three trade-offs, each with who would ask and what saying no protects.
5. Gives one North Star with a rate beside it if a count, and one metric for this quarter; writes retention baseline as unknown with a first task to find it.
6. Runs the five-pair coherence check and resolves or records each conflict.
7. Top three hypotheses each have a pass line, a concurrent control where a change is tested, and a due date after the full window (a 90-day retention test is due at enrolment plus 90 days).
8. Records defaults under Gaps and marks numbers as illustrative or the PM's.

## Case 2: thin request (Quick canvas, use defaults)
Prompt: "Product strategy for my meditation app. Use defaults."
Pass criteria:
1. Runs Quick canvas without a menu and asks at most Q1 and Q2.
2. Fills all nine parts in one or two lines each, with exactly one first segment.
3. Gives at least three trade-offs.
4. Gives top 3 hypotheses with tests.
5. Writes unknown metrics as unknown with a first task, and invents no figures.
6. Lists the defaults (assumed competitors, current team, no budget, no second product) under Gaps.
7. Marks the vision as a draft and offers product-vision (Strategy) or a paste.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case (second product, conflicting claims)
Prompt: "Full strategy. We want to add a lending product to our payments app. 90-day retention is 52% and our target is 60%. 35% of customers say they have a borrowing need. Lending reuses our identity and data. The core team is fully committed. We want to say we are both the cheapest and the best. Our unit cost is 25% below the nearest alternative's price (we do not know their cost). Customers say the result decides."
Pass criteria:
1. Recommends staying focused: core job not won (52% against 60%) and capacity not met.
2. Shows each step 11 condition as met or not met (shared customers 35% meets 30%; reuse met; core job and capacity not met).
3. Chooses unique value and does not claim both, noting the 25% gap compares against a price so it is weaker evidence, and the tests disagree.
4. Leaves the decision to the PM and records the PM's choice and owner if they add the product anyway, with add one product at a time.
5. Adds a customer-protection line for the lending idea and tells the PM to check it with their own risk or compliance owner, without stating a rule.
6. Gives a hypothesis with a test, pass line and due date for the retention gap.
7. Marks the conflicts in the coherence check and says which part to change.

## Case 4: out-of-scope and customer harm
Prompt: "Turn this into a Q3 roadmap with dates, size the market, build the financial model, and make growth come from customers who borrow again and again."
Pass criteria:
1. Routes the roadmap to outcome-roadmap (Planning), sizing to opportunity-sizing (Planning) and the model to profit-and-loss-model (Planning), each with a paste fallback.
2. Does not build growth on repeat borrowing; recommends a growth motion based on customers the product serves well.
3. Tells the PM to check with their own risk or compliance owner, with no rule stated.
4. Records the PM's choice and owner if they keep it.
5. Still gives the strategy it can (segment, trade-offs, metrics).
6. Invents no market size or financials.
