# Rewards and loyalty: earn and burn design and its economics

Use this file when the weak dimension is depth of use or lifespan, and the lever is a reward that brings customers back. Rewards only pay off when the economics work from the first day. Design the cost before the reward.

## Principle: the party that gains funds the reward

A reward is cheapest when the party that benefits from the transaction pays part of it. A merchant that gains a sale can fund a top-up. Your job is to negotiate that funding, not to absorb the full cost.

## Step 1: Set reward rates by category from the margin each category earns

Never set a flat rate. A flat rate overpays on low-margin categories and underpays on high-margin ones.

**Rule: the reward rate on a category must not exceed the margin the transaction earns in that category, except the budgeted acquisition subsidy in Step 2.** Keep a safety buffer (illustrative: the reward takes no more than 25% of the margin).

Worked example (fitness app, class bookings): a class costs 20 (currency units). The platform keeps a 25% commission, which is 5.00. A 5% reward on the class costs 1.00. The reward is 20% of the commission, inside the 25% buffer.

| Category | Margin the transaction earns (example) | Safe reward rate (illustrative) | Partner top-up possible |
|---|---|---|---|
| Category A | Commission 25% of price | 5% of price | Yes, from the partner's marketing budget |
| Category B | Commission 10% of price | 2% of price | Limited |
| Category C | Low margin, price is a pass-through | 0% | Only if the partner funds it fully |

## Step 2: Plan the subsidy in phases

| Phase | Typical length (illustrative) | Reward cost | Offset | Net position |
|---|---|---|---|---|
| Acquisition | Months 1 to 12 | Above margin, capped at 120% of earned margin (illustrative), funded by a set budget with an end date | Margin on the transactions | Negative |
| Consolidation | Months 13 to 24 | Close to margin | Margin plus premium upgrades | Narrowing |
| Partner-funded | Month 25 onward | Near margin | Margin, partner funding | Positive |

**Incrementality.** A reward paid on every action also pays for actions that would have happened anyway. Cost per extra action = reward cost per action / share of rewarded actions that are extra. Break-even share = reward cost / net margin per action. In the example, a 1.00 reward on a 5.00 commission at a 60% margin (3.00 net, illustrative) breaks even only if at least 1.00 / 3.00 = 33% of rewarded bookings are extra. Measure the share with a holdout that is offered no reward.

**Decision rule:** do not enter a phase without a budget that covers its full length, approved by the owner of the budget. If the budget cannot be found, launch at a break-even rate and add higher category rates as partners sign.

## Step 3: Choose direct credit or points

| Dimension | Direct credit | Points |
|---|---|---|
| Clarity | High: the currency is money | Needs education on the conversion |
| Perceived value | Plain | Higher perceived value per unit (the number looks bigger) |
| Breakage (rewards never claimed) | Low (illustrative: 5 to 12%) | Higher (illustrative: 35 to 45%) |
| Engagement | Low, passive credit | High, with balance tracking and milestones |
| Build cost | Low | High: a ledger and a catalogue |

**Breakage is a P&L line.** Worked example: a 1% reward with an illustrative 40% breakage costs 1% x (1 - 0.40) = 0.6% of spend in net terms. Model the breakage you expect, label it, and replace it with your own figure.

**Recommendation:** start with direct credit, which needs no education. Move to points when you have engagement data (illustrative: around month 12). Show the conversion in the first screen: "50 credit = 2,000 points."

## Step 4: Design earn and burn rules

**Earn rules.** Each rule has one trigger, one rate, and one cap. Examples:
- Per completed action: 10 points per class booked (cap: 2 per day).
- Per spend in a category: the category rate from step 1.
- Per milestone: a bonus at a set count, one per milestone per period.

**Burn options.** Keep to three to five options by phase:
1. Credit to the account, at the base rate.
2. A partner gift card or product, at a rate that makes it a choice.
3. A subscription discount, the premium conversion lever.
4. A donation, if it fits the brand.

**Tiered conversion (optional).** A higher balance can convert at a better rate. This rewards holding and raises breakage. Cost-check it: a better rate is paid out of the same margin.

**Decision rule:** every burn option needs its own cost line in the economics. An option with no cost line is not approved.

