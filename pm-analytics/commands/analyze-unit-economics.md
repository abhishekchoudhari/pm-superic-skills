---
description: "Use when you are asking whether a customer, channel or segment is worth acquiring, or when a spend or pricing decision needs payback. Returns CAC, LTV, LTV to CAC ratio, payback, lever sensitivity and a 90-day plan if below target."
argument-hint: "<product type, revenue model, and any CAC, LTV or churn figures>"
---

# Analyse Unit Economics

You are invoking the **unit-economics** skill (Analytics plugin).

## Step 1: Load the unit economics framework
Apply the skill's method: define the unit and period, CAC by channel, contribution per customer, LTV, LTV to CAC, payback, 12/24/36 month snapshots, benchmark, lever sensitivity, decision. Run the Standard model without showing the depth menu.

## Step 2: Gather context
Ask only the actuals or assumptions question (default: assumptions, flagged as gaps) and the targets question (default: 3x and under 12 months consumer, 5x and under 18 months business software, illustrative). Use these defaults for the rest and list them under Gaps: monthly subscription (illustrative); main concern LTV to CAC below target; one blended acquisition spend figure.

## Step 3: Build the model
1. CAC by channel: (channel spend including referral incentives, plus onboarding cost per new customer x new customers) / new customers. Show blended CAC beside the channel figures, never instead of them.
2. LTV: monthly contribution (ARPU after variable cost to serve) x (1 - (1 - churn)^N) / churn, with N capped at 36 months (illustrative), or the observed retention curve where you have 12 or more months. Show an uncapped figure only as a check.
3. LTV/CAC ratio by channel against the target (illustrative: 3x consumer, 5x business software; replace with your own). Under 1x: consider pausing that channel until the economics change. 1x to target: fix the biggest lever first. At or above target: consider scaling, and check marginal and incremental CAC (what would have happened anyway).
4. Simple payback = fully loaded CAC / monthly contribution (ignores churn, so optimistic). Targets (illustrative): under 12 months consumer, under 18 months business software. For the cohort payback curve use the `payback-analysis` skill (Planning plugin), or paste your cohort table.
5. Contribution margin per cohort at 12/24/36 months
6. Benchmark: compare with two or three comparable businesses only where the figure has a named source and date. If none can be sourced, say so and compare with your own earlier cohorts.
7. Lever sensitivity: show the LTV/CAC change for plus and minus 20% on ARPU, churn, fully loaded CAC and variable cost to serve. Churn is not symmetric (a 20% fall raises lifetime 25%, a 20% rise lowers it 17%); show both.

## Step 4: Deliver the output
Produce a **Unit Economics Model** containing:
- CAC breakdown by channel with blended CAC
- LTV model with assumptions table
- LTV/CAC ratio with benchmark comparison
- CAC payback timeline
- Contribution margin at 12/24/36 month cohort snapshots
- Lever sensitivity table: top 3 levers ranked by LTV/CAC impact
- 90-day plan if LTV/CAC is below target: three levers, one owner and one measure each, and a date for the first readout
- Gaps and unknowns (each default or assumption not replaced with a team figure)

If that plugin is not installed: `/plugin install pm-planning@pm-superic-skills`, or paste what you have.
