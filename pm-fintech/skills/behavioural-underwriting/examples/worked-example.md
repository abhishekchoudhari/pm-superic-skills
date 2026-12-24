# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The thresholds, weights and rates are illustrative. Replace them with the team's own figures.

Archetype: a small credit line for users of a household budgeting app, with 10,000 applicants in the backtest. Amounts are in the company's currency.

## 1. The prompt

> We want to offer a small credit line to our budgeting app users. We have six months of app activity and salary-style deposits for most of them. Build the underwriting model.

## 2. Depth offered and chosen

The agent scores this as a new score for a new product. It recommends Standard model design and offers the menu:

- Quick check, about 5 minutes: signal list, score bands and decision rules on one page.
- Standard model design, about 15 to 20 minutes: signal table with calculations, weights, bands, validation plan, fairness and explainability plan.
- Full pack, 30 minutes or more: Standard plus backtest design, monitoring specification and customer message set.

The PM chooses **Standard model design**. The backtest design and monitoring specification go to the gaps list.

Why Standard and not Full pack: this is a first product, so there is no existing model or book. The Full pack trigger (automatic approvals in a new segment of an existing model) does not apply, even though the 80 and above band approves automatically.

## 3. The questions

Standard depth asks Q1 to Q3. Q4 and Q5 are not asked at this depth, so their defaults are used.

| # | Question | PM's answer |
|---|---|---|
| 1 | Which decision does the score drive? | Approval and limit for the credit line. Price is a fixed band set by risk. |
| 2 | Which data, and how far back? | Six months of app activity and deposits for most users. Repayment history is not held because this is a first product. |
| 3 | How many accounts with a known outcome, and the default rate? | About 10,000 applicants with outcomes from a pilot. The pilot approved every applicant at one small fixed limit, so outcomes cover the whole score range, but only at that limit. Default rate unknown. Use 5% (illustrative) as a planning figure. |
| 4 | Protected characteristics and fairness testing? | (Not asked at this depth; default used.) None collected. Fairness testing waits for the legal owner. |
| 5 | Does a person review declines? | (Not asked at this depth; default used.) A person reviews every account in the manual review band. |

## 4. Method applied

### Step 1: Signals

Five signals are chosen. Each has data for at least 80% of applicants (illustrative), so all five stay.

| Signal | Source | Calculation | Coverage | Customer can act |
|---|---|---|---|---|
| Income regularity | Deposits from employers | 100 minus the coefficient of variation of the main deposit, over six months | 85% | Yes: move pay to the account on a fixed day |
| Income level | Deposits | Monthly verified inflow ÷ 5,000 × 100, capped at 100 | 85% | No, in the short term |
| Spending stability | Outflows | 100 minus the coefficient of variation of monthly outflow | 92% | No, in the short term |
| Savings trend | Month-end balance | Rises out of five month-on-month changes × 100 | 90% | Yes: save a fixed amount each month |
| Engagement | App activity | Active days in the last 30 ÷ 20 × 100, capped at 100 | 98% | Yes |

Tenure is left out of this first version. On a new product, the six-month history window already covers it, and the PM accepted leaving it out (recorded in the decisions below).

### Step 2: Score two applicants

**Applicant A** (a salaried user):

| Signal | Input | Score |
|---|---|---|
| Income regularity | Coefficient of variation 10% | 100 minus 10 = 90 |
| Income level | Verified inflow 4,000 ÷ 5,000 × 100 | 80 |
| Spending stability | Coefficient of variation 25% | 100 minus 25 = 75 |
| Savings trend | Four of five changes were rises | 4 ÷ 5 × 100 = 80 |
| Engagement | 14 active days in 30 | 14 ÷ 20 × 100 = 70 |

**Applicant B** (irregular income):

| Signal | Input | Score |
|---|---|---|
| Income regularity | Coefficient of variation 60% | 100 minus 60 = 40 |
| Income level | Verified inflow 2,000 ÷ 5,000 × 100 | 40 |
| Spending stability | Coefficient of variation 50% | 100 minus 50 = 50 |
| Savings trend | One of five changes was a rise | 1 ÷ 5 × 100 = 20 |
| Engagement | 6 active days in 30 | 6 ÷ 20 × 100 = 30 |

