# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The 72% step conversion and the other rates are illustrative. Replace them with the team's own figures.

Archetype: a language-learning app that signs up 50,000 new users in 30 days and runs an activation funnel from sign-up to a second-day return.

## 1. The prompt

> Sign-ups are fine but the activation funnel leaks. Where are we losing people, and which fix should we do first? Here is the 30-day event export.

## 2. Depth offered and chosen

The agent asks the questions in section 5 and recommends a depth from section 4. The request asks "Where are we losing people, and which fix should we do first?" Where users leave is the Quick question. Which fix comes first, and which segment shows it, is the Standard question. The agent recommends Standard, about 30 minutes, covering Parts 1 to 7. The PM accepts.

Recorded in one line: depth Standard, chosen by the PM, owner the PM.

## 3. The five questions

| # | Question | PM's answer |
|---|---|---|
| 1 | Which funnel is this, and what decision will the result inform? | Activation funnel. Decision: which fix goes into next sprint. |
| 2 | What are the steps, and the event name for each? | Sign-up started, email verified, goal set, first lesson completed, second-day return. |
| 3 | What date range and which segments? | Sign-ups from the last 30 days, ending 2 days before the export so every user has had the 2 day window for the return step (rule 7). Segments: device type, taken at sign-up. |
| 4 | What conversion do you expect at each step? (not asked at this depth; default used) | Default: the Part 2 median, illustrative. No Part 2 row matches these steps, so none is applied. |
| 5 | Is the tracking complete for the events named? (not asked at this depth; default used) | Default: assumed complete. The gap is listed below. |

## 4. Method, step by step

### Part 1: Funnel type

This is an activation funnel: sign-up to first value, then a return. The Part 1 activation row names three stages (signed up, onboarded, first value). The PM's export has five steps, with a verification step before onboarding and a return step after first value. The agent keeps the activation funnel type and uses the PM's five steps.

### Part 2: Benchmarks

The Part 2 activation benchmarks cover sign-up to onboarding completion, onboarding to first core action, and sign-up to first transaction. None matches the verification step or the second-day return, so no benchmark is applied to them. The team's own baseline is not in the export, so the benchmark comparison is a gap.

### Part 3: Drop-off, absolute and relative

| Step | Users reaching step | Lost before this step (absolute) | Relative loss (of users at the previous step) | Cumulative |
|---|---|---|---|---|
| 1. Sign-up started | 50,000 | - | - | 100% |
| 2. Email verified | 36,000 | 14,000 | 28% (14,000 / 50,000) | 72% |
| 3. Goal set | 26,000 | 10,000 | 28% (10,000 / 36,000) | 52% |
| 4. First lesson completed | 17,000 | 9,000 | 35% (9,000 / 26,000) | 34% |
| 5. Second-day return | 9,000 | 8,000 | 47% (8,000 / 17,000) | 18% |

Check the table. Each step's users are the previous step's users less the absolute loss: 50,000 less 14,000 is 36,000, 36,000 less 10,000 is 26,000, 26,000 less 9,000 is 17,000, and 17,000 less 8,000 is 9,000. The relative losses are rounded to whole percentages.

Rank for business impact by absolute loss: step 2 first (14,000 lost before it), then step 3 (10,000). Check feasibility with relative loss: step 5 has the largest relative loss, at 47%, among users who reached step 4.

### Part 4: Segmentation by device

| Device | Sign-ups | Verified (step 2) | Step 2 rate | Reached step 5 | Cumulative |
|---|---|---|---|---|---|
| Mobile | 30,000 | 19,500 | 65% | 4,200 | 14% |
| Desktop | 20,000 | 16,500 | 82.5% | 4,800 | 24% |
| Total | 50,000 | 36,000 | 72% | 9,000 | 18% |

Check: 19,500 + 16,500 = 36,000. 4,200 + 4,800 = 9,000. 30,000 + 20,000 = 50,000.

The 2x test is against the overall average of 18%. Desktop converts to step 5 at 24%, which is 24 / 18 = 1.3 times the average. Mobile converts at 14%, which is 0.8 times the average. No segment reaches 2x. Reported separately, desktop against mobile is 24 / 14 = 1.7, a real gap but not the 2x test. The gap is largest at step 1 to 2 on mobile: 65% verified, against 82.5% on desktop.

### Part 5: Time in funnel

