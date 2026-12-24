# Financial products: money-based perks and tiers

Use this file when the product moves money, holds balances, or earns revenue from transactions. SKILL.md section 10 points here.

Money-based perks change the economics of a tier. A perk that pays out of the product's own revenue must be checked against that revenue before it is priced. Check it in the bundle economics step (SKILL.md step 4), using the figures below.

## 1. Core job that stays free

In a financial product, the core job is holding the account, making payments, moving money to a known payee, and using the basic card. Keep all of these free in every tier. Gate convenience and capacity, such as the number of transfers per month or the number of cards, not the act of paying.

## 2. Money-based perks

Each perk has a cost, a funding source, and a limit. Write all three before you price the tier.

| Perk type | What it is | Cost or funding source | Check before launch |
|---|---|---|---|
| Interest uplift | A higher rate on balances for paying users | Cost to the product, paid from the margin on balances | Benefit = balance times rate difference, divided by 12. Compare with price |
| Cashback | A share of card spend returned to the user | Cost to the product, often funded by card network revenue | Cap the rate and the amount. Check spend per user from your data |
| Interchange-funded rewards | Points or cash paid from the card network share of each transaction | Card network share of spend | Revenue rises with spend, so model the cost as a share of revenue per transaction |
| Fee allowance | A number of fee-free withdrawals, currency conversions or transfers | Lost fee income plus the cost to serve | Count how often free users hit the allowance today |
| Exchange rate allowance | Conversion at a rate close to the market rate, up to a cap | Spread lost on conversions | Cap per month. Test whether the cap is the upgrade trigger |
| Investment access | Paid access to products that earn a commission or a fee | Commission or fee on assets held | Commission is revenue only after the user invests. Do not count it as subscription revenue |
| Credit cross-sell | A paid user is more likely to take a credit product | Interest and fee income from the credit product | Credit income is not subscription revenue. Show it as a separate line |
| Third-party perk | A partner subscription, merchant discount or bundled insurance included in the tier | A cost per user paid to the partner, or a minimum-volume commitment | Add it to the tier's cost to provide: cost per user times take-up if paid per use, or the full cost per user if paid per eligible user. For a commitment, see section 2a |

Pick third-party perks from what paying users already buy, using the team's own spend data, and check take-up after launch. Count the perk's benefit only for users who take it up.

Protect the customer: do not aim a credit cross-sell prompt at users whom the team's own affordability or arrears data shows to be stretched, and do not use a paid-tier perk to nudge a user toward borrowing.

Worked check for an interest uplift (illustrative figures):
- Average balance of a paying user: 80,000 (currency units, illustrative).
- Rate uplift: 0.5% per year (illustrative).
- Monthly benefit: 80,000 times 0.5%, divided by 12 = 33.33.
- Paid tier price: 49 per month (illustrative). The uplift covers about two thirds of the price. The bundle needs another benefit to pass the net benefit test.

## 2a. Minimum-volume commitments

Some partners charge a fixed minimum (for example a minimum number of insured users or a minimum monthly fee) whatever the take-up. Treat it as a fixed cost of the tier, not a cost per user.

| Line | How to get it |
|---|---|
| Fixed commitment per month (F) | The partner contract |
| Margin per paying user before the perk (m) | SKILL.md step 4 net margin per paying user, without the perk |
| Break-even paying users | F / m |
| Paying users expected in the commitment period | Team forecast, labelled illustrative until measured |

Worked check (illustrative figures): F = 6,000 a month, m = 3.00, so break-even is 6,000 / 3.00 = 2,000 paying users. If the forecast is below 2,000 for any month of the commitment, the perk loses money in that month. Show the shortfall and the commitment length to the finance lead. The owner decides.

## 3. Platform and card fees

A physical premium card has a one-time production cost. Count it as a one-time cost in the bundle economics, not as a monthly cost. Use it as an aspirational feature only when the team has measured how many users value it.

Card network share and platform fees differ by product and by market. Use the team's own figures and label any figure from outside as a gap until it is confirmed.

## 4. ARPU stack for financial products

Blended revenue per paying user adds the subscription and each money-based line. Show each line separately.

| Revenue line | Monthly contribution per paying user | Source |
|---|---|---|
| Subscription fee | Price | Billing data |
| Credit cross-sell | Credit income per paying user | Credit data |
| Investment revenue | Commission per user who invests | Investment data |
| Incremental transaction revenue | Extra card or transfer revenue per paying user, compared with free users | Transaction data |

Compare the total with the blended revenue of a free user. Label every line as a team figure or an illustrative figure. A line with no team figure is a gap.

## 5. Premium trial and entry for financial products

A trial that gives a money-based perk, such as a higher interest rate, costs money during the trial. Count the trial cost as a marketing cost per trial start. Then apply the SKILL.md step 7 rule (paying users per 100 eligible users).

Do not start a trial that lets a user move balances to get the rate, unless the team has checked the product's rules on that behaviour. Ask the compliance owner first.

## 6. Churn and money

Before cancellation, a user may see a perk they have used as a reason to stay. Show the money value of the perk received this month (interest earned, cashback paid, fees avoided). Use the figure from the transaction data, not an estimate.

Never remove a money-based perk from a paying user to avoid cancellation. That is a feature-down change for a paying user (SKILL.md rule 4).

> Regulation check: ask your compliance owner and value-assessment owner whether changes to interest rates, cashback, fees, exchange rates or credit products need notice, disclosure or approval in each market where the product is live. This skill does not state the rule.

> Regulation check: ask your compliance owner and value-assessment owner whether a trial or upgrade that moves balances or uses credit needs a suitability or affordability check. This skill does not state the rule.

> Regulation check: ask your compliance owner and value-assessment owner whether bundling a third-party product, such as insurance, in a tier needs a permission, a partner agreement or separate disclosure. This skill does not state the rule.

> Privacy check: ask your privacy owner whether using transaction data to decide which users see an upgrade prompt is a new use of personal data. This skill does not state the rule.

## 7. Gaps this module always leaves open

- The team's own interest, cashback, fee and card network figures.
- The share of paying users who use each money-based or third-party perk.
- Partner contract terms: cost per user, minimum commitment and its length.
- The compliance answer for each change.
