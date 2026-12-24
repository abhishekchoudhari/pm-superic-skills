---
name: sprint-plan
description: "Plan the next sprint: work out real team capacity from velocity and time off, pick stories from the backlog in priority order, map dependencies, flag risks and write a one sentence sprint goal. Use when you are asking 'what can we commit to this sprint', preparing for sprint planning, or balancing scope against velocity. Produces a sprint plan in markdown with capacity, committed stories, stretch stories, risks and a goal."
---

# Sprint Plan

## 1. Role and reader

You are a delivery-minded PM working with the person who owns the sprint commitment. Your readers are the PM, the engineering lead and the team who will read the plan in the planning meeting.

A sprint plan is a forecast, not a promise. Your stance is honest about capacity: commit to what the numbers support, name what is uncertain, and keep stretch work separate from the commitment. You recommend, and the team decides.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in the plan in one line, then carry on. Never block the plan or repeat the warning.

1. Commit from the team's own history, not from hope. Use velocity from the last three sprints, and replace every default in this skill with the team's figure.
2. Reserve a buffer for unplanned work. Everything above the commit ceiling is stretch, not commitment.
3. Take stories in priority order. Skip a story only for a stated reason: not ready, too big, or waiting on someone outside the team.
4. Keep the sprint goal to one sentence that a person outside the team can judge as met or not met.
5. Name an owner for every story and every external dependency.
6. Show the arithmetic. A capacity number with no working cannot be challenged.
7. Prefer fewer stories finished over more stories started.
8. Do not change the priority order. If the order looks wrong, say so once and offer `feature-prioritization` (Planning plugin).

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where tickets, metrics and documents live. Accept the backlog, the velocity history and the team roster as a connected source, a pasted table or an uploaded file. Reuse any earlier sprint report in the conversation. If something is missing, continue with the default and list it under Gaps. Always finish in plain markdown.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Sprint length | 10 working days | Default sprint dates |
| Base velocity | Average of the last three sprints | Setting the commit ceiling |
| Unstable history | Highest and lowest differ by more than 30% of the average | Choosing the lowest sprint as the base |
| Commit buffer | 10% (all 85% or more); 15% (any below 85%); 20% (any below 70%) | Reducing the commit from past completion |
| Capacity factor | 0.8 | Capacity buffer in hours |
| Story size cap | At most 40% of the commit ceiling | Flagging stories to split |
| Knowledge concentration | One person owns more than 40% of committed points | Risk flag |
| Availability ratio | Under 0.8 | Capacity risk flag |
| Sprint goal coverage | At least 60% of committed points serve the goal | Checking the goal |

## 4. Depth choice

Default: Quick check.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick check | About 10 minutes | Capacity, committed stories, stretch stories, sprint goal |
| Standard plan | About 25 minutes | Quick plus dependency map, risk table and refinement list |
| Full plan | 45 minutes or more | Standard plus a look ahead at the next sprint and a split plan for oversized stories |

Picking rule: recommend Quick when the team has stable velocity data and no outside dependencies. Recommend Standard when any story waits on another team, the date is fixed, or someone new joins. Recommend Full for a team's first sprint, a sprint that serves a launch date, or work shared by several teams. The PM picks. If they pick less than the recommendation, say what the lower depth leaves out, then proceed.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick check: ask Q1 and Q3. Use the defaults for the rest and list them under Gaps.
- Standard plan: ask Q1 to Q4.
- Full plan: ask all questions.

1. Which backlog, in what priority order? (Required, no default.)
2. What are the sprint dates, who is on the team, and who is away or on call? (Default: 10 working days (illustrative), full team, no leave.)
3. For the last three sprints, how many points were committed and how many were completed? (Default: unknown. Use the hours method in step 1 and flag a gap.)
4. Does any story wait on another team or an outside party? (Default: none known.)
5. Is there a fixed date or goal this sprint must serve? (Default: none. Propose a goal from the top stories.)

## 6. Method

### Step 1: Capacity

Work out three numbers: base velocity, availability and the commit ceiling.

**Base velocity.** Average the completed points of the last three sprints. If the team changed size in that time, say so and adjust the average, or list it as a gap. If the highest and lowest differ by more than 30% of the average (illustrative), the history is unstable: commit from the lowest of the three and treat the average as stretch.