### Step 3: Weights and total score

Starting weights (illustrative): regularity 30, income level 20, spending stability 15, savings trend 20, engagement 15. Total 100.

Score = sum of (signal score × weight ÷ 100).

**Applicant A:**

| Signal | Score × weight | Contribution |
|---|---|---|
| Income regularity | 90 × 0.30 | 27.00 |
| Income level | 80 × 0.20 | 16.00 |
| Spending stability | 75 × 0.15 | 11.25 |
| Savings trend | 80 × 0.20 | 16.00 |
| Engagement | 70 × 0.15 | 10.50 |
| **Total** | | **80.75** |

**Applicant B:**

| Signal | Score × weight | Contribution |
|---|---|---|
| Income regularity | 40 × 0.30 | 12.00 |
| Income level | 40 × 0.20 | 8.00 |
| Spending stability | 50 × 0.15 | 7.50 |
| Savings trend | 20 × 0.20 | 4.00 |
| Engagement | 30 × 0.15 | 4.50 |
| **Total** | | **36.00** |

### Step 4: Decision bands

- **Applicant A, 80.75:** in the 80 and above band. Decision: **Approve**. Limit: 50% of verified monthly inflow = 50% × 4,000 = 2,000, capped at the product maximum of 800 (illustrative). Limit: **800**. Price band: lowest. The cap applies in every approve band, so a score of 70 (30% × 4,000 = 1,200, capped at 800) also gets 800, and the limit never falls as the score rises.
- **Applicant B, 36.00:** in the 20 to 39 band. Decision: **Manual review**. A person sets the limit and price band.

### Step 5: Validation

Backtest on 10,000 applicants: 7,000 for training, 3,000 for the hold-out test set. The hold-out contains 150 applicants who defaulted (5%, illustrative) and 2,850 who repaid. The hold-out was fixed before the test ran.

The model flags 600 hold-out applicants as likely to default: those with a total score below 40 (illustrative flag cut-off, fixed by the risk owner before the test ran). Of those, 81 defaulted.

| Metric | Working | Result | Target (illustrative) | Status |
|---|---|---|---|---|
| AUC | Illustrative backtest output | 0.76 | 0.70 or more | Met |
| Precision | 81 ÷ 600 | 13.5%, which is 2.7 times the 5% book rate | At least 2 times the book rate (10%) | Met |
| Recall | 81 ÷ 150 | 54.0% | 60% or more | Not met |

Check: 81 flagged defaulters + 69 unflagged defaulters = 150. Flagged 600 + unflagged 2,400 = 3,000. Flagged share = 5% × 54% ÷ 13.5% = 20%, which matches 600 ÷ 3,000. The targets are consistent: 13.5% precision and 54% recall at a 5% default rate imply a 20% flagged share and an AUC above 0.68, so an AUC of 0.76 is plausible.

Decision, from the validation table: AUC at target, recall below target. Recommend moving the flag cut-off (a higher cut-off flags more accounts, which lifts recall and lowers precision) or adding a signal. Then re-test on a fresh hold-out. The risk owner decides and records the choice.

Outcomes come from a pilot that approved every applicant at a small fixed limit, so the backtest saw the applicants the model would decline. The default rates may differ at the live limits, so the result is read as a first estimate.

### Step 6: Fairness check

The legal owner defines the groups, and in this example none is collected (Q4 default), so fairness testing on real data waits for the legal owner. The figures below are test-only numbers, shown only to demonstrate the arithmetic. They are not results. The group labels X and Y stand in for whatever groups the legal owner approves.

Group sample: a separate 3,000-application sample from the current rule set, not the hold-out.

| Group | Applicants | Approval rate | Approved | Average income regularity | Average engagement |
|---|---|---|---|---|---|
| Group X | 1,800 | 34% | 612 | 72 | 60 |
| Group Y | 1,200 | 27% | 324 | 71 | 48 |

