# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The 15% drop threshold, the 10-minute and 60-second timers and the message caps are illustrative defaults. Replace them with the team's own baselines.

Archetype: a meal-planning subscription app with a free trial. Users set up a household, add recipes, plan the week and generate a shopping list.

## 1. The prompt

> New users sign up but few of them ever make a shopping list. Where should we focus activation?

## 2. Depth offered and chosen

The agent offers the depth menu, with Quick map as the default:

- Quick map, about 10 minutes: milestone, funnel map, top leak, three nudges.
- Standard plan, about 30 minutes: full path, friction diagnosis, first-session and first-week nudges, measures, experiment shortlist.
- Full plan, 60 minutes or more: Standard plus an instrumentation spec, segment cuts and a six-week experiment backlog.

The agent recommends Standard plan, because this product has no activation metric on record (SKILL.md section 4). The PM chooses **Standard plan**.

## 3. The five questions

| # | Question | PM's answer |
|---|---|---|
| 1 | What does a new user come to the product to do, in one sentence? | Plan the week's meals and get a shopping list for them. |
| 2 | What are the steps from signup to first use today? | Sign up and set household size, add a first recipe, open the weekly planner, generate the shopping list. |
| 3 | How many new users arrive each month, and what share come back in week two? | 1,000 signups in the cohort month. Week-two return rate not known (flagged as a gap). |
| 4 | Which step do you suspect is the biggest leak? | "Users never get to the planner." |
| 5 | Can onboarding screens change within one release? | Yes (not asked at this depth; default used). |

## 4. Step 1: Milestone

| Criterion | Test | Result |
|---|---|---|
| Outcome | Is a shopping list something the user came for? | Pass. The list is the product's promised output. |
| Early | Reachable within 7 days (illustrative, weekly-use product)? | Pass. |
| Predictive | Do users with a list retain better? | Not yet checked. Provisional until `retention-diagnostics` (Analytics plugin) runs. |
| Single | One sentence? | Pass. |

Milestone: **User has generated a shopping list from a weekly plan with at least three meals within 7 days of signup.**

The predictive check failed to run, not failed on the data. The milestone stays provisional, and the test in Step 7 is written so that it does not depend on that check.

## 5. Step 2: Path and funnel

Cohort: the 1,000 users who signed up in the month.

| Step | Users in | Users out | Conversion | Drop |
|---|---|---|---|---|
| 1. Sign up and set household | 1,000 | 820 | 82.0% | 18.0% |
| 2. Add first recipe | 820 | 610 | 74.4% | 25.6% |
| 3. Open weekly planner | 610 | 430 | 70.5% | 29.5% |
| 4. Generate shopping list from a plan of 3 or more meals (milestone) | 430 | 290 | 67.4% | 32.6% |

Arithmetic check: 820 divided by 1,000 is 82.0%. 610 divided by 820 is 74.4%. 430 divided by 610 is 70.5%. 290 divided by 430 is 67.4%. Each drop is 100 minus the conversion, so 18.0, 25.6, 29.5 and 32.6.

- Activation rate: 290 divided by 1,000 is **29.0%**.
- Median time to value for the 290 activated users: **2.1 days** (invented figure).
- Steps 1 to 4 are all above the 15% threshold. Rank them by expected lift, the extra activated users from one point of conversion at the step (users in x 0.01 x 290 / users out):

| Step | Calculation | Extra activated users per point |
|---|---|---|
| 1 | 1,000 x 0.01 x 290 / 820 | 3.5 |
| 2 | 820 x 0.01 x 290 / 610 | 3.9 |
| 3 | 610 x 0.01 x 290 / 430 | 4.1 |
| 4 | 430 x 0.01 x 290 / 290 | 4.3 |

- Biggest leak: step 4, with the most expected lift (4.3 per point) and a drop of 32.6%. Steps 1, 2 and 3 go to the gaps list in this example.

## 6. Step 3: Diagnose the leak at step 4

140 users were lost between the planner and the list (430 minus 290). Each lost user is counted once, under the first clear sign in their session.

| Cause | Users lost | Share of lost users | Evidence |
|---|---|---|---|
| Friction | 61 | 43.6% | A "could not match ingredient" error appeared in the session. |
| Confusion | 52 | 37.1% | More than 60 seconds on the ingredient screen with no action. |
| Value gap | 27 | 19.3% | No error and no long pause. The user left shortly after opening the planner. |

Check: 61 plus 52 plus 27 is 140. The shares are 43.6, 37.1 and 19.3, which total 100.0.

