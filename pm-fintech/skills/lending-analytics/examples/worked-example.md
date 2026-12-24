# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. Every threshold is an illustrative default. Replace it with the team's own baseline and owner.

Archetype: a salary-linked personal loan product with an outstanding balance of 500,000,000 units, about 8,500 new loans a month at an average of 6,000 units, and an annual cost of funds of 8.5%. Amounts are in units of the customer's currency.

## 1. The prompt

> Run the health check on our salary-linked personal loans for October. Two alerts came up last week. Is this a quick look or do we need more?

## 2. Depth offered and chosen

The agent finds three alerts firing together in the data it was given. Under the picking rule, two or more alerts firing together call for a Full review. The agent recommends Full review and offers the menu:

- Quick check, about 5 minutes: days-past-due health and the alerts that fire, one page.
- Standard review, about 15 to 20 minutes: funnel, days-past-due, net credit margin, collections, early warnings and the top concern cohort.
- Full review, 30 minutes or more: Standard plus the diagnostic for every weak cohort and the ranked net-credit-margin levers.

The PM chooses **Standard review**. The lower depth leaves out the diagnostic for every weak cohort and the ranked levers. The March cohort also crosses the cohort line (Step 6), and its diagnostic is recorded as a gap.

## 3. The questions

Standard review asks Q1, Q2 and Q4. Q3 and Q5 are not asked at this depth. The defaults are used and listed under gaps.

| # | Question | PM's answer |
|---|---|---|
| 1 | Which product and which period does this cover? | Salary-linked personal loans, October, with six months of cohort history. |
| 2 | Which data is available? | Loan-level days past due, the October collections log, and the funnel counts. |
| 3 | (not asked at this depth; default used) Which targets and alert lines apply? | Default: the illustrative lines in the skill. |
| 4 | What are the cost of funds, servicing cost and loss assumption? | Cost of funds 8.5% a year. Servicing cost 2.0% a year. Annual default rate 2.0% on the book, with 80% loss given default. |
| 5 | (not asked at this depth; default used) Which cohort is the concern? | Default: the last six monthly cohorts. The April cohort is flagged by the diagnostic. |

## 4. Method applied

### Step 1: Origination funnel

October figures: 40,000 applications started.

| Stage | Count | Rate | Illustrative range | Alert line | Status |
|---|---|---|---|---|---|
| Completed | 30,000 | 75.0% (30,000 of 40,000) | 65 to 75% | 55% | OK |
| Bureau pass | 18,000 | 60.0% (18,000 of 30,000) | 55 to 65% | 45% | OK |
| Approved | 12,600 | 70.0% (12,600 of 18,000) | 55 to 70% | 40% | OK, at the top of range |
| Accepted | 9,450 | 75.0% (9,450 of 12,600) | 70 to 80% | 60% | OK |
| Disbursed | 8,505 | 90.0% (8,505 of 9,450) | 90 to 95% | 85% | OK |
| End-to-end | 8,505 | 21.3% (8,505 of 40,000) | 12 to 26% | 5% | Within range |

Approval rate in September was 62%, so October's 70% is a rise of 8 points. That is above the 5-point line, so it is an early warning (Step 4).

### Step 2: Days-past-due buckets and flows

Outstanding balance: 500,000,000 units.

| Bucket | Units | Share | Alert line | Status |
|---|---|---|---|---|
| Current | 440,000,000 | 88.0% | Below 80% | OK |
| 1 to 30 DPD | 42,500,000 | 8.5% | Above 15% | OK |
| 31 to 60 DPD | 12,000,000 | 2.4% | Above 7% | OK |
| 61 to 90 DPD | 3,000,000 | 0.6% | Above 4% | OK |
| 90+ DPD | 2,500,000 | 0.5% | Above 3.5% | OK |

Check: 440,000,000 + 42,500,000 + 12,000,000 + 3,000,000 + 2,500,000 = 500,000,000 units.

Flow: 8% of the 1 to 30 bucket moved into 31 to 60 in 30 days. That is 8% of 42,500,000 = 3,400,000 units. The illustrative ceiling of 12% would be 5,100,000 units, so the flow is inside the ceiling. Cross-check with Step 5: the 1 to 30 collection efficiency is 92.0%, so at most 8% can roll forward, and 8% matches.

### Step 3: Net credit margin

- Interest income: 16.0% of balance a year.
- Credit losses: 2.0% annual default rate x 80% loss given default = 1.6%.
- Cost of funds: 8.5%.
- Servicing cost: 2.0%.

NCM = 16.0 - 1.6 - 8.5 - 2.0 = 3.9%. The illustrative target is 4%, so NCM is 0.1 points below it.

The 2.0% is an annual default rate for the book: a flow over a year, before recoveries. It is not the 0.5% 90+ DPD share, which is a stock on one date.

### Step 4: Early warnings