Group sizes check: both groups are above the 200-account minimum (illustrative). The standard error of the gap is about 1.7 points: sqrt(0.34 × 0.66 ÷ 1,800 + 0.27 × 0.73 ÷ 1,200) = 0.017. A 7-point gap is about four standard errors, so it is not sampling noise at these sizes. The risk owner confirms the method.

- Approval gap: 34% minus 27% = 7 percentage points. Threshold 5 points or more (illustrative). **Breached. Investigate.**
- Income regularity averages differ by 1 point, so that signal does not explain the gap.
- Engagement averages differ by 12 points. Engagement may be acting as a proxy, or it may be a real difference in app use.

Options: remove engagement, lower its weight, or add a fairness constraint during training. The risk owner and legal owner decide. The PM records the decision as open until both owners answer.

### Step 7: Explainability and messages

Reason codes follow the rule in SKILL.md Step 7. Only actionable signals count for a review.

**Applicant B (manual review), shortfall = weight × (100 minus score) ÷ 100:**

| Signal | Shortfall | Actionable | Counts for reason codes |
|---|---|---|---|
| Income regularity | 30 × 60 ÷ 100 = 18.0 | Yes | Rank 1 |
| Savings trend | 20 × 80 ÷ 100 = 16.0 | Yes | Rank 2 |
| Engagement | 15 × 70 ÷ 100 = 10.5 | Yes | Rank 3 (not used) |
| Income level | 20 × 60 ÷ 100 = 12.0 | No | Excluded |
| Spending stability | 15 × 50 ÷ 100 = 7.5 | No | Excluded |

Reason codes for Applicant B: income regularity and savings trend. Engagement is third, so it is not a reason code.

**Applicant A (approved), contribution from Step 3:** income regularity 27.00 is first, and income level 16.00 ties with savings trend 16.00. The tie goes to income level, which is earlier in the signal table. The top two are income regularity and income level.

Messages:

- **Applicant A (approved):** "You are approved for a limit of 800. Your price band is the lowest we offer. This is based on your regular income deposits and your verified income level."
- **Applicant B (manual review):** "We need a person to review your application. The main factors are the irregular timing of your income and the falling trend in your savings balance. You can ask for a review."

### Step 8: Monitoring

The monitoring specification is not built at Standard depth. The measures in the skill (approval rate, default rate by band, AUC, approval gap, review turnaround) apply from launch.

## 5. Filled plan

