# Worked example: onboarding payback for an international money transfer app (illustrative)

The company, the people, the product and every number in this example are invented. The contribution per transfer and the onboarding averages are illustrative. Replace them with the team's own figures.

## 1. The prompt

> Which of our customers actually pay back their onboarding cost, and how long does it take?

## 2. Depth offered and chosen

The agent offers the three depths, with Quick estimate as the default:

- Quick estimate, about 5 minutes: payback month from averages, with a range.
- Cohort analysis, about 20 to 30 minutes: payback curve by cohort month and customer type, share that never pays back, decisions.
- Investment case, about 15 to 20 minutes: break-even for a feature, market or team, with range and sensitivity.

The agent recommends Cohort analysis, because customer level data exists. The PM chooses **Cohort analysis**.

## 3. The five questions

| # | Question | Answer used |
|---|---|---|
| 1 | What are we testing: customers, a feature, a market, or a team? | Customers (default). (not asked at this depth; default used) |
| 2 | Which costs count? | Verification and onboarding support contacts (default). Paid acquisition is out. |
| 3 | Which revenue counts? | Contribution per transfer (default). |
| 4 | What period of data? | Customers created over six months, with at least 18 months of history each (the default of 24 months is not fully available). |
| 5 | What target payback does the business expect? | None given. Finance to confirm. (not asked at this depth; default used) |

## 4. Data

- 1,000 customers, created in six monthly cohorts: 150, 160, 170, 180, 170 and 170.
- 15,852 raw event rows: 13,640 transfer rows, 2,000 cost rows (1,000 verification, 1,000 support), and 212 duplicate verification rows from retried checks.
- Events span months 0 to 18 (19 months) of each customer's history.

## 5. Method applied

### Step 1: Define cost

| Cost item | In or out | Why |
|---|---|---|
| Identity verification (provider invoice) | In. 4.00 per customer (average, illustrative) | Attributable to the customer. Paid once at onboarding. |
| Support contacts in the first 30 days | In. 2.50 per customer (average, illustrative) | Attributable to onboarding. |
| Paid acquisition | Out | Not an onboarding cost. Acquisition is a separate analysis. |
| Support contacts after 30 days | Out, counted in contribution | Variable cost to serve. Already in the 1.20 per transfer. Counting it twice would understate payback. |
| Fixed team costs | Out | Not attributable to the customer. |

**Onboarding cost per customer: 4.00 + 2.50 = 6.50.** All of it falls in cohort month 0.

### Step 2: Define value

Contribution per transfer = transfer revenue minus payment processing and infrastructure per transfer = **1.20** (illustrative).

Each transfer adds 1.20. To recover 6.50, a customer needs 6 transfers, because 5 transfers give 6.00, which is short of 6.50, and 6 transfers give 7.20.

### Step 3: Cohort months

Cohort month 0 is the month the customer was created. Each transfer is placed in the month it happened.

One customer type shows the rule:

| Customer type | Transfers in month 0 | Cumulative net, month 0 | Month 1 | Month 2 |
|---|---|---|---|---|
| Loyal (2 a month) | 2 | 2.40 minus 6.50 = **-4.10** | 4.80 minus 6.50 = **-1.70** | 7.20 minus 6.50 = **+0.70** |

Loyal customers pay back in month 2. The payback month is the first month where cumulative net is zero or above.

### Step 4: Clean the data

| Exclusion | Rows or customers removed | Share |
|---|---|---|
| Customers with no recorded cost | 0 of 1,000 | 0% |
| Duplicate verification rows from retried checks | 212 of 15,852 rows | 1.3% |
| Value events before setup completed | 0 | 0% |
| Events with missing amounts | 0 | 0% |

Total removed: 212 rows, 1.3%. Below the 10% threshold (illustrative), so the result is not flagged as low confidence. The analysis uses 15,640 rows: 13,640 transfer rows and 2,000 cost rows.

### Step 5: Split by customer type

Three segments, defined by use over the 18 months:

| Segment | Definition | Transfers | Customers |
|---|---|---|---|
| Testers | Two transfers, one in month 0 and one in month 1, then stopped | 2 each | 420 |
| Occasional | One transfer every second month, from month 0 | 1 every 2 months | 330 |
| Loyal | Two transfers every month, from month 0 | 2 a month | 250 |

Segment payback:
- Loyal: 6 transfers reached in month 2 (2, 4, 6). Cumulative net +0.70. **Payback month 2.**
- Occasional: 6 transfers reached in month 10 (months 0, 2, 4, 6, 8, 10). Cumulative net 7.20 minus 6.50 = +0.70. **Payback month 10.** At month 8 they have 5 transfers, 6.00, so net is -0.50.
- Testers: 2 transfers in total, 2.40 contribution against 6.50 cost. Cumulative net -4.10 from month 1 onward. **Never pays back.**

