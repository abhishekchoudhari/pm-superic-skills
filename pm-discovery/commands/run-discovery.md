---
description: Use when a product idea or feature area needs validating before it is built. Returns a discovery plan covering ideas, assumptions, experiments and a timeline.
argument-hint: "<product or feature idea>"
---

# /pm-discovery:run-discovery: Full Discovery Cycle

Walk a product idea through discovery from wide ideation to narrow validation. The command links several Discovery skills into one run, so the PM ends with a single plan.

## Invocation

```
/pm-discovery:run-discovery Smart notification system for our project management tool
/pm-discovery:run-discovery New product: AI writing assistant for non-native speakers
/pm-discovery:run-discovery                    # asks what you're discovering
```

## Workflow

### Step 1: Set the discovery context

First settle which situation applies:
- **Existing product**: ongoing discovery on a product that has real users
- **New product**: first-round discovery on a concept with no proven demand

Then ask:
- What is being explored? (a product idea, a feature area or an opportunity space)
- What is already known? (earlier research, customer feedback, data)
- Which decisions will the discovery feed? (build or kill, prioritise, pivot)

Context can come from attached files (research, PRDs, transcripts, data), links, or the chat itself.

Depth: Quick by default. Recommend Standard when there are more than 8 assumptions or real evidence to score. Recommend Deep when the decision commits money that is hard to get back. The PM picks.

### Step 2: Brainstorm ideas (wide phase)

Run the **brainstorm-ideas** skill (Discovery plugin) in existing-product or new-product mode:

- Produce ideas from the PM, Designer and Engineer seats
- Show the ranked top five out of the 15 produced, with every score and the reasoning
- Ask the PM to pick 3 to 5 ideas to carry forward, or to take all five

**Checkpoint**: "Here are the top five ideas. Which should we stress-test? Pick three to five, or I can carry all five forward."

### Step 3: Surface assumptions (critical phase)

For every chosen idea, apply the **assumption-mapping** skill (Discovery plugin) in existing-product or new-product mode:

- Cover the risk areas of the mode. Existing-product has four: Value, Usability, Viability, Feasibility. New-product has eight: those four plus Ethics, Go-to-Market, Strategy and Objectives, and Team
- Rate each assumption's confidence as High, Medium or Low from named evidence. No evidence means Low
- Pair each assumption with a test that checks it
- Merge everything into one master list across all ideas

### Step 4: Rank the assumptions (narrowing phase)

Run the **prioritize-assumptions** skill (Discovery plugin):

- Score Impact (loss if the assumption is false, times the share of customers affected) and Risk (low confidence times the effort still to spend), then place each assumption on the matrix with a cut line of 3.0 on each axis (illustrative)
- Decide for each: test now (High and High), proceed to build, defer or drop
- Order the test-now items by Impact x Risk and recommend at most three experiments at once (illustrative)

**Checkpoint**: "These are the assumptions that carry the most risk. Which would you want proven first?"

### Step 5: Plan the experiments (proof phase)

For the top assumptions, run the **brainstorm-experiments** skill (Discovery plugin) in existing-product or new-product mode:

- Write one experiment brief per test-now assumption: the method and its rung, the sample and time box (4 weeks or less, illustrative), the metric, and three thresholds (proceed, stop, in between) fixed before the test starts
- Choose the method from the `brainstorm-experiments` menu
- Sequence by Impact x Risk and break ties by running the cheaper test first

### Step 6: Write the discovery plan

Put everything into one discovery plan document:

```
## Discovery Plan: [Topic]

**Date**: [today]
**Product Stage**: [existing or new]
**Discovery Question**: [the thing the team needs to learn]

### Ideas Considered
[Short description of each brainstormed idea]

### Selected Ideas for Validation
[The 3 to 5 ideas carried forward, with the reason for each]

### Critical Assumptions
| # | Assumption | Risk area | Confidence | Impact | Risk | Decision |
|---|-----------|-----------|------------|--------|------|----------|

### Validation Experiments
| # | Tests assumption | Method | Proceed if | Stop if | In between | Time box |
|---|-----------------|--------|------------|---------|------------|----------|

### Experiment Details
[One block per experiment covering hypothesis, setup, what is measured and the decision rule]

### Timeline
Time box per experiment: [weeks, 4 or less]. Sequence: [order]

### What Each Result Means
- Pass on [experiment]: go on to [next step]
- Fail on [experiment]: [pivot, kill or dig further]
- If the result lands in between: run once more with a larger sample or a second variant, and do not decide on it

### Gaps and unknowns
[each default used, each assumption with no evidence, each threshold still illustrative]
```

Write the plan to a markdown file in the user's workspace.

### Step 7: Suggest what comes next

- "Shall I **draft a PRD** for the leading idea?"
- "Would an **interview script** help alongside these experiments?"
- "Do you want **metrics** defined to follow the experiments?"
- "Should I **size the effort** and write user stories for the MVP?"

## Notes

- Tell the user at the start that this is a structured run of about 15 to 30 minutes
- At a checkpoint the user can change direction, skip ahead or dig deeper
- When research data exists, pull insights from it before any brainstorming
- Treat the plan as a living document and offer to update it as experiments report
- For new products, test desirability before feasibility
- For existing products, look for usage data that can inform the assumptions
