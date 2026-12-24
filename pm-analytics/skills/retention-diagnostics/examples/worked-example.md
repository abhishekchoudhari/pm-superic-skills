# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The thresholds marked illustrative are starting defaults. Replace them with the team's own baselines.

Archetype: a language-learning app with 800,000 monthly active users and a paid monthly subscription. Retention for the March cohort has fallen, and the PM wants to know why.

## 1. The prompt

> Our March cohort is keeping fewer users past day 30 than January and February did. Why are people leaving?

## 2. Depth offered and chosen

The agent offers the depth menu, with Quick as the default:

- Quick diagnosis, about 30 minutes: curve read, failure type, top three hypotheses.
- Standard diagnosis, about 2 hours: Quick plus journey drop-off, churn type split, churn drivers by segment, leading indicators and a test plan for the top hypothesis.
- Full diagnosis, half a day or more: Standard plus a ranked test plan for each hypothesis and a tracking plan.

The agent recommends Full, because the decline may come from two plausible drivers across plan and channel. The PM chooses **Full diagnosis**.

## 3. The five questions

| # | Question | PM's answer |
|---|---|---|
| 1 | Which retention metric and definition does the team use? | Day 90 retention as a share of sign-ups: users still active on day 90, divided by all sign-ups in the cohort. Active means at least one completed lesson in the window. |
| 2 | What is the core action? | Completing a lesson. |
| 3 | What changed, and when did the decline start? | A new lesson list shipped in early March. The release date is not confirmed. |
| 4 | Which segments matter most? | Acquisition channel and first feature used. |
| 5 | Is there a cancel event, and does it record a reason? | A cancel event exists. The reason field is optional and mostly empty, so reasons are a gap. |

## 4. Step 1: Retention curve shape

Each cohort has 10,000 sign-ups. The analysis runs on 1 July, after the last March user reached day 90 on 29 June (rule 7), so every figure below is read in full.

| Cohort | Day 1 | Day 7 | Day 30 | Day 90 | Day 30 to day 90 drop |
|---|---|---|---|---|---|
| January | 39% | 25% | 16% | 10% | 6 points |
| February | 40% | 26% | 16% | 10% | 6 points |
| March | 40% | 26% | 15% | 6% | 9 points |

The later-to-earlier ratio (day 90 over day 30) is 0.63 for January (10 over 16), 0.63 for February, and 0.40 for March (6 over 15). March is below 0.55 (illustrative), so the core leaks. The day 7 and day 30 values match earlier cohorts closely, so the early loss is not the problem.

**Decision.** The steepest loss is in March from day 30 to day 90. There is no single-day cliff, because the drop is spread across the window. Step 4 (lifecycle) does not apply. The shape points to engagement, and Step 3 is the path.

**Activation check.** First lesson within 14 days, the same window as the journey table in Step 2: 6,000 of 10,000 in March (60%). February had the same 6,000. Activation is stable, so activation is not the failure type.

**Failure type:** Engagement. Confidence: Low, because the pattern shows in one cohort only. Two cohorts would make it Medium, and three would make it High.

## 5. Step 2: Journey drop-off

Counts are users, using a 14-day window for each step after sign-up.

| Step | Feb entering | Feb continuing | Feb drop-off | Mar entering | Mar continuing | Mar drop-off | Change |
|---|---|---|---|---|---|---|---|
| Sign-up to setup complete | 10,000 | 9,200 | 8% | 10,000 | 9,200 | 8% | 0 points |
| Setup complete to first lesson | 9,200 | 6,000 | 35% | 9,200 | 6,000 | 35% | 0 points |
| First lesson to second lesson | 6,000 | 4,200 | 30% | 6,000 | 3,840 | 36% | +6 points |

Check the arithmetic: 9,200 minus 6,000 is 3,200, and 3,200 over 9,200 is 35%. 6,000 minus 3,840 is 2,160, and 2,160 over 6,000 is 36%.