### Step 6: Read the curve

Average cumulative net per customer is total contribution minus 1,000 times 6.50. Customers paid back count those with cumulative net zero or above.

| Cohort month | Customers paid back to date | Share of 1,000 | Average cumulative net per customer |
|---|---|---|---|
| 0 | 0 | 0% | -5.00 |
| 1 | 0 | 0% | -3.90 |
| 2 | 250 | 25% | -2.90 |
| 3 | 250 | 25% | -2.30 |
| 6 | 250 | 25% | +0.29 |
| 10 | 580 | 58% | +3.48 |
| 12 | 580 | 58% | +5.08 |
| 18 | 580 | 58% | +9.87 |

Check of the month 6 row: contribution is 1,008 for testers (420 times 2.40), 1,584 for occasional users (330 times 4.80) and 4,200 for loyal users (250 times 16.80). Total 6,792. Divided by 1,000 that is 6.79, and 6.79 minus 6.50 is +0.29.

Month 6 shows the trap. The average customer is net positive, yet 75% of customers have not paid back.

Headline:
- Median payback month, customers who pay back: **month 10**. A quarter pay back by month 2 and the rest by month 10.
- Median payback month, all 1,000 customers: **month 10**. The 500th customer is in month 10, because 250 pay back by month 2 and 580 by month 10. The 420 who never pay back count as beyond the window.
- Share paid back by month 3, 6, 12 and 18: **25%, 25%, 58%, 58%**. Month 24 is not reported, because the newest cohort has 18 months of history.
- Share never paid back within the data window: **42%** (420 of 1,000).
- Usage level at payback: **6 transfers**.
- Range: no input is a forecast, so no range is needed. The sensitivity below covers the illustrative inputs.

Payback by segment:

| Segment | Customers | Median payback month | Share paid back by 12 months | Share never paid back |
|---|---|---|---|---|
| Loyal | 250 | 2 | 100% (250) | 0% |
| Occasional | 330 | 10 | 100% (330) | 0% |
| Testers | 420 | Never | 0% | 100% |
| All customers | 1,000 | 10 (all customers; 10 among those who pay back) | 58% (580) | 42% (420) |

Testers cost 420 times 6.50 = 2,730.00 and contribute 420 times 2.40 = 1,008.00. Net loss to date: **1,722.00**.

### Step 7: Decide (recommend, the PM decides)

| Finding | Recommended decision | Owner |
|---|---|---|
| 420 testers (42%) have a net loss to date of 1,722.00. Nobody can tell a tester at sign-up, so first check whether channel or first-week use predicts them | Test a cheaper verification method for low-risk first transfers, on one new cohort. Keep the check itself. | PM. Risk and compliance owners decide first. |
| 250 loyal customers paid back by month 2 and now transfer 2 a month at 1.20 each | Do not cut their price because their cost is recovered, as that cost is sunk. If finance wants a loyalty offer, test it against a control group. A cut of 0.30 per transfer (illustrative) needs transfers to rise by 1.20 / 0.90 minus 1 = 33% just to hold contribution. | Finance partner, with the PM |
| Occasional users pay back at month 10, and the payback depends on how often they transfer | Test a reminder against a control group, to see whether it moves occasional users to one transfer a month. At one a month they reach 6 transfers in month 5. | PM |

> Regulation check: ask your compliance owner whether any change to the identity check, even to its method, is allowed in each market where it would apply. This skill does not state the rule.

### Biggest driver

The assumption that moves payback most is how often occasional users transfer. Moving them from one transfer every two months to one a month moves their payback from month 10 to month 5, five months.

By comparison, a 20% change (illustrative) in contribution per transfer moves occasional payback by two months: to 1.44 it becomes month 8, and to 0.96 it becomes month 12.

## 6. Filled output

