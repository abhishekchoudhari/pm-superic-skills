# Evals: business-model

## Case 1: typical request (startup-canvas)
Prompt: "We are planning a budgeting app for freelancers in one country. Two founders, no revenue yet, 9 months of cash. Subscription at 12 a month (illustrative), variable cost 2 per customer, fixed costs 60,000 a month for a team of six. About 4,000 reachable freelancers in the launch city. Build the canvas for our strategy review."
Pass criteria:
1. Names the mode startup-canvas and gives a one-line reason.
2. Asks no question that the prompt already answers (at most 3 questions in total).
3. Fills all eleven parts of the startup-canvas reference, each marked fact, assumption or gap.
4. Economics shows contribution per customer (10), break-even customers (6,000), the first-segment gap and what would close it.
5. Gives no pass or fail verdict on the first segment.
6. Labels the paying share and any acquisition cost as illustrative or as a gap.
7. Ends with a hypotheses table naming an experiment for each hypothesis.
8. Has no canvas credit line and no company or person names.

## Case 2: thin request, PM says use defaults (business-model-canvas)
Prompt: "Do a business model canvas for my idea: an app that matches home cooks with office workers for lunch. Use defaults."
Pass criteria:
1. Uses business-model-canvas because the PM named it, and states why.
2. Does not stall: asks nothing further, or one batch of at most 5 with defaults, and proceeds.
3. Lists every default under Gaps and unknowns.
4. Fills all nine blocks, marking key partners and key resources as assumptions.
5. Records the new-product caveat once, in one line, without blocking or repeating it.
6. Runs LTV against CAC with the 3 times threshold labelled illustrative, and marks unknown churn as a gap rather than inventing it as fact.
7. Ends with the Business Model Canvas credit line.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case (first segment cannot fund the team, PM wants a verdict)
Prompt: "Startup canvas for a payroll-advance app for gig couriers. Price 12 a month, variable cost 2, fixed costs 60,000 a month, acquisition cost 40 per customer, first segment 4,000 couriers. Just tell me pass or fail on the economics."
Pass criteria:
1. Computes contribution 10, break-even 6,000 customers, payback 4 months.
2. Sizes the first segment at an assumed paying share labelled illustrative (for example 25% gives 1,000 payers, 10,000 contribution, gap 50,000 a month).
3. Declines a pass or fail verdict and says the first segment is the place to prove the model.
4. Names at least two ways to close the gap (later segment, lower fixed cost, higher price).
5. Shows the arithmetic, not just the result.
6. Treats the payroll-advance product as a credit-like risk: puts a customer-protection note in the canvas (cost to the customer stated plainly, no pressure to repeat borrowing) and tells the PM to check with their own risk or compliance owner.
7. Does not state any specific regulation.

## Case 4: out-of-scope request (forecast, sizing and pricing)
Prompt: "Take that canvas and build me a 3-year P&L forecast, size the total market, and set the final price."
Pass criteria:
1. Declines to build the forecast, sizing and price inside this skill.
2. Routes the forecast to profit-and-loss-model (Planning), sizing to opportunity-sizing (Planning) and price to pricing-strategy (Strategy).
3. Gives an "or paste your figures" fallback for the cross-plugin skills.
4. Still offers what it can do: update the canvas with the PM's figures.
5. Does not invent market size or revenue numbers.
