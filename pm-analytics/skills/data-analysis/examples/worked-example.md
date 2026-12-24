# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The platform split, the benchmarks and the impact estimate are illustrative. Replace them with your own figures.

Archetype: a subscription fitness app with a four-step onboarding funnel.

## 1. The prompt

> Sign-ups are up, but first workouts are flat. Where do new users drop off in the last 30 days, and what should we fix first?

## 2. Depth offered and chosen

The agent asks the questions in section 5, then matches the question to a mode in Part 8. The question names a sequence of steps with user counts, so the mode is **Mode 3, funnel analysis**. Modes 1 to 6 ask Q1, Q2 and Q3.

The agent recommends Mode 3 and offers the depth menu from section 4. The PM accepts Mode 3. Mode 3's hand-off rule (Part 8) applies: this is one ordered funnel with one decision, so the funnel runs inline here and the `funnel-analysis` skill is not needed.

## 3. The questions

| # | Question | PM's answer |
|---|---|---|
| 1 | What decision will this analysis inform? | Which onboarding step to fix first in next quarter's plan. |
| 2 | Which data and which date range? | Onboarding events for sign-ups in the last 30 days. |
| 3 | What counts as the activation or outcome event? | First workout completed. |
| 4 | Was anything changed in the period? (not asked at this depth; default used) | Default used: none recorded. |
| 5 | Which segment matters most? (not asked at this depth; default used) | Default used: all users, then segment by device and channel. |

## 4. Data quality checks (Part 2)

| Check | Result | Status |
|---|---|---|
| Completeness, device field | 3% null on 50,000 rows | Pass (under 5% for a key dimension, illustrative) |
| Consistency, duplicate user IDs | 0 | Pass |
| Recency | Last event 18 hours before the run | Pass (under 24 hours for a daily batch, illustrative) |
| Representativeness | Mobile share in sample 60%; platform figure 58% | Pass (skew 2 points, under 10%, illustrative) |
| Volume sanity | No day more than 50% from the 30-day average | Pass |
| Mode 3 cut-off, user ID and step events | 0.0% null on user ID, sign-up and step events, 50,000 rows | Pass (at least 99%, illustrative) |

## 5. The method, step by step

**Step 1: Funnel counts.** All users who started sign-up in the period, then each later step.

| Step | Users | Step conversion | Cumulative from start | Users lost at this step |
|---|---|---|---|---|
| 1. Sign-up started | 50,000 | n/a | 100% | n/a |
| 2. Email verified | 38,000 | 38,000 / 50,000 = 76.0% | 76.0% | 12,000 |
| 3. Profile completed | 22,000 | 22,000 / 38,000 = 57.9% | 44.0% | 16,000 |
| 4. First workout | 15,000 | 15,000 / 22,000 = 68.2% | 30.0% | 7,000 |

Rule from Part 8, Mode 3: size each step by absolute loss and by relative drop. Profile completion loses 16,000 users, against 12,000 at email verification and 7,000 at first workout, and it also has the highest relative loss (42.1%, against 24.0% and 31.8%). The two views agree, so profile completion is the lead step. A full fix ranking by score, lift and drop belongs to `funnel-analysis`.

**Step 2: Segment by device (Part 3, Pattern 1).**

| Device | Started | Email verified | Profile completed | First workout |
|---|---|---|---|---|
| Web | 20,000 | 17,000 (85.0%) | 12,000 (70.6% of verified) | 9,000 (75.0% of profiles) |
| Mobile | 30,000 | 21,000 (70.0%) | 10,000 (47.6% of verified) | 6,000 (60.0% of profiles) |
| Total | 50,000 | 38,000 | 22,000 | 15,000 |

The device rows add to the totals in Step 1, so the segment counts are complete.

**Step 3: Find the gap.** Mobile profile completion is 47.6%, against 70.6% on web: a gap of 23 points. Mobile also loses more at email verification (70.0% against 85.0%) and at first workout (60.0% against 75.0%). The profile step is where the gap is largest.

**Step 4: Size the impact.** If mobile profile completion matched web (70.6%):