**Decision.** The second-lesson step rose by 6 points, which passes the 5-point change threshold. The release log and pricing changes were searched back one full 90-day cohort window before the decline began (look-back rule). The only entry is the new lesson list, shipped in early March. The timing fits, but the release date is not confirmed, so this is a candidate, not a finding.

**Split check.** The team has not yet split the drop by device or channel. That split is listed as a gap, because Step 6 uses channel and feature instead.

## 6. Step 3: Engagement and leading indicators

| Indicator | Current | Healthy (illustrative) | Warning (illustrative) | Status |
|---|---|---|---|---|
| Users who used only one feature by month 3 | 64% (February: 52%) | Two or more features used | Over 60% on one feature | Warning |
| Notification opt-out | 22% | Under 30% | Over 40% | Healthy |
| "How do I" support contacts | 0.4 per 100 monthly users | Under 0.5 | Over 1.5 | Healthy |
| Core action frequency, months 2 to 4 | Not pulled | Steady or rising | Falling for three weeks | Gap |

Check the arithmetic: 64% is 0.64 of users, which is above the 60% warning line. Feature breadth is the signal that fires.

**Decision.** The one-feature share rose from 52% to 64%, and it sits above the warning line. This supports an engagement failure and points to cross-use. Whether the new lesson list pushed the practice feature out of view is a question for the hypotheses in Step 7.

## 7. Step 5: Voluntary and involuntary churn

Users active on day 30 but not active on day 90 in March: 1,500 minus 600, which is 900 users lost.

| Class | Users | Share (of 900) |
|---|---|---|
| Voluntary (cancelled or deleted the account) | 510 | 56.7% |
| Involuntary (renewal payment failed, not recovered in the grace period) | 300 | 33.3% |
| Unknown (no event or reason) | 90 | 10.0% |

Check the arithmetic: 510 plus 300 plus 90 is 900. Shares are 510 over 900 (56.7%), 300 over 900 (33.3%) and 90 over 900 (10.0%).

**Decision.** Involuntary share is 33.3%, above the 30% line (illustrative), so payment recovery is a candidate to test. Unknown share is 10%, under the 20% line, so the split is usable. The export has no February split, so it is not known whether this share changed. It is a standing leak, not shown to be the cause of the March fall.

## 8. Step 6: Churn drivers by segment

Two dimensions: acquisition channel by first feature used. The question is why retention fell, so each cell is read for February and March (decline rule). Sign-ups per cell are the same in both months (organic 4,000, referral 2,500, paid social 3,500, with the same split between lessons first and practice first), so mix did not change and the whole change is a change in rates.

| Channel, first feature | Sign-ups | Feb retained | Feb rate | Mar retained | Mar rate | Change (users) |
|---|---|---|---|---|---|---|
| Organic, lessons first | 2,500 | 380 | 15.2% | 240 | 9.6% | -140 |
| Organic, practice first | 1,500 | 100 | 6.7% | 60 | 4.0% | -40 |
| Referral, lessons first | 1,600 | 260 | 16.3% | 170 | 10.6% | -90 |
| Referral, practice first | 900 | 110 | 12.2% | 70 | 7.8% | -40 |
| Paid social, lessons first | 1,900 | 100 | 5.3% | 40 | 2.1% | -60 |
| Paid social, practice first | 1,600 | 50 | 3.1% | 20 | 1.3% | -30 |
| Total | 10,000 | 1,000 | 10.0% | 600 | 6.0% | -400 |

Check: February retained 380 + 100 + 260 + 110 + 100 + 50 = 1,000. March retained 240 + 60 + 170 + 70 + 40 + 20 = 600. Changes: 140 + 40 + 90 + 40 + 60 + 30 = 400, which is the gap between 1,000 and 600 and matches 10% against 6% of 10,000.

**Reading.** Every cell fell, by 35% to 60% of its February retained users (for example organic lessons first: 140 / 380 = 37%; paid social practice first: 30 / 50 = 60%). A fall in every cell points to a cause that touches all new users, not to one segment. Organic lessons first holds the most lost users (140 of 400, 35%).

