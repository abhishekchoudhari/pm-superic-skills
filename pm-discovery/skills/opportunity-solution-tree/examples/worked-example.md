# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The baselines of 22% and 55%, the 9,000 weekly new learners and the rating numbers are illustrative. Replace them with the team's own figures.

Archetype: an app for adults learning a new language. The team wants more new learners to stay.

## 1. The prompt

> We want more new learners to stay past the first month. I have notes from 8 learner interviews. Can you build an opportunity solution tree? I have two ideas already: a progress dashboard and a streak leaderboard.

## 2. Depth chosen

Picking rule from section 4: 8 interviews is 5 or more inputs, so the agent recommends **Standard**. The tree does not yet drive a roadmap or a funding request, so Full is not needed. The PM accepts.

## 3. The questions

| # | Question | Answer |
|---|---|---|
| 1 | What is the desired outcome, with its metric, baseline, target and date? | Week-4 retention of new learners: from 22% (illustrative) to 30% by 2027-03-31. |
| 2 | What research do you have? | 8 interview summaries. No survey. |
| 3 | Are there existing opportunities or solution ideas to place in the tree? | A progress dashboard and a streak leaderboard. |
| 4 | Who is in the trio, and who decides? | (not asked at this depth; default used) The PM decides, the designer and engineer are consulted. |
| 5 | How many weeks until the next decision that uses this tree? | (not asked at this depth; default used) 4 weeks. |

## 4. The method applied

**Step 1: Check the outcome.** Week-4 retention is one metric the team can move. But it reads out 4 weeks after a cohort starts, and the next decision is in 4 weeks. Under the rule, the agent adds an earlier signal: the share of new learners who start lesson 2 within 48 hours of lesson 1, baseline 55% (illustrative). Week-4 retention stays as the check. Outcome: week-4 retention, baseline 22%, target 30% (an 8 point gain, 30 - 22 = 8), by 2027-03-31.

**Step 2: Map opportunities.** Six opportunities, each from the learner's side. Evidence rule: Supported when raised by at least 3 people. Two opportunities (O5 and O6) are raised by fewer than 3, so they are Assumed. The mention count goes under Evidence only. Importance is judged from the stakes the learners described.

**Step 3: Rank.** With only interviews, the agent ranks on the three-level grid first: importance, then satisfaction. The illustrative mapping (High 0.8, Medium 0.5, Low 0.2) gives a score, Score = importance x (1 - satisfaction), which is used only to break ties inside the grid.

| ID | Importance | Satisfaction | Calculation | Score |
|---|---|---|---|---|
| O1 | 0.8 | 0.2 | 0.8 x 0.8 | 0.64 |
| O2 | 0.5 | 0.2 | 0.5 x 0.8 | 0.40 |
| O3 | 0.8 | 0.5 | 0.8 x 0.5 | 0.40 |
| O4 | 0.5 | 0.5 | 0.5 x 0.5 | 0.25 |
| O5 | 0.2 | 0.5 | 0.2 x 0.5 | 0.10 |
| O6 | 0.5 | 0.5 | 0.5 x 0.5 | 0.25 |

Ranking rules applied:
- O3 ranks 2 and O2 ranks 3 on the grid: O3 is High importance (two learners said they stopped because they saw no progress) and O2 is Medium (travel caused lapses of days, and 2 of the 3 who raised it came back). Their numeric scores are both 0.40, but the grid decides first, so the equal scores do not make them equal.
- O4 and O6 are both Medium importance and Medium satisfaction, and tie at 0.25. O4 is Supported (4 of 8) and O6 is Assumed (1 of 8), so O4 ranks 4 and O6 ranks 5.
- O5 scores 0.10, below the 0.2 limit, so it is parked.
- Standard focuses on the top 3: O1, O3 and O2.

**Step 4: Solutions.** Three for each focus opportunity, with at least one small (S) and one that needs no new build. The PM's progress dashboard fits O3 as one solution. The streak leaderboard matches no opportunity in the research, so it goes in the gaps list.

**Step 5: Experiments.** One for the chosen solution of each focus opportunity. For E1 the smallest change that matters is 5 points over a control near 55%, so the sample uses the rule of thumb: 16 x 0.55 x 0.45 / 0.05 squared = 16 x 0.2475 / 0.0025 = 3.96 / 0.0025 = 1,584 per arm, rounded up to 1,600. Two arms need 3,200 learners. At 9,000 new learners a week, that is 3,200 / 9,000 = about 36% of one week, so the test finishes inside 2 weeks.

**Step 6: Draw the tree.** In the filled output.

**Step 7: Update rules.** No experiment has run yet, so no update rule has fired. The Step 7 table applies when E1 to E3 report, and the update log records each decision then.

## 5. The filled tree

