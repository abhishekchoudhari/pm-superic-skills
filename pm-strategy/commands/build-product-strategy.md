---
description: Use to write a product strategy for a launch, a pivot, annual planning or a fundraise. Returns a nine-section canvas running from vision to defensibility.
argument-hint: "<product or company>"
---

# /pm-strategy:build-product-strategy: Product Strategy Canvas

Produce a written product strategy on the nine-part Product Strategy Canvas. It runs from vision through segments, value, trade-offs, metrics, growth and capabilities to defensibility.

Depth: Quick canvas is the default and takes about 20 minutes (illustrative). Recommend Full strategy when the strategy sets next year's budget, goes to the executive team, or decides whether to add a second product. The PM picks.

## Invocation

```
/pm-strategy:build-product-strategy AI-powered design tool for non-designers
/pm-strategy:build-product-strategy [upload existing strategy doc, pitch deck, or business plan]
/pm-strategy:build-product-strategy                    # asks about your product
```

## Workflow

### Step 1: Gather context

Take whatever exists: a description, strategy or pitch decks, PRDs, a business plan, or a current strategy to refine or challenge.

Ask one batch of at most five questions, each with a default. Quick canvas: what the product is, who uses it and what it does for them, and which alternatives they use. Full strategy adds resources and constraints, and what is known about retention and the main metric.

### Step 2: Work through the canvas

Use the **product-strategy** and **product-vision** skills (Strategy plugin). The nine parts are:

1. **Vision**: one sentence that motivates the team
2. **First segment (and second)**: who you serve first and who follows
3. **Cost position**: low cost or unique value, not both
4. **Value proposition**: the first segment's job, framed as a JTBD
5. **Trade-offs**: what you will not do, which matters as much as what you will
6. **Metrics**: one North Star and the metric that matters this quarter
7. **Growth motion and channels**: how users arrive and expand
8. **Capabilities**: what to build, buy or partner for
9. **Can't and won't**: why rivals cannot easily copy you (network effects, data, brand, switching costs)

Write specific content for each part rather than general advice. Give at least three trade-offs that a senior person might plausibly ask for.

### Step 3: Write the strategy document

Quick canvas gives one or two lines per part and the top 3 hypotheses. Full strategy adds segment scores, the coherence check, and ranked hypotheses with tests.

```
## Product Strategy: [Product Name]

**Date**: [today]
**Stage**: [idea / MVP / growth / mature]
**Author**: [user]

### 1. Vision
[One to three sentences: inspiring, achievable, emotional]

### 2. First segment (and second)
| Segment | Pain | Reach | Right to win | Total |
|---|---|---|---|---|

**First segment**: [who and why it comes first]. **Second**: [who, later].
**Explicitly not serving**: [who and why]

### 3. Cost position (low cost or unique value, not both)
[The cost the first segment carries today, and whether you win on low cost or unique value]

### 4. Value proposition
**[Segment A]**: when [situation], they want [motivation] so that [outcome]
**[Segment B]**: when [situation], they want [motivation] so that [outcome]

### 5. Trade-offs (we will not)
| We Choose | Over | Because |
|-----------|------|---------|

### 6. Metrics: North Star and this quarter
- **North Star**: [metric, with a rate beside it if it is a count]
- **Metric that matters this quarter**: [one metric, a step toward the North Star]

### 7. Growth motion and channels
[How you acquire, activate and expand users, with the specific mechanisms]

### 8. Capabilities (build, buy, partner)
| Capability | Build / Buy / Partner | Why | If a partner leaves |
|-----------|---------------------|-----|-----------------|

### 9. Can't and won't (defensibility)
[The moat, and which type it is: network effects, data, brand, switching costs or economies of scale]

### Coherence check
| Pair | Fits, partial or conflict | Change |

### Hypotheses and experiments
| # | Hypothesis | Impact | Unknown | Test | Pass line | Due |

### PM decisions
[any choice that differs from the recommendation, with owner]

### Gaps and unknowns
```

Save the result as markdown.

### Step 4: Offer next steps

- Draft a **Lean Canvas** or **Business Model Canvas** from it.
- "Want me to **build the roadmap** from this (`outcome-roadmap`, Planning plugin)?"
- Stress-test the assumptions with a **macro environment scan**.
- "Should I **define OKRs** from the metrics (`brainstorm-okrs`, Planning plugin)?"
- "Are you considering a second product? I can compare a platform with a focused product."

## Notes

- Strategy is largely the things you decline, so press hard on trade-offs.
- Keep the vision emotional and memorable, not corporate.
- Defensibility is the hardest part. Many products have no real moat yet, and the document can say so.
- In an early-stage product some parts are hypotheses, and should be labelled as such.
- Executives like one page: offer a condensed version.

If the Planning plugin is not installed: `/plugin install pm-planning@pm-superic-skills`, or paste what you have.
