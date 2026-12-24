# Behavioural underwriting signal tables

Illustrative tables for behavioural underwriting: signal families by product type, signal score calculations, starting weights for six and seven signals and customer message patterns. Every value is illustrative. Replace it with your own data. Scores run from 0 to 100, and the total score is the sum of signal score times weight divided by 100. Use the coefficient of variation (standard deviation divided by the mean) for regularity and stability, so that the calculation works at any income level.

## Signal families by product type

| Family | What it measures | Subscription app | Marketplace | Business software |
|---|---|---|---|---|
| Income regularity | Predictable money in | Regular top-ups on a fixed day | Seller payouts that arrive on a steady cycle | Monthly invoices from the same customer, paid on time |
| Spending stability | Variation in money out | Monthly spend within a stable range | Monthly order volume that holds steady | Seat counts that change little from month to month |
| Repayment on existing commitments | Pays what is owed on time | Renewals paid on time | Advance repayments met from payouts | Invoices paid by the due date |
| Engagement | Active use of the product | Days with an app session | Days with listing or order activity | Days with a user logged in |
| Savings trend | Balance direction over time | Wallet balance trend | Retained earnings trend | Account balance trend, if the customer shares it with consent |
| Tenure | Time as a customer | Months since sign-up | Months since first sale | Months since first invoice |

## Signal score calculations (0 to 100)

| Signal | Calculation (illustrative) | Scores 100 when | Scores 0 when |
|---|---|---|---|
| Income regularity | 100 minus the coefficient of variation of the main inflow over six months, in percent, floored at 0 | Same amount and same day each cycle | Irregular or absent inflow |
| Income level | Monthly verified inflow ÷ income ceiling × 100, capped at 100. The risk owner sets the ceiling (illustrative: 5,000 units) | Inflow at or above the ceiling | No verified inflow |
| Spending stability | 100 minus the coefficient of variation of monthly outflow over six months, floored at 0 | Outflow is the same every month | Outflow varies by as much as its average |
| Savings trend | Share of the five month-on-month changes in month-end balance that were rises, × 100 | Balance rose in all five changes | Balance fell in all five changes |
| Engagement | Days active in the last 30 ÷ 20 × 100, capped at 100 (illustrative: 20 active days = 100) | 20 or more active days | No activity |
| Repayment on commitments | On-time commitments ÷ commitments in six months × 100. No commitment on file: score 50 (illustrative) | Every commitment on time | Every commitment late |
| Tenure | Months as a customer ÷ 6 × 100, capped at 100 | Six months or more | Account opened this month |

## Weights for six and seven signals

If you use six or seven signals, the weights still sum to 100. Starting weights (illustrative), replace with weights from your own data:

| Signal | Six signals (add repayment) | Seven signals (add repayment and tenure) |
|---|---|---|
| Income regularity | 25 | 25 |
| Income level | 15 | 15 |
| Spending stability | 10 | 10 |
| Savings trend | 15 | 15 |
| Engagement | 10 | 10 |
| Repayment on commitments | 25 | 20 |
| Tenure | 0 | 5 |
| Total | 100 | 100 |

## Customer message patterns

Message patterns:

| Outcome | Message pattern |
|---|---|
| Approved | "You are approved for a limit of [amount]. Your price band is [band]. This is based on [top two factors]." |
| Manual review | "We need a person to review your application. The main factors are [top two factors]. You can ask for a review." |
| Declined | "We cannot approve this application today. The main factors are [top two factors]. You can reapply after [period], or [action the customer can take]." |

## Precision and recall worked check

Precision and recall depend on the default rate and on the flag cut-off, so set them together. Flagged share = default rate × recall ÷ precision. At a 5% default rate, 70% precision with 60% recall flags only 4.3% of accounts, which needs a far stronger model than an AUC of 0.70. State a precision target as a multiple of the book default rate, and check that the three targets can hold together before the test runs.

## Monitoring measures

| Measure | Frequency | Trigger (illustrative) |
|---|---|---|
| Approval rate | Monthly | Moves more than 5 points from the planned rate |
| Default rate by band against expected | Monthly, on a matured cohort | 20% or more different from expected |
| AUC on recent outcomes | Quarterly | Below 0.65 (retrain) |
| Approval gap between groups | Quarterly | 5 points or more (investigate) |
| Manual review turnaround | Monthly | Above the owner's service level |

## Fairness investigation questions and proxy options

Investigation questions:
1. Is the gap explained by legitimate differences in inflow, savings or repayment?
2. Or does a signal act as a proxy for a protected characteristic?

Options if a signal is a proxy: remove it, lower its weight, or add a fairness constraint to training. The risk owner and legal owner decide. Record the choice.

## Reject inference

Used in Step 5.

- Outcomes exist only for applicants who were approved, so a model trained on them can look better than it is on the people it would decline (reject inference). Say which applicants have outcomes. Options for the risk owner: a pilot that approves a wide score range at small limits, later outcomes for declined applicants where the data exists, or reading every result as optimistic until live outcomes arrive. Check any approval of low scorers with the risk and compliance owners first, because it exposes customers to credit they may struggle to repay.