**Lowest cell.** Paid social, practice first: 1.3% (20 of 1,600) against a blended 6.0%, about a fifth of blended and under half (illustrative), so it is a finding. It was also the weakest cell in February (3.1% against a blended 10.0%), so it is a standing problem. It accounts for 30 of the 400 lost users (7.5%). If it rose to 2.0%, it would add 0.7 points of 1,600 sign-ups, about 11 users, which is 2.8% of the decline.

**Value share:** not available. The data has no revenue per cohort in this archetype, so the share of value is a gap.

**Recommendation for the PM to choose between:**
- Look first for a cause common to all new users (the lesson list change), because every cell fell.
- Separately, review paid social spend aimed at the practice-first cell before the next budget cycle, as a standing issue.

## 9. Step 7: Hypotheses to test

| # | Hypothesis | Evidence | Reach | Cost | Total | Users recoverable (decline: 400) |
|---|---|---|---|---|---|---|
| H1 | Paid social users who start in practice do not find lessons, so they leave. | 1 (one weak cell, which was already weak in February) | 1 (16% of new users) | 3 (a flow change) | 5 | About 11 |
| H2 | Failed renewal payments cause a third of the day 30 to day 90 loss, and no recovery step exists. | 2 (involuntary share 33.3%, from Step 5 only, no prior period) | 1 (300 of 10,000 new users, 3%) | 2 (payment retry work) | 5 | At most 300; about 100 if a third are recovered (illustrative) |
| H3 | The early March lesson list change lowered second-lesson completion and feature breadth for all new users. | 3 (second-lesson drop-off +6 points in Step 2, one-feature share 52% to 64% in Step 3, every cell fell in Step 6; release date unconfirmed) | 3 (all new users) | 2 (revert or split test) | 8 | Up to 400 if it explains the whole decline (360 more second-lesson users if completion returns to 70%) |

Totals: H1 is 1 plus 1 plus 3, which is 5. H2 is 2 plus 1 plus 2, which is 5. H3 is 3 plus 3 plus 2, which is 8. Second-lesson users: 6,000 first-lesson users times 6 points is 360.

**Ranking:** H3 is first at 8. H1 and H2 tie at 5, and the tie-break gives H2 the higher evidence score (2 against 1), so H2 is second and H1 third. H1 could recover about 11 of the 400 lost users, so it is a side finding and not the lead cause.

## 10. Test plan for the top hypothesis (H3)

- **Hypothesis:** The March lesson list lowered second-lesson completion. If new users see the previous list instead, second-lesson completion moves back toward 70%.
- **Control:** a concurrent random split of new sign-ups, half on the March list and half on the previous list.
- **Primary metric:** second-lesson completion within 14 days of the first lesson (baseline: March 64%, 3,840 of 6,000; February 70%).
- **Guardrails:** first-lesson completion within 14 days (60%) and notification opt-out (22%) must not worsen.
- **Minimum detectable effect (illustrative):** 6 points, from 64% to 70%, the size of the February to March gap.
- **Sample size (illustrative, the analyst confirms):** about 960 users with a first lesson per arm, at 80% power and 5% significance for 64% against 70%. At 60% of sign-ups reaching a first lesson, that is about 1,600 sign-ups per arm and 3,200 in total. At about 333 sign-ups a day (10,000 a month), that takes under 10 days.
- **Duration:** 10 days of sign-ups, then 14 days for the second-lesson window, so about 24 days. Day 90 retention is read as a confirming outcome 90 days after the last sign-up.
- **Decision rule:** switch all users to the previous list (or fix the new one) if second-lesson completion is higher in the previous-list arm with an interval that excludes zero, the lift is worth the cost, and the guardrails hold. The 6 points sizes the test and is not the bar.

### Notes on H2 and H1

