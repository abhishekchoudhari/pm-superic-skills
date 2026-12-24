# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The velocity figures are illustrative. Replace them with the team's own.

Archetype: a two sided marketplace where home cooks sell meals to nearby buyers. A team of five plans a two week sprint.

## 1. The prompt

> Help me plan our next sprint. Here is the backlog in priority order and our last three sprints.

## 2. Depth chosen

Picking rule from section 4: Standard plan when any story waits on another team. One story waits on the identity team, so the agent recommends Standard. The PM accepts.

## 3. The questions

| # | Question | PM's answer |
|---|---|---|
| 1 | Which backlog, in what priority order? | Pasted: eight stories, in priority order. |
| 2 | Sprint dates, team, who is away or on call? | 10 working days. Five people: Backend 1, Backend 2, Mobile, Web, Designer. Backend 1 is away 2 days. Designer is away 1 day. Backend 2 is on call for 2 days. |
| 3 | Last three sprints, committed and completed? | Sprint A: 38 committed, 34 done. Sprint B: 36 committed, 28 done. Sprint C: 34 committed, 31 done. |
| 4 | Any story waiting on another team? | Seller onboarding checklist needs the identity check endpoint. The identity team says day 6. Admin refund tool needs payments sandbox access. The payments platform owner confirmed day 1 in chat. |
| 5 | Fixed date or goal? | (not asked at this depth; default used) The agent proposes a goal from the top stories. |

## 4. The method, step by step

### Step 1: Capacity

Base velocity: (34 + 28 + 31) / 3 = 93 / 3 = 31 points.

Stability: the highest is 34 and the lowest is 28, a gap of 6. 6 / 31 = 19.4%, which is under 30%. The history is stable, so the average is the base.

Availability: 5 people x 10 days = 50 person-days. Remove leave 2 + 1 = 3 and on-call 2. Available = 50 - 3 - 2 = 45. Ratio = 45 / 50 = 0.90.

Completion ratios:
- Sprint A: 34 / 38 = 89.5%.
- Sprint B: 28 / 36 = 77.8%.
- Sprint C: 31 / 34 = 91.2%.

Sprint B is below 85% and above 70%, so the buffer is 15%.

Capacity = 31 x 0.90 = 27.9 points. Commit ceiling = 27.9 x 0.85 = 23.7, rounded down to 23. Stretch room = 27.9 - 23 = 4.9 points.

### Step 2: Select stories

Size limit: 40% of 23 = 9.2. No story is over it.

| Priority | Story | Points | Ready? | Decision | Running total |
|---|---|---|---|---|---|
| 1 | Seller payout schedule page | 5 | Yes | Commit | 5 |
| 2 | Buyer can cancel within 10 minutes | 5 | Yes | Commit | 10 |
| 3 | Search filter by dietary tag | 3 | Yes | Commit | 13 |
| 4 | Photo upload on reviews | 8 | No acceptance criteria | Refinement list | 13 |
| 5 | Seller onboarding checklist | 5 | Waits on identity team until day 6 | Stretch (day 6 is after the first third of the sprint, which ends after day 3) | 13 |
| 6 | Push alert when an order is ready | 3 | Yes | Commit | 16 |
| 7 | Admin refund tool | 8 | Yes (sandbox day 1 confirmed in chat), but 16 + 8 = 24, over the ceiling of 23 | Split into full refund (5) and partial refund (3); the team sizes the parts at 5 and 3. Commit the 5 | 21 |
| 8 | Fix duplicate listing bug | 2 | Yes | Commit (21 + 2 = 23) | 23 |

Committed: 5 + 5 + 3 + 3 + 5 + 2 = 23 points across 6 stories. This equals the ceiling. Room left: 0.

Stretch list, in priority order: the seller onboarding checklist (5 points, priority 5), then the partial refund (3 points, priority 7). The stretch room is 4.9 points, so the team can expect to finish one of them at most. Neither starts until every committed story is done or in review. The rule is the stretch room plus one spare story: the checklist alone (5) reaches the 4.9 room, so one more story (the partial refund) is added as a spare and the list stops.

### Step 3: Dependencies

| Story | Needs | From whom | Date | If it slips |
|---|---|---|---|---|
| Seller onboarding checklist | Identity check endpoint | Identity team lead | Day 6 | Stays in stretch. Nothing committed depends on it |
| Full refund | Payments sandbox access | Payments platform owner | Day 1 | Backend 1 starts the partial refund design and reviews the payout page until access arrives |

Critical path: full refund waits on sandbox access (day 1), then build (3 days) and test (2 days), 6 working days in total. The limit is the sprint length minus 2 days: 10 - 2 = 8. 6 is under 8, so the path has slack.

### Step 4: Risks

Rating rule from step 4: likely and the goal is at risk is High, likely and a story slips is Medium, unlikely and the goal is at risk is Medium, unlikely and a story slips is Low.

| Risk | Rating before | Mitigation | Rating after | Owner |
|---|---|---|---|---|
| As first drafted, Backend 1 owned the payout page and the full refund: 10 of 23 points, which is 43.5%, over the 40% limit | High (likely, and the payout page is half the sprint goal) | Give the payout page to Web, and have Backend 2 review each pull request on the full refund | Low (unlikely, and a story slips at worst) | Engineering lead |
| Sprint B finished only 77.8% of its commit | Medium (likely, a story slips) | Buffer set at 15%. Review sizing in the retro | Low (unlikely, a story slips at worst) | PM |
| Sandbox access is late, even with the day 1 date confirmed | Low (unlikely, and the full refund slips at worst) | Backend 1 starts the partial refund design and reviews the payout page until access arrives | Low (unlikely, and the full refund slips at worst) | PM |

