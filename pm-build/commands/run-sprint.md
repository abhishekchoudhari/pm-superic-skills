---
description: "Sprint lifecycle: plan a sprint, run a retrospective, or generate release notes"
argument-hint: "[plan|retro|release-notes] <context>"
---

# /pm-build:run-sprint: Sprint Lifecycle

One command for three moments in a sprint: **plan** before it starts, **retro** when it ends, **release-notes** when the work ships.

## Invocation

```
/pm-build:run-sprint plan 2-week sprint, 4 engineers, focus on checkout improvements
/pm-build:run-sprint retro [paste team feedback or sprint data]
/pm-build:run-sprint release-notes [paste tickets, changelog, or PRD]
/pm-build:run-sprint              # asks which phase you're in
```

Every mode starts at Quick check. Recommend Standard when, in plan mode, a story waits on another team or the date is fixed. In retro mode, recommend it when the goal was missed or the last retro left actions open. For release notes, recommend it when something breaking ships or the list has more than 5 entries (illustrative). The PM picks. Plan mode also has a Full plan, described in the `sprint-plan` skill.

## Modes

---

### Plan Mode

Get ready for sprint planning: how much the team can take on, which stories fit, and what could go wrong.

#### Workflow

**Step 1: Collect the Sprint Context**
- Length of the sprint (1 or 2 weeks)
- Who is on the team (engineers, designers, QA) and how available each person is
- The sprint goal or focus area
- The backlog items under consideration (pasted, uploaded or described)
- Work carried over from the last sprint
- Known interruptions such as holidays, on-call duty and meetings

**Step 2: Work Out Capacity**

Use the **sprint-plan** skill (Build plugin):

- Count person-days, then take off leave, public holidays and on-call days. Leave meetings alone if velocity already includes them. Availability ratio = available person-days / full person-days
- Base velocity is the average points completed over the last three sprints. If the best and worst of the three differ by more than 30% of the average, commit from the lowest and treat the average as stretch (illustrative)
- Capacity = base velocity x availability ratio. Pick the buffer from the last three completion ratios: 10% if all are 85% or higher, 15% if any is under 85%, 20% if any is under 70% (illustrative, use your own). Commit ceiling = capacity x (1 minus buffer), rounded down. Stretch room = capacity minus commit ceiling
- With no history, estimate in hours: available person-days x 6 focus hours x 0.8 (illustrative), and say the plan is a guess
- Show the capacity for each team member

**Step 3: Pick and Order the Stories**

- Recommend the stories that fit inside capacity
- Point out chains where one story must finish before another starts
- Flag risk: stories that are vague, wait on outsiders or need design input
- Mix quick wins with bigger items
- A story goes into the commitment only if it has written acceptance criteria, an estimate from the team, no open dependency (or a confirmed date in the first third of the sprint), and a size of at most 40% of the commit ceiling (illustrative). Any other story goes on a refinement list with what it lacks, or gets split. A story whose dependency lands later goes in stretch
- Write a one-sentence sprint goal that names a result for a user or the business

**Step 4: Produce the Sprint Plan**

Quick check gives Capacity, Selected Stories, Stretch stories and the sprint goal. Standard adds Not committed, needs refinement, Dependencies and critical path, and Risks.

```
## Sprint Plan: [Sprint Name/Number]

**Duration**: [dates]
**Sprint Goal**: [one sentence]
**Team**: [members and availability]

### Capacity
| Item | Value | Working |
|---|---|---|
| Base velocity | [points] | [average of last three sprints] |
| Availability ratio | [x.xx] | [available person-days / full person-days] |
| Capacity | [points] | [velocity x ratio] |
| Buffer | [%] | [why this level] |
| Commit ceiling | [points] | [capacity x (1 minus buffer), rounded down] |

### Selected Stories
| # | Story | Points | Owner | Depends on |
|---|---|---|---|---|

### Stretch stories (start only when all committed stories are done or in review)
| # | Story | Points | Owner | Reason it is stretch |
|---|---|---|---|---|

### Not committed, needs refinement
| Story | What is missing | Owner |
|---|---|---|

### Dependencies and critical path
| Story | Needs | From whom | Date | If it slips |
|---|---|---|---|---|

### Risks
| Risk | Rating before | Mitigation | Rating after | Owner |
|---|---|---|---|---|

### Definition of Done
- [ ] Code has been reviewed
- [ ] Tests pass
- [ ] The work is on staging
- [ ] QA has signed off
- [ ] Documentation is updated where it applies

### Choices recorded
- [choice, owner, one line]

### Gaps and unknowns
- [each default used]
- [each missing input]
```

