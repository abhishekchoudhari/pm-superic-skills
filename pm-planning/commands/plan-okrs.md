---
description: Use when setting team goals for a quarter. Brainstorms team-level OKRs aligned with company objectives, with qualitative objectives and measurable key results.
argument-hint: "<team, product area, or company objective>"
---

# /pm-planning:plan-okrs: Team OKR Planning

Draft OKRs that tie a team's work to company strategy. You get three alternative sets, each pulling a different lever, and each with a words-only objective and exactly three key results. The PM chooses one.

## Invocation

```
/pm-planning:plan-okrs Growth team Q2: company goal is 50% ARR increase
/pm-planning:plan-okrs Onboarding squad aligned to "improve activation rate"
/pm-planning:plan-okrs [upload company OKRs or strategy doc]
```

## Workflow

### Step 1: Gather context

Ask one batch of at most five questions, each with a default, and skip any the request already answers:
- Which team or product area, and which period? (Required. A quarter is the usual length.)
- Which company objectives should the goals support? (Default: infer from the request and list it as a gap.)
- Which metrics does the team own, and what is each baseline? (Default: unknown, so the matching key results become learning milestones.)
- What did the team ship before, and how far did each metric move in a typical past quarter and in the best one? (Default: unknown.)
- Is a north star metric or a KPI set in use? (Default: none.)

Company OKRs or a strategy document can be uploaded instead of typed.

Default depth: Quick (three sets, each key result tagged). Recommend Standard (adds a rationale and a health metric per set, an alignment table to company objectives, and check-ins) when people outside the team will review the OKRs or most baselines are unknown. Quick asks only for the team, the quarter and the baselines; the other answers use defaults and are listed as gaps. The PM picks.

### Step 2: Draft the sets

Use the **brainstorm-okrs** skill (Planning plugin):

- Build three alternative sets, each on its own lever (for example acquire, activate, retain). Each set has one objective and exactly three key results. Tag every key result as a Commitment (the team shipped similar work and a baseline exists) or a Learning milestone ("By [week], we know whether [change] can move [metric] by [amount], measured by [test]"). Allow at most one learning milestone per set
- **Objectives** are words only: qualitative, inspiring, ambitious but within reach, and built around an action. Keep numbers out
- **Key results** are quantitative, time-bound and owned by a named person
- Show how each set connects to a company objective
- Mix leading indicators (behaviour) with lagging ones (results)

### Step 3: Check quality

Test each set:
- Does the objective give the team something to rally around?
- Can each key result be checked against data rather than opinion?
- Is each commitment set where you are 60 to 70% confident of reaching it (illustrative, replace with your own)? Size it from the typical past movement. The best past quarter is a stretch level
- Does each set have exactly three key results? Merge or cut a fourth
- Could any key result be gamed? "Ship 5 features" rewards shipping junk, so pair it with a counter-metric

Report each problem you find and a fix.

### Step 4: Present and iterate

```
## OKRs: [team], [quarter]

**Company objectives used:** [list, or "not given"]
**Depth:** [Quick / Standard]

### Set A: [lever]
**Objective:** [one or two sentences, no number]
| # | Key result | Type | Baseline | Target | Date |
|---|---|---|---|---|---|
| 1 | [measurable result] | Commitment | [current or "none"] | [target] | [date] |
| 2 | ... | ... | ... | ... | ... |
| 3 | ... | ... | ... | ... | ... |

**Health metric (Standard):** [metric, baseline, floor]
**Rationale (Standard):** [why it matters to the company; why this team]

### Set B: [lever]
[same layout]

### Set C: [lever]
[same layout]

### Recommendation
[Which set, the tradeoff, one line each.] Choice and owner: [name, recorded].

### Alignment (Standard)
| Company objective | Set A | Set B | Set C |
|---|---|---|---|

### Check-ins (Standard)
- Week 4: [which key results to read]
- Week 8: [learning milestones due]
- End of quarter: [score each key result and carry the result into next quarter]

### Gaps and unknowns
- [each baseline not known]
- [each default number not replaced]
- [each assumption about data availability]

### Scoring guide (illustrative, replace with your own bands)
Score a commitment by the share of the gap between baseline and target that was closed, from 0.0 to 1.0. Score a learning milestone as answered or not answered by its date.
- Below 0.4: a clear miss. Find out why and record the lesson
- 0.4 to 0.6: real progress, short of the target
- 0.7 to 0.9: close to the target
- 1.0: met in full. If every key result lands here, the targets were probably too safe
```

Then offer:
- "Want me to **adjust ambition**, up or down?"
- "Should I **build a metrics dashboard** for these with `product-metrics-dashboard` (Analytics plugin)?"
- "Want me to **draft a stakeholder update** that introduces these OKRs with `executive-stakeholder-update` (Operations plugin)?"
- "Want me to **turn the chosen set into an outcome roadmap** with `outcome-roadmap` (Planning plugin)?"

## Notes

- Key results describe outcomes, not outputs: "Increase activation by 20%", not "Ship the onboarding redesign"
- With no company OKRs, help the team derive objectives from product strategy or business goals
- The three sets are alternatives. The team picks one, the PM decides, and the choice and owner are recorded in one line
- Do not set a target you are sure to hit. Commit where you are 60 to 70% confident (illustrative) and label anything more ambitious as a stretch
- Flag any key result that could be gamed and suggest a counter-metric

If the Analytics or Operations plugin is not installed: `/plugin install pm-analytics@pm-superic-skills` or `/plugin install pm-operations@pm-superic-skills`, or paste what you have.
