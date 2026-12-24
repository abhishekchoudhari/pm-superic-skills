# Mode A: Team-level planning (IC, PM, team lead)

Use this file when the level is Mode A (see SKILL.md section 6, Step 1).

**Context:** The user is a PM or team lead planning for their squad or product area. Output is internal. Audience is their manager, adjacent teams, and engineering partners.

**Time (illustrative):** About 20 to 30 minutes.

## Inputs

Gather these inputs. The question batch in SKILL.md section 5 covers the ones that matter most. Use the default for any input not asked, and list it under Gaps.

1. What product area or feature domain are you responsible for?
2. What did last quarter deliver? Key wins and misses.
3. What are the company or org-level OKRs this quarter?
4. What are your biggest constraints (engineering capacity, dependencies, data gaps)?
5. What are the 2 to 3 biggest bets you want to make this quarter?

## Produce this output

### A1: Last quarter snapshot (3 to 4 bullets max)

Format:
- Win: [metric moved], [what drove it]
- Miss: [metric missed], [root cause, one line]
- Learning: [what changes this quarter as a result]

Own the miss in plain words. "We missed activation by 8 points (illustrative) because onboarding latency spiked after the migration" is the standard. "Activation was below target" is not.

### A2: This quarter's OKRs

Structure:
```
Objective: [one crisp outcome sentence]
  KR1: [metric] from [baseline] → [target] by [date]
  KR2: [metric] from [baseline] → [target] by [date]
  KR3: [metric] from [baseline] → [target] by [date]
```

Rules:
- Maximum 2 objectives. Maximum 3 KRs each.
- If the user gives more, recommend which to cut and why, in one line each. The PM decides, and the choice and its owner go in the output.
- Each KR has a baseline, a target, a date and a source (your data source). If any of these is missing, use the placeholder and list the KR under Gaps.
- Use placeholder baselines (for example "[insert current value]") wherever the user has not provided data. Never fabricate numbers.

### A3: Roadmap by priority tier

**Commit (P0):** Directly drives a KR, and the team would miss the quarter without it. Protect it from cuts this quarter.
**Should ship (P1):** High value. Ships if P0 stays on track.
**Explore (P2):** Discovery only. No commitment to ship.

Test for P0: ask "If this slips, does the quarter fail on a KR?" If no, it is P1. If the P0 list has more than three items (illustrative), recommend which to move to P1 and why. The PM decides.

Capacity check: add up the P0 effort and compare it with the capacity left after keep-the-lights-on work and planned leave. Above about 70% (illustrative), recommend moving an item to P1, cutting scope or asking for capacity. Show the check as one line under the P0 table: "P0 effort [x] of [y] available capacity ([z]%)".

For each item, record: Name | Owner | Effort estimate | KR it drives.

Template:

```markdown
**Commit (P0)**

| Name | Owner | Effort estimate | KR it drives |
|---|---|---|---|

P0 effort [x] of [y] available capacity ([z]%)

**Should ship (P1)**

| Name | Owner | Effort estimate | KR it drives |
|---|---|---|---|

**Explore (P2)**

| Name | Owner | Effort estimate | KR it drives |
|---|---|---|---|
```

### A4: Risks and dependencies

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|

### A5: Decisions needed before planning lock

List the 2 to 3 decisions that must be made by the planning lock date for this plan to be executable. Format each as:

"Decision needed: [topic]. Owner: [person]. Deadline: [date]."

## Mode A output template

Use SKILL.md section 7 as the outer frame. This is the Mode A body:

```markdown
## A1: Last quarter snapshot
- Win: [metric moved], [what drove it]
- Miss: [metric missed], [root cause, one line]
- Learning: [what changes this quarter]

## A2: This quarter's OKRs
Objective: [outcome sentence]
  KR1: [metric] from [baseline] → [target] by [date]. Source: [data source].
  KR2: [metric] from [baseline] → [target] by [date]. Source: [data source].
  KR3: [metric] from [baseline] → [target] by [date]. Source: [data source].

## A3: Roadmap by priority tier
**Commit (P0)**
| Name | Owner | Effort estimate | KR it drives |
|---|---|---|---|
P0 effort [x] of [y] available capacity ([z]%)

**Should ship (P1)**
| Name | Owner | Effort estimate | KR it drives |
|---|---|---|---|

**Explore (P2)**
| Name | Owner | Effort estimate | KR it drives |
|---|---|---|---|

## A4: Risks and dependencies
| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|

## A5: Decisions needed before planning lock
Decision needed: [topic]. Owner: [person]. Deadline: [date].
Planning lock date: [date].

## Gaps and unknowns
- [each placeholder baseline or target]
- [each KR without a source]
- [each default used for an input not asked]
- [each recommendation the PM did not take: the choice and its owner]
```