```markdown
# Payback summary: onboarding cost for new customers

**Question:** Which customers pay back their onboarding cost, and how long does it take?

**Depth:** Cohort analysis. **Chosen by:** PM (agent recommended it, as customer level data exists).

## Cost definition

| Cost item | In or out | Why |
|---|---|---|
| Identity verification | In. 4.00 per customer (average, illustrative) | Attributable to the customer. Paid once at onboarding. |
| Support contacts, first 30 days | In. 2.50 per customer (average, illustrative) | Attributable to onboarding. |
| Paid acquisition | Out | Not an onboarding cost. Separate analysis. |
| Support contacts after 30 days | Out, counted in contribution | Already in the 1.20 per transfer. |
| Fixed team costs | Out | Not attributable to the customer. |

**Cost per customer:** 6.50, all in cohort month 0.

## Value definition

Contribution per transfer = transfer revenue minus payment processing and infrastructure per transfer = 1.20 (illustrative).

## Data window and exclusions

| Exclusion | Rows or customers removed | Share |
|---|---|---|
| Customers with no recorded cost | 0 of 1,000 | 0% |
| Duplicate verification rows from retried checks | 212 of 15,852 | 1.3% |
| Value events before setup completed | 0 | 0% |
| Events with missing amounts | 0 | 0% |

**Total rows removed:** 1.3%. Below 10% (illustrative). Not low confidence.

Window: 1,000 customers created in six monthly cohorts, each with at least 18 months of history. Events span months 0 to 18 (19 months).

## Headline

- Median payback month, customers who pay back: 10
- Median payback month, all customers: 10
- Share paid back by month 3, 6, 12 and 18: 25%, 25%, 58%, 58%
- Share never paid back within the data window: 42%
- Range: not needed, no input is a forecast
- Usage level at payback (median customer): 6 transfers

## Payback by segment

| Segment | Customers | Median payback month | Share paid back by 12 months | Share never |
|---|---|---|---|---|
| Loyal | 250 | 2 | 100% | 0% |
| Occasional | 330 | 10 | 100% | 0% |
| Testers | 420 | Never | 0% | 100% |
| All customers | 1,000 | 10 (all customers; 10 among those who pay back) | 58% | 42% |

**Biggest driver:** how often occasional users transfer. Monthly use moves their payback from month 10 to month 5. A 20% change (illustrative) in contribution per transfer moves it by two months.

## Decisions (recommended, the owner decides)

| Finding | Recommended decision | Owner |
|---|---|---|
| Testers: net loss to date of 1,722.00 | Test a cheaper verification method for low-risk first transfers on one cohort. Keep the check. | PM, after risk and compliance review |
| Loyal customers paid back by month 2 | No price cut on the grounds that cost is recovered (sunk). Any loyalty offer is tested against a control group. | Finance partner, with PM |
| Occasional users pay back at month 10 | Test a monthly-use reminder against a control group. One transfer a month gives payback at month 5. | PM |

## Numbers used
| Number | Value | Source |
|---|---|---|
| Data period | Last 24 months | Placeholder ⚠ |
| Data quality flag | More than 10% of rows removed | Placeholder ⚠ |
| Payback checkpoints | Months 3, 6, 12 and 24 | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- Contribution per transfer (1.20) is illustrative. Finance to confirm.
- Verification (4.00) and support (2.50) are averages. The curve uses the average for every customer.
- No target payback given. Finance to set one.
- Compliance and risk review needed before any change to the verification method.
- Testers are identified after the fact. Whether early signals (channel, first-week use) predict them has not been checked.
- Acquisition cost is out of scope. Not yet analysed.
- Month 24 not reported: the newest cohort has 18 months of history.
- Channel and market not split: no channel data in this example.
```

## 7. Gaps list

- The 1.20 contribution per transfer is illustrative. Finance must confirm it, because it sets every payback month.
- The 4.00 verification and 2.50 support costs are averages. Real costs vary by customer, so the spread of payback months would widen.
- The 24-month window is not available. Payback beyond month 18 is not reported.
- A change to the verification method needs a compliance check that this skill does not do.
- Any loyalty offer needs finance and a control group. This analysis does not set prices.
- No channel or market split was possible in this example.

## Try it yourself

1. **Quick estimate:** "Onboarding costs us 9.00 per new customer on average, and a typical active customer earns 2.10 contribution a month. How long until a customer pays back, and what is a sensible range?"
2. **Investment case for a new feature:** "We are considering a bill-splitting feature. It costs 120,000 to build, 6,000 a month to run, and should add 14,000 a month in contribution after a three-month ramp-up. When does it break even, and which input matters most?"
3. **Team investment:** "We want to hire a three-person team to reduce drop-off in onboarding. The team costs 30,000 a month fully loaded. Is it worth it, and what would it need to achieve?"
4. **AI feature running cost:** "We are adding an AI summary to each support ticket. A summary costs 0.03 in model calls and 0.01 in retrieval. 20% of summaries get a human check of two minutes, at 0.50 a minute. Each user creates 40 tickets a month, and we have 5,000 active users. Is the running cost a problem at today's price, and at half of today's price?"