Decision: friction is the strongest cause, with 61 users. The test is to replace the error with a "pick the closest item" list, and to see whether step 4 conversion moves.

## 7. Step 4: Friction actions

| Order | Action | Step | Expected effect |
|---|---|---|---|
| 1. Remove | Remove the diet questions from signup. Ask them in the planner, where they affect the plan. | 1 | Lower drop at signup. Effect not estimated. |
| 2. Defer | Ask for the shopping store only when the list is generated. | 4 | Fewer asks before the first list. |
| 3. Simplify | Replace the "could not match" error with a closest-item pick list. | 4 | Targets the friction cause, 61 users. |
| 4. Explain | One line on the ingredient screen: why the store list needs the item name. | 4 | Targets the confusion cause, 52 users. |

Steps 2 and 3 of the funnel have no action yet. They are in the gaps list.

## 8. Step 5: Nudges

First session:

| Trigger | Message | Stop rule |
|---|---|---|
| Signup done, no recipe after 10 minutes (illustrative) | "Add one recipe you cook often. We will build your week from it." One button. | The user adds a recipe |
| Idle for 60 seconds on the ingredient screen (illustrative) | "Not in your store list? Pick the nearest item." | The user moves on |

First week:

| Day | Message | Stop rule |
|---|---|---|
| 0 | Welcome, and add one recipe | The user adds a recipe |
| 1, if not activated (illustrative) | "Your recipe is ready. Plan three meals for the week, about two minutes." | The plan has three meals |
| 3, if not activated | "Your list is one tap away." Show a sample list. | The user generates a list |
| 6, if not activated | A short help link, or an offer to talk to support | The user activates or opts out |

Cap: one message per day and four per week (illustrative default). Stop all messages on activation or opt-out.

## 9. Step 6: Measures

Cohort activation: 29.0%, read after the 7-day window closed.

| Segment | Signups | Activated | Rate |
|---|---|---|---|
| Referral | 320 | 118 | 36.9% |
| Paid | 680 | 172 | 25.3% |

Check: 320 plus 680 is 1,000. 118 plus 172 is 290. 118 divided by 320 is 36.9%. 172 divided by 680 is 25.3%.

Referral users activate at a higher rate. That is a finding to keep, not a reason to cut paid spend. The 29.0% blends 36.9% and 25.3%, so a change in channel mix alone would move the overall rate with no change in user behaviour. Read later cohorts by channel.

| Measure | Definition | Baseline | Read at |
|---|---|---|---|
| Activation rate | Activated within 7 days, divided by signups | 29.0% | Window end |
| Time to value | Median days to milestone, activated users | 2.1 days | Weekly |
| Step 4 conversion | Shopping list, from planner users | 67.4% | Weekly |
| Activation by channel | Rate by channel | 36.9% referral, 25.3% paid | Monthly |
| Guardrails and side effects | Support contacts in 7 days, nudge opt-outs | Not measured yet | Weekly |

Tracking check: not yet run. The PM has not confirmed that each path step is tracked on every platform and app version the product ships on (gap).

## 10. Step 7: Experiment

**Experiment 1, closest-item pick (leak: step 4).**

Hypothesis: if a non-matching ingredient offers a closest-item pick instead of an error, step 4 conversion rises from 67.4% to 77.4%, because the friction cause accounts for 61 lost users.

Expected effect: 10 points. The friction cause caps the gain at 14.2 points (61 of the 430 users who reach step 4). A 10-point gain is 43 users, about 70% of the 61 friction losses. This is the change we expect, so it sets the effect size.

Minimum sample, two-sided 5% significance, 80% power, baseline 67.4%:
- A 5-point change (to 72.4%) needs about 1,318 users per arm. At 430 users reaching step 4 each month, that is about six months. Too slow for this cycle.
- A 10-point change (to 77.4%) needs about 310 users per arm. Two arms need about 620 users. At about 99 users a week, that is 6.3 weeks.

Decision: test the expected 10-point effect. The rule in SKILL.md Step 7 applies to a shortfall: run longer, test a larger change, or measure an earlier step. The 5-point change would need six months, so it is not tested in this cycle.

Primary measure: step 4 conversion. Read date: seven weeks after launch, so the sample is complete. Not earlier. Owner: the PM, with the design lead.

Queued experiment 2 (not running): a planner prompt on day 1 for trial users with a recipe and no plan. Starts when experiment 1 closes, because two running at once is the cap.

Decision rule for experiment 1: ship if the lift over control is significant at two-sided 5%, and the read states its 95% confidence interval. Iterate if the lift is positive but not significant. Drop if there is no lift.