- Mobile profiles would be 21,000 times 70.6% = 14,826, against 10,000 today: 4,826 more.
- At the current mobile first-workout rate of 60%, that gives 4,826 times 60% = 2,896 more first workouts a month (illustrative, and it assumes the later rate holds).

**Step 5: Recommendation.** The fix to test first is the mobile profile step. The owner is the onboarding PM. The measure is mobile profile completion, with a target of at least 70.6% (the web rate, illustrative), checked three weeks after the test starts. Before the test, record how long the mobile profile step takes, because the funnel does not show why users leave.

## 6. The filled analysis

```markdown
# Analysis: where new users drop off, last 30 days

**Decision this informs:** which onboarding step to fix first next quarter.

**Data classification:** Onboarding events for 50,000 sign-ups over 30 days. Not a cohort table, so no retention is measured. Quality checks pass (section 4 of the worked example, every row).

**Problem statement:** Which onboarding step loses the most users, and does the loss differ by device?

**Mode:** 3, funnel analysis, because the question is about ordered steps with user counts.

## Findings

1. Profile completion loses the most users: 16,000 of 38,000 verified users (42.1%), more than email verification (12,000) or first workout (7,000). So what: this is the step to fix first.
2. Mobile profile completion is 47.6%, against 70.6% on web. So what: the gap is 23 points, and most of the loss at this step is on mobile.
3. Mobile first-workout rate is 60.0%, against 75.0% on web. So what: the mobile loss continues past profile completion.
4. Overall activation to first workout is 30.0% of sign-ups. So what: each point gained here is 500 users per 50,000 sign-ups. No prior period is available yet, so the change question is open.

## Mode table

| Step | Users | Step conversion | Cumulative | Lost |
|---|---|---|---|---|
| 1. Sign-up started | 50,000 | n/a | 100.0% | n/a |
| 2. Email verified | 38,000 | 76.0% | 76.0% | 12,000 |
| 3. Profile completed | 22,000 | 57.9% | 44.0% | 16,000 |
| 4. First workout | 15,000 | 68.2% | 30.0% | 7,000 |

## Business impact

If mobile profile completion matched web (70.6%), the funnel would produce about 2,900 more first workouts a month (illustrative). The estimate assumes the mobile first-workout rate of 60% holds.

## Recommendations

- Test a shorter mobile profile step against the current one, as an A/B test. Owner: onboarding PM. Measure: mobile profile completion, target at least 70.6% (illustrative), checked three weeks after launch.
- Record the time each user spends on the mobile profile step before the test starts. Owner: analytics lead. Measure: median step time, reported in the first week.

## Follow-up queries

- Run `funnel-analysis` (Analytics plugin) with a time-to-complete breakdown on the profile step, or paste the step timings.
- Run `ab-test-analysis` (Discovery plugin) once the test is live, or paste the results.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Key dimension nulls | under 5% | Placeholder ⚠ |
| ID and event completeness | at least 99% | Placeholder ⚠ |
| Daily volume flag | a day with more than 50% deviation | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- The funnel does not show why mobile users leave the profile step. Step timing and error events are needed.
- The 70.6% web rate is the target benchmark here. It is not a platform benchmark. Replace it with your own history.
- The impact estimate of 2,900 first workouts a month is illustrative and assumes the later rate holds.
- Default used: no change recorded in the period (Q4). Confirm with the product team.
- Default used: all users, not segmented by channel (Q5). Channel data was not in the export.
- This is a single 30-day period, so it shows where users drop off, not whether it changed. Pull the prior 30 days to compare before calling any step a new problem.
```

## 7. Try it yourself

Paste any of these prompts to run the skill.

1. **Exploratory:** "Here is a table of 90 days of daily events from our app. Tell me what is in it and the three most actionable patterns."
2. **Trend and anomaly:** "Daily sign-ups fell about 30% on 14 March and have not recovered. Here is the daily count for the last 60 days. What changed, and when?"
3. **A/B test:** "Our experiment ran for two weeks on the pricing page. Control converted 4.1% of 12,000 visitors, variant 4.8% of 12,100. Is the variant a win?"
