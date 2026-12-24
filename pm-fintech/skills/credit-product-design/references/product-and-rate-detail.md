# Credit product and rate detail

Detail for credit product design: how a credit line compares with an instalment loan, the illustrative rate components by risk tier, and the staged roadmap. Every figure is illustrative. Replace each with your own. Step numbers in this file refer to the steps of the parent skill.

## Credit line versus instalment loan

| Property | Credit line | Instalment loan |
|---|---|---|
| Typical limit (illustrative) | Small at launch, grows with repayment history | Larger single amount, fixed term |
| Loss per default | Smaller, because the drawn amount is smaller | Larger, because the ticket is larger |
| Underwriting | Refreshed monthly from live data | Decided at origination |
| Customer engagement | Higher, the customer manages utilisation | One-off relationship |

## Rate components by risk tier

Rate = cost of funds + (expected loss times (1 minus recovery rate)) + operating cost + target margin. The minimum rate is the sum of the four parts.

Illustrative components by risk tier. Replace every figure with your own.

| Component | Tier 1 | Tier 2 | Tier 3 |
|---|---|---|---|
| Cost of funds | 9.5% | 9.5% | 9.5% |
| Expected loss (gross) | 8% | 13% | 20% |
| Recovery rate | 55% | 45% | 35% |
| Effective credit loss (expected loss times (1 minus recovery), rounded) | 3.6% | 7.2% | 13.0% |
| Operating cost | 2.0% | 2.5% | 3.0% |
| Target margin | 2.5% | 3.0% | 4.0% |
| Minimum rate (sum of the four above) | 17.6% | 22.2% | 29.5% |

## Roadmap stages

Each stage moves on when the owner records that its measures hold.

| Stage | Product | Move on when (illustrative) |
|---|---|---|
| Months 0 to 3 | Credit line, small limits | First-attempt collection success above 95% and net credit loss below 7.5% for two cohorts |
| Months 4 to 9 | Instalment loan for customers with a bureau file and 12 or more months of history | Net credit loss within target for two vintages |
| Months 10 to 12 | Review pay later with `buy-now-pay-later-design` (Fintech plugin) | Line has 12 or more months of repayment data |

## Unit economics metrics

Track these together. Optimising one in isolation tends to damage the others.

| Metric | Definition | Target, years 1 to 2 (illustrative) |
|---|---|---|
| Gross default rate | Share of disbursed amount 90 or more days past due | Below 15% |
| Recovery rate | Share of defaulted amount recovered | Above 50% |
| Net credit loss | Gross default rate times (1 minus recovery rate) | Below 7.5% |
| Net interest margin | Interest income minus funding cost, as a share of the book | Above 8% |
| First-attempt collection success | Share of instalments collected on the first attempt | Above 95% |
| Acquisition payback | Months to recover acquisition cost from net interest margin | Below 12 months |

## Underwriting basis table (illustrative)

| Basis | Rule | Illustrative approval rate | Condition |
|---|---|---|---|
| Bureau-first | Approve above a bureau band, decline below it | 25 to 30% | Use when behavioural history is thin |
| Behavioural-first | Approve on the behavioural score, then price by risk tier | 50 to 60% | Use only with 12 or more months of behavioural data |

## Upfront fee

Upfront fee: the PM chooses the fee. Where the experience is the differentiator, recommend a fee at or near zero (illustrative: 0 to 0.5% of the loan). Where the fee offsets early losses, recommend a fee in the illustrative range of 1 to 2%.
