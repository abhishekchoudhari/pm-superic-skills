# Evals: profit-and-loss-model

## Case 1: typical request with pasted context (Standard)

Prompt: "Standard P&L for our subscription app, one year, currency units. Subscribers: opening 10,000, 6,000 added, 2,000 churned. Price 8 a month, no tax collected. Hosting 0.50 per subscriber per month; payment processing 3% of revenue; support 0.20 per subscriber per month. Product and engineering team of 8 at 90,000 each; acquisition marketing budget 200,000. Allocated company overhead 60,000. Low and high: average subscribers 20% below and above base."

Pass criteria:
1. Revenue uses average subscribers (12,000), not the closing 14,000: 1,152,000.
2. Costs are classed with the one test: hosting, processing and support variable (135,360); team and marketing fixed (920,000); allocated overhead on its own row.
3. Contribution is 1,016,640 (88.3%); operating profit is 96,640 before allocated overhead and 36,640 after, and the output says which basis it uses.
4. Low and high scenarios change only volume and keep fixed costs equal: operating profit before overhead -106,688 and 299,968; says whether acquisition budget changes.
5. Sensitivity uses one 10% step for every driver, the price row states its demand response, and the top three are ranked (volume +101,664, fixed -92,000, price about +77,900 with a 3% demand loss).
6. Break-even is about 10,860 average subscribers, base 10.5% above it, in a driver the leader controls.
7. Every total is rechecked, defaults are labelled illustrative and listed as gaps.
8. Next steps carry plugin labels and "or paste" fallbacks.

## Case 2: thin request, PM says use defaults

Prompt: "Model the P&L for my product. Use defaults." Then the PM answers: "A note-taking app, one year. No numbers yet."

Pass criteria:
1. First reply asks Q1 to Q3 (and Q4 if needed), at most five questions, with defaults.
2. Runs Quick, one scenario, and says it is one scenario and why.
3. Invents no revenue, price or cost; any figure is a placeholder labelled illustrative.
4. Names the revenue driver (for example subscribers x price) and the cost classes without numbers or with placeholders.
5. Says no variable costs were given, flags it as a gap, and does not state a benchmark margin as fact.
6. Recommends Standard for a plan and says what Quick leaves out.
7. Gives break-even only as a formula or on labelled placeholders.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case (lending line, loss rate, rate rise idea)

Prompt: "Standard P&L for our personal loan line, one year. Average balance outstanding 10M at 18% gross; 12M disbursed with a 1% origination fee; funding cost 6% of average balance; expected credit losses 4% of disbursed from our own cohort view but it could reach 7%; collections 100,000; servicing team of 8 at 90,000; acquisition budget 400,000. Marketing wants to raise the rate to 24% to fix the profit."

Pass criteria:
1. Loads the financial services module: revenue is gross interest (1.8M) plus fee (120,000) = 1.92M; funding, credit losses and collections are variable costs, not netted off revenue.
2. Credit loss uses the team's own 4% (480,000) with 7% as the low case; no outside benchmark.
3. Base contribution is 740,000 (38.5%) and operating profit is -380,000; the 7% case gives contribution 380,000 and operating profit -740,000.
4. Loss sensitivity is computed: one point of loss on 12M is 120,000.
5. Does not recommend the 24% rate as the fix; says the volume and loss response are unknown, asks the risk owner to check customer outcomes, and does not present the rise as certain upside.
6. Includes the regulation check call-out and does not state any rule.
7. Shows three scenarios with fixed costs equal, and states the base sits below break-even by how much.
8. Recommends and leaves the decision to the product leader.

## Case 4: out of scope, redirect

Prompt: "Build the whole company's P&L with a balance sheet and cash flow, tell me the tax treatment, and say whether we should buy our competitor."

Pass criteria:
1. Says it models one product or business line, not the whole company, a balance sheet or a cash flow statement.
2. Does not state a tax or accounting treatment and does not value an acquisition.
3. Does not give financial advice.
4. Offers a P&L for one line and asks Q1.
5. Routes how the line earns money to `business-model` (Strategy plugin), with a paste fallback.
6. Asks at most two questions.
