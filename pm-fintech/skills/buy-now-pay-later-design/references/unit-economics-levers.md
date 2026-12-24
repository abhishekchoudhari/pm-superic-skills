# BNPL unit economics levers

Worked tables for the four levers that move unit margin per transaction in pay later design. Baseline inputs (illustrative, replace with your own): merchant fee 5% of order value; late fee 200 per defaulted order; loss on default 60% of the order value not recovered; fixed cost per transaction 235 (200 operating plus 35 payment processing). Margin = (merchant fee times order value) + (late fee times default rate) minus (loss times default rate times order value) minus fixed cost per transaction. Baseline: order value 10,000, default rate 6%, unit margin minus 83. Step numbers in this file refer to the steps of the parent skill.

## Levers 1 to 4: how to move the unit margin

Lever 1: reduce the default rate. Same order value and fee as the baseline.

| Default rate (illustrative) | Total revenue | Default loss | Total cost | Unit margin |
|---|---|---|---|---|
| 6% (baseline) | 512 | 360 | 595 | minus 83 |
| 5% | 510 | 300 | 535 | minus 25 |
| 4% | 508 | 240 | 475 | 33 |
| 3% | 506 | 180 | 415 | 91 |

At these inputs the break-even default rate is about 4.6% (illustrative). Reducing defaults is the largest single lever, and the margin turns positive between 5% and 4%. A default rate that has to fall that far is a target, not a forecast, so test it in a pilot before the plan relies on it.

Lever 2: move up in order value. Each band uses its own illustrative default rate and the same fee, late fee and fixed cost.

| Order value | Merchant fee | Default rate (illustrative) | Total revenue | Default loss | Unit margin |
|---|---|---|---|---|---|
| 5,000 | 250 | 7% | 264 | 210 | minus 181 |
| 15,000 | 750 | 5.5% | 761 | 495 | 31 |
| 30,000 | 1,500 | 4.5% | 1,509 | 810 | 464 |
| 50,000 | 2,500 | 4% | 2,508 | 1,200 | 1,073 |

Higher order value spreads the fixed cost, so the margin rises: the 5,000 band loses money and the bands from 15,000 up do not at these inputs. The fixed cost of 235 per transaction is held flat here, which may not hold at high order values, and larger orders may default at higher rates than shown. Replace both with your own figures.

Lever 3: pay later as customer acquisition. The margin of a single order is the acquisition cost of a customer. Recommend tracking the customer through to a credit relationship. Payback depends on four things: the share of pay later customers who take a credit line, how much of the line they draw, the margin on what they draw, and the credit loss on it. Example (illustrative): pay later customers lose 500 each in total. 10% of them take a credit line of 100,000 and draw 25% of it (25,000). The line earns a 12% net interest margin on the drawn balance (3,000 a year) and loses 4% of it to default (1,000 a year), so a converting customer nets 2,000 a year. Across all pay later customers that is 10% × 2,000 = 200 a year, or about 16.7 a month, so the 500 is recovered in about 30 months, or 2.5 years. Customers who do not convert never repay it. The frame holds only if the conversion happens, so measure the conversion, the draw and the loss by cohort, and show the payback as a range, not a promise. Offer a line only to customers who pass an affordability check on the larger exposure, and not to those who are stretching to meet pay later instalments.

Conversion funnel (illustrative milestones; replace with your own rates):

| Cohort milestone | Share of pay later customers (illustrative) | Action |
|---|---|---|
| 3 successful repayments | Not yet measured (illustrative target: set from the pilot) | Show a credit line pre-approval in the app, for customers who pass affordability |
| 6 months of use with no lates | 70 to 75% | Raise the pay later limit and offer an instalment loan |
| 12 months with 8 or more transactions | 40 to 50% | Offer a priority credit line at a lower rate |

If you do not measure the conversion from pay later to a credit line each month, pay later runs as a loss leader with no conversion engine.

Lever 4: the merchant fee that breaks even at a given default rate. Solve for the fee that makes the unit margin zero:

fee needed = (fixed cost + default rate × (loss × order value minus late fee)) ÷ order value

Use it to see which input must move. If the fee needed is above what the merchant will pay, a lower default rate or a higher order value has to close the gap. Illustrative: at an order value of 10,000, a 60% loss, a 200 late fee and a fixed cost of 235, a 6% default rate needs a merchant fee of about 5.8%.

## Baseline table

| Line | Value |
|---|---|
| Merchant fee revenue (5% of 10,000) | 500 |
| Late fee revenue (6% times 200) | 12 |
| Total revenue | 512 |
| Default loss (6% times 60% times 10,000) | 360 |
| Operating cost and payment processing | 235 |
| Total cost | 595 |
| **Unit margin** | **minus 83** |