## 11. Filled output template

```markdown
# Activation playbook: meal-planning app, new trial users

**Activation milestone:** User has generated a shopping list from a weekly plan with at least three meals within 7 days of signup.

**Milestone check:** Outcome pass. Early pass. Predictive not yet checked (provisional). Single pass.

**Decision owner:** the PM.

## Path and funnel

| Step | Users in | Users out | Conversion | Drop |
|---|---|---|---|---|
| 1. Sign up and set household | 1,000 | 820 | 82.0% | 18.0% |
| 2. Add first recipe | 820 | 610 | 74.4% | 25.6% |
| 3. Open weekly planner | 610 | 430 | 70.5% | 29.5% |
| 4. Generate shopping list from a plan of 3 or more meals | 430 | 290 | 67.4% | 32.6% |

Activation rate: 290 divided by 1,000 = 29.0%
Median time to value: 2.1 days
Biggest leak by expected lift: step 4, 32.6% drop, 4.3 extra activated users per point. Other steps above 15%: steps 1, 2 and 3 (3.5, 3.9 and 4.1 per point), not yet diagnosed.

Users do not state an intent at signup, so there is one path.

Steps run by outside providers: none in this path.

## Leak diagnosis

| Cause | Users lost | Share of lost users | Evidence |
|---|---|---|---|
| Friction | 61 | 43.6% | "Could not match ingredient" error in session |
| Confusion | 52 | 37.1% | More than 60 seconds on the ingredient screen, no action |
| Value gap | 27 | 19.3% | No error, no long pause |

## Friction actions

| Order | Action | Step | Expected effect |
|---|---|---|---|
| 1. Remove | Move diet questions from signup into the planner | 1 | Lower signup drop. Not estimated. |
| 2. Defer | Ask for the store only at list generation | 4 | Fewer asks before the first list |
| 3. Simplify | Closest-item pick list replaces the error | 4 | Targets 61 friction losses |
| 4. Explain | One line on why the store needs the item name | 4 | Targets 52 confusion losses |

## Nudges

First session: recipe prompt at 10 minutes; inline help after 60 seconds on the ingredient screen.

First week: day 0 welcome, day 1 plan three meals, day 3 sample list, day 6 help link or support offer.

Cap: one per day, four per week.

## Measures

| Measure | Definition | Baseline | Read at |
|---|---|---|---|
| Activation rate | Activated within 7 days, divided by signups | 29.0% | Window end |
| Time to value | Median days to milestone | 2.1 days | Weekly |
| Step 4 conversion | Shopping list from planner users | 67.4% | Weekly |
| Activation by channel | Referral and paid rates | 36.9% and 25.3% | Monthly |
| Guardrails and side effects | Support contacts in 7 days, nudge opt-outs | Not measured yet | Weekly |

Tracking check: not yet run. The PM has not confirmed that each path step is tracked on every platform and app version the product ships on (gap).

## Experiments

| Leak | Hypothesis | Primary measure | Minimum sample | Read date | Owner |
|---|---|---|---|---|---|
| Step 4 friction | Closest-item pick lifts step 4 from 67.4% to 77.4% | Step 4 conversion | About 310 per arm | Seven weeks after launch | The PM |

## Numbers used
| Number | Value | Source |
|---|---|---|
| Activation window | 7 days weekly-use | Placeholder ⚠ |
| Step drop | above 15% | Placeholder ⚠ |
| Idle nudge | 10 minutes idle | Placeholder ⚠ |
| Inline help | 60 seconds idle | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- Predictive check for the milestone not yet run.
- Week-two return rate not known.
- Steps 1, 2 and 3 not diagnosed.
- Exit survey and user interviews not run.
- Guardrail baselines (support contacts, nudge opt-outs) not measured.
- Tracking of each path step on every platform and app version not confirmed.
- The 10-point expected effect is a judgement from the friction cause. Check it against a pilot before the read.
- Every threshold (15%, 10 minutes, 60 seconds, caps) is an illustrative default. Replace with team baselines.
- The 2.1-day time to value is an invented figure in this example.
```

## 12. Try it yourself

Paste any of these prompts to run the skill.

1. **Known funnel, one leak:** "Our meditation app has a three-minute quiz before the first session. Fewer than a third of new users finish a session in week one. Quick map, please."
2. **Marketplace:** "Tutors sign up on our marketplace, but few post a listing within a week. Build our activation plan."
3. **Business software:** "Trial teams connect their calendar, then stop. We have no activation milestone yet. Standard plan."
