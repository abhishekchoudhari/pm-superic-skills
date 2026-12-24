---
description: Use when you need product ideas or validation experiments for an existing or new product. Returns ranked ideas or experiment designs from PM, Designer and Engineer perspectives.
argument-hint: "[ideas|experiments] [existing|new] <product or feature description>"
---

# /pm-discovery:generate-ideas: Multi-Perspective Ideation

Produce product ideas or experiment designs from three seats (PM, Designer, Engineer), shaped to whether the product is live or still to be built.

## Invocation

```
/pm-discovery:generate-ideas ideas existing Mobile banking app engagement
/pm-discovery:generate-ideas ideas new AI-powered meal planning for busy parents
/pm-discovery:generate-ideas experiments existing Onboarding flow redesign
/pm-discovery:generate-ideas experiments new Marketplace for freelance designers
/pm-discovery:generate-ideas                          # interactive mode: asks what you need
```

## Workflow

### Step 1: Work out the mode

Read the arguments for two choices:

1. **Output type**: `ideas` (feature concepts) or `experiments` (validation tests)
2. **Stage of the product**: `existing` (live, ongoing discovery) or `new` (first-round discovery)

If one is missing, ask for it. If both are missing, ask:
- "Do you want **ideas** about what to build, or **experiments** that test assumptions?"
- "Is the product **existing** or a **new** concept?"

### Step 2: Collect context

Ask one batch of at most five questions, each with a default: the product or concept and its objective (required), the target segment, the desired outcome and its baseline, research files, and the mode. For existing-product ideas with small stakes, ask only the first. For new-product ideas, add the segment and research files. For experiments, ask for the idea in one sentence and whether real users may see a test on the live product (default: no, prototype or feature stub only). New-product experiments also ask for the target market and the action that would show demand.

The PM may supply PRDs, research documents, strategy decks, pasted text or just a description in chat.

### Step 3: Produce the output

**For ideas**, run the **brainstorm-ideas** skill (Discovery plugin) in existing-product or new-product mode:
- Write five ideas from each of the PM, Designer and Engineer seats (15 in all), each a named, specific feature
- Score all 15 from 1 to 3 on the mode's criteria and show every score
- Rank the top five with the mode's tie-break rule
- For each top idea give a description, the reason it was chosen, and at least one assumption an experiment could disprove

**For experiments**, run the **brainstorm-experiments** skill (Discovery plugin) in existing-product or new-product mode:
- Existing products: prototypes, feature stubs, fake door tests, technical spikes, production A/B tests with a named risk control, Wizard of Oz tests and behavioural surveys
- New products: state an XYZ hypothesis ("At least X% of Y will do Z") and propose two to three pretotypes (landing page, explainer video, email campaign, pre-order or waitlist, concierge MVP)
- Per experiment, set down the assumption or hypothesis, method, metric and success threshold before the test begins

### Step 4: Go deeper

Once the first results are shown, offer:
- "Want any idea **expanded** into a fuller spec?"
- "Should I **find the assumptions** behind the top ideas?" (leads into the `assumption-mapping` skill, Discovery plugin, existing-product or new-product mode)
- "Do you want **experiments** to test the top ideas?" (leads into experiment mode)
- "Should I **rank** these against your current backlog?" (leads into the `feature-prioritization` skill, Planning plugin)
- "Want these ideas placed in an opportunity solution tree (`opportunity-solution-tree`, Discovery plugin)? Existing-product mode only."

## Output Format

### For Ideas:
```
## Brainstorm: [Product/Feature Area]
**Mode**: Ideas, [existing or new] product
**Context**: [one or two sentences]

### All 15 ideas and scores
| # | Perspective | Idea | [Criterion 1] | [Criterion 2] | [Criterion 3] | [Criterion 4 if used] | Total |
|---|---|---|---|---|---|---|---|

### Top 5 Recommendations
| Rank | Idea | Why selected | Assumptions to validate |
|------|------|--------------|-------------------------|

### Gaps and unknowns
[each missing file, baseline or default not replaced with your own figure]
```

### For Experiments:
```
## Experiment Design: [Product/Feature Area]
**Mode**: Experiments, [existing or new] product

### Hypotheses
1. **[Hypothesis]** (At least [X]% of [Y] will [Z])

### Recommended Experiments
| # | Assumption or hypothesis | Experiment or method | Metric | Success threshold |
|---|---|---|---|---|

### Experiment Details
[Per experiment: setup, success criteria, risks, what is learned]

### Principles check
[each metric measures behaviour; each production test names its risk control and who can stop it; for a new product, which pretotype asks for a commitment]

### Gaps and unknowns
[each threshold still illustrative, each missing input]
```

## Notes

- For existing products, anchor ideas in current user behaviour and proven problems
- For new products, start with the desirability and feasibility risks
- When a research document or transcript is attached, extract its insights ahead of the brainstorm
- Go wide first, then deep: produce many ideas before judging them

If that plugin is not installed: `/plugin install pm-planning@pm-superic-skills`, or paste what you have.