The median time from sign-up to verification is 4 minutes for the 36,000 users who verified. The export has no last-event times for the 14,000 who did not verify, so under the Part 5 rule they are excluded, and the note says so. Whether they stalled or left at once is not known. One hypothesis is failure to act, not hesitation, with an email that did not arrive as a plausible cause. This is a hypothesis to test, not a finding.

### Part 6: Skip patterns

Users who reached step 4 without setting a goal (step 3): 150. That is 0.9% of the 17,000 at step 4 (150 / 17,000 = 0.88%). The illustrative material threshold is 5%, so this is not material. Step 3 stays in the flow. Under the Part 6 counting rule these 150 users count as reaching step 3, so they are inside the 26,000 shown for step 3 (25,850 set a goal and 150 skipped it).

### Part 7: Fix prioritisation

Drop-off volume is scored as weekly users lost as a share of weekly users entering the funnel (illustrative bands: 1 = under 10%, 2 = 10% to 25%, 3 = over 25%). Weekly figures use the 30-day drops divided by 30 and multiplied by 7. Weekly entrants are 50,000 / 30 x 7, about 11,667.

| Fix | Drop-off volume | Business impact | Ease | Priority score | Priority |
|---|---|---|---|---|---|
| A. Goal-setting step (step 2 to 3): copy and layout change | 10,000 per 30 days, about 2,333 per week, 20% of weekly entrants: score 2 | 2 (affects activation) | 3 (under a day) | 7 | P1 |
| B. Mobile verification (step 1 to 2 on mobile): check delivery and the mobile flow | 10,500 per 30 days, about 2,450 per week, 21% of weekly entrants: score 2 | 2 (affects activation) | 2 (one sprint) | 6 | P1 |
| C. Second-day return: reminder system | 8,000 per 30 days, about 1,867 per week, 16% of weekly entrants: score 2 | 2 (affects activation) | 1 (two or more sprints) | 5 | P2 |

Check: 10,000 / 30 x 7 = 2,333. 10,500 / 30 x 7 = 2,450. 8,000 / 30 x 7 = 1,867. Against 11,667 weekly entrants: 2,333 / 11,667 = 20%, 2,450 / 11,667 = 21%, 1,867 / 11,667 = 16%. Each is between 10% and 25%, so each scores 2.

Priority order: fix A first, then B, then C. A and B are both P1, so the Part 7 ranking rule applies: score first. A scores 7 and B scores 6, so A ranks first. Estimated lift and absolute drop are not needed to decide, and lift agrees: A's estimated lift is about 1,246 users at step 5 and B's is about 646 (calculations below). B loses slightly more users (10,500 against 10,000), but absolute drop is the last tie-break. C is P2, but its lift (about 1,700) is the largest of the three, so it is flagged for the PM (calculation below).

The 14,000 users lost at step 2 are 10,500 mobile and 3,500 desktop (30,000 less 19,500, and 20,000 less 16,500), so fix B targets the largest single loss in the funnel. It is the second fix because its priority score is lower (6 against 7).

### Expected lift from the top fix (A)

Fix A raises the step 2 to 3 conversion from 72.2% (26,000 / 36,000) to 82.2% (illustrative, a 10 point improvement). Users reaching step 3 become 36,000 x 0.822 = 29,600, which is 3,600 more than 26,000.

Downstream, the rate from step 3 to step 5 is held at its current value: 9,000 / 26,000 = 34.6%. Step 5 rises by 3,600 x 34.6%, about 1,246, from 9,000 to about 10,246 (about 13.8% more, illustrative). Check: 29,600 x 9,000 / 26,000 = 10,246.

For comparison, fix C raises the second-day return rate from 52.9% (9,000 / 17,000) to 62.9% (illustrative, a 10 point improvement). Step 5 users become 17,000 x 0.629, about 10,700, which is 1,700 more than 9,000. There is no later step, so nothing is held downstream. Every fix uses the same rule, a 10 point improvement, so the three lifts are comparable.

Fix B raises mobile verification from 65% to 75% (illustrative). Mobile verified users become 30,000 x 0.75 = 22,500, which is 3,000 more than 19,500. The mobile rate from verified users to step 5 is held at 4,200 / 19,500 = 21.5%. Step 5 rises by 3,000 x 21.5%, about 646, from 9,000 to about 9,646 (about 7% more). Check: 22,500 x 21.5% = 4,846, and 4,846 + 4,800 desktop = 9,646.

## 5. Filled output

