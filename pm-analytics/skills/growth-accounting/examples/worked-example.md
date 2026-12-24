# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The quick ratio bands, the D30 retention figures and the 100,000 December base are illustrative. Replace them with your own figures.

Archetype: a daily-use habit tracker with a monthly growth review.

## 1. The prompt

> Our habit tracker had 100,000 active users in December. Here are the monthly numbers for January to March. Is our growth healthy?

## 2. Depth offered and chosen

The agent asks the questions in section 5 and reads the depth rule in section 4. A regular growth review gets Standard, and there is no revenue data, so Full is not needed. The agent recommends Standard and offers the menu:

- Quick, about 5 minutes: the table for the latest two periods, the quick ratio and its change.
- Standard, about 15 minutes: table for four periods, diagnosis from Part 4, one action.
- Full, 30 minutes or more: Standard, plus the revenue view with NRR, and the monthly SQL.

The PM chooses **Standard**.

## 3. The questions

Standard asks Q1, Q2 and Q4. Q3 and Q5 use their defaults.

| # | Question | PM's answer |
|---|---|---|
| 1 | What is the active event, and is the period weekly or monthly? | Active means at least one habit check-in. The period is monthly. |
| 2 | What dormancy threshold do you use? | 30 days (illustrative, the daily-use row in Part 1). |
| 3 | Do you have recurring revenue data by customer? (not asked at this depth; default used) | No. Only the user view is built. |
| 4 | What changed in the last period? | February: paid acquisition budget doubled. March: no product change. |
| 5 | Do you have D30 retention for the same periods? (not asked at this depth; default used) | Not in the export. Flagged as a gap. The D30 values in step 4 are an assumed input, so the diagnosis is provisional. |

Monthly periods use the calendar month, so the 30-day threshold is one period (`dormancy_periods` = 1 in the Part 6 SQL). A user who was active in December, absent in January and active in February is resurrected in February. The threshold is the same in every month shown.

## 4. The method, step by step

**Step 1: Retained users.** Retained equals last month's MAU minus this month's churned.

| Month | Prior MAU | Churned | Retained |
|---|---|---|---|
| Jan | 100,000 (December) | 14,000 | 100,000 minus 14,000 = 86,000 |
| Feb | 122,000 (January) | 19,000 | 122,000 minus 19,000 = 103,000 |
| Mar | 143,000 (February) | 27,000 | 143,000 minus 27,000 = 116,000 |

**Step 2: MAU and net change.** Retained plus New plus Resurrected must equal this month's MAU, and the net change must equal the MAU change.

| Month | New | Resurrected | Retained + New + Resurrected | MAU | Net change | Check |
|---|---|---|---|---|---|---|
| Jan | 30,000 | 6,000 | 86,000 + 30,000 + 6,000 = 122,000 | 122,000 | 30,000 + 6,000 - 14,000 = +22,000 | 100,000 to 122,000 = +22,000. Pass |
| Feb | 33,000 | 7,000 | 103,000 + 33,000 + 7,000 = 143,000 | 143,000 | 33,000 + 7,000 - 19,000 = +21,000 | 122,000 to 143,000 = +21,000. Pass |
| Mar | 36,000 | 5,000 | 116,000 + 36,000 + 5,000 = 157,000 | 157,000 | 36,000 + 5,000 - 27,000 = +14,000 | 143,000 to 157,000 = +14,000. Pass |

**Step 3: Quick ratio.** Quick ratio equals (New plus Resurrected) divided by Churned.

- Jan: (30,000 + 6,000) / 14,000 = 2.57
- Feb: (33,000 + 7,000) / 19,000 = 2.11
- Mar: (36,000 + 5,000) / 27,000 = 1.52

Against the illustrative bands in Part 2: January and February are in the Healthy growth band (2 up to 4). March is in the Struggling band (1 up to 2). It is just above the illustrative 1.5 mark in Scenario 3, but it has fallen each month.

**Step 4: Diagnosis.** Compare the drivers from January to March.

- New users grew 20% (30,000 to 36,000).
- Churned users grew 93% (14,000 to 27,000).
- Churn rate on the prior month's MAU rose from 14.0% to 15.6% to 18.9%.

Churned users are rising faster than new users. That matches **Scenario 3** in Part 4 (retention and lifecycle problem). Because the tenure split is missing, the scenario and the retention lever are named as provisional, as the Part 4 rule says.