---

### Retro Mode

Run a structured retrospective that ends in actions the team will do.

#### Workflow

**Step 1: Collect Sprint Feedback**

Feedback can arrive as:
- Team comments (from a survey, team chat or shared document)
- Sprint numbers (velocity, bugs, incidents)
- The PM's own observations

Recommend a format and let the PM pick. Default: Start/Stop/Continue, for habits and process pain or a missed goal. Use 4Ls when the mood is mixed or the domain or tooling is new. Use Sailboat when a dated goal is at risk and outside risks matter. If the same themes show up in two retros running, recommend a different format
- **Start/Stop/Continue** (simple and quick)
- **4Ls** (what the team Liked, Learned, Lacked and Longed for)
- **Sailboat** (Wind helps, Anchor slows, Rocks are risks, Island is the goal)

**Step 2: Analyse and Structure**

Use the **sprint-retro** skill (Operations plugin).

- List every action from the last retro with its status (Done, In progress, Not started) and the share done. If fewer than half were done, recommend at most two new actions. Otherwise allow up to three

- Sort the feedback into the chosen format
- Look for themes and patterns
- Tell symptoms from root causes
- Pick out wins worth celebrating

**Step 3: Produce the Retro Summary**

```
## Sprint Retrospective: [Sprint Name]

**Date**: [today]
**Format**: [Start/Stop/Continue | 4Ls | Sailboat]
**Participants**: [if known]

### What Went Well
[Grouped themes with supporting evidence]

### What Didn't Go Well
[Grouped themes with root cause analysis]

### Key Insights
[2 to 3 patterns that emerged]

### Action Items
| Priority | Action | Owner | Due | How we will know it worked |
|---|---|---|---|---|

### Sprint Performance (Standard and Full)
- Sprint goal result: [Achieved / Partially / Missed]
- Points committed [X], completed [Y], completion [Z%]
- Committed against recent velocity: [ratio]
- Blockers: [count, days blocked, how resolved]

### Carry-over from Last Retro
- [action], [Done / In progress / Not started]

### Choices recorded
- [choice, owner, one line]

### Gaps and unknowns
- [each default used]
- [each missing input]
```

---

### Release Notes Mode

Turn technical records into notes that users can read.

#### Workflow

**Step 1: Collect the Release Content**

Any of these will do:
- A ticket export or changelog
- A PRD or feature spec
- Commit messages or change request descriptions
- The team's own summary of what shipped

**Step 2: Rewrite for Users**

Use the **release-notes** skill (Launch plugin).

- Turn technical wording into benefits for users
- Sort entries into Breaking changes, New features, Improvements, Bug fixes and Deprecations. Leave out internal-only changes and anything behind a flag that users cannot yet see
- Match the product's voice (ask about tone if it is unclear)
- Order: breaking changes first, then new features, improvements, fixes and deprecations. Give every breaking change and deprecation a date, an action for the user and a place to get help (recommend at least 30 days of notice, illustrative; the PM decides and records the choice)

**Step 3: Produce the Release Notes** (drop any heading with no entries; the Traceability table is for Standard and Full)

```
## [Product name]: [version or date]

[One sentence headline for the top one to three entries]

### Breaking changes (action required)
- **[What changes]**: [What to do] by [date]. [Where to get help]

### New features
- **[Feature name]**: [what the user gains, in plain words]

### Improvements
- **[Improvement]**: [what is better now]

### Bug fixes
- Fixed [issue in the words a user would use]

### Deprecations
- **[What goes away]**: Removed on [date]. [What to use instead]

### Traceability (not for publication)
| Entry | Ticket | Left out and why |
|---|---|---|
```

Save the notes as markdown. Offer to adapt them for other channels: an in-app version and a support brief at Full pack, and for a launch message use `gtm-strategy` (Launch plugin).

## Notes

- Plan mode: take the buffer from the last three completion ratios (10 to 20%, illustrative) and commit only up to the ceiling
- Retro mode: aim for 2 to 3 actions with high impact, not 10 that nobody does
- Release notes: always describe a change by what it does for the user, never by how it was built
- The modes link up: plan, then the sprint itself, then retro, then release-notes

If the Operations or Launch plugin is not installed: `/plugin install pm-operations@pm-superic-skills` or `/plugin install pm-launch@pm-superic-skills`, or paste what you have.