- **H2 test:** add a payment retry and a card update prompt for half of failed renewals, with the other half as the control. Primary: share of failed renewals recovered within the grace period (baseline not in the export, a gap). Guardrail: complaints about charges. Duration: two billing cycles (illustrative).
- **H1 is not testable on its own.** Moving the cell from 1.3% to 2.0% needs about 5,200 users per arm (80% power, 5% significance, illustrative). The cell gets 1,600 sign-ups a month, so a 50/50 test would take about 6.5 months of sign-ups plus 90 days to read. Widen it to all paid social sign-ups, or test an earlier step first.

### Tracking plan

| Metric | Definition | Owner | Review cadence | Alert level (illustrative) |
|---|---|---|---|---|
| Day 90 retention | Users active on day 90, divided by sign-ups in the cohort | Data owner (to be named) | Monthly, by cohort | Below 8% |
| Second-lesson completion | Users who complete a second lesson within 14 days, divided by users with a first lesson | The PM | Weekly | Below 66% |
| Single-feature share at month 3 | Users on one feature by month 3, divided by users who reach month 3 | The PM | Monthly | Over 60% |
| Involuntary churn share | Involuntary churners divided by all churners in the window | Growth lead | Monthly | Over 25% |
| Paid social, practice first, day 90 retention | Cell retention, with the cell's sign-ups, beside the same cell last period | Growth lead | Monthly | Below 2% |

Owners are placeholders until the PM names them (see gaps).

## 11. Filled diagnosis