```
## Funnel Analysis: Activation funnel, language app | Last 30 days

**Funnel type:** activation
**Date range:** last 30 days
**Total users entering funnel:** 50,000

### Funnel table

| Step | Event name | Users | Step conversion | Cumulative conversion | Absolute drop |
|---|---|---|---|---|---|
| 1 | sign_up_started | 50,000 | - | 100% | - |
| 2 | email_verified | 36,000 | 72% | 72% | 14,000 |
| 3 | goal_set | 26,000 | 72% | 52% | 10,000 |
| 4 | first_lesson_completed | 17,000 | 65% | 34% | 9,000 |
| 5 | second_day_return | 9,000 | 53% | 18% | 8,000 |

Note: 150 users are counted at step 3 by the counting rule without performing goal_set. No step in this funnel is skipped by design, so there is no conditional step to analyse separately.

### Drop-off analysis
**Highest absolute drop:** step 1 to 2, 14,000 users lost.
**Highest relative drop:** step 4 to 5, 47% of users who reached step 4 did not return on day two.

### Segmentation findings
- Mobile reaches step 5 at 14%. Desktop reaches step 5 at 24%.
- Mobile verifies at 65%, desktop at 82.5%. The largest gap is at step 1 to 2.
- No segment reaches 2x the overall average of 18%. Desktop is 1.3x the average (24%). The desktop to mobile gap is 1.7x, reported as a gap.

### Time-in-funnel insights
Sign-up to verification takes a median of 4 minutes for users who verify. There are no last-event times for users who did not verify, so they are excluded. Hypothesis only: failure to act, not hesitation. Test the email delivery hypothesis first.

### Skip pattern findings
150 users reached step 4 without step 3 (0.9% of step 4). Not material. Keep step 3.

### Fix prioritisation

| Fix | Drop-off volume | Business impact | Ease | Priority score | Estimated lift | Recommendation |
|---|---|---|---|---|---|---|
| A. Goal-setting step copy and layout | 2 | 2 | 3 | 7 | about 1,246 users at step 5 | P1, next sprint, first |
| B. Mobile verification flow | 2 | 2 | 2 | 6 | about 646 users at step 5 | P1, next sprint, second |
| C. Second-day reminder | 2 | 2 | 1 | 5 | about 1,700 users at step 5 | P2, backlog this quarter (largest lift, two or more sprints: PM to decide) |

A and B are both P1, so score decides: A (7) ranks above B (6). The lift also favours A. Absolute drop favours B slightly (10,500 against 10,000), but it is the last tie-break and is not reached.

### Expected lift from top fix
If the goal-setting step improves from 72.2% to 82.2% (illustrative), step 5 rises from 9,000 to about 10,246. That is about 13.8% more second-day returns from the same sign-ups. Fix B alone would give about 9,646 (about 7%). Fix C would add about 1,700 (about 19%) but needs two or more sprints.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Default funnel window | last 30 days | Placeholder ⚠ |
| Segment lead test | 2x overall average | Placeholder ⚠ |
| Drop-off volume score | 1 = under 10%; 2 = 10% to 25%; 3 = over 25% | Placeholder ⚠ |
| Ease of fix score | 1 = 2+ sprints; 2 = 1 sprint; 3 = under 1 day | Placeholder ⚠ |
| Material skip | at least 5% | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

### Gaps and unknowns
- No Part 2 benchmark matches these five steps, so no target is set. Use the team's own baseline.
- Step counts follow the counting rule: users who skipped goal setting (150) are counted at step 3.
- Tracking for the five events is assumed complete. Confirm the verification event fires on mobile.
- The email delivery hypothesis is not tested. Check delivery logs before fix B is scoped.
- The 82.2% goal-setting, 75% mobile verification and 62.9% second-day return targets (each a 10 point improvement) are illustrative. The team sets them from its own baseline.
- Standard depth was chosen, so the SQL template and instrumentation check were not run.
- Q4 and Q5 used defaults (not asked at Standard depth).
```

## 6. Gaps list (summary)

- No benchmark applies to these steps. The team's own baseline is needed before any target.
- Verification event on mobile is not confirmed as tracked.
- Email delivery is a hypothesis, not a finding.
- Full depth not run, so the instrumentation check (Part 8) and the SQL template (Part 9) were not used.

## Try it yourself

Paste any of these prompts to run the skill.

1. **Quick check:** "Our checkout funnel has four steps. Here are the counts for last week. Where is the biggest loss?"
2. **Standard:** "Conversion from trial to paid has dropped. Here are the event counts by device and acquisition channel for the last 60 days. Which fix should we do first?"
3. **Full:** "We are building a new onboarding funnel for a savings product. Help us define the steps, list the events to track and write the query."
