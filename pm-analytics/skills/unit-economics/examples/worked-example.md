# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The churn rates, onboarding cost and store commission are illustrative. Replace them with the team's own figures.

Archetype: a consumer running-coach subscription app, with three acquisition channels and one month of spend.

## 1. The prompt

> Run the unit economics model for our running-coach app. Paid social is growing fast. Is it worth scaling?

## 2. Depth offered and chosen

The prompt asks for the unit economics model, so the agent runs the Standard model without showing the menu. The agent notes that the Full model adds segment cuts and a bear, base and bull range, and offers it as an option.

## 3. The five questions

| # | Question | Answer used |
|---|---|---|
| 1 | What is the product and how does it earn revenue? (not asked at this depth; default used) | Monthly subscription, 10 average revenue per user (ARPU) after the annual plan discount (illustrative). |
| 2 | Actuals, or assumptions? | One month of spend and new customers by channel. Churn by channel is an assumption (see gaps). |
| 3 | What is the main concern? (answered from context) | Whether to scale paid social. |
| 4 | Targets? | Default used: 3x LTV to CAC and payback under 12 months (illustrative). |
| 5 | Spend and new customers by channel? (answered from context) | Given in the inputs table below. |

## 4. Inputs

| Input | Paid social | Referral | Organic | Source |
|---|---|---|---|---|
| Acquisition spend, month | 60,000 | 10,000 | 0 | Ad platform and referral ledger |
| New customers, month | 2,000 | 500 | 500 | Sign-up data |
| Onboarding cost per new customer | 4 | 4 | 4 | Support time estimate (illustrative) |
| Monthly churn | 8% | 4% | 5% | Team averages (illustrative, see gaps) |

Shared inputs:
- ARPU: 10.00 per month.
- Store commission: 15% of revenue (illustrative), which is 1.50.
- Hosting per user: 1.00. Support per user: 0.50 (illustrative).
- Horizon for LTV: 36 months.

## 5. The method, step by step

### Step 1: Unit and period

The unit is one subscriber. The period is one month of acquisition spend. Variable cost to serve is in contribution. Salaries and general brand spend are out.

### Step 2: CAC by channel

Fully loaded CAC = (channel spend + 4 x new customers) / new customers.

| Channel | Working | Channel CAC | Fully loaded CAC |
|---|---|---|---|
| Paid social | (60,000 + 8,000) / 2,000 | 30.00 | 34.00 |
| Referral | (10,000 + 2,000) / 500 | 20.00 | 24.00 |
| Organic | (0 + 2,000) / 500 | 0.00 | 4.00 |
| Blended | (70,000 + 12,000) / 3,000 | 23.33 | 27.33 |

Check: 2,000 x 34 + 500 x 24 + 500 x 4 = 68,000 + 12,000 + 2,000 = 82,000, which is 3,000 x 27.33.

### Step 3: Contribution per customer per month

| Line | Value | Working |
|---|---|---|
| ARPU | 10.00 | Given |
| Store commission | (1.50) | 15% of 10.00 |
| Hosting | (1.00) | Given |
| Support | (0.50) | Given |
| Contribution | 7.00 | 10.00 - 1.50 - 1.00 - 0.50 |
| Contribution margin | 70% | 7.00 / 10.00 |

### Step 4: Projected LTV over 36 months

Churn is an assumed team average, with no retention curve yet, so this LTV is projected.

Formula (constant churn): LTV = 7.00 x (1 - (1 - churn)^36) / churn.

| Channel | Churn | (1 - churn)^36 | Projected LTV at 36 months | Working |
|---|---|---|---|---|
| Paid social | 8% | 0.0497 | 83.15 | 7.00 x 0.9503 / 0.08 |
| Referral | 4% | 0.2300 | 134.75 | 7.00 x 0.7700 / 0.04 |
| Organic | 5% | 0.1578 | 117.91 | 7.00 x 0.8422 / 0.05 |
| Blended | | | 97.54 | (2,000 x 83.15 + 500 x 134.75 + 500 x 117.91) / 3,000 |

Check: the blended LTV is weighted by new customers, not averaged across channels.

### Step 5: LTV to CAC ratio

| Channel | Projected LTV at 36 months | Fully loaded CAC | Ratio | Target (illustrative) | Reading |
|---|---|---|---|---|---|
| Paid social | 83.15 | 34.00 | 2.4x | 3x | 1x to target |
| Referral | 134.75 | 24.00 | 5.6x | 3x | At or above target |
| Organic | 117.91 | 4.00 | 29.5x | 3x | Not meaningful (no spend). Read with the incrementality check |
| Blended | 97.54 | 27.33 | 3.6x | 3x | At or above target, which hides the paid gap |

The blended ratio passes, and paid social fails. Report the channels, not only the blend.

### Step 6: Payback

