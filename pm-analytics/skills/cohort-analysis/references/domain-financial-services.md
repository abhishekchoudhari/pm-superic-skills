# Domain module: financial services

Load this module when the product holds balances, moves money or extends credit. The method in SKILL.md applies unchanged. This module adds money-specific activation events, verification tiers, balance and volume cohorts, deposit retention and a debugging checklist. Every threshold and range here is illustrative. Replace it with the team's own baseline.

## 1. Activation events

For money products, the activation event is the first funded action, not a sign-up or a profile setup.

| Product type | Activation event (illustrative) | Measurement window (illustrative) |
|---|---|---|
| Spending account, primary | First salary or income credit at or above the team's threshold | 45 days from sign-up |
| Spending account, secondary | First outgoing card or payment transaction | 7 days from sign-up |
| Payments | First settled payment, not an initiated one | 3 days from sign-up |
| Credit | First repayment date passed with no missed payment | 45 days from disbursement |
| Investment | First recurring investment set up, or first manual investment completed | 14 days from sign-up |
| Buy now, pay later | First purchase completed and first repayment received | 21 days from first purchase |
| Insurance | First premium paid, not only a policy issued | 7 days from policy issue |

Use the first funded action as the core action in Part 1 of SKILL.md. Using sign-up or identity verification as the activation event inflates D7 and D30, because both are cheap and show no dependence on the product.

## 2. Verification tiers

Many money products limit what a user can do until identity checks pass. Users stuck at a lower tier cannot reach the core action, so they look like product failures.

| Verification tier | D30 retention (illustrative) | D180 retention (illustrative) |
|---|---|---|
| Tier 1: basic details only | 22-32% | 8-14% |
| Tier 2: government identity verified | 42-55% | 22-32% |
| Tier 3: full verification and account linkage | 65-78% | 42-55% |

Decision rule: if Tier 1 users show D30 retention below 25% (illustrative), recommend moving them to Tier 2 before you fund engagement campaigns for them. Users who complete more checks also differ in intent, so the tier gap overstates what moving a user up a tier would add. The owner decides and records the choice.

Add these checks to Part 3 of SKILL.md:
- Share of new users who stop at each tier, and how long they stay there.
- Share of users blocked at a tier for more than 7 days (illustrative warning: over 30% of new users).
- Whether a fallback exists for users whose check fails, and how often it is used.

> Regulation check: ask your compliance owner which verification levels your product must require before each type of transaction, and whether any fallback is permitted in each market where it is live. This skill does not state the rule.

## 3. Balance cohorts, volume cohorts and deposit retention

These definitions extend Part 6 of SKILL.md. The cut-offs are illustrative.

| Term | Definition (illustrative) |
|---|---|
| Balance cohort | Users grouped by balance band at activation, for example below one month of typical outflow, one to three months, and above three months |
| Volume cohort | Users grouped by the number or value of transactions in their first 30 days |
| Deposit retention | Share of a cohort still holding a balance at or above the team's threshold at each tenure |
| Dormant with balance | No transaction in 90 days, and a balance above the threshold |
| Dormant empty | No transaction in 90 days, and a balance at or below the threshold |

Set balance band cut-offs from your own distribution. Do not copy a threshold from another product.

Deposit retention is the money-side version of Part 2 retention. A user can still hold a balance after they stop using the product, so count dormant-with-balance users separately from churned users.

Leading indicator: a fall in inbound credits, followed by a balance outflow, usually shows up before a fall in logins. Track both.

> Regulation check: ask your compliance owner whether contacting an inactive user, or closing a dormant account, needs notice or approval in each market where it applies. This skill does not state the rule.


## 4. Retention benchmarks by product type (illustrative)

Replace these with the team's own history before quoting them.

| Product type | D30 | D90 | D180 | D365 |
|---|---|---|---|---|
| Payments (single method, low switching cost) | 45-55% | 28-38% | 20-28% | 14-20% |
| Spending account, secondary | 40-52% | 25-35% | 16-24% | 10-18% |
| Spending account, primary (salary credited) | 68-78% | 55-65% | 45-55% | 35-48% |
| Investment (first recurring investment active) | 60-72% | 48-58% | 38-50% | 30-42% |
| Buy now, pay later (first purchase and repaid) | 58-68% | 42-55% | 30-42% | 20-32% |

Primary accounts with a salary credit usually retain better than secondary accounts, because switching costs are higher. Test this in your own data before you rely on it.

Credit uses a tenor axis, not calendar days, because the product has a fixed repayment schedule. The measure is the share of the cohort repaying on time at each point in the tenor. A high repeat-borrowing rate is not a goal in itself: do not recommend tactics that push more borrowing onto customers who are struggling to repay, and take such cases to the risk owner.

| Product type | Month 3 of tenor | Month 6 of tenor | Month 12 of tenor | Active again within 12 months after payoff |
|---|---|---|---|---|
| Credit (first loan), repaying on time (illustrative) | 85-92% | 78-88% | 70-82% | 45-55% |

## 5. Segmentation cuts for money products

| Dimension | What to compare (illustrative) |
|---|---|
| Acquisition channel | Partner or employer channels often sit above the blended D30. Paid digital often sits below it. |
| First product used | Users whose first product is a credit or investment product often retain better than users whose first product is a payment only. |
| Region | Compare regions only where your data supports it. In lending cohorts, watch for a region whose share of volume rises quickly, which can signal adverse selection. |

## 6. Lifecycle cliffs for money products

These extend the cliff examples in Part 5 of SKILL.md.

| Tenure or event | Common cause of a cliff |
|---|---|
| Credit product paid off | The user has no reason to stay. A cross-sell at payoff is the usual fix to test. |
| Term deposit or fixed savings maturity | The user withdraws or moves the money if no reinvestment prompt is shown before maturity. |
| Annual fee or card reissue | The user closes the product when the fee or the new card arrives. |
| Promotional rate ends | Users whose rate rises leave for a lower-rate option. Split the cliff into voluntary and involuntary exits. |

## 7. Debugging checklist for an underperforming cohort

Use this when a cohort's D30 is more than 8 points (illustrative) below the prior cohort at the same tenure.

1. Did the acquisition mix change? If the paid channel share rose by more than 10 points (illustrative), split the change into rate and mix effects before you blame the product. If mix explains most of it, review targeting.
2. Did onboarding change in the signup window? If any step shows more than 5 points (illustrative) higher drop-off than prior cohorts, that step is the issue.
3. Is the drop confined to one region or one verification tier? If one region drives most of the gap, look for a local event before you change the product.
4. Did a seven-day signal weaken? Check seven-day use and seven-day session count. If those hold but day 30 is low, check changes deployed in weeks two to four.
5. Is it platform-wide? If older cohorts also fell in the same period, treat it as a platform event, not a cohort problem.

## 8. Cohort hold ratio

Cohort hold ratio = users still active at this tenure (including those who came back) / users no longer active, measured within one cohort at one tenure. A cohort gains no new users, so the ratio can only show how much of it is still there, never growth. It is not the growth accounting quick ratio, which uses new users and covers the whole user base.

| Cohort hold ratio (illustrative) | Reading |
|---|---|
| Above 4.0 | More than 80% of the cohort is still active |
| 2.0 to 4.0 | About 67% to 80% is still active |
| 1.0 to 2.0 | About 50% to 67% is still active |
| Below 1.0 | Fewer than half remain |

A ratio below 1.0 is normal for most products after six months. Judge it against your own earlier cohorts at the same tenure. Win-back work rarely recovers users who never formed a habit, so test it before you fund it. For the full growth accounting view, use `growth-accounting` (Analytics plugin), or paste your monthly flows.
