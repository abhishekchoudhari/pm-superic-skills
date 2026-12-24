# Payback for lending products

Use this module when the product lends money. The core method in SKILL.md still applies. These rules change what counts as value and how the cohort is grouped.

## 1. Value is net of credit losses

For lending, value is interest and fees, minus funding cost, minus expected credit losses.

Use this as the value line in the cost and value definition. Show each of the four parts as its own row, so the finance partner can check them. If expected credit losses are a forecast, give a low, base and high case.

## 2. Group by loan vintage, not by customer

Payback is measured per loan vintage: all loans issued in the same month. A customer with several loans belongs to several vintages.

Set cohort month 0 as the issue month of each loan. Keep the cost of the loan (the amount lent and any origination cost) in month 0.

## 3. Early months look better than they are

Early months can look profitable before losses arrive. Interest is collected first, and defaults come later.

Hold the read until the vintage has passed its typical loss window, and say which window you used. Until then, label the payback as provisional. Do not report a payback month for a vintage that has not reached its loss window.

Set the loss window as the month by which a seasoned vintage reached most of its lifetime losses, for example 80% (illustrative). Use the same window for every young vintage.

Provisional read rule: compare the young vintage's cumulative loss curve with a seasoned vintage at the same age. Flag it if the young vintage is above by more than a set margin (illustrative: 20% above the seasoned curve at the same age). Replace it with your own margin.

## 4. Include collections cost

Add the cost of collecting late and defaulted balances to the cost side, in the cohort month it occurs. Leaving it out flatters the payback.

## 5. Regulation call-out

> Regulation check: ask your compliance owner whether the lending terms, fees and collections activity in this analysis need approval or disclosure in each market where they apply. This skill does not state the rule.

Do not recommend a fee, rate or collections change that recovers cost from customers who are struggling to repay. Ask your risk owner to check customer outcomes before any such change.