| Channel | Simple payback (CAC / contribution) | Curve payback (from the cumulative sum) | Target (illustrative) | Reading |
|---|---|---|---|---|
| Paid social | 34.00 / 7.00 = 4.9 months | Month 6 | 12 months | Passes |
| Referral | 24.00 / 7.00 = 3.4 months | Month 4 | 12 months | Passes |
| Organic | 4.00 / 7.00 = 0.6 months | Month 1 | 12 months | Passes |

The simple estimate for paid social says month 5. The curve, which allows for the 8% monthly churn, says month 6, because about 8% of customers leave each month and stop contributing. The curve is the number to use. Cohort curves belong to the `payback-analysis` skill (Planning plugin). The month 6 here comes from the constant churn assumption.

### Step 7: Segment and channel cuts

Only one segment is in scope for this run (all subscribers). The channel cut is in step 5. A segment cut is listed as an option in the next steps.

### Step 8: Cohort snapshots

Cumulative contribution per acquired customer = 7.00 x (1 - (1 - churn)^N) / churn, for N = 12, 24 and 36.

| Channel | At 12 months | At 24 months | At 36 months | Net of fully loaded CAC at 36 months |
|---|---|---|---|---|
| Paid social | 55.33 | 75.67 | 83.15 | 49.15 |
| Referral | 67.78 | 109.30 | 134.75 | 110.75 |
| Organic | 64.35 | 99.12 | 117.91 | 113.91 |
| Blended | 58.91 | 85.18 | 97.54 | 70.21 |

Every channel is net positive by month 12, so the cohort issue is the size of the return, not whether it returns.

### Step 9: Benchmark

No comparable business figure was supplied or sourced for this run. The comparison is internal, across the app's own channels.

### Step 10: Sensitivity on paid social

Base: LTV 83.15, fully loaded CAC 34.00, ratio 2.45. Each lever moves by 20%, one at a time. Store commission moves with ARPU, because it is 15% of revenue.

| Lever | Ratio at -20% | Ratio at +20% | Swing | Working |
|---|---|---|---|---|
| ARPU | 1.85 | 3.04 | 1.19 | Contribution 5.30 and 8.70, against 7.00 |
| CAC | 3.06 | 2.04 | 1.02 | CAC 27.20 and 40.80, against 34.00 |
| Churn | 2.92 | 2.09 | 0.83 | Churn 6.4% and 9.6%, against 8% |
| Variable cost | 2.66 | 2.24 | 0.42 | Variable cost 2.40 and 3.60, against 3.00 |

Top three levers, ranked by swing: ARPU, then CAC, then churn.

Overlap: the ARPU lever and the variable cost lever both move store commission. The base variable cost of 3.00 includes the 1.50 commission, so the two swings share that cost and are not independent.

Churn is not symmetric. A 20% fall in churn lifts the ratio by 0.47. A 20% rise cuts it by 0.36.

Horizon check: at the 36-month horizon used here, the ranking is ARPU, CAC, churn. At an uncapped horizon, churn and CAC tie at a swing of 1.07, and ARPU stays first. Report the ranking at the horizon you use.

### Step 11: Decision

Paid social is below the 3x target (2.4x) and passes payback (month 6, under 12). The problem is value per customer, not speed of payback.

Two routes reach 3x on paid social:
- CAC falls to 27.72, which is 18.5% below 34.00 (83.15 / 3 = 27.72).
- ARPU rises to 11.87, which is about 19% above 10.00, with the same churn.

Recommendation: do not scale paid social until one of these moves is shown in a test. Referral (5.6x) is the strongest channel, but its capacity is not known. The 2,000 paid social customers are attributed ones: if some would have signed up anyway, true CAC is higher and the ratio is lower than 2.4x. A hold-out test on a share of the audience would show how many.

90-day plan (because paid social is below target):

| Days | Action | Owner (role) | Measure | Readout |
|---|---|---|---|---|
| 1 to 30 | Test two price points for the annual plan on new paid social sign-ups | Growth product manager | ARPU of the test cohort, against 10.00 | Day 30 |
| 31 to 60 | Creative and audience tests to lower paid CAC. Stop any test with fully loaded CAC above 34.00 after two weeks | Growth lead | Fully loaded CAC, against 34.00 | Day 60 |
| 61 to 90 | Test a referral reward of 25 against 20, and measure the cost of each extra referral | Growth product manager | Referrals per 1,000 active users, and cost per extra referral | Day 90 |

## 6. Filled output template

