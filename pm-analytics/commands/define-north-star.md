---
description: "Use when the team is choosing or fixing its North Star metric and input metrics. Returns the business game, a validated North Star, input metrics with owners and guardrails."
argument-hint: "<product or business>"
---

# /pm-analytics:define-north-star: North Star Metric Definition

Find the one metric that best shows the value your product gives customers, and the input metrics that move it. The command names your business game and tests each candidate against seven criteria.

## Invocation

```
/pm-analytics:define-north-star B2B SaaS for team collaboration
/pm-analytics:define-north-star Consumer fitness app monetised through subscriptions
/pm-analytics:define-north-star Help me fix our North Star; we're tracking DAU but it doesn't feel right
```

## Workflow

### Step 1: Learn the product

Ask one batch of at most five questions, each with a default: (1) what the product does, who the customer is and how the business earns (required, no default); (2) the moment a customer gets the value they came for (default: the first completed use of the core feature); (3) what you track now, and any retention data by cohort (default: none); (4) the company vision in one line; (5) the teams that exist, so every input can have an owner (default: product, growth, operations). The default depth is Quick check: the game, one North Star with its rate and three inputs. Standard fits a metric headed for leadership or OKRs. Full fits the replacement of a metric already reported. Quick asks (1) and (2) only; Standard asks (1) to (4). The PM chooses the depth.

### Step 2: Name the business game

Use the `north-star-metric` skill (Analytics):

- **Attention**: how much time do I spend here? The value moment is time or sessions spent enjoying content.
- **Transaction**: how many deals or exchanges complete? The value moment is an exchange both sides valued.
- **Productivity**: how efficiently do I reach my goal? The value moment is a task or goal finished with less effort.

If two games fit, take the one where the customer feels the value, not the one where the company earns. Give the choice in a line. Then complete the sentence "A customer gets value when ___", with a unit and a time window.

### Step 3: Define the North Star

- Write 3 candidates as formulas (number of [unit] who [value moment] in [window]) and give at least one of them a rate version. Score each at 1 (pass), 0.5 (partial) or 0 (fail) on seven criteria: 1. Easy to understand 2. Customer-centric 3. Sustainable value (signals a habit) 4. Vision alignment 5. Quantitative 6. Actionable 7. Leading indicator (score 0.5 and mark it unconfirmed until retention data is checked)
- A fail on customer-centric, actionable or leading indicator drops the candidate. Keep the top total and any candidate within 0.5 of it.
- Recommend the strongest candidate and say why.

### Step 4: Check the choice against your data

Split a cohort of customers who have all passed the full 90 days into those who met the North Star threshold in their first window and those who did not, then compare day 90 retention, counting only activity after the first window. A gap of 3x or more, or 20 points or more, is a strong signal. A gap of 1.5x to 3x is usable. Under 1.5x is weak (all illustrative). The result shows association, not cause. With no cohort data, call the metric a hypothesis and list the missing data under Gaps. If the North Star is a count, show the rate beside it with a fixed active definition. If it is a rate, show the count beside it.

### Step 5: Define the input metrics

Pick 3 to 5 inputs for the chosen North Star:
- Each is a lever that directly moves the North Star.
- Each moves within a quarter, has one owning team, sits before the North Star in the customer journey, and has a baseline or a plan to get one.
- Include at least one breadth input and one depth input.
- An input with no owner is provisional: list it and name it under Gaps.
- Chain the inputs to the North Star with numbers wherever a baseline exists.
- Together the inputs should cover the movement of the North Star without overlap.

### Step 6: Write the framework

```
## North Star Framework: [Product]

**Business Game**: [Attention / Transaction / Productivity]
**Value moment**: A customer gets value when [___]

### North Star Metric
**Metric**: [precise name]
**Definition**: [formula or measurement method]
**Why this metric**: [how it shows value, what it leads, what teams can do about it]
**Current value**: [if known]
**Target**: [goal]
**Rate beside it**: [count / fixed active definition]

### Validation
| Criterion | Score (1, 0.5, 0) | Notes |
|----------|-------|-------|
| Easy to understand | [1 / 0.5 / 0] | [explanation] |
| Customer-centric | [1 / 0.5 / 0] | [explanation] |
| Sustainable value (signals a habit) | [1 / 0.5 / 0] | [explanation] |
| Vision alignment | [1 / 0.5 / 0] | [explanation] |
| Quantitative | [1 / 0.5 / 0] | [explanation] |
| Actionable | [1 / 0.5 / 0] | [explanation] |
| Leading indicator | [1 / 0.5 / 0] | [explanation] |

### Input Metrics
| Input | How it moves the North Star | Owner | Current | Target |
|-------|-----------------------------|-------|---------|--------|

### Metrics Constellation
[Tree from the North Star to its inputs to the team actions behind them]

### Guardrails
| Guardrail | Why | Level that triggers a review |
|---|---|---|

### Anti-Patterns Avoided
[Why DAU, revenue and other familiar candidates were set aside]

### Gaps and unknowns
- [each default used, each input without an owner, each baseline not set]
```

Save the result as markdown.

### Step 7: Next steps

- Build a metrics dashboard around the framework.
- Draft OKRs from these metrics.
- Write the SQL that computes them.

## Notes

- A North Star measures value delivered, not activity. Daily active users works only when being active is the value.
- Revenue and lifetime value stay outside the North Star. Track them beside it as business outcome checks.
- Input metrics make the framework usable. Without them the North Star is a headline with nothing behind it.
- Review the North Star each year, or sooner if the business model changes.
- Guardrails cover a familiar failure: once a measure becomes a target, it stops being a good measure.