Check of the first risk: 10 / 23 = 43.5%, over 40%. After the mitigation, Backend 1 owns 5 / 23 = 21.7%, Web owns 3 + 5 = 8 / 23 = 34.8%, Backend 2 owns 5 + 2 = 7 / 23 = 30.4%, and Mobile owns 3 / 23 = 13.0%. No one is over 40%, and 5 + 8 + 7 + 3 = 23.

### Step 5: Sprint goal

"Sellers can see when they will be paid, and buyers can cancel an order in the first 10 minutes."

Tests:
- Outcome: yes. Both halves name a user result.
- Judgeable: yes. A reviewer can try both at the review.
- Coverage: payout page 5 + cancellation 5 = 10 points, which is 43% of 23. This is under 60%, so the goal does not cover enough of the sprint.

The agent flags it. The PM chooses to keep the goal and record the choice: the remaining work is small fixes and the refund tool, which support the same trust theme. Recorded under Choices.

## 5. The filled sprint plan

```markdown
# Sprint plan: Marketplace team, 10 working days

**Sprint goal:** Sellers can see when they will be paid, and buyers can cancel an order in the first 10 minutes.

**Duration:** 10 working days

## Capacity

| Item | Value | Working |
|---|---|---|
| Base velocity | 31 points | (34 + 28 + 31) / 3 |
| Availability ratio | 0.90 | 45 available person-days / 50 |
| Capacity | 27.9 points | 31 x 0.90 |
| Buffer | 15% | Sprint B completed 77.8% of its commit |
| Commit ceiling | 23 points | 27.9 x 0.85 = 23.7, rounded down |

## Committed stories

| # | Story | Points | Owner | Depends on |
|---|---|---|---|---|
| 1 | Seller payout schedule page | 5 | Web | None |
| 2 | Buyer can cancel within 10 minutes | 5 | Backend 2 | None |
| 3 | Search filter by dietary tag | 3 | Web | None |
| 4 | Push alert when an order is ready | 3 | Mobile | None |
| 5 | Admin refund tool: full refund | 5 | Backend 1 | Payments sandbox, day 1 |
| 6 | Fix duplicate listing bug | 2 | Backend 2 | None |

Committed: 23 points across 6 stories. Room left under the ceiling: 0.

## Stretch stories (start only when all committed stories are done or in review)

| # | Story | Points | Owner | Reason it is stretch |
|---|---|---|---|---|
| 7 | Seller onboarding checklist | 5 | Web | Waits on identity endpoint, day 6 |
| 8 | Admin refund tool: partial refund | 3 | Backend 1 | Second part of a split story |

## Not committed, needs refinement

| Story | What is missing | Owner |
|---|---|---|
| Photo upload on reviews | Acceptance criteria, file size limits, moderation rule | PM and Designer |

## Dependencies and critical path

| Story | Needs | From whom | Date | If it slips |
|---|---|---|---|---|
| Seller onboarding checklist | Identity check endpoint | Identity team lead | Day 6 | Stays in stretch |
| Full refund | Payments sandbox access | Payments platform owner | Day 1 | Backend 1 starts the partial refund design and reviews the payout page until access arrives |

Critical path: sandbox access, build, test, 6 working days. Limit 8.

## Risks

| Risk | Rating before | Mitigation | Rating after | Owner |
|---|---|---|---|---|
| Backend 1 would own 43.5% of points as first drafted | High | Payout page given to Web. Backend 2 reviews the full refund. Highest share now 34.8% (Web) | Low | Engineering lead |
| Sprint B completed 77.8% | Medium | 15% buffer. Review sizing in the retro | Low | PM |
| Sandbox access late | Low | Backend 1 starts the partial refund design and reviews the payout page until access arrives | Low | PM |

## Choices recorded

- Goal covers 43% of committed points, under the 60% test. The PM keeps the goal because the other work supports the same trust theme. Owner: PM.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Base velocity | Average of the last three sprints | Placeholder ⚠ |
| Unstable history | Gap over 30% of the average | Placeholder ⚠ |
| Commit buffer | 15% (any sprint below 85%) | Placeholder ⚠ |
| Story size cap | At most 40% of the commit ceiling | Placeholder ⚠ |
| Sprint goal coverage | At least 60% of committed points | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- Q5 was not asked at this depth. The default applied: the goal was proposed from the top stories, with no fixed date.
- Points are the team's own. No check was made on how well they were estimated.
- The identity team's day 6 date is verbal. Not confirmed in writing.
- Sprint B's low completion has no stated cause.
```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Quick, stable team:** "Our team of four has done 24, 26 and 25 points in the last three sprints, all fully completed. Nobody is away. Here is the backlog. What do we commit to?"
2. **New team, no history:** "We are a new team of three, starting our first two week sprint. We have no velocity. Help me plan from this backlog."
3. **Fixed date and shared work:** "Our sprint must deliver the checkout change before a launch date nine working days away, and two stories need another team. Plan the sprint and show the risks."
