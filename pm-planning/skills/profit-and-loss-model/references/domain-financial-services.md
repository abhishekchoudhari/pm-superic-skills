# Domain module: financial products

Load this file when the line earns or pays money on balances, lending, payment volume or investment assets. The core method in SKILL.md still applies. This file adds the revenue lines and costs that only financial products have.

Every rate below is a placeholder. Use the team's own contract, pricing and loss data. Label any figure you cannot source "(illustrative)".

## 1. Revenue lines

| Revenue line | Driver | Rate | Note |
|---|---|---|---|
| Interest earned on lending | Average balance outstanding | Rate charged | Show gross here. Show the funding cost as a variable cost (section 2). |
| Arrangement or origination fee | Amount disbursed | Fee rate | Confirm the timing of recognition with the finance owner. |
| Return on balances held | Average balance held | Gross return earned on the balance | Show the rate paid to customers as a variable cost (section 2). Do not enter a net spread here as well. |
| Transaction fees | Transaction count or value | Fee per transaction, or rate on value | Gross of any fee paid to a provider. |
| Network share of card or payment value | Transaction value | Share received from the network | Show gross. Scheme fees go in the variable costs. |
| Float income | Average held balance | Yield on the held balance | Yield is an input, not a benchmark. Use this row or the return on balances row for the same balance, not both. |
| Currency conversion margin | Converted value | Margin over the reference rate | Record the reference rate used. |
| Investment fees | Average assets under management | Annual fee rate | Accrue monthly if the fee is charged monthly. |

## 2. Variable costs specific to financial products

| Cost | Driver | Class | Note |
|---|---|---|---|
| Funding cost | Average balance funded | Variable | Use the rate the team can actually borrow at, not the plan's rate. |
| Interest paid to customers | Average balance held | Variable | |
| Credit losses | Amount disbursed or average balance, times the expected loss rate | Variable | Use the team's own loss rate from a cohort view. Do not use an outside benchmark. |
| Collections | Accounts in collection | Variable | |
| Scheme and network fees | Transaction value | Variable | |
| Fraud and chargeback losses | Transaction value | Variable | |

## 3. Net revenue rule

Show a lending or balance line in two steps:

1. Revenue: gross interest and fees.
2. Variable costs: funding cost, credit losses and collections.

Contribution is revenue minus those variable costs. Do not net credit losses off revenue and then show them again as a cost. That counts the same loss twice. The same applies to interest paid to customers: enter the gross return as revenue and the interest paid once, as a variable cost, never as a net spread plus a cost row.

Rule: pass-through amounts (tax collected, fees collected for a provider) stay out of revenue. Show them on a memo row.

## 4. Sensitivities specific to financial products

| Sensitivity | How to compute it |
|---|---|
| Loss rate | A rise of one point in the expected loss rate reduces contribution by one point of the amount disbursed. Compute the figure. Do not estimate it. |
| Funding cost | Rerun the scenario at the funding cost the team can actually obtain. |
| Rate or fee limit | Rerun the scenario with the capped rate or fee. Check whether contribution stays positive. |
| Balance growth against spread | Compare contribution at a higher balance with a lower spread against the base. Show both. |

## 5. Regulation check

> Regulation check: ask your compliance owner whether this line needs approval or notification in each market where it will be live, and whether any rate, fee or balance limit applies. This skill does not state the rule.

## 6. Output additions

When this module is loaded, add these rows to the Revenue and Costs tables in the output template:

- Interest or fee revenue, gross.
- Funding cost (variable).
- Interest paid to customers (variable), where the line holds balances.
- Credit losses (variable), with the loss rate and its source.
- Net contribution after funding and losses.
- Memo: pass-through amounts excluded from revenue.
