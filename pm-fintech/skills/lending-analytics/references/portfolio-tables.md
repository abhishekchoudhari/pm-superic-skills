# Lending analytics tables

Illustrative tables for lending analytics: origination funnel ranges, days-past-due buckets, net credit margin levers, early warning indicators, collection efficiency lines and a sample cohort table. Every range and alert line is illustrative. Replace each with your own. The end-to-end funnel range and alert line are not set separately. They multiply out from the stage figures: the stage lows give 0.65 × 0.55 × 0.55 × 0.70 × 0.90, about 12%; the stage highs give 0.75 × 0.65 × 0.70 × 0.80 × 0.95, about 26%; the stage alert lines give 0.55 × 0.45 × 0.40 × 0.60 × 0.85, about 5%. Recompute all three if a stage line changes.

## Origination funnel stages

| Stage | Definition | Illustrative range | Alert if below |
|---|---|---|---|
| Application completion | Completed applications divided by started | 65 to 75% | 55% |
| Bureau pass | Passed checks divided by completed | 55 to 65% | 45% |
| Approval | Approved divided by passed checks | 55 to 70% | 40% |
| Acceptance | Customers who accept the offer divided by approved | 70 to 80% | 60% |
| Disbursement | Disbursed divided by accepted | 90 to 95% | 85% |
| End-to-end conversion | Disbursed divided by applications started | 12 to 26% (follows from the stage ranges) | 5% (follows from the stage alert lines) |

## Days-past-due buckets

| Bucket | Definition | Illustrative normal share | Alert if above | Classification |
|---|---|---|---|---|
| Current | 0 days past due | Above 85% | Below 80% | Healthy |
| 1 to 30 DPD | 1 to 30 days overdue | 7 to 12% | 15% | Early delinquency |
| 31 to 60 DPD | 31 to 60 days overdue | 3 to 5% | 7% | Serious delinquency |
| 61 to 90 DPD | 61 to 90 days overdue | 1 to 2% | 4% | Pre-non-performing |
| 90+ DPD | Over 90 days overdue | Below 3% for personal loans | 3.5% | Non-performing asset (NPA) |

## Net credit margin levers (not ranked)

| Lever | Typical effect (illustrative) | Time to effect | Trade-off |
|---|---|---|---|
| Lower the annual default rate by tightening policy for the weakest segment | +0.5 to 1.5 points | 60 to 90 days | Lower volume in the short term |
| Improve collection efficiency by 5 points | +0.3 to 0.6 points | 30 to 60 days | Needs a collections process change |
| Raise the rate for a higher-risk segment | +0.5 to 1.0 points | About 30 days | Acceptance may fall |
| Lower the cost of funds with a larger deposit base | +0.5 to 1.5 points | 6 to 18 months | Structural. Needs balance sheet growth |
| Lower the servicing cost by automation | +0.3 to 0.8 points | 60 to 120 days | Needs engineering investment |
| Improve approval with a behavioural model | +0.2 to 0.5 points | 90 to 180 days | Needs model development |

## Early warning indicators

| Indicator | Alert line (illustrative) | Why it leads NPA |
|---|---|---|
| 1 to 30 DPD rate in the newest cohort | More than 1.5 times the rate of a six-month-old cohort at the same age | The newest cohort is weaker, and it will reach 90+ days later |
| Blended collection efficiency, 30-day | Falls by more than 2 points month on month | Early delinquencies cure less, so migration to 90+ accelerates |
| Share of new disbursements in the top three regions | Rises by more than 5 points over three months | A local shock hits a concentrated book |
| Average debt-to-income of a monthly cohort | Above 40% alert line (illustrative benchmark 35%) | Highly leveraged borrowers default more often |
| Approval rate | Rises by more than 5 points month on month | Policy is loosening before defaults show it |
| First instalment miss | More than 4% of new disbursements | A first miss is a strong predictor of later NPA |

## Collection efficiency targets

| Bucket | Target (illustrative) | Review line | Critical line |
|---|---|---|---|
| 1 to 30 DPD | Above 95% | Below 92% | Below 88% |
| 31 to 60 DPD | Above 75% | Below 70% | Below 60% |
| 61 to 90 DPD | Above 50% | Below 45% | Below 35% |
| 90+ DPD | Above 30%, with active recovery | Below 25% | Below 15% |
| Blended | Above 90% | Below 87% | Below 82% |

## Cohort table format (illustrative figures)

Table format (the figures are illustrative; only the thresholds are labelled):

```
Origination  Volume       1-30 DPD %   90+ DPD %   NCM
month        (units)      at month 3   at month 6  at month 6
-----------------------------------------------------------------
Jan          48,000,000   6.1%         0.9%        4.8%
Feb          51,000,000   6.5%         1.1%        4.6%
Mar          53,500,000   7.0%         1.6%        4.1%
Apr          49,800,000   7.8%         2.4%        3.7%   <- review
```

## Weekly portfolio health table

Used in Step 7. Thresholds are illustrative. Replace them with your own.

| Measure | Check | Last week | This week | Status |
|---|---|---|---|---|
| Outstanding balance (units) | Total principal | [x] | [y] | Growing, stable or declining |
| 1 to 30 DPD share | Share of portfolio | [x]% | [y]% | OK or ALERT against 15% |
| 31 to 90 DPD share | Share of portfolio | [x]% | [y]% | OK or ALERT against 7% and 4% |
| 90+ DPD share | Share of portfolio | [x]% | [y]% | OK or ALERT against 3.5% |
| Blended collection efficiency | Collected divided by overdue | [x]% | [y]% | OK or ALERT against 87% |
| First instalment miss | Missed divided by new disbursements | [x]% | [y]% | OK or ALERT against 4% |
| Approval rate | Approved divided by passed checks | [x]% | [y]% | OK or ALERT on a 5-point rise |

## Cohort diagnostic checklist (Step 6)

Run this when a cohort's 90+ share is at least 1.5 times an earlier cohort's share at the same age (illustrative).

1. Did the approval rate rise by more than 5 points in that origination month?
2. Did the average debt-to-income of approved borrowers rise above the 40% alert line in Step 4 (illustrative benchmark 35%)?
3. Did one new region account for more than 15% of volume (illustrative)?
4. Did the paid-acquisition share of volume rise by more than 10 points (illustrative)?
5. Did an external event fall in the origination window, such as a sector shock or a rate change?