```markdown
# Behavioural underwriting plan: budgeting app credit line

**Decision the score drives:** approval and limit. Price is a fixed band set by risk.

**Owners:** risk owner (name needed). Compliance owner (name needed). Product manager (name needed). **Depth:** Standard model design.

## Signals

| Signal | Source | Calculation | Starting weight (illustrative) | Coverage | Customer can act (yes or no) |
|---|---|---|---|---|---|
| Income regularity | Employer deposits | 100 minus coefficient of variation, six months | 30 | 85% | Yes |
| Income level | Deposits | Verified inflow ÷ 5,000 × 100, capped | 20 | 85% | No |
| Spending stability | Outflows | 100 minus coefficient of variation of monthly outflow | 15 | 92% | No |
| Savings trend | Month-end balance | Rises out of five changes × 100 | 20 | 90% | Yes |
| Engagement | App activity | Active days in 30 ÷ 20 × 100, capped | 15 | 98% | Yes |

Tenure is not weighted in this first version. Recorded in the decisions below.

## Score bands

| Score | Decision | Limit | Price band |
|---|---|---|---|
| Below 20 | Decline | None | None |
| 20 to 39 | Manual review | Set by reviewer | Set by reviewer |
| 40 to 59 | Approve | 15% of verified monthly inflow, capped at 800 | Highest |
| 60 to 79 | Approve | 30% of verified monthly inflow, capped at 800 | Middle |
| 80 and above | Approve | 50% of verified monthly inflow, capped at 800 | Lowest |

## Validation

- Split: training 7,000 / hold-out 3,000 (150 defaulters). Performance window: six months (illustrative).
- AUC: 0.76 (target 0.70, illustrative). Precision: 13.5% (target 2 times the book rate, illustrative). Recall: 54.0% (target 60%, illustrative).
- Outcomes cover: all pilot applicants, at one small fixed limit. Reject inference approach: not needed for the pilot, revisit once live approvals set the mix.
- Decision: move the flag cut-off or add a signal, then re-test on a fresh hold-out. Owner: risk owner. Pending.

## Fairness check

| Group | Approval rate | Price band | Default rate |
|---|---|---|---|
| Group X | 34% | Not yet measured | Not yet measured |
| Group Y | 27% | Not yet measured | Not yet measured |

- Gap: 7 points (Group X 1,800 applicants, Group Y 1,200). Threshold 5 points or more (illustrative). Breached. The figures are test-only; the groups come from the legal owner.
- Investigation: income regularity does not explain the gap (averages differ by 1 point). Engagement differs by 12 points and may be a proxy. Open, awaiting the legal owner.

## Explainability and messages

- Reason codes stored: yes, top two factors per decision.
- Messages drafted: approved, manual review. Declined message drafted, not shown here.

## Monitoring

| Measure | Frequency | Trigger (illustrative) |
|---|---|---|
| Approval rate | Monthly | Moves more than 5 points from plan |
| Default rate by band | Monthly, matured cohort | 20% or more different from expected |
| AUC | Quarterly | Below 0.65 |
| Approval gap | Quarterly | 5 points or more |
| Manual review turnaround | Monthly | Above the service level the owner sets |

## Decisions recorded

| Date | Decision | Owner |
|---|---|---|
| This plan | Tenure not weighted in the first version. The PM accepted this. | Product manager |
| This plan | Raise the cut-off or add a signal, then re-test on a fresh hold-out | Risk owner |
| This plan | Engagement fairness question left open pending legal answer | Legal owner |

## Regulation and privacy checks

- Regulation check: rate limits, disclosures, affordability checks and decision notice rules. Question to the compliance owner. Status: not started.
- Regulation check: which characteristics may be tested for fairness, and how. Question to the legal owner. Status: not started.
- Privacy check: the model uses app activity and deposit data for a new purpose. Question to the privacy owner. Status: not started.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Default rate when unknown | 5% | Placeholder ⚠ |
| Validation target, AUC | 0.70 | Placeholder ⚠ |
| Fairness gap | 5 points | Placeholder ⚠ |
| Band edges | 20, 40, 60, 80 | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- The AUC, precision and recall are example backtest outputs, built to agree with each other at a 5% default rate. A real backtest is not run.
- The 5% default rate is a planning figure, not observed.
- The 5,000 income ceiling, the 800 product maximum and the 20-day engagement scale are illustrative. The risk owner sets them.
- The band edges at 20, 40, 60 and 80, the flag cut-off of 40 and the 70/30 training and hold-out split are illustrative. The risk owner sets the edges and the cut-off before the test.
- The group figures in Step 6 are test-only arithmetic, not real results.
- The 50 neutral value for missing commitments is not used here, because no commitments exist. Confirm the value for later use.
- The six-month performance window is illustrative. The risk owner has not confirmed it.
- Fairness groups are not defined. The legal owner has not answered.
- Monitoring is not specified at Standard depth. A Full pack would add it.
- Owners are named by role only. Names are needed.
- The regulation and privacy checks have not been answered.
```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **New segment:** "We want to offer a short credit line to freelancers on our invoicing app. Their income is irregular and paid by invoice. Build the signal set and the score bands."
2. **Fairness gap:** "Our approval model shows a 9-point approval gap between two customer groups. Income regularity looks similar. What should we do before we change anything?"
3. **Existing score:** "Our score already runs in production. We want to add an engagement signal at 15% weight. Draft the validation plan and the rule for when we keep or drop it."