```markdown
# Retention diagnostic: language app | March cohort

**Metric and definition:** Day 90 retention as a share of sign-ups: users active on day 90, divided by sign-ups in the cohort. Active means at least one completed lesson in the window. Cohorts: January, February, March (10,000 sign-ups each).

**Failure type:** Engagement, confidence Low, based on three cohorts with one showing the pattern.

**Decision owner:** the PM. **Deputy:** the growth lead. Both to be named before the test starts (see gaps).

## Retention curve

| Cohort | Day 1 | Day 7 | Day 30 | Day 90 | Steepest drop |
|---|---|---|---|---|---|
| January | 39% | 25% | 16% | 10% | Day 30 to 90, 6 points |
| February | 40% | 26% | 16% | 10% | Day 30 to 90, 6 points |
| March | 40% | 26% | 15% | 6% | Day 30 to 90, 9 points |

Later-to-earlier ratio (day 90 over day 30): 0.40 in March, against 0.63 in January and February. Leaking, below 0.55 (illustrative).

## Journey drop-off

| Step | Feb drop-off | Mar drop-off | Change | Split that explains it |
|---|---|---|---|---|
| Sign-up to setup complete | 8% | 8% | 0 | Not needed |
| Setup complete to first lesson | 35% | 35% | 0 | Not needed |
| First lesson to second lesson | 30% | 36% | +6 points | Release date to confirm; device and channel split not yet run |

## Churn type (active on day 30, not active on day 90, 900 users)

| Class | Users | Share |
|---|---|---|
| Voluntary | 510 | 56.7% |
| Involuntary | 300 | 33.3% |
| Unknown | 90 | 10.0% |

## Churn drivers by segment

Dimensions: acquisition channel by first feature used, February against March, with the same sign-ups per cell. Every cell fell, by 35% to 60% of its February retained users, and total day 90 users fell from 1,000 to 600 (-400). Lowest cell: paid social, practice first, 1.3% (20 of 1,600) against blended 6.0%. It was also weakest in February (3.1%) and holds 30 of the 400 lost users. Share of new users 16%. Share of value: gap.

## Leading indicators

| Indicator | Current | Healthy (illustrative) | Warning (illustrative) | Status |
|---|---|---|---|---|
| Single-feature users by month 3 | 64% | Two or more features | Over 60% | Warning |
| Notification opt-out | 22% | Under 30% | Over 40% | Healthy |
| "How do I" contacts | 0.4 per 100 | Under 0.5 | Over 1.5 | Healthy |
| Core action frequency, months 2 to 4 | Not pulled | Steady or rising | Falling three weeks | Gap |

## Hypotheses to test (ranked)

| # | Hypothesis | Evidence | Reach | Cost | Total | Users recoverable (decline: 400) |
|---|---|---|---|---|---|---|
| H3 | March lesson list change lowered second-lesson completion for all new users | 3 | 3 | 2 | 8 | Up to 400 |
| H2 | Failed renewals with no recovery step | 2 | 1 | 2 | 5 | At most 300 |
| H1 | Paid social practice-first users never find lessons | 1 | 1 | 3 | 5 | About 11 |

## Test plan: top hypothesis (H3)

- Hypothesis: showing new users the previous lesson list restores second-lesson completion.
- Primary metric: second-lesson completion within 14 days (baseline 64%, 3,840 of 6,000; February 70%).
- Guardrails: first-lesson completion within 14 days (60%) and notification opt-out (22%).
- Control group: random 50/50 split of new sign-ups between the March list and the previous list.
- Minimum detectable effect (illustrative): 6 points, from 64% to 70%.
- Sample size (illustrative, analyst to confirm): about 960 first-lesson users per arm, about 1,600 sign-ups per arm.
- Duration: about 24 days (10 days of sign-ups plus the 14 day window). Day 90 retention read later as a confirming outcome.
- Decision rule: switch if the previous list is better with an interval that excludes zero, the lift is worth the cost and the guardrails hold.

## Tracking plan (Full only)

| Metric | Definition | Owner | Review cadence | Alert level (illustrative) |
|---|---|---|---|---|
| Day 90 retention | Users active on day 90, divided by sign-ups in the cohort | Data owner (to be named) | Monthly, by cohort | Below 8% |
| Second-lesson completion | Users who complete a second lesson within 14 days, divided by users with a first lesson | The PM | Weekly | Below 66% |
| Single-feature share at month 3 | Users on one feature by month 3, divided by users who reach month 3 | The PM | Monthly | Over 60% |
| Involuntary churn share | Involuntary churners divided by all churners in the window | Growth lead | Monthly | Over 25% |
| Paid social, practice first, day 90 retention | Cell retention, with the cell's sign-ups, beside the same cell last period | Growth lead | Monthly | Below 2% |

## Numbers used
| Number | Value | Source |
|---|---|---|
| Flattening test | below 0.55 leaking | Placeholder ⚠ |
| Funnel step candidate | change of more than 5 points | Placeholder ⚠ |
| Churn share triggers | involuntary above 30%; unknown above 20% | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- The March lesson list release date is not confirmed. The H3 test does not depend on it, but the story does.
- No device or channel split of the second-lesson drop has been run.
- Revenue per cohort is not in the data, so the share of value for the outlier cell is unknown.
- Cancel reasons are mostly empty, so the voluntary class cannot be explained further.
- Core action frequency for months 2 to 4 has not been pulled.
- H1 cannot be tested on its own: the cell would need about 6.5 months of sign-ups. Widen it before testing.
- The involuntary churn split has no February comparison, so a change is not shown.
- The 7 day activation count from Step 1 has not been pulled. This diagnosis uses the 14 day count.
- Decision owner and deputy are not named.
- All thresholds above are illustrative and must be replaced with the team's own baselines.
- Cohort tables for the three cohorts belong to cohort-analysis. Run that skill to confirm the curve figures before the PM uses them.
```

## 12. Try it yourself

Paste any of these prompts to run the skill.

1. **Activation problem:** "Only 30% of our June sign-ups finish their first booking. Our day 30 retention is 12%. Where do we start?"
2. **Lifecycle cliff:** "We added a 14-day free trial. Retention drops sharply on the day the trial ends. Diagnose it."
3. **Quick check with segments:** "Our fitness class booking app's retention dropped 3 points this month, mostly among users from the referral programme. Quick diagnosis, please."
