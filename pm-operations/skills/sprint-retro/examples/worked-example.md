# Worked example (illustrative)

The company, the product and every number in this example are invented. The velocity and completion figures are illustrative. Replace them with the team's own.

Archetype: a health app that reminds people to take medication. The team of seven finished sprint 12 and the sprint goal was only partly met.

## 1. The prompt

> Sprint 12 just ended and we missed part of the goal. Can you run the retro? I pasted 14 sticky notes and last retro's actions.

## 2. Depth offered and chosen

The goal was partly missed and last retro left open actions, so the picking rule recommends Standard. The agent offers the menu:

- Quick check, about 10 minutes: format, themes, two actions.
- Standard retro, about 20 minutes: Quick plus sprint performance, blockers and carry-over from last retro.
- Full retro, 40 minutes or more: Standard plus a trend across the last three sprints and a format recommendation.

The PM chooses **Standard retro**.

## 3. The questions

| # | Question | PM's answer |
|---|---|---|
| 1 | Which sprint, and what feedback? | Sprint 12. 14 sticky notes, pasted in the prompt. |
| 2 | Sprint goal, committed against completed? | Goal: refill reminders live for three pharmacy partners. Committed 38 points across 19 stories, completed 26 points. 4 of the 19 stories were reopened or changed mid-sprint because the criteria were unclear (from the ticket system). Two of three partners are live. |
| 3 | Last retro's actions and status? | A1 add an acceptance criteria checklist to the ticket template: done. A2 agree a review turnaround: in progress. A3 weekly sync with the partner integration contact: not started. |
| 4 | Velocity history? | Last three sprints completed 29, 31 and 30 points. |
| 5 | Specific format? | (not asked at this depth; default used) |

## 4. The method applied

### Step 1: Format

Goal partly missed, with process pain in the notes. The rule gives **Start / Stop / Continue**. No format was requested, so the default holds.

### Step 2: Last retro's actions

| Action | Status |
|---|---|
| A1 Acceptance criteria checklist | Done |
| A2 Review turnaround agreed | In progress |
| A3 Weekly partner sync | Not started |

Done: 1 of 3, which is 33%. That is under half, so the cap is **two new actions**, and the agent asks why A3 stalled. The PM says nobody owned it. A3 matches a major theme below, so it is carried over once, re-scoped smaller.

### Step 3: Group the 14 notes

| Group | Notes | Share of 14 | Major? |
|---|---|---|---|
| Acceptance criteria unclear or changing mid-sprint | 5 | 36% | Yes (at least 3 notes and at least a fifth) |
| Partner test environment arrived late | 4 | 29% | Yes |
| Pull requests waiting in the review queue | 3 | 21% | Yes (3 notes, and 3 of 14 is 21%, above a fifth) |
| Pairing on the refill flow went well | 2 | 14% | No (minor, goes to Continue) |

Check: 5 + 4 + 3 + 2 = 14 notes. Sentiment: criteria is frustration, partner environment is frustration, review queue is neutral, pairing is energy.

### Step 4: Sprint performance

| Measure | Working | Result |
|---|---|---|
| Goal | Two of three partners live | Partially |
| Completion | 26 / 38 | 68.4%, under the 80% line (illustrative) |
| Average of last three sprints | (29 + 31 + 30) / 3 = 90 / 3 | 30 points |
| Commitment against recent velocity | 38 / 30 | 1.27, above 1.15 (illustrative), so over-committed |
| Carry-over | 38 - 26 | 12 points |
| Blockers | Partner test environment, 6 working days waiting, resolved when the partner issued access | 1 blocker |

Tie-break check: completion was low and the commitment was also high against velocity, so over-commitment is real. The blocker added to it. Both go in the summary.

### Step 5: Actions

Candidates, one per major theme:

| Candidate | Controllable by team? | Decision |
|---|---|---|
| Review criteria with QA before planning | Yes | Keep |
| Weekly partner sync (A3, re-scoped) | Partly. The partner must attend | Keep, as "raise with the partner contact" |
| Review queue: set a turnaround | Already covered by A2 in progress | Do not add a new action. Track A2 |

Two kept, which is within the cap of two. Rank by effect on the top theme (criteria, 5 notes): criteria review first, partner sync second.

| Priority | Action Item | Owner | Deadline | Success Metric |
|---|---|---|---|---|
| 1 | Review acceptance criteria with QA before sprint planning, using one worked example per story | PM | Before sprint 13 planning, Monday 20 July | Stories reopened for unclear criteria: from 4 of 19 (21%) to 2 or fewer of 19 (illustrative) |
| 2 | Ask the partner integration contact for a 30 minute weekly sync and a test environment access date | Engineering lead | Friday 24 July | Test environment access wait: from 6 working days to 2 or fewer (illustrative) |

## 5. The filled retro summary

