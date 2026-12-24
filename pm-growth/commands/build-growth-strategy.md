---
description: Use when growth has stalled or you need a growth plan for a product-led or sales-led business. Returns a growth loop evaluation, a GTM motion mix, growth experiments and a 90-day plan.
argument-hint: "<product or growth challenge>"
---

# /build-growth-strategy: Growth Loops & GTM Motions

Pick the growth mechanisms worth building and the acquisition motions worth funding. The command scores five loop types and seven go-to-market motions, then combines them into one plan for bringing in new customers and growing existing ones.

## Invocation

```
/build-growth-strategy B2B collaboration tool: growth has stalled at 5K users
/build-growth-strategy Consumer fitness app looking for viral growth
/build-growth-strategy [upload product metrics or growth data]
```

## Workflow

### Step 1: Understand Growth Context

Send one batch of at most five questions, each with a default. The depth defaults to Quick, called Quick check in `growth-loops`: loop scores and a pick, motion scores and a primary motion, and one first test. Quick asks only four things: the product and its core action, what a receiver sees and gets, the price and annual contract value, and the sales cycle and buyer. Standard adds the loop mechanics, the guardrails, the loop's 30, 60 and 90 day plan, and the motion stack with its sequence and payback target. Full adds incentive design, the 90-day execution plan for the motions and the budget. The PM chooses the depth.

### Step 2: Evaluate Growth Loops

Use the `growth-loops` skill (Growth plugin). Score these five loop types against the product:

1. **Viral Loop**: invitations happen as a by-product of normal use
2. **Usage Loop**: using the product produces something that other people consume, and that pulls them in
3. **Collaboration Loop**: the product gets better for each person who works in it with others
4. **User-Generated Content Loop**: what users make draws in new users
5. **Referral Loop**: a user invites friends and earns a reward for it

Give each loop 0 to 2 on four factors: a natural trigger inside the core action, output that reaches non-users, steps for the receiver to reach first value, and value for the receiver on first view. A zero on any factor means the loop is not for now. Recommend one loop to build first and write its loop math: k = share who invite x invites per inviter x share-to-signup x signup-to-activation, with cycle time in days. When the people invited do not pay, multiply by the share of activated invitees who become paying customers, and say which version of k you show. Read k under 0.1 as not a loop yet, 0.1 to 0.3 as a small boost and 0.3 to 1.0 as a real amplifier (illustrative).

### Step 3: Evaluate GTM Motions

Use the `gtm-motions` skill (Launch plugin). Look at these seven motions:

1. **Inbound**: content, search and thought leadership that pull buyers in
2. **Outbound**: sales-led contact, including cold outreach and named-account selling
3. **Paid Digital**: search and social advertising, display and retargeting
4. **Community**: forums, events, user groups and developer relations
5. **Partners**: integrations, resellers and joint marketing
6. **ABM (Account-Based Marketing)**: focused effort on a short list of large target accounts
7. **PLG (Product-Led Growth)**: a free tier and self-serve sign-up where the product itself brings people in

Give each motion a fit score from 1 to 10 (the skill holds illustrative anchors) and one line of working. Choose one primary motion and at most three secondary ones. For each, name the capability it needs, not a tool. Set a payback target from the unit economics before the first campaign runs.

### Step 4: Design Growth Strategy

```
## Growth Strategy: [Product]

**Date**: [today]
**Current state**: [users, growth rate, main channels today]
**Growth goal**: [target]

### Recommended Growth Loops
| Loop Type | Trigger | Reaches non-users | Steps to value | Value on first view | Total (of 8) | Decision |
|---|---|---|---|---|---|---|

### Chosen Growth Loop: [Type]
**How it works**: [the mechanism, one step at a time]
**Requirements**: [what must exist or be built first]
**Loop math**: [k and cycle time in days]
**Weakest link and one change to test**: [one change]
**Key metrics**: [how loop health is measured]
**Guardrails against organic customers**: [guardrails]

### Second loop: only after measured k of 0.3 or more for two cycles (illustrative)
[same format]

### GTM Motion Mix
| Role | Motion | Score | Capability needed | Start |
|---|---|---|---|---|

### Growth Experiments
| # | Experiment | What it tests | Effort | What we expect to learn |
|---|---|---|---|---|

### Growth Metrics Framework
- **North Star**: [the one growth measure]
- **Loop health**: [measures for each loop]
- **CAC by channel**: [how it will be tracked]
- **Payback period**: [target in months]

### 90-Day Growth Plan
**Month 1**: [focus and first experiments]
**Month 2**: [grow the experiments that worked, drop the rest]
**Month 3**: [tune and make the routines repeatable]
```

Write the result as markdown.

### Step 5: Offer Next Steps

- Plan one launch campaign for the chosen motion.
- Draft marketing content for the inbound motion.
- Set up the metrics that show whether the loop is healthy.
- Design a referral programme from the referral loop (`referral-program`, Growth plugin).

## Notes

- A loop repeats by itself and a one-off tactic does not, so favour loops over single campaigns. Expect most loops to amplify rather than compound.
- The strongest loops use the product as the channel (product-led, viral, collaboration).
- A loop that suits one product can fail on another: a B2B analytics tool will not spread like a short video app.
- Let budget follow what you learn: spend little on experiments, then scale the ones that work.
- Illustrative rule of thumb: keep CAC under one third of LTV. Once you have margin data, use the skill's payback target instead (CAC cap = monthly gross profit x payback limit).

If that plugin is not installed: `/plugin install pm-launch@pm-superic-skills`, or paste what you have.
