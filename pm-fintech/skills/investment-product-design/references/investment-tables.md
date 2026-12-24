# Investment product design tables

Illustrative tables and worked figures for embedded investment product design. Every rate, assumption, allocation and target is illustrative. Replace each with your own figure. The allocations are placeholders for product design, not advice.

## Asset classes (illustrative income and adoption)

| Asset class | Your income (illustrative) | First-time adoption (assumption to test) | Use for |
|---|---|---|---|
| Commodity-backed holding (digital gold) | Buy premium 2%, sell fee 0.5% | High, assumed because it is tangible | Gateway product |
| Index fund | Trail payout 0.2% a year | Medium, assumed | Cost-conscious, passive |
| Balanced fund | Trail payout 0.8% a year | High, assumed | First equity exposure |
| Large-cap fund | Trail payout 1.0% a year | Medium, assumed | Moderate risk |
| Liquid or debt fund | Trail payout 0.4% a year | Low, assumed | Capital preservation |
| Thematic fund | Trail payout 1.2% a year | Low, assumed | Later phase |
| Listed shares | Per-trade fee | Low, assumed | Later phase |

## Licence and partner steps

| Step | Owner | Lead time (illustrative, confirm with the compliance owner) |
|---|---|---|
| Apply for the licence your path needs | Compliance owner | A few months |
| Qualify client-facing staff, if your regulator requires it | HR and compliance | Weeks to months |
| Onboard each fund manager as a distribution partner | Partner manager | A few weeks each |

## Digital gold economics (illustrative rates)

Economics on 1,000 bought or held (illustrative rates):

| Item | Rate | Amount on 1,000 |
|---|---|---|
| Buy premium (revenue on purchase) | 2% | 20 |
| Sell fee | 0.5% | 5 on 1,000 sold |
| Custody cost | 0.4% a year | 4 a year on 1,000 held |

## Worked income check

Worked income check: a customer buys 5,000 at the end of each month for 12 months. Month-end balances are 5,000, 10,000 and so on to 60,000, so the average is 5,000 × 6.5 = 32,500 (ignoring market moves). At a trail payout of 0.8% a year (illustrative), the year's income is 32,500 × 0.8% = 260. The same balance in a fund with a 0.2% payout yields 65, so the choice of default moves company income by 195. That is the conflict rule 8 asks you to record.

## Mandate types

| Mandate type | Customer effort | Continuation at 12 months (illustrative target) | Use |
|---|---|---|---|
| Automatic bank-debit mandate | Set once | 70% | Default where one exists |
| Instant digital auto-pay mandate | Set once | 65% | Digital-first customers |
| Manual monthly approval | Approve each instalment | 45% | Fallback only |

## Risk profile bands, placeholder allocations and questions

| Score band (illustrative) | Profile | Placeholder allocation | Status |
|---|---|---|---|
| 0 to 20 | Conservative | 80% liquid fund, 20% gold | First release |
| 21 to 35 | Moderate | 50% balanced fund, 30% liquid fund, 20% gold | First release |
| 36 to 50 | Moderate-aggressive | 70% large-cap fund, 20% balanced fund, 10% liquid fund | Later phase. Large-cap is outside the first-release bundle |
| 51 to 60 | Aggressive | 80% equity across large and mid cap, 20% alternatives | Later phase. Outside the first-release bundle |

Question 1 (hypothesis to test against your own data): "If your investment fell 25% in six months, what would you do?" Withdraw: 0 points. Worry but wait: 8. Hold without action: 15. Invest more: 20.

Question 2: "How long can you leave this money invested?" Under 1 year: 0 points. 1 to 3 years: 10. 3 to 5 years: 15. Over 5 years: 20.

Question 3: "How much investing experience do you have?" None: 0 points. Some funds or shares: 10. Regular investing over several years: 20.

## Cross-sell signals

| Investment signal | What it may indicate | Credit effect to test (illustrative) |
|---|---|---|
| Recurring buy active for 6 months or more | Steady income | Credit pre-approval input |
| Balance crosses 10,000, 50,000 or 100,000 | Wealth signal | Higher credit limit, small uplift |
| Gold and fund held together | Engagement depth | Premium tier offer |
| Fund beats its benchmark over the period | Financial confidence | Advisory offer, only if the advisory licence is held |

## KPI targets

| Metric | Definition | Month 12 (illustrative) | Month 18 (illustrative) |
|---|---|---|---|
| Investment adoption | Share of monthly active customers with any investment | 5% | 10% |
| Gateway first purchase | Share who buy gold within 30 days of the offer | 15% | 20% |
| Gateway to recurring buy | Share of gold buyers who start a recurring buy within 90 days | 25% | 35% |
| Average balance per investor | Balance per customer with an active investment | Your figure | Your figure |
| Recurring buy continuation at 12 months | Share of recurring buys still active after 12 months | 65% | 70% |
| Distribution income | Annual payout as a share of balance held | 0.8% (illustrative) | 0.8% (illustrative) |

## Gateway comparison example

after the third purchase, or when the gold balance passes a threshold (illustrative: 5,000), show a comparison in money on the same amount. Example: over the last five years (illustrative), a gold holding grew by an average of 8% a year, which is 400 a year on 5,000. A balanced fund grew by an average of 11% a year, which is 550 a year on 5,000. Show the worst year for each (illustrative: gold down 10%, which is 500 on 5,000; balanced fund down 18%, which is 900 on 5,000), say that past results do not predict future ones and that either can lose value, and show the buy premium and sell fee as part of the cost. Use the form the compliance owner approves.

## Credit offer test design

Used in Step 6.

Test design for each trigger (recommended; the credit owner sets the final values):
- Split eligible customers at random into a treatment group, which sees the credit offer, and a control group, which does not (illustrative: at least 1,000 customers in each group).
- Read out the credit application rate after 60 days (illustrative), and the early arrears rate after 90 days of credit use (illustrative), counted from each customer's own credit start, so the last customer in the group has completed the window.
- Write the read-out window and the minimum group size down before the test starts. Keep a trigger only if the treatment group has a higher application rate and an arrears rate no higher than the control.

## Guided portfolio selection

Used in Step 5.

Use guided selection, not open search.
1. Default: one suggested portfolio based on the risk profile. Example, placeholder only: the Moderate row in `references/investment-tables.md` (50% balanced fund, 30% liquid fund, 20% gold).
2. Override: a "Customise" link under the suggestion.
3. Explainer: a short explainer before the first recurring buy is confirmed. Recommend it, and measure the change in support contacts.
