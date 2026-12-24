---
description: Use when leadership asks what a roadmap will achieve. Converts a feature-based roadmap into an outcome-focused roadmap that communicates strategic intent.
argument-hint: "<roadmap as text, file, or list of planned features>"
---

# /pm-planning:plan-outcome-roadmap: Outcome-Focused Roadmap

Take a feature list or an output-based roadmap and rewrite it so each item says *why* it exists and what should change, not only *what* will be built.

## Invocation

```
/pm-planning:plan-outcome-roadmap [paste your feature list or roadmap]
/pm-planning:plan-outcome-roadmap [upload a roadmap doc, spreadsheet, or screenshot]
```

## Workflow

### Step 1: Take in the current roadmap

Any of these will do:
- A feature list or backlog
- A roadmap document (Now/Next/Later, quarterly or timeline)
- A spreadsheet or Gantt export
- A screenshot from a roadmap tool

For each item, record its name, its description, its quarter (convert dates to quarters) and any context given.

### Step 2: Ask for strategic context

Ask one batch of at most five questions, each with a default, and skip any the roadmap already answers:
- What is the current roadmap, with quarters? (Required.)
- What are the company objectives or OKRs for this period? (Default: infer from the roadmap and list it as a gap.)
- Who will read the roadmap: leadership, engineering, customers, the board? (Default: the team and leadership.)
- Which metrics have a baseline today? (Default: unknown, so use learning milestones.)
- Is anything fixed, such as a promised date or an outside requirement? (Default: none.)

Default depth: Quick (a table with each original item, its outcome statement and a Keep, Merge, Park or Later label). Recommend Standard (adds metric, baseline, target, guardrail, riskiest assumption, dependencies and strategic context) when the roadmap goes outside the team or has more than eight items (illustrative). The PM picks.

### Step 3: Rewrite each item

Use the **outcome-roadmap** skill (Planning plugin).

Sort every item into one of three types first. An **Outcome item** exists to change customer or business behaviour. An **Enabler** enables other work, so attach it to the outcome it enables. An **Obligation** is required for an outside reason, so keep it as stated with an owner and a date and do not invent an outcome. Then, for each outcome item:
1. Keep asking "So what?" until you reach a change you could measure (three asks, illustrative)
2. Write the outcome statement: "Enable [customer segment] to [desired change in what they do or get] so that [business impact]"
3. Group items that serve the same outcome under one outcome
4. Give each outcome a primary metric, a baseline, a target and a guardrail. Where no baseline exists, set a learning milestone and no number

**Before and after:**
- "Build SSO integration" becomes "Enable enterprise admins to onboard their teams without manual setup so that time to first value falls (target 50% faster, illustrative, replace with your own)"
- "Redesign dashboard" becomes "Enable power users to find insights faster so that they run more reports each week (target 30% less time to insight, illustrative, replace with your own)"
- "Add CSV export" becomes "Enable analysts to share data outside the product so that reports reach more decision makers (target 25% more shared reports, illustrative, replace with your own)"

### Step 4: Build the roadmap

Plan three to five outcomes per quarter for one team (illustrative). If there are more, recommend merging the lowest or moving it to the next quarter. Show quarters, not dates: firm for the nearest quarter, looser after it.

Quick depth returns the From outputs to outcomes table, Obligations and fixed dates, and Gaps and unknowns. Outcomes by quarter and Strategic context are Standard.

```
# Outcome roadmap: [product or team], [year]

**Company objectives used:** [list, or "not given"]
**Depth:** [Quick / Standard]

## From outputs to outcomes
| Original item | Original quarter | Type | Outcome | Decision |
|---|---|---|---|---|
| | | Outcome item / Enabler / Obligation | | Keep / Merge / Park / Later |

## Outcomes by quarter (Standard)

### [Quarter]
**Outcome 1:** Enable [segment] to [change] so that [impact].
| Field | Value |
|---|---|
| Items (options) | |
| Primary metric | |
| Baseline | |
| Target (illustrative) | |
| Guardrail | |
| Riskiest assumption and test | |
| Depends on | |

### Later (problem only)
- [customer problem, and the next step to size it]

## Obligations and fixed dates
| Item | Owner | Date | Reason |
|---|---|---|---|

## Strategic context (Standard)
- How the outcomes line up with company objectives:
- Key assumptions about customers:
- What would change this roadmap:

## Gaps and unknowns
- [each baseline not known]
- [each default number not replaced]
- [each item parked or with no outcome]
```

Save it as a markdown file.

### Step 5: Offer next steps

- "Want me to **add OKR alignment** for each outcome with `brainstorm-okrs` (Planning plugin)?"
- "Should I **draft the leadership update** with `executive-stakeholder-update` (Operations plugin)?"
- "Want me to **look for risks** in the nearest-quarter outcomes with `pre-mortem` (Launch plugin)?"

## Notes

- Every outcome needs a measurable result and a clear "done" state
- Several items can serve one outcome. That is intended, not a flaw
- If three asks of "So what?" reach nothing measurable, label the item Park and let the owner decide whether to keep it. Never force an outcome onto an obligation
- Keep every original item visible in the From outputs to outcomes table, and list the items under each outcome as options. For an executive audience, lead with the outcome rows and keep the item list lower down
- Later items are problems with a next step, not committed solutions

If the Operations or Launch plugin is not installed: `/plugin install pm-operations@pm-superic-skills` or `/plugin install pm-launch@pm-superic-skills`, or paste what you have.