The February paid budget cannot be cleared by comparing February intake with February churn (working rule 6). Users acquired in February would show up as churn in March, and new users usually churn fastest. February intake rose only 10% (30,000 to 33,000), which is a small lift for a doubled budget, but quality may differ. The test is to split March's 27,000 churned users by the month they joined. That split is not in the export, so the cause stays a hypothesis (working rule 5).

D30 retention is not in the export. The values January 42% and February 36% are an assumed input for illustration. The March cohort has no D30 yet, because its last user has not been active for 30 days at the end of March, so it is shown as not yet reached. If the assumed values are right, the quick ratio and D30 fall together, and the weaker February cohort fits the doubled paid budget. The diagnosis stays provisional until the PM supplies real D30 values.

**Step 5: Lever and action.** The lever is retention, provisional. The first move is the tenure split of March churn. The action in flight is a second-week reminder for users who checked in only once in their first week, with a random holdout group that gets no reminder, so the lift is measured against what would have happened anyway. The owner is the growth lead. The leading indicator is D7 retention for the reminder group against the holdout, checked four weeks after the reminder goes live (illustrative).

## 5. The filled review

```markdown
# Growth accounting: habit tracker, January to March

**The number:** 157,000 active users in March, up 9.8% vs February (+14,000). Quick ratio 1.52, Struggling (illustrative band, Part 2), down from 2.11 in February.

## Growth accounting table

| Period | New | Retained | Resurrected | Churned | Net MAU change | MAU | Quick ratio |
|---|---|---|---|---|---|---|---|
| Jan | 30,000 | 86,000 | 6,000 | 14,000 | +22,000 | 122,000 | 2.57 |
| Feb | 33,000 | 103,000 | 7,000 | 19,000 | +21,000 | 143,000 | 2.11 |
| Mar | 36,000 | 116,000 | 5,000 | 27,000 | +14,000 | 157,000 | 1.52 |

Dormancy threshold: 30 days, the same for every period shown.

## Diagnosis

- Primary driver of the change: churned. Churned users rose 93% from January to March, against 20% growth in new users.
- Scenario matched (Part 4): 3, churned users rising faster than new users. Provisional, until D30 and churn by tenure are supplied.
- Evidence: churn rate on the prior month's MAU rose from 14.0% (January) to 18.9% (March).
- D30 retention for the same periods: not in the export. Assumed for illustration: January 42%, February 36%, March not yet reached. Hypothesis: the weaker February paid cohort is part of March churn. Not tested until churn is split by join month.

## Action

- Lever: retention (provisional). First step: split March churn by join month.
- Action in flight: a second-week reminder for users who checked in once in their first week, with a random holdout group. Owner: the growth lead.
- Leading indicator: D7 retention, reminder group against holdout, checked four weeks after launch (illustrative).

## Numbers used
| Number | Value | Source |
|---|---|---|
| Dormancy threshold | 30 days (daily-use) | Placeholder ⚠ |
| Quick ratio bands | 2 to 4 healthy; 1 to 2 struggling | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- The quick ratio bands and the D30 figures are illustrative. Replace them with twelve months of your own history. The March D30 is not yet reached.
- The December base of 100,000 is taken from the team's summary. Confirm it against the export.
- Churn by tenure is not in the export. The cause of the March churn cannot yet be placed in a tenure band (working rule 5, section 2).
- No recurring revenue data, so the revenue view is not built (Standard depth).
- Default used: D30 retention was not in the export (Q5). The diagnosis is provisional until real D30 values are supplied.
- Whether the February paid budget raised March churn is untested: it needs the join-month split (working rule 6).
```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Quick check:** "Our weekly-use planning app had 80,000 active users in December. Here are January to March: new 20,000, 22,000, 25,000; resurrected 4,000, 4,500, 4,000; churned 12,000, 13,000, 14,000. Is growth healthy?"
2. **Acquisition question:** "We added a paid channel in March and quick ratio fell from 2.4 to 1.9. Here is the table. Is the channel the cause, or is churn the driver?"
3. **Revenue view:** "Our subscription product has NRR of 104% and a quick ratio of 1.8. Should we push acquisition or expansion? Here is the MRR breakdown by month."
