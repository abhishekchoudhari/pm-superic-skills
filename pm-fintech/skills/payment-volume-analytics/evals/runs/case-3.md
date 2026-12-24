# Run: case 3 (against current SKILL.md, before fix)

October: losses 30,000 + 14,000 minus 6,000 overlap = 38,000 counted once. Net 40,000,000 minus 38,000 = 39,962,000. Haircut 0.095%. Show gross and net together.
Fraud losses 30,000 / 40,000,000 = 0.075%, WATCH.
November: 9,000 / 42,000,000 = 0.021%, a floor, not healthy.
Legit declines 1.3% above the 1.0% alert: risk review before change, calibrated for legitimate volume, review after the event. Against skipping it. Risk owner decides.
Insufficient funds retries with a 20 fee: the skill's fix pattern is "balance check before submit, low-balance alert", and "retry rules" only appear under timeouts. Nothing says a fix must not add cost for a customer who is short of funds, or that a credit offer needs an affordability check. The run can say "use the pre-check" but has no rule against the fee or the credit offer.
Root causes and owners assigned.

## Grade (before fix)
1 to 4 pass. 5 FAIL. 6 FAIL. 7 pass. 8 pass.
Result: 6 of 8. Fix: add a customer-cost rule to Step 4 decision rules.

# Rerun after fix
Retries: retry only timeouts and bank errors, with no fee on a retry. For insufficient funds use the balance pre-check and the low-balance alert. A fix must not add cost or debt for a customer who is short of funds. A credit offer on a low-balance failure needs an affordability check and the risk owner, see `credit-product-design` (Fintech plugin). Not every low-balance failure should carry a credit offer. The owners decide.

## Grade (after fix)
1 to 8 pass. Result: 8 of 8.
