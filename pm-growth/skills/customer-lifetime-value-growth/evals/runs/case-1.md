# Run: case 1 (customer-lifetime-value-growth, Standard brief)

Questions: Q2, Q4, Q5 answered by context.

## Diagnosis
| Dimension | This quarter | Baseline | Change | Status |
|---|---|---|---|---|
| Revenue per user | 8.30 | 8.40 six months ago | -1.2% | Flat, within band |
| Depth of use | 2.4 orders | 2.7 | -11.1% | Past the 10% signal. Weakest |
| Breadth | 12% | 12% | 0 | Flat |
| Lifespan | 5.0% churn | 5.0% | 0 | Flat. Expected life 1 / 0.05 = 20 months |
Top tier churn 3.5%, below the 5% alert.

## Revenue per user
Pass 0.30 x 1 x 6.00 = 1.80. Commission 1.00 x 2.4 x 2.50 = 6.00. Partner fees 0.20 x 1 x 2.50 = 0.50. Total 8.30. Shares: 21.7%, 72.3%, 6.0%. Partner fees are above 5%, so not parked.

## Mix check
Shares 60/40 both months, organic 8.90 and paid 6.50 both months. Blend 0.6 x 8.90 + 0.4 x 6.50 = 7.94 both months. No mix shift. Depth fell inside the base, so it is a product signal.

## Levers (margin 55%, illustrative; life 20 months)
| Lever | Revenue per user | Net per month | Net LTV | Class | Days (illustrative) |
|---|---|---|---|---|---|
| 1. Reorder reminders, +0.2 orders (0.2 x 2.50) | +0.50 | +0.275 | +5.50 | Quick win | 60 to 120 |
| 2. Free pass trial, 30% to 33% (1,500 x 6.00 / 50,000) | +0.18 | +0.099 | +1.98 | Quick win | 45 to 75 |
Ordered by weakest dimension (depth), not by net LTV. Both from the PM's estimates, not yet measured.

## Tests
Reminders: 10% holdout with no reminders (illustrative); check selection, since heavy users may respond more; read orders at 30 days and net LTV at 90 days. Trial: 10% holdout with no offer; net LTV at 90 days at two-sided 5%. Credit only lift above holdout.

## Guardrails and target
Revenue per user month on month: alert at -5%, critical -10%. Top-tier churn 3.5% (alert 5%, critical 8%).
Baseline net 8.30 x 0.55 = 4.57. Plus 0.275 + 0.099 = 0.374 gives about 4.94 net per user per month at 12 months (4.565 + 0.374 = 4.939). Reminders land Q2, trial Q3. Unsized levers (rewards, cross-sell) are out of the target.
Gaps: 55% margin, 10% holdouts, 10% band, day ranges illustrative; both lifts are estimates.
> Privacy check: ask your privacy owner whether any lever uses personal data in a new way.
Decision owner: PM. You choose the order.
