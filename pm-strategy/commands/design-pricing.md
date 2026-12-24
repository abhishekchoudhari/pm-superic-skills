---
description: Use when a product needs a pricing decision or a pricing change. Returns a recommended pricing model, tier structure, revenue scenarios and pricing experiments.
argument-hint: "<product or pricing question>"
---

# /pm-strategy:design-pricing: Pricing Strategy Design

Work out a price from customer value: compare pricing models, estimate willingness to pay, place the price against competitors, and plan the test.

Depth: Quick check is the default (value check, model pick, price band, one opening price). Suggest Standard design for the launch price of a new plan, and Full pack for a change that reaches existing payers, several markets or more than a tenth of revenue (illustrative). The PM picks.

## Invocation

```
/pm-strategy:design-pricing SaaS project management tool moving from free to paid
/pm-strategy:design-pricing Should we switch from per-seat to usage-based pricing?
/pm-strategy:design-pricing [upload competitor pricing pages or current pricing data]
```

## Workflow

### Step 1: Gather context

Ask one batch of at most five questions, each with a default. Quick: only what is being priced, for whom, and the decision. Standard: add what the customer does today and what data exists. Full: add the competitors and the markets or segments.

### Step 2: Check the value and pick the model

Run the **pricing-strategy** skill (Strategy plugin).

First the value check: the customer's yearly cost of the alternative, the yearly benefit, the months a customer pays in a year, the ceiling as a share of the benefit spread over those months, and the floor at the target margin. Defaults are illustrative.

Then compare the models that fit:
- **Flat rate**: simple and predictable; suits commodity products
- **Per seat**: grows with adoption; suits collaboration tools
- **Usage based**: cost follows value; suits infrastructure and API products
- **Tiered**: captures different willingness to pay; suits segmented markets
- **Freemium**: drives adoption; suits products with network effects
- **Freemium plus usage**: free base with metered heavy use; suits products where heavy use creates cost or value
- **Value based**: large, measurable outcomes per customer in a sales-led process

For each fit, give pros, cons and how to project revenue. Then choose the value metric: it should grow with value, be predictable, be measurable and be hard to game.

### Step 3: Place the price among competitors

Use web research:
- Benchmark 3 to 5 competitors or alternatives, with what each price includes and the billing period
- Note the pricing model most of the category uses
- Record only patterns you can source from the pages you read, with the page and date

### Step 4: Estimate willingness to pay

With survey data or customer feedback:
- Run the four-question price survey reading (too cheap, a bargain, getting expensive, too expensive)
- Split willingness to pay by user type

Without data:
- Estimate from the value delivered, competitor prices and market norms
- Write a short survey the PM can run

### Step 5: Write the recommendation

Quick check returns the recommended model, the competitor band, the opening price and the gaps. Standard adds the structure, the free or trial approach, the experiments and the risks. Full pack adds the blocks marked Full pack only.

```
## Pricing Strategy: [Product]

**Date**: [today]
**Current pricing**: [if any]

### Value check
[Alternative cost, benefit, months paid, ceiling, cost to serve, floor]

### Recommended Model: [model]

**Why**: [reason tied to how the product delivers value]

### Pricing Structure
| Tier | Price | Includes | Target Segment | Key Limit |
|---|---|---|---|---|

### Free or Trial Approach
[What is free, what is gated, what triggers an upgrade]

### Competitor Band
| Competitor | Model | Price Range | Positioning |
|---|---|---|---|

### Opening Price
[The price, and the step 7 rule in the skill that produced it]

### Revenue Scenarios (Full pack only)
| Scenario | Assumption that differs | Monthly revenue | Source |
|---|---|---|---|
| Low | [assumption] | [amount] | [source] |
| Base | [assumption] | [amount] | [source] |
| High | [assumption] | [amount] | [source] |

### Migration and Rollout (Full pack only)
[Migration of existing users follows `tier-design` (Strategy plugin): who is told, when, the notice period, the rollout order and the figure that pauses the rollout (illustrative)]

### Pricing Experiments
| Question | Arms (two prices at most) | Sample per arm | Duration and read dates | Metric | Winning rule |
|---|---|---|---|---|---|

### Risks and Mitigations
| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|

### Metrics to Track
- Conversion by tier
- Average revenue per user (ARPU)
- Upgrade and downgrade rates
- Churn by price point
- Signs of price sensitivity

### Gaps and unknowns
[Each default used and each missing figure]
```

Save as markdown.

### Step 6: Offer next steps

- "Should I build a monetisation view with other revenue models (`monetization-strategy`, Strategy plugin)?"
- "Should I scan the market to check the pricing assumptions (`external-trends-scan`, Strategy plugin)?"
- "Should I draft the customer message for the price change?"
- "Should I plan the price test analysis (`ab-test-analysis`, Discovery plugin)?"

If the Discovery plugin is not installed: `/plugin install pm-discovery@pm-superic-skills`, or paste your test results.

## Notes

- Price is often a strong lever on revenue. Estimate the effect with your own figures (illustrative figures should be replaced)
- Start from customer value and use your costs only to set the floor
- The best price is simple to grasp and easy for the customer to predict
- Freemium works only when free users add value, through network effects, word of mouth or marketplace supply
- Recommend a migration path for existing customers, since a price change that alienates the base costs trust. The PM decides and records the choice
