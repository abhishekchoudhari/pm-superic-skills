---
description: Use when a product or business idea needs a business model. Returns a Lean Canvas, Business Model Canvas, Startup Canvas or value proposition, or all four with a synthesis.
argument-hint: "[lean|full|startup|value-prop|all] <product or business>"
---

# /pm-strategy:design-business-model: Business Model Exploration

Test a business idea with one of four frameworks, or run all four and compare them.

## Invocation

```
/pm-strategy:design-business-model lean Marketplace connecting freelance PMs with startups
/pm-strategy:design-business-model full Enterprise analytics platform
/pm-strategy:design-business-model startup AI writing tool for non-native English speakers
/pm-strategy:design-business-model value-prop SaaS onboarding tool
/pm-strategy:design-business-model all SaaS onboarding tool        # runs all four
/pm-strategy:design-business-model                                   # asks what you need
```

## Modes

The first word picks the framework. It maps to the skill's modes: `lean` is `lean-canvas`, `full` is `business-model-canvas`, `startup` is `startup-canvas`.

---

### lean

Fits: early ideas, startups, new product lines.

Run the **business-model** skill (Strategy plugin) in `lean-canvas` mode. Return:

```
## Lean Canvas: [Product]

| Problem (up to 3) | Solution | Unique Value Proposition |
|---|---|---|
| 1. [problem] | [what solves each] | [one clear message] |
| 2. [problem] | | |
| 3. [problem] | | |

| Key Metrics | Unfair Advantage |
|---|---|
| [what you track] | [what rivals cannot copy] |

| Channels | Customer Segments |
|---|---|
| [route to customers] | [target group, early adopters first] |

| Cost Structure | Revenue Streams |
|---|---|
| [fixed and variable] | [how money comes in] |

### Economics check
[Test, the arithmetic with each input, and the result against the threshold. Defaults marked illustrative.]

### Coherence check
[Whether the boxes support one another]

### Riskiest assumptions
[What has to be true, ranked by risk]

### Experiments
[Cheap ways to test the riskiest assumptions]

**Canvas credit:** Lean Canvas, Ash Maurya, adapted from the Business Model Canvas, CC BY-SA 3.0.
```

---

### full

Fits: established products, strategic planning, investor material.

Run the **business-model** skill (Strategy plugin) in `business-model-canvas` mode. Return all nine blocks:

```
## Business Model Canvas: [Product]

| Key Partners | Key Activities | Value Propositions | Customer Relationships | Customer Segments |
|---|---|---|---|---|
| [who helps] | [core work] | [why customers choose you] | [how you deal with them] | [who you serve] |

| Key Resources | Channels |
|---|---|
| [what you need] | [how value reaches customers] |

| Cost Structure | Revenue Streams |
|---|---|
| [main costs] | [main revenue] |

### Economics check
[Test, the arithmetic with each input, and the result against the threshold. Defaults marked illustrative.]

### Coherence check
[Whether the blocks support one another]

### Analysis
[Strengths and weaknesses of the model]
[How the blocks reinforce each other]
[Dependencies and weak points]

### Riskiest assumptions
[Which beliefs the plan rests on, and a cheap test for each]

**Canvas credit:** Business Model Canvas, Strategyzer AG, CC BY-SA 3.0.
```

---

### startup

Fits: new products and startups that need strategy and business model on one page. The recommended choice for a new product over the Lean Canvas and the Business Model Canvas.

Run the **business-model** skill (Strategy plugin) in `startup-canvas` mode. Return nine strategy sections plus the business model:

```
## Startup Canvas: [Product]

### Part 1: Product Strategy

| Vision | Market Segments | Relative Costs |
|---|---|---|
| [the aspiration] | [JTBD and first segment] | [low cost or unique value] |

| Value Proposition | Trade-offs | Key Metrics |
|---|---|---|
| [Before, How, After, Alternatives] | [what you will not do] | [North Star and OMTM] |

| Growth | Capabilities | Can't/Won't |
|---|---|---|
| [product-led or sales-led, channels] | [build or partner] | [why rivals cannot or will not copy] |

### Part 2: Business Model

| Cost Structure | Revenue Streams |
|---|---|
| [fixed and variable, and how they scale] | [pricing and revenue per channel] |

### Coherence check
[Whether the strategy choices support one another]

### Economics check
[Break-even customer count, acquisition payback, the first-segment gap and what would close it. Defaults marked illustrative.]

### Riskiest assumptions
[Which beliefs the plan rests on, and a cheap test for each]
```

---

### value-prop

Fits: sharpening messaging and checking product-market fit. One segment per pass.

Run the **value-proposition** skill (Strategy plugin). Return:

```
## Value Proposition: [Product]

### For [segment]
1. **Who**: [the target user]
2. **Why**: [the job they want done]
3. **What before**: [their situation today]
4. **How**: [your approach]
5. **What after**: [their situation with the product]
6. **Alternatives**: [what they would use instead, and how you compare]

### Statement
[For [who], who need [need], [product] is a [category] that gives [benefit]. Where [alternative] falls short, we [difference].]

**Canvas credit:** Value Proposition Canvas, Strategyzer AG.
```

---

### all

Run all four, then add a synthesis that compares what each framework shows.

## Workflow (all modes)

If the request is unclear, use `startup`, say so in one line, and carry on.

### Step 1: Gather context

Ask one batch of at most five questions, each with a default, and skip any the conversation already answers. They cover: the product or business (required), the first customer segment, the competitors, whether it is established or new with its constraints, and the decision the canvas supports. In `lean` mode ask only the first.

### Step 2: Build the framework or frameworks

Run the skill or skills named above.

### Step 3: Save, then offer

Save the result as markdown, then offer:
- "Should I stress-test the model with `swot-analysis` or `external-trends-scan` (Strategy plugin)?"
- "Should I set the price with `pricing-strategy` (Strategy plugin)?"
- "Should I turn this into a full product strategy with `product-strategy` (Strategy plugin)?"
- "Should I pick the first segment with `beachhead-segment` (Launch plugin)?"

## Notes

- Startup Canvas is the usual starting point for a new product. It keeps strategy apart from the business model and covers what the other two leave out: vision, trade-offs, metrics and Can't/Won't.
- Lean Canvas is for speed and hypothesis testing. It puts strategy and business model on one page, so do not treat it as a strategy document.
- Business Model Canvas suits mature businesses that must show how the pieces connect. It has no vision, trade-offs or metrics.
- The value proposition is the sharpest tool for a product-market fit conversation.
- In `all` mode, point out where the frameworks agree (a strong signal) and where they differ (worth investigating).

If the Launch plugin is not installed: `/plugin install pm-launch@pm-superic-skills`, or paste what you have.