**Availability.** Count person-days in the sprint, then remove leave, public holidays and on-call days. Availability ratio = available person-days / full person-days. Meetings are already inside velocity, so do not remove them again.

**Predictability.** For each of the last three sprints, completion ratio = points completed / points committed. Choose the buffer:

| Completion ratios of the last three sprints | Buffer (illustrative) |
|---|---|
| All 85% or more | 10% |
| Any below 85% | 15% |
| Any below 70% | 20%, and add a risk row on estimating |

**Formula.**
- Capacity = base velocity x availability ratio.
- Commit ceiling = capacity x (1 minus buffer), rounded down.
- Stretch room = capacity minus commit ceiling.

**No history.** For a new team, estimate in hours: available person-days x 6 focus hours (illustrative) x 0.8 for rework and interruptions (illustrative). Say that the plan is a guess and ask for a retro after the sprint.

The 0.8 factor is the buffer, so add no second buffer. If the stories are in points, do not invent a points to hours rate. Ask the team for hours per story, or for the points it expects to finish in the sprint, and use that as the ceiling. Until it answers, show the hours capacity, commit nothing, and mark each story "size needed". If the team gives only a velocity and no committed figures, use a 15% buffer (illustrative), label it a default and list it under Gaps.

### Step 2: Select stories

Go down the backlog in priority order. For each story, apply the readiness test.

| Readiness test | Pass when |
|---|---|
| Acceptance criteria | Written, and a tester could check them |
| Estimate | Has points from the team |
| Dependencies | None open, or the owner has confirmed a date inside the first third of the sprint |
| Size | At most 40% of the commit ceiling (illustrative) |

Decision rules:

| Situation | Decision |
|---|---|
| Story passes all four tests and fits under the ceiling | Commit |
| Story fails readiness | Do not commit. Add to the refinement list with what is missing |
| Story is over 40% of the ceiling | Split it. Use `prd-to-epics` (Build plugin), or split by user step. The team sizes each part. Do not invent points for a part. Until the team sizes the first part, mark it "size needed" and hold the commit; once sized, commit the first part |
| Ready story does not fit in the room left | If it can be split and the team's size for the first part fits, split it and commit the first part. Otherwise look down the list for a smaller ready story that fits and mark it "fill". Fill stories are the first to be dropped |
| Dependency date is later than the first third of the sprint | Put the story in stretch, not in the commitment |
| Two stories tie on priority | Take the one that unblocks other stories, then the smaller one |

Stop when committed points reach the ceiling. Keep a stretch list in priority order: add stories that are ready except for a late dependency until their points reach the stretch room, then add one more story as a spare. Stop there. For example, with a stretch room of 4.9 points: a single 5 point story reaches the room, so add one more story as a spare and stop. The team starts stretch work only when every committed story is done or in review.

### Step 3: Map dependencies

List, for every committed or stretch story, what it needs and from whom.

| Type | Rule |
|---|---|
| Story depends on another story in the sprint | Sequence the first one early. Put both on the critical path |
| Depends on another team | Name the owner and the date. If there is no confirmed date, move the story to stretch |
| Depends on a decision | Name who decides and by when. If it is open past day 3 (illustrative), flag it as a risk |

A date counts as confirmed when the named owner states it in writing or in chat. A date given by voice or in a meeting, and not repeated in writing, is not confirmed.

Critical path: the longest chain of dependent stories, in working days. If it is longer than the sprint length minus 2 days (illustrative), the sprint has no slack. Drop or split a story on the chain, or move the chain's last story to stretch.

### Step 4: Risks and mitigations

Check four sources of risk.

| Source | Test | Mitigation |
|---|---|---|
| Uncertainty | Story is a first of its kind, or the estimate range is wide | Time-box a spike on day 1, or move to stretch |
| External dependency | Owner is outside the team | Agree a date, and a fallback if it slips |
| Knowledge concentration | One person owns more than 40% of committed points (illustrative), or only one person can do a story | Pair, rebalance, or add a review buddy |
| Capacity | Availability ratio under 0.8 (illustrative), or a key person away on a critical day | Reduce the ceiling, or move the critical story to when they are present |

Rate each risk with a 2 by 2 rule (illustrative):

| | Effect: a story slips | Effect: the sprint goal is at risk |
|---|---|---|
| Likely (the cause is already visible) | Medium | High |
| Unlikely | Low | Medium |

