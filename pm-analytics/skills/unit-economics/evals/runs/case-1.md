# Run: case 1 (current SKILL.md)

Depth: Standard model. Unit: paying customer, last quarter. Contribution: ARPU less store commission, hosting and support (variable costs); fixed salaries out. Targets (illustrative): 3x, under 12 months.
Contribution per customer per month: 10 x (1 - 0.15) - 1.00 - 0.50 = 7.00, margin 70%.
| Channel | Spend | New | Channel CAC | Fully loaded CAC |
|---|---|---|---|---|
| Paid social | 60,000 | 2,000 | 30 | 32 |
| Referral | 12,000 | 400 | 30 | 32 |
| Organic | 0 | 1,600 | 0 | 2 |
| Blended | 72,000 | 4,000 | 18 | 20 |
Referral incentives counted as spend.
LTV at 36 months, method A (churn observed, stable), 7.00 x (1 - (1 - churn)^36) / churn:
| Channel | Churn | LTV | LTV to CAC | Reading |
|---|---|---|---|---|
| Paid social | 8% | 83.15 | 2.60x | Marginal (under 3x) |
| Referral | 4% | 134.75 | 4.21x | At target |
| Organic | 5% | 117.91 | 58.96x | Not a meaningful ratio: only onboarding cost |
| Blended | | 102.21 | 5.11x | Hides paid social |
Simple payback: paid and referral 32 / 7 = 4.6 months; organic 0.3. Optimistic (ignores churn); curve and never-pay-back share: `payback-analysis` (Planning plugin), or paste the retention by month.
Snapshots, cumulative contribution at 12, 24, 36 months (net of fully loaded CAC at 36): paid 55.33, 75.67, 83.15 (51.15); referral 67.78, 109.30, 134.75 (102.75); organic 64.35, 99.12, 117.91 (115.91); blended 60.18, 88.41, 102.21 (82.21).
Sensitivity, paid social ratio (base 2.60x), plus or minus 20%: ARPU 1.97 to 3.23 (swing 1.26); CAC 3.25 to 2.17 (1.08); churn 3.10 to 2.22 (0.88); variable cost 2.82 to 2.38 (0.45). Top three: ARPU, CAC, churn. Churn is not symmetric: 20% lower churn raises lifetime by 25%, 20% higher cuts it by 17%. ARPU and variable cost overlap because the store commission is a share of revenue.
Incrementality: attributed counts. Some paid social and organic customers would have joined anyway, and some organic customers may come from paid exposure. No hold-out exists: listed as a gap. Do not read organic as free. Before scaling paid social, test incremental CAC; CAC also rises with spend, so re-run at the new level.
90-day plan (paid social below 3x): 1. ARPU, plan mix or add-on test on a new cohort, owner product lead, measure ARPU of the new cohort, readout day 45. 2. CAC, creative and bid tests, owner growth lead, measure fully loaded CAC, day 30. 3. Churn, first-month onboarding test, owner lifecycle lead, measure month 1 churn, day 60. Minimum 1,000 customers per arm.
Gaps: no hold-out; benchmarks none sourced, compared with own cohorts; 8% churn observed over how many months not stated. Your call on spend.
