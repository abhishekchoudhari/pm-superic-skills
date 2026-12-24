# PRD to epics: epic plus tasks (structure C) and impact close-out

Read this file when the PM picks structure C, or when the PM comes back after launch to close an epic (Step 7).

## Structure C: epic plus tasks

For teams that do not write stories. Engineering breaks the build down itself, so the backlog holds one epic and a short set of phase tasks under it.

Rules:
1. Use one epic, with the Epic template from Step 2 of SKILL.md.
2. Write three tasks under it: one discovery or PRD task, one design task and one build task. Each task names the phase it covers, its owner (a role), what done looks like, and the PRD section it maps to.
3. List extra tasks the PRD suggests (QA, tech design, operations readiness, comms or legal review) under "Suggested tasks". Do not add them to the backlog until the PM says yes.
4. Put the P0, P1 and P2 scope from the PRD in the build task's scope line, so nothing in scope is lost. Out-of-scope items stay in the Out of Scope list.
5. Keep the Answers, Out of Scope and Gaps and unknowns sections from the Step 5 template.

Task template:

```
### Task [EPIC-N.M]: [Phase]: [deliverable in 5 to 8 words]

**Phase:** [Discovery or PRD / Design / Build]
**Owner:** [role]
**Scope:** [what this task covers; for Build, the P0, P1 and P2 items from the PRD]
**Done when:** [one observable condition, for example "PRD reviewed and status REVIEW" or "build live behind a switch for the pilot group"]
**PRD Source:** [section]
**Dependencies:** [Task IDs or "None"]
```

Backlog summary for C:

| Epic | Title | Tasks | Suggested tasks (not yet added) |
|------|-------|-------|---------------------------------|

## Step 7: Close-out (after launch)

When the PM returns after launch, fill the epic's Actual impact line:

```
**Actual impact:** [metric] was [value] on [read date], against a target of [target] and a baseline of [baseline]. Comparison: [control group or the period used]. Gap to target: [value]. Read by: [role].
```

Rules:
- Read the metric only after its full window has passed for the last user counted.
- Judge it against a concurrent control where one exists, and say what would have happened anyway. If there was no control, say so in the Comparison field.
- If the metric missed, record the gap and one line on the likely cause. Do not rewrite the target.
- Recommend closing the epic once the Actual impact line is filled. The PM decides.