| Indicator | Reading | Alert line | Status |
|---|---|---|---|
| Blended collection efficiency, month on month | 88.5% in September, 82.7% in October: a fall of 5.8 points | Fall of more than 2 points | ALERT |
| Approval rate, month on month | 62% to 70%: a rise of 8 points | Rise of more than 5 points | ALERT |
| First instalment miss | 390 of 8,505 new loans, which is 4.6% | Above 4% | ALERT |
| Top three regions' share of new loans | 18%, up from 17% three months ago: a rise of 1 point | Rise of more than 5 points | OK |
| Average debt-to-income, October cohort | 38% | Above 40% alert line (illustrative benchmark 35%) | OK, above the 35% benchmark |
| 1 to 30 DPD in the newest cohort against a six-month-old cohort | Not measured this week | 1.5 times | Gap |

The Step 2 flow check (8%, ceiling 12%) does not fire.

Alert count: 3. Rule: two or more alerts call for a portfolio review within 48 hours (illustrative). The PM is asked to convene it. The owner decides who attends.

### Step 5: Collection efficiency

| Bucket | Overdue balance | Collected | Efficiency | Target | Review line | Critical line | Status |
|---|---|---|---|---|---|---|---|
| 1 to 30 DPD | 42,500,000 | 39,100,000 | 92.0% | Above 95% | Below 92% | Below 88% | At review line, OK |
| 31 to 60 DPD | 12,000,000 | 8,280,000 | 69.0% | Above 75% | Below 70% | Below 60% | Review |
| 61 to 90 DPD | 3,000,000 | 1,500,000 | 50.0% | Above 50% | Below 45% | Below 35% | OK, at target |
| 90+ DPD | 2,500,000 | 750,000 | 30.0% | Above 30% | Below 25% | Below 15% | OK, at target |
| Blended | 60,000,000 | 49,630,000 | 82.7% | Above 90% | Below 87% | Below 82% | Review |

Checks: 39,100,000 + 8,280,000 + 1,500,000 + 750,000 = 49,630,000. 49,630,000 divided by 60,000,000 = 82.7%. The 31 to 60 bucket is 8,280,000 divided by 12,000,000 = 69.0%.

The blended figure is below the review line but above the critical line. The 31 to 60 bucket is the weak point. Digital reminders work for the 1 to 30 bucket, so the collections lead should look at why 31 to 60 accounts are not curing.

> Regulation check: ask your compliance owner which contact times, conduct rules and notices apply to each collection step in each market, and whether a lending licence is required for the product. This skill does not state the rule.

### Step 6: Cohort (vintage) analysis

| Origination month | Volume (units) | 1 to 30 DPD at month 3 | 90+ DPD at month 6 | NCM at month 6 |
|---|---|---|---|---|
| Jan | 48,000,000 | 6.1% | 0.9% | 4.8% |
| Feb | 51,000,000 | 6.5% | 1.1% | 4.6% |
| Mar | 53,500,000 | 7.0% | 1.6% | 4.1% |
| Apr | 49,800,000 | 7.8% | 2.4% | 3.7% |

Reading: the April cohort is at month 6 in October. Its 90+ share is 2.4%, against 0.9% for January at the same age. The ratio is 2.4 divided by 0.9 = 2.7 times, which is above the 1.5 times line. The diagnostic runs.

Diagnostic checklist:
1. Approval rate rose by more than 5 points in April? Yes. It rose 7 points, from 55% in March to 62% in April.
2. Average debt-to-income above the 40% alert line (Step 4)? No. It was 38% for approved borrowers: above the illustrative 35% benchmark, below the alert line.
3. One new region above 15% of volume? No. The largest new region was 11%.
4. Paid-acquisition share up by more than 10 points? No. It rose by 4 points.
5. External event in the window? None recorded.

One of five checks fires: the approval rate. Debt-to-income does not fire, because it is above benchmark but below the alert line. The likely cause is that approval loosened in April. This is a hypothesis to test, not a finding.

Owners: credit policy lead to review April's approval criteria by segment, with a date set by the owner.

March cohort: 90+ share at month 6 is 1.6%, against 0.9% for January. The ratio is 1.6 divided by 0.9 = 1.8 times, which is above the 1.5 times line. Its diagnostic is a Full-review item, so it is recorded as a gap here and not run.

### Step 7: Summary against the lines

Balance and bucket shares are compared week on week. Collection efficiency and approval are compared month on month, as Step 4 requires. The first instalment miss is the October figure.

| Measure | Previous | Current | Status |
|---|---|---|---|
| Outstanding balance | 498,000,000 | 500,000,000 | Growing |
| 1 to 30 DPD share, week on week | 8.2% | 8.5% | OK |
| 31 to 90 DPD share, week on week | 3.0% | 3.0% | OK |
| 90+ DPD share, week on week | 0.5% | 0.5% | OK |
| Blended collection efficiency, month on month | 88.5% (September) | 82.7% (October) | ALERT against 87% |
| First instalment miss, October | Not compared | 4.6% | ALERT against 4% |
| Approval rate, month on month | 62% (September) | 70% (October) | ALERT on a 5-point rise |

