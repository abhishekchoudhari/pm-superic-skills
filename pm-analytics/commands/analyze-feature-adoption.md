---
description: "Use when a feature is underperforming, has just launched, or may need retiring. Returns adoption breadth, depth and frequency, the four-stage adoption funnel, the bottleneck and an improvement roadmap."
argument-hint: "<feature name, its age, and the usage data you have>"
---

# Analyse Feature Adoption

You are invoking the **feature-adoption-analysis** skill (Analytics plugin).

## Step 1: Load the feature adoption framework
Apply the **feature-adoption-analysis** skill (Analytics plugin).

## Step 2: Gather context
Ask one batch, at most five: (1) which feature and which decision: keep, fix, scale or retire (required, no default); (2) the event names for aware, activated, adopted, habitual; (3) analysis window and MAU base (default: last 30 days); (4) whether the feature is core, non-core, default-on or opt-in (default: non-core, which sets the illustrative benchmark); (5) launch date or comparison group. Default depth: Quick (dimensions, funnel, diagnosis). Standard adds the Aha moment, segments and retirement signals. Full adds the improvement roadmap and SQL template. Quick asks (1) only; Standard asks (1) to (3).

## Step 3: Run the analysis
Following the feature-adoption-analysis skill:
1. Measure adoption across 3 dimensions: Breadth (% of MAU who used the feature at least once in the period), Depth (average uses per week among users who used the feature), Frequency (% of active sessions that include the feature)
2. Map the 4-stage adoption funnel: Aware (saw the entry point, or reached a later stage) to Activated (tried once) to Adopted (used 3 or more times in the 30-day window) to Habitual (used in 3 or more distinct weeks of the window)
3. Identify the Aha moment: the first-session action most correlated with becoming Habitual (exclude actions the feature itself triggers), then validate it by comparing D30 retention of users who did it against those who did not, and treat it as a hypothesis to test with a prompted random group, not a product decision. In the first 30 days after launch, adopted and habitual counts are a floor
4. Diagnose bottleneck stage: where is the largest drop-off in the funnel?
5. Segment analysis: which user segments over/under-adopt vs baseline?
6. Check retirement signals (illustrative thresholds, replace with your own): breadth under 5% of MAU at 90 days, breadth declining 3 or more consecutive months, no correlation with D30 retention, ongoing maintenance cost, support tickets or likelihood to recommend score mentions. Two or more High signals make it a candidate for retirement or redesign; check with the users who still use it first.

## Step 4: Deliver the output
Produce a **Feature Adoption Report** containing:
- Adoption dimensions table (breadth %, depth uses per week, frequency %, with the illustrative benchmark for the feature type)
- 4-stage funnel table with conversion rates between stages
- Aha moment hypothesis with supporting data
- Bottleneck stage diagnosis with root cause
- Segment analysis: top 2 over/under-performing segments
- Improvement roadmap (Full depth only; at Quick and Standard write: Not run, Part 8 is Full depth): top 3 interventions with expected impact per stage
- SQL template for the adoption funnel, in the PM's dialect (Full depth only)
- Feature retirement risk: Low, Medium or High, with the High-weight signals counted (at Quick write: Not run, Part 7 is Standard depth)
- Gaps and unknowns (each benchmark not yet replaced with your own figure)
