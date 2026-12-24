# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. Every rate, threshold and tenure is illustrative. Replace each with your own figure.

Archetype: a savings and payments app with 800,000 active users wants to launch its first credit product, a revolving credit line.

## 1. The prompt

> We have 800,000 active wallet users. About 280,000 have 12 or more months of history. Verified salary credits cover about 28% of actives. Our 800-user pilot showed the behavioural score predicted repayment. Cost of funds is 9.5% and we can carry about 8% expected loss on the lowest risk tier. We want a revolving credit line. Design it.

## 2. Depth offered and chosen

The agent scores the readiness check, then recommends a depth. A credit line will be underwritten and priced, so the picking rule gives Standard plan. The agent offers the menu:

- Quick check, about 5 minutes: readiness score, product order, one page limit and rate sketch.
- Standard plan, about 15 to 20 minutes: readiness, scorecard, rate build, collection rail choice and unit economics.
- Full pack, 30 minutes or more: Standard plus repayment design, nudge cadence and a 12-month roadmap.

The PM chooses **Standard plan**, which matches the recommendation. Route note: the brief does not say whether a lending licence is held. The compliance owner confirms it. If a licence is needed and not held, the Full pack trigger applies and this plan moves to Full pack.

## 3. The questions

The prompt already answers Q1 to Q3, so they are recorded as answered. Q4 and Q5 are not asked at this depth.

| # | Question | Answer |
|---|---|---|
| 1 | Which credit product, for which segment, in one sentence? | A revolving credit line for active wallet users with a verified or estimated income signal. |
| 2 | How many active users, and what share has 12 or more months of history? | 800,000 active users. 280,000 have 12 or more months of history, which is 35%. |
| 3 | Cost of funds, and the first-year expected loss the book can carry? | Cost of funds 9.5%. Expected loss 8% on the lowest risk tier. |
| 4 | Can the repayment rail set up a recurring debit in the app? | (not asked at this depth; default used: no) |
| 5 | Target date for the first external customer? | (not asked at this depth; default used: none) |

## 4. Readiness check

| Check | Evidence | Point |
|---|---|---|
| At least 30% of actives have 12 or more months of history (illustrative) | 35% | 1 |
| At least 40% of actives have a verified income signal (illustrative) | 28% | 0 |
| Balance and savings data is clean enough for a savings rate per user | Yes, per the brief | 1 |
| A pilot of 500 to 1,000 users shows the behavioural score predicts repayment | 800-user pilot, predictive per the brief | 1 |

Score: 3 of 4. **Recommendation: Proceed.** The agent recommends a credit line first, because the readiness score is 3 and the product order rule for a revolving line applies. Engagement is not in the brief. The default assumes it is above the illustrative 30% threshold. That is a gap.

The income check fails on verified salary (28% against 40%), so most applicants fall to the estimated inflow band.

## 5. Scorecard and one applicant

Applicant (illustrative): bureau score 720, verified salary credit of 40,000 a month, savings rate 22%, 45 transactions a month, no bounced debits, a balance above one instalment for 25 days a month, and no inbound credit from lending apps.

| Layer | Evidence | Points |
|---|---|---|
| Bureau | 720, in the 700 to 749 band | 28 of 40 |
| Income | Verified salary of 40,000, in the middle band (25,000 to 50,000) | 25 of 35 |
| Behaviour | Mandate not scored (Q4 default: no in-app mandate). Savings rate 6, no bounced debits 5, above 40 transactions 3, balance 25 days 2, no lending app inflow 2: 18 of 18 available, rescaled to 25 (18 × 25 ÷ 18 = 25) | 25 of 25 |
| Total | 28 + 25 + 25 | 78 of 100 |

Decision: **Approve, Tier 2.** The matrix gives a limit of income times 0.3, which is 40,000 times 0.3 = 12,000. The cap of 100,000 is not reached, so the limit is 12,000.

Rate: the matrix band for Tier 2 is 22.2 to 28%, starting at the step 4 minimum rate. The example prices at **22.2%**, the bottom of the band, to win early customers.

## 6. Rate build

| Component | Tier 2 |
|---|---|
| Cost of funds | 9.5% |
| Expected loss 13% times (1 minus 45% recovery) | 7.2% |
| Operating cost | 2.5% |
| Target margin | 3.0% |
| Minimum rate | 22.2% |

Check: 9.5 + 7.2 + 2.5 + 3.0 = 22.2. Rate used: 22.2%, chosen by the PM.

## 7. Collection rail

Q4 is not asked, so the default applies: no recurring debit from inside the app. The primary rail is a manual payment with reminders, and the nudge cadence from step 5 applies. The fallback is a legacy mandate, set up only with the customer's agreement. Recommend adding a recurring debit mandate before the book scales. The owner decides and records the choice.

## 8. Unit economics (illustrative)

The portfolio view uses the step 6 targets.

The loss inputs start from the Tier 2 row of the step 4 rate build (expected loss 13%, recovery 45%, operating cost 2.5%), so the portfolio view and the rate use one set of figures.

| Metric | Calculation | Value | Target (illustrative) |
|---|---|---|---|
| Gross default rate | Tier 2 expected loss, step 4 | 13% | Below 15% |
| Recovery rate | Tier 2 recovery, step 4 | 45% | Above 50%, not met |
| Net credit loss | 13% times (1 minus 45%) = 7.15, rounded | 7.2% | Below 7.5% |
| Net interest margin | Assumed | 11% | Above 8% |
| Operating cost | Tier 2 operating cost, step 4 | 2.5% | n/a |
| Margin after variable costs | 11% minus 7.2% minus 2.5% | 1.3% | n/a |