```markdown
## Sprint 12 Retrospective: Friday 17 July

**Format:** Start / Stop / Continue. **Depth:** Standard.

### Sprint Performance
- Goal: Partially (two of three partners live)
- Committed: 38 pts | Completed: 26 pts | Completion: 68.4%
- Committed against recent velocity: 1.27 (38 against an average of 30), over-committed
- Blockers: 1, partner test environment, 6 working days, resolved when the partner issued access

### Key Themes
1. Unclear acceptance criteria: criteria changed or were vague on 4 of 19 stories (count from the PM's ticket data). 5 of 14 notes, frustration.
2. Late partner test environment: work waited 6 working days. 4 of 14 notes, frustration.
3. Review queue: pull requests waited for review. 3 of 14 notes, neutral. Covered by last retro's action A2.

### What went well
- Pairing on the refill flow was quick and cut rework (2 of 14 notes, energy).
- Acceptance criteria checklist (A1) is in the ticket template.

### Action Items

| Priority | Action Item | Owner | Deadline | Success Metric |
|---|---|---|---|---|
| 1 | Review acceptance criteria with QA before sprint planning, using one worked example per story | PM | Before sprint 13 planning, Monday 20 July | Stories reopened for unclear criteria: from 4 of 19 (21%) to 2 or fewer of 19 (illustrative) |
| 2 | Ask the partner integration contact for a weekly 30 minute sync and a test environment access date | Engineering lead | Friday 24 July | Test environment access wait: from 6 working days to 2 or fewer (illustrative) |

### Carry-over from Last Retro
- A1 Acceptance criteria checklist: Done
- A2 Review turnaround agreed: In Progress
- A3 Weekly partner sync: Not Started, carried over once as action 2, re-scoped smaller

### Planning note
- Sprint 12 was over-committed (1.27). Plan sprint 13 at the recent average of 30 points.

### Choices recorded
- None. The PM accepted the recommended depth, format and cap of two actions.

### Numbers used
| Number | Value | Source |
|---|---|---|
| Completion | Under 80% of committed points | Placeholder ⚠ |
| Commitment against velocity | Above 1.15 over-committed; below 0.85 under-committed | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

### Gaps and unknowns
- The 80% completion line and the 1.15 commitment ratio are illustrative defaults. Replace them with the team's own.
- The review queue has no baseline for turnaround time, so A2 has no measure yet.
- Scope added mid-sprint was not counted, so the part of the miss due to churn is unknown.
- The baseline of 4 of 19 stories comes from the PM's answer to Q2, not from the sticky notes. The 5 notes on this theme are a count of notes, not of stories.
- Notes came from a single session. Quiet team members may be under-represented.
```

## 6. Quick-depth variant (goal met, no open actions)

This variant shows the reduced output. The picking rule recommends Quick when the goal was met and last retro had no open actions, so the agent runs Quick without showing the menu.

> Sprint 8 hit the goal. We have six sticky notes and no open actions. Run a quick retro.

**Questions.** Quick asks Q1 and Q3 only. Q2, Q4 and Q5 use their defaults and go under Gaps.

| # | Question | PM's answer |
|---|---|---|
| 1 | Which sprint, and what feedback? | Sprint 8. Six sticky notes, pasted. One note says the standup "runs to about 25 minutes". |
| 3 | Last retro's actions and status? | None open. |
| 2, 4, 5 | (not asked at this depth; default used) | Goal met (stated in the prompt). Commitment unknown. No velocity history. Format: Start / Stop / Continue. |

**Step 1, format.** Default: Start / Stop / Continue.

**Step 2, last retro's actions.** None open, so no share to calculate. The "No actions last retro" row applies: up to three new actions. Carry-over is one line.

**Step 3, group the six notes.**

| Group | Notes | Share of 6 | Major? |
|---|---|---|---|
| Standup runs past 15 minutes | 3 | 50% | Yes (at least 3 notes and above a fifth) |
| Demo to stakeholders went well | 2 | 33% | No. Goes to What went well |
| Test data is hard to set up | 1 | 17% | No. One note and not a safety, trust or wellbeing issue, so it goes to a minor list |

Check: 3 + 2 + 1 = 6 notes.

**Step 5, actions.** One major theme, so one candidate action. It is in the team's control, so it is kept. With no actions last retro the cap is three. It is not reached, and no second action is added to fill it.

**Filled summary (Quick).**

```markdown
## Sprint 8 Retrospective: [date]

**Format:** Start / Stop / Continue. **Depth:** Quick.

### Key Themes
1. Standup runs past 15 minutes: 3 of 6 notes, frustration.
- Minor notes: test data is hard to set up (one note).

### What went well
- Demo to stakeholders went well (2 of 6 notes, energy).

### Action Items

| Priority | Action Item | Owner | Deadline | Success Metric |
|---|---|---|---|---|
| 1 | Timebox the standup to 15 minutes and move detail to a parking-lot list after it | Team lead | Day 5 of sprint 9 | Standup length: from about 25 minutes (one sticky note, not timed) to 15 minutes or less (illustrative) |

### Carry-over from Last Retro
- None open.

### Choices recorded
- None.

### Gaps and unknowns
- The 25 minute standup figure comes from one sticky note. Time the standup for one week to set a real baseline.
- Commitment was not asked at Quick depth, so no completion figure is shown.
- The 15 minute timebox is illustrative. Replace it with the team's own target.
```

## 7. Try it yourself

Paste any of these prompts to run the skill.

1. **Goal met, quick retro:** "Sprint 8 hit the goal. We have six sticky notes and no open actions. Run a quick retro."
2. **Repeated themes:** "This is the third retro where slow code review came up. Last retro's three actions are all not started. What do we do differently?"
3. **Dated goal at risk:** "We have six weeks to a partner launch and two sprints behind plan. Run the retro in a way that shows the risks, not just the sprint."