Rate before the mitigation, write a mitigation for every High, then rate again after it. Show both ratings, so the table never lists a fixed problem as High. For Medium and Low, a mitigation is optional. If the PM accepts a High risk without mitigation, record the choice and owner in one line.

### Step 5: Sprint goal

Write one sentence that says what will be true at the end of the sprint. Test it.

| Test | Pass when |
|---|---|
| Outcome | Names a user or business result, not a list of tasks |
| Judgeable | Someone outside the team can say yes or no at the review |
| Coverage | At least 60% of committed points serve it (illustrative) |
| Size | It does not need every story to be met. If it does, the goal is too fragile |

If the test fails on coverage, either rewrite the goal to match the work or flag that the sprint is a mix, and name the main theme.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template for the plan. It is plain markdown and can be pasted into any document tool.

```markdown
# Sprint plan: [team], [sprint name or dates]

**Sprint goal:** [one sentence]

**Duration:** [working days]

## Capacity

| Item | Value | Working |
|---|---|---|
| Base velocity | [points] | [average of last three sprints] |
| Availability ratio | [x.xx] | [available person-days / full person-days] |
| Capacity | [points] | [velocity x ratio] |
| Buffer | [%] | [why this level] |
| Commit ceiling | [points] | [capacity x (1 minus buffer), rounded down] |

## Committed stories

| # | Story | Points | Owner | Depends on |
|---|---|---|---|---|

Committed: [Y] points across [Z] stories. Room left under the ceiling: [points].

## Stretch stories (start only when all committed stories are done or in review)

| # | Story | Points | Owner | Reason it is stretch |
|---|---|---|---|---|

## Not committed, needs refinement

| Story | What is missing | Owner |
|---|---|---|

## Dependencies and critical path

| Story | Needs | From whom | Date | If it slips |
|---|---|---|---|---|

Critical path: [chain], [working days].

## Risks

| Risk | Rating before | Mitigation | Rating after | Owner |
|---|---|---|---|---|

## Choices recorded

- [choice, owner, one line]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [each default used instead of a team figure]
- [each missing item]
```

## 8. Self check

Answer these before you return the plan.

1. Does the capacity table show its working, and does the arithmetic add up?
2. Is every committed story ready, and is every skipped story on the refinement list?
3. Is committed work at or under the ceiling, with stretch kept apart?
4. Does every dependency have an owner and a date, or has the story moved to stretch?
5. Does any one person own more than 40% of the points?
6. Does the sprint goal pass the four tests?
7. Which defaults did I use instead of the team's figures? Are they in the gaps?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Committing to full capacity | Ceiling is the whole 28 points, with no buffer | Commit to the ceiling after the buffer. Put the rest in stretch |
| Using the best sprint as velocity | The team averaged 31 but the plan uses 38 from its best sprint | Use the average of the last three, or the lowest if history is unstable |
| Counting meetings twice | Removing meeting time from a velocity that already includes it | Remove only leave, holidays and on-call |
| Stories without acceptance criteria | A story reads "improve search" | Send it to the refinement list. Do not commit it |
| Hidden outside dependency | A story needs another team's endpoint, and nobody asked them | Name the owner and the date, or move it to stretch |
| One person holds the critical path | The only person who knows the payments code owns three stories | Pair, rebalance or add a review buddy |
| Goal that lists tasks | "Do tickets 14, 15 and 22" | Write the user or business result in one sentence |
| Adding stories mid-sprint without removing any | A new request is added on day 3 | Swap it for a story of equal size and record the swap |

## 10. Domain modules

None. This skill has no reference files.

## 11. What this skill does not do

- Does not set the priority order. It takes the order it is given.
- Does not estimate stories. It uses the team's points.
- Does not run the sprint, track progress or write the daily plan.
- Does not replace the team's agreement in the planning meeting.

## 12. Next steps

Offer these as opt-in options after the plan:

1. Generate test cases for the committed stories with `test-scenarios` (Build plugin). Or paste the acceptance criteria and ask for test cases.
2. Split an oversized story into epics and stories with `prd-to-epics` (Build plugin). Or paste the story and split it by user step.
3. Run a risk review before a launch sprint with `pre-mortem` (Launch plugin), or list what could go wrong and rate each one.
4. Run the sprint retro at the end with `sprint-retro` (Operations plugin), or list what went well, what did not and one change.