### Step 8: Net credit margin levers (Full review, not run here)

NCM is 3.9%, which is 0.1 points below the illustrative 4% target. Standard review records the gap and stops there. The ranked levers, the model of each lever and one owner per lever are a Full-review item. The PM can ask for them.

## 5. The filled summary

```markdown
# Lending analytics: salary-linked personal loans, October

**Depth:** Standard review. **Owners:** credit policy [name, default], collections [name, default], finance [name, default].

## Portfolio summary

- Outstanding: 500,000,000 units. New loans in October: 8,505. Average term: not provided.

## Days-past-due health

| Bucket | Share of portfolio | Change on last week | Status |
|---|---|---|---|
| Current | 88.0% | Not provided | OK |
| 1 to 30 DPD | 8.5% | Up 0.3 points | OK |
| 31 to 90 DPD | 3.0% | No change | OK |
| 90+ DPD | 0.5% | No change | OK |

Flow, 1 to 30 into 31 to 60 in 30 days: 8% (illustrative ceiling 12%). OK.

## Net credit margin

- Interest income 16.0%, credit losses 1.6%, cost of funds 8.5%, servicing cost 2.0%.
- **NCM: 3.9%.** Target: 4% (illustrative).

## Collection efficiency

| Bucket | Efficiency | Status |
|---|---|---|
| 1 to 30 DPD | 92.0% | At review line, OK |
| 31 to 60 DPD | 69.0% | Review |
| 61 to 90 DPD | 50.0% | OK |
| 90+ DPD | 30.0% | OK |
| Blended | 82.7% | Review |

## Funnel

Completion 75.0%, bureau pass 60.0%, approval 70.0%, acceptance 75.0%, disbursement 90.0%. End-to-end 21.3%, within the illustrative 12 to 26% range and above the 5% alert line.

## Early warnings firing this week

1. Blended collection efficiency fell 5.8 points: 88.5% to 82.7%. Action: collections lead, by the portfolio review.
2. Approval rate rose 8 points: 62% to 70%. Action: credit policy lead, by the portfolio review.
3. First instalment miss at 4.6% of new loans. Action: credit policy lead, by the portfolio review.

Alert count: 3. Portfolio review within 48 hours: yes, recommended. The PM convenes it.

## Cohort under review

- April cohort: 90+ DPD at month 6 = 2.4%, against 0.9% for January at the same age.
- Diagnostic: approval rate rise fired. Debt-to-income at 38% is below the 40% alert line. One of five checks.
- Likely cause: approval loosened in April. A hypothesis to test.
- Action: credit policy lead to review April approval criteria by segment. Date set by the owner.

## Net credit margin levers

Not in this depth (Standard review). The gap to the 4% target is recorded above.

## Decisions and owners

- Portfolio review within 48 hours, convened by the PM. Owner of the decision: PM (default). Not yet confirmed.

## Numbers used
| Number | Value | Source |
|---|---|---|
| 90+ DPD (NPA) alert | 3.5% | Placeholder ⚠ |
| Blended collection efficiency alert | 87% | Placeholder ⚠ |
| First instalment miss alert | 4% | Placeholder ⚠ |
| Approval rate early warning | 5-point rise | Placeholder ⚠ |
| Net credit margin target | 4% | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- Every threshold above is illustrative. The credit policy lead has not replaced them with the team's baseline.
- The 2.0% annual default rate and the 80% loss given default are assumptions. They are not measured from the book.
- The 1 to 30 DPD check for the newest cohort against a six-month-old cohort was not measured this week.
- The current-bucket change for last week was not provided. Other bucket changes are week on week, from Step 7.
- The March cohort (1.8 times the January 90+ share) also crosses the 1.5 times line. Its diagnostic is a Full-review item, not run at Standard depth.
- The NCM levers are not ranked at Standard depth. The PM can request a Full review for them.
- Collections by channel are not in the data. The channel choice for 31 to 60 is unknown.
- Average term is not in the data.
- The April cohort's 90+ share at month 6 needs confirming against the loan-level file.
- The regulation check is not done. Compliance has not confirmed the collection rules for the 31 to 60 bucket.
```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Quick check:** "Weekly check for our salary-linked loans. 1 to 30 DPD is 9.0%, 31 to 60 DPD is 2.1%, 90+ DPD is 0.4%, and nothing else changed. Is there anything to alert on?"
2. **Standard review:** "We tightened approval in May. Collections in the 31 to 60 bucket fell from 90% to 84%. What should we check first?"
3. **Full review:** "Our NCM is 3.4%, and two cohorts are above 1.5 times the earlier cohort's 90+ share. We are considering a higher rate for the weakest segment and a lower approval rate. Which should we model first?"