```markdown
# Unit economics model: running-coach app, paid social review

**Unit and period:** subscriber, one month of acquisition spend
**Revenue model:** monthly subscription, ARPU 10.00
**Contribution definition:** revenue minus store commission (15%), hosting (1.00) and support (0.50)
**Targets (illustrative, replace):** LTV to CAC 3x, payback under 12 months
**Decision owner:** growth lead. **Deputy:** growth product manager.

## Numbers used
| Number | Value | Source |
|---|---|---|
| LTV horizon cap | 36 months | Placeholder ⚠ |
| LTV to CAC target | 3x consumer | Placeholder ⚠ |
| CAC payback target | under 12 months consumer | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Assumptions

| Input | Value | Source or label |
|---|---|---|
| ARPU | 10.00 per month | Billing data, after annual plan discount |
| Store commission | 15% | Illustrative, replace with rate paid |
| Hosting and support | 1.50 per user | Illustrative |
| Onboarding per new customer | 4.00 | Support time estimate (illustrative) |
| Churn, paid / referral / organic | 8% / 4% / 5% | Team averages (illustrative) |
| LTV horizon | 36 months | Set by the model |

## CAC by channel

| Channel | Spend | New customers | Channel CAC | Fully loaded CAC |
|---|---|---|---|---|
| Paid social | 60,000 | 2,000 | 30.00 | 34.00 |
| Referral | 10,000 | 500 | 20.00 | 24.00 |
| Organic | 0 | 500 | 0.00 | 4.00 |
| Blended | 70,000 | 3,000 | 23.33 | 27.33 |

## Projected LTV and ratio by channel

| Channel | Monthly contribution | Churn | Projected LTV at 36 months | LTV to CAC | Target | Reading |
|---|---|---|---|---|---|---|
| Paid social | 7.00 | 8% | 83.15 | 2.4x | 3x | 1x to target |
| Referral | 7.00 | 4% | 134.75 | 5.6x | 3x | At or above target |
| Organic | 7.00 | 5% | 117.91 | 29.5x | 3x | Not meaningful (no spend). Read with the incrementality check |
| Blended | 7.00 | n/a | 97.54 | 3.6x | 3x | At or above target, hides paid gap |

## Payback

| Channel | Simple payback (months) | Curve payback (month) | Target | Reading |
|---|---|---|---|---|
| Paid social | 4.9 | 6 | 12 | Passes |
| Referral | 3.4 | 4 | 12 | Passes |
| Organic | 0.6 | 1 | 12 | Passes |

Curve payback: calculated here from constant churn. Cohort curve from `payback-analysis` (Planning plugin): not run.

## Contribution snapshots

| Channel | 12 months | 24 months | 36 months | Net of CAC at 36 months |
|---|---|---|---|---|
| Paid social | 55.33 | 75.67 | 83.15 | 49.15 |
| Referral | 67.78 | 109.30 | 134.75 | 110.75 |
| Organic | 64.35 | 99.12 | 117.91 | 113.91 |
| Blended | 58.91 | 85.18 | 97.54 | 70.21 |

## Benchmark

None sourced. Compared with the team's own channels only.

## Top three levers

| Rank | Lever | Ratio at -20% | Ratio at +20% | Swing | Action to test |
|---|---|---|---|---|---|
| 1 | ARPU | 1.85 | 3.04 | 1.19 | Annual plan price test |
| 2 | CAC | 3.06 | 2.04 | 1.02 | Creative and audience tests |
| 3 | Churn | 2.92 | 2.09 | 0.83 | First-month onboarding review |

## 90-day plan (paid social below target)

| Days | Action | Owner | Measure | Readout |
|---|---|---|---|---|
| 1 to 30 | Annual plan price test | Growth product manager | ARPU of test cohort | Day 30 |
| 31 to 60 | Creative and audience tests | Growth lead | Fully loaded CAC | Day 60 |
| 61 to 90 | Referral reward test, 25 against 20 | Growth product manager | Cost per extra referral | Day 90 |

## Gaps and unknowns

- Churn by channel is a team average (illustrative), not an observed retention curve.
- Onboarding cost of 4.00 is a support time estimate, not an invoice.
- Store commission, hosting and support costs are illustrative. Replace with the rates paid.
- No discount rate applied.
- Referral capacity is unknown. 500 a month is current volume, not a ceiling.
- Marginal CAC when paid spend rises is not measured.
- Paid social CAC is attributed, not incremental. No hold-out test has run, so what would have happened anyway is unknown.
- No benchmark is sourced.
```

## Try it yourself

1. "Run the unit economics model for our marketplace. Sellers come from three channels: [paste spend and new sellers by channel]. Each seller pays an 8% take rate on [monthly sales]. Use a 36-month horizon and show CAC, LTV to CAC and payback by channel."
2. "We sell business software at 300 per account per month, with hosting and support of 60 per account. Accounts cost 3,000 each to win through sales. Churn is 2% a month. Is this above our 5x target (illustrative)?"
3. "Quick estimate only: a subscription at 6 a month, variable cost of 2 per customer per month, paid CAC of 25, and 6% monthly churn. Is it above 3x (illustrative)?"