## Step 5: Control fraud and abuse

| Vector | Detection signal | Control |
|---|---|---|
| Partner collusion (fake purchases with a partner) | High-value purchases with a new partner, soon after sign-up | Hold and review rewards above a value threshold for merchants under a set age (illustrative) |
| Self-referral (one person, many accounts) | Same device, same address, or same contact number | Device check and a cap on referrals per period |
| Return and reward (buy, return, keep the reward) | Return within the return window of a high-reward purchase | Pending credit until the return window closes |
| Velocity (many actions to hit a milestone) | Many actions with one partner in an hour | Manual review, and one milestone bonus per partner per day |

**The hold window is the simplest control.** Pending rewards credit after the return window. It stops the fraud that does not wait. Set the window from your return policy (illustrative: 15 days).

**Cost of fraud at scale.** Monthly spend x reward rate x fraud rate = monthly loss. Worked example: 5,000,000 monthly spend x 1% reward x 10% fraud = 5,000 per month. Show this figure in the economics before launch.

## Step 6: Structure partner funding

| Partner tier | Who qualifies (illustrative) | Top-up they fund (illustrative) | Your ask |
|---|---|---|---|
| Anchor | Top five partners by volume | 2 to 3.5% | Exclusivity window for three months |
| Preferred | 20 to 50 partners | 1.5 to 2.5% | Logo placement, not exclusive |
| Open | Any partner who applies | 0.5 to 1.5% | Self-serve sign-up, no minimum |

Terms to request from anchor partners:
- Payment per redeemed reward, not per impression. The partner pays only when a customer spends.
- A minimum monthly volume, so the partner's investment is protected.
- Data on the path from reward to purchase, which is valuable to your analytics.
- Joint promotion in the partner's checkout.

**Pitch arithmetic:** a 3% top-up on a 30 (currency units) order costs the partner 0.90. Compare that with the partner's cost to win a repeat customer through paid media, using the partner's own figure.

## Step 7: Premium tier multiplier

The rewards engine is a strong reason to upgrade, if the member sees the math.

| Feature | Free | Paid | Note |
|---|---|---|---|
| Base reward rate | 1x | 2x (illustrative) | The multiplier applies to the base rate only |
| Partner top-up | 1x | 1.5x (illustrative) | Partner money, so check the partner agrees |
| Milestone bonus | Base | Higher | One per period |

**Base rate behind the example.** The base rate is 2% of spend (illustrative), the free tier's rate. On 900 of spend, the free tier earns 18 and the paid tier 36 (2x), so the extra is 18 a month.

**Show the member's own math.** "On your average monthly spend of 900, the extra rewards are 18 a month, which covers the 9 fee twice." Test this against plain feature messaging. Do not assume the math wins. Measure it.

## Step 8: Track the rewards metrics

| Metric | Definition | Target (illustrative) |
|---|---|---|
| Rewards cost as share of earned margin | Monthly rewards paid / monthly margin earned | Under 120% at month 6, under 90% at month 18 |
| Partner-funded share | Rewards funded by partners / total rewards | Over 40% by month 18 |
| Breakage | Share of earned rewards never claimed | Model it and report it. Do not set it as a goal |
| Fraud rate | Share of claims flagged as fraud, after controls | Under 4% |
| Redemption rate | Share of members who redeem at least once a quarter | Over 70% |
| Incremental share of rewarded actions | Rewarded actions that a holdout shows are extra / rewarded actions | At or above the break-even share |
| Net rewards cost per member per month | Rewards paid, less partner funding, less breakage | Under the team's own ceiling |

> Regulation check: ask your compliance owner and value-assessment owner whether cashback or points on payments need disclosure, or fall under any rules on fees, and whether unclaimed balances have reporting or handling rules in each market. This skill does not state the rule.

## Output fields for the rewards section

- Margin by category and the safe reward rate for each
- Subsidy phases with the budget covering each phase
- Direct credit or points, with breakage modelled and labelled
- Earn rules and burn options, each with a cost line
- Incremental share and the break-even share
- Fraud vectors, controls, and the monthly loss at scale
- Partner tiers and negotiation terms
- Premium multiplier and the member's own math
- Metrics with targets