Book of 100 million units in year 1 (illustrative): revenue 11.0 million, credit loss 7.2 million, operating cost 2.5 million, profit 1.3 million. The book is profitable before fixed costs.

Fixed costs are not in the brief. Default used: 1.2 million a year (illustrative), covering funding set-up, licence, technology and team. The PM supplies the real figure.

Break-even book = 1.2 million divided by 1.3% = **92.3 million units**. The year 1 target of 100 million clears it: 100 million times 1.3% is 1.3 million, less 1.2 million of fixed costs, leaves 0.1 million. The margin is thin at that size. The owner decides whether the margin holds at scale.

## 9. Filled design

```markdown
# Credit product design: revolving credit line

**Product and segment:** A revolving credit line for active wallet users with a verified or estimated income signal.

**Readiness:** score 3 of 4. 35% of actives have 12 or more months of history. 28% have a verified income signal. Clean savings data. Pilot predictive. Recommendation: Proceed. Owner: the PM, deputy the risk lead.

**Product order:** Credit line first. Readiness is 3 of 4 and the line suits the savings and payments base.

**Underwriting basis:** Bureau-first until 12 months of behavioural data exists for the pilot cohort. Approval target: 25 to 30% (illustrative, bureau-first).

## Scorecard

| Layer | Points | Basis |
|---|---|---|
| Bureau | 28 of 40 | Band 700 to 749 |
| Income | 25 of 35 | Verified salary, middle band |
| Behaviour | 25 of 25 | Mandate not scored (no in-app mandate). Other five features rescaled from 18 of 18 to 25 |
| Total | 78 of 100 | Approve, Tier 2. Limit 12,000 |

## Rate

Cost of funds 9.5% + expected loss times (1 minus recovery) 7.2% + operating cost 2.5% + target margin 3.0% = minimum rate 22.2%. Rate used: 22.2%. Chosen by: the PM.

## Repayment and collections

- Primary rail: manual payment with reminders. Fallback: legacy mandate, with customer agreement.
- First-attempt success target: above 95% (illustrative), measured on the team's own data once live.
- Nudge cadence: as step 5 of the skill.

## Unit economics

| Metric | Value | Target (illustrative) |
|---|---|---|
| Gross default rate | 13% | Below 15% |
| Recovery rate | 45% | Above 50%, not met |
| Net credit loss | 7.2% | Below 7.5% |
| Net interest margin | 11% | Above 8% |
| First-attempt collection success | Not yet measured | Above 95% |
| Acquisition payback | Not yet measured | Below 12 months |

Break-even book: 1.2 million a year (illustrative) divided by 1.3% = 92.3 million units.

## Owners and decisions

| Date | Decision | Owner |
|---|---|---|
| Recorded at sign-off | Rate used 22.2%, the bottom of the Tier 2 band | The PM |
| Recorded at sign-off | Primary rail is manual payment until a recurring debit is added | The PM |

Credit policy owner: the risk lead, deputy not named. Collections owner: not named.

## Roadmap (12 months)

| Stage | Product | Move on when |
|---|---|---|
| Months 0 to 3 | Credit line, small limits | First-attempt success above 95% and net credit loss below 7.5% for two cohorts |
| Months 4 to 9 | Instalment loan for customers with a bureau file and 12 or more months of history | Net credit loss within target for two vintages |
| Months 10 to 12 | Review pay later with `buy-now-pay-later-design` (Fintech plugin) | Line has 12 or more months of repayment data |

## Numbers used
| Number | Value | Source |
|---|---|---|
| Expected loss, lowest tier | 8% | Yours |
| Cost of funds | 9.5% | Yours |
| Behavioural history | 12 months | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- Verified income is 28%, below the 40% check. Most applicants use the estimated band, which limits the income layer.
- Engagement threshold not checked. Default used: above 30% (illustrative).
- Fixed annual costs of 1.2 million are illustrative. The PM supplies the real figure.
- Gross default of 13% and recovery of 45% are the Tier 2 expected loss and recovery from step 4, not observed rates. Recovery misses the 50% target. The team replaces both with its own figures.
- Net interest margin of 11% is assumed. Rate less cost of funds is 22.2% minus 9.5%, which is 12.7% before losses. Confirm the 11% figure against the book.
- Scorecard bands, approval target and income thresholds are illustrative. Replace them with the bureau's bands and the pilot results.
- Credit policy deputy and collections owner are not named.
- Recurring debit not available, so the primary rail is manual. Default used. The mandate feature is not scored, so the behaviour layer is rescaled.
- Lending licence position not stated in the brief. The route to Standard depends on the compliance owner's answer.
- Regulation check not done: lending licence, affordability, pricing disclosure and collection conduct. Ask the compliance owner.
- Privacy check not done. The scorecard uses account data from the app.
- Pilot result is recorded as predictive in the brief. Confirm it with `cohort-analysis` (Analytics plugin) before the scorecard sets limits.
```

## 10. Try it yourself

Paste any of these prompts to run the skill.

1. **Quick check, the readiness score is low:** "We are a savings app with 150,000 users. About 20% have a year of history. We have no verified income data. Can we launch a credit line this quarter?"
2. **Instalment loan with a rate question:** "We want an instalment loan for customers with a bureau file. Tier 3 customers would pay 22% a year. Their cost of funds is 9.5%, expected loss 20% and recovery 35%. Is the rate enough?"
3. **Unit economics after launch:** "Our credit line has a gross default rate of 12%, recovery of 40% and net interest margin of 10%. Operating cost is 3%. Is the book profitable at 60 million units?"
