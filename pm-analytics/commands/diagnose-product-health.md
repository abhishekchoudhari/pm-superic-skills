---
description: "Use for a regular product health read or before a leadership review, when growth, retention, funnel and feature use need to be read together. Returns a Product Health Report with priority actions."
argument-hint: "<product or area, period, and main concern>"
---

# Diagnose Product Health

You are running a 4-lens product health diagnostic. Each lens adds a layer to a growing **Health Brief**: growth trend first, then retention depth, then funnel state, then feature usage. The output is a single health report a PM can present to leadership.

Apply this workflow to the product or area the PM names.

---

## Context intake

Ask before loading any skill: 1. What product or area, what time period, and what decision will this read inform (required, no default)? 2. What is the primary concern (growth slowing / retention drop / funnel gap / feature adoption / all)? 3. What is the primary conversion funnel (onboarding / activation / upgrade / checkout)? 4. What data is available, and which 2 to 3 features are core? 5. What is the active event, weekly or monthly period, and dormancy threshold (default: 30 days daily-use, 60 weekly, 90 monthly, illustrative)?

Run each lens at Quick depth, plus the items listed in that lens. The PM can pick a deeper depth for any lens.

---

## Lens 1: Growth accounting (are we growing the right way?)

Apply the **growth-accounting** skill (Analytics plugin).

Decompose MAU (or MRR) into: New + Retained + Resurrected minus Churned (MAU growth = New + Resurrected minus Churned)
Compute quick ratio, shown next to the D30 rate from Lens 2. Match the scenario from the growth-accounting skill (Part 4).
Add to Health Brief: growth_table, quick_ratio, scenario_matched, primary_lever

---

## Lens 2: Retention (are users sticking?)

Apply the **cohort-analysis** skill (Analytics plugin).

Use the product type and time period from Context intake.
Build the retention table, read the curve shape first, then compare D30 and D90 with your own history. If you use the skill's B2C app benchmarks, label them illustrative (top quartile above 25% at D30, above 20% at D90). Segment by the top attribute.
Identify curve shape (L-shaped, fast-decay, gradual decay, cliff at a tenure, rising in recent cohorts).
Add to Health Brief: d30_rate, d90_rate, curve_shape, benchmark_gap, top_segment_finding

---

## Lens 3: Funnel (where is the biggest drop-off?)

Apply the **funnel-analysis** skill (Analytics plugin).

Use the primary conversion funnel from answer 3.
Identify the highest-leverage drop-off step: size each step by absolute users lost and relative drop, then rank fixes by score, expected lift and absolute drop. Segment to find which user attribute creates the biggest gap.
Add to Health Brief: funnel_type, biggest_dropoff_step, dropoff_rate, top_segment_gap, fix_recommendation

---

## Lens 4: Feature adoption (what are users actually using?)

Apply the **feature-adoption-analysis** skill (Analytics plugin).

Focus analysis on the core features from answer 4.
Measure breadth (% of MAU who used the feature at least once in the period) and depth (average uses per week among users who used the feature).
Check retirement signals and name the Aha moment only if the PM picks Standard depth; at Quick write: Not run (Standard depth).
Add to Health Brief: breadth_per_feature, depth_per_feature, aha_moment_hypothesis, retirement_risk

---

## Health brief output

Produce a **Product Health Report**:

```
PRODUCT HEALTH: [Product] | Period: [dates]
─────────────────────────────────────────
GROWTH
  Quick ratio: [N] (illustrative: 3 to 5 for a B2C app in growth phase; replace with your own history)
  Scenario matched (growth-accounting Part 4): [number and name]
  Primary lever to pull: [lever]

RETENTION
  D30: [%] vs [your history or illustrative benchmark]   D90: [%] vs benchmark [%]
  Curve shape: [L-shaped / Fast-decay / Gradual decay / Cliff / Rising]
  Best segment: [segment] at [%]  |  Worst: [segment] at [%]

FUNNEL
  Biggest drop-off: [step], [N] users lost ([N]% relative)
  Top segment gap: [segment] vs baseline [+/-pp]
  Top fix: [recommendation]

FEATURE ADOPTION
  Most adopted: [feature], [breadth%] users, [depth] uses per week
  At-risk feature: [feature], [signal]
  Aha moment hypothesis: [action] within [timeframe]

PRIORITY ACTIONS
  1. [highest leverage, owner, timeline]
  2. [second]
  3. [third]

GAPS AND UNKNOWNS
  [each default used, each benchmark still illustrative, each missing input]
```