```markdown
# Opportunity solution tree: week-4 retention of new learners

**Outcome:** Week-4 retention of new learners, baseline 22% (illustrative), target 30%, by 2027-03-31. Early signal: lesson 2 started within 48 hours of lesson 1, baseline 55% (illustrative). Decision owner: the PM. Trio: the PM, the designer, the engineer.

**Research used:** 8 learner interviews. No survey, no data pull.

## Opportunities

| ID | Opportunity (customer's words) | Evidence | Importance | Satisfaction | Score | Rank | Status |
|---|---|---|---|---|---|---|---|
| O1 | After my first lesson I do not know what to practise next | Supported, 6 of 8 | High (0.8): 3 quit in week 1 over it | Low (0.2): no workaround | 0.64 | 1 | Focus |
| O3 | I cannot tell if I am getting better | Supported, 5 of 8 | High (0.8): 2 stopped over it | Medium (0.5) | 0.40 | 2 | Focus |
| O2 | When I travel, I lose my streak and my motivation | Supported, 3 of 8 | Medium (0.5): lapses of days, 2 of 3 came back | Low (0.2) | 0.40 | 3 | Focus |
| O4 | My lessons are too long for my commute | Supported, 4 of 8 | Medium (0.5): a regular annoyance, nobody quit | Medium (0.5) | 0.25 | 4 | Open |
| O6 | I want the words I need for my job | Assumed, 1 of 8 | Medium (0.5): one learner's reason for joining | Medium (0.5) | 0.25 | 5 | Open |
| O5 | I feel embarrassed speaking aloud | Assumed, 2 of 8 | Low (0.2): passing mention | Medium (0.5) | 0.10 | 6 | Parked |

Tie-breaks used: O4 over O6 (same grid cell; Supported over Assumed). O3 ranks above O2 on the grid (High over Medium importance). Parked below 0.2: O5.

## Tree

- Outcome: week-4 retention, 22% to 30% by 2027-03-31
  - O1 After my first lesson I do not know what to practise next (0.64, Supported, focus)
    - S1a Next-step card after lesson 1 (S, build)
    - S1b Placement quiz that sets a path (M, build)
    - S1c Day-2 email with a 5-minute task (S, no build) [chosen]
      - E1: email test, lesson-2 start within 48 hours (planned)
  - O3 I cannot tell if I am getting better (0.40, Supported, focus)
    - S3a Progress dashboard, the PM's idea (M, build)
    - S3b Can-do statements after each unit (S, build)
    - S3c Manual weekly progress note from a data pull (S, no build) [chosen]
      - E2: manual note to 8 learners (planned)
  - O2 When I travel, I lose my streak and my motivation (0.40, Supported, focus)
    - S2a Travel pause button (M, build) [chosen]
      - E3: fake door with an honest "coming soon" message (planned)
    - S2b Streak freeze tokens from the existing reward system (S, build)
    - S2c Stop reminders while away, using the existing setting plus a help text (S, no build)
  - O4, O6 (open), O5 (parked)

## Solutions for focus opportunities

| Opportunity | Solution | Effort | Needs a build? | Chosen? |
|---|---|---|---|---|
| O1 | S1a Next-step card after lesson 1 | S | Yes | No |
| O1 | S1b Placement quiz that sets a path | M | Yes | No |
| O1 | S1c Day-2 email with a 5-minute task | S | No | Yes, cheapest test with no build |
| O3 | S3a Progress dashboard | M | Yes | No |
| O3 | S3b Can-do statements after each unit | S | Yes | No |
| O3 | S3c Manual weekly progress note | S | No | Yes, tests the value before any build |
| O2 | S2a Travel pause button | M | Yes | Yes, a fake door tests demand first |
| O2 | S2b Streak freeze tokens | S | Yes | No |
| O2 | S2c Pause reminders while away | S | No | No |

## Experiments

| ID | Riskiest assumption (risk type) | Method | Sample | Metric | Success | Kill |
|---|---|---|---|---|---|---|
| E1 | Learners who get a next task by email start lesson 2 sooner (Value) | Email test with a concurrent control arm | 1,600 per arm, 3,200 in total (about 36% of one week of 9,000 new learners) | Lesson 2 started within 48 hours, read 2 days after the last learner is enrolled | Email arm at least 5 points above control (control near 55%, illustrative) | Less than 2 points above control |
| E2 | Learners return after a progress note and can name an improvement (Value) | Manual note, then a 5-minute call | 8 learners | Returned within 48 hours | At least 6 of 8 | 3 or fewer of 8 |
| E3 | Travelling learners want to pause a streak (Value) | Fake door with an honest "coming soon" message | 2,000 learners with a 7-day streak | Click rate | At least 8% (160 clicks) | Below 3% (60 clicks) |

Between the kill and success values (E1: 2 to under 5 points above control; E2: 4 or 5 of 8; E3: 3% to under 8%): run one cheaper variant, then decide. The thresholds do not move.

## Decisions needed

- The PM approves running E1, E2 and E3 over the next 4 weeks.
- The engineer confirms the S and M effort tags (not yet estimated).

## Update log

| Date | Node | What changed | Why |
|---|---|---|---|
| 2026-11-30 | Tree | Created with 6 opportunities | 8 interviews |
| 2026-11-30 | O5 | Parked | Score 0.10 is below 0.2 |

## Update rules

- Rules applied: the Step 7 table as written.
- Review date: 2026-12-07 (weekly review).

## Numbers used
| Number | Value | Source |
|---|---|---|
| Decision window | 4 weeks | Placeholder ⚠ |
| Park cut-off | Score below 0.2 | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- The 22% and 55% baselines are illustrative. Replace them with the team's own figures.
- The 9,000 weekly new learners is illustrative.
- Importance and satisfaction come from interviews with the illustrative mapping (0.8, 0.5, 0.2). Replace with survey values.
- O5 and O6 are Assumed (fewer than 3 people).
- The streak leaderboard idea matches no opportunity in the research, so it is not in the tree. Interviews could test whether it matters.
- Effort tags are not estimated by engineering.
- E2 is an 8 person qualitative test, not a controlled one.
- Week-4 retention reads out 4 weeks after a cohort starts, so the first read arrives after the 4 week decision.

```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Quick, little research:** "Our checkout abandonment is too high and I have no research yet. Build a first draft tree, and tell me what to learn first."
2. **Full, ahead of planning:** "Here are 20 interview summaries and a survey of 1,200 customers. Build the full tree for 'cut the time to first value from 14 days to 7'. It goes into next quarter's roadmap."
3. **After an experiment failed:** "Two of our solutions for 'I do not trust the recommendations' both failed their experiments. What should we do with the tree?"
