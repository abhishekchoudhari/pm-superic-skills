---
description: "Use when setting up a product dashboard, or auditing one, for leadership and PM reviews. Returns a three-layer metric hierarchy, view specs by audience, alert thresholds and metric owners."
argument-hint: "<product area, audiences, and data sources>"
---

# Define Metrics Dashboard

You are invoking the **product-metrics-dashboard** skill (Analytics plugin).

## Step 1: Load the metrics dashboard framework
Apply the **product-metrics-dashboard** skill (Analytics plugin).

Choose the mode in one line at the top of the output. If the metrics are not yet agreed, run metric-framework first, then dashboard-design. If the North Star itself is not agreed, use `north-star-metric` (Analytics plugin) first, or ask the PM to paste it. Default: metric-framework. If the PM asks for views, alerts, owners or a pipeline and the metric list is agreed, use dashboard-design.

## Step 2: Gather context
Ask one batch, at most five, each with a default: (1) the product or feature, in one sentence (required, no default); (2) product type and business model (default: infer from the request); (3) user base size (default: unknown, flagged as a gap); (4) who reads the dashboard and the decision it supports (default: the product team, weekly); (5) which metrics or dashboards already exist (default: none). metric-framework asks (1), and (4) if needed; dashboard-design asks (3) and the agreed metric list.

## Step 3: Design the dashboard
Following the product-metrics-dashboard skill:
1. Define the 3-layer metric hierarchy: North Star (with its rate), L2 input metrics, then L3 diagnostic metrics. Keep revenue measures such as ARPU in a separate business row
2. Specify 3 dashboard views: Real-time ops (live, on-call engineering and operations), Weekly product (product and growth team), Monthly leadership (CEO, product and engineering heads)
3. Design alert rules for each L2 metric: threshold type (absolute, relative or anomaly), threshold value (illustrative until you replace it), owner, priority (P0 or P1) and runbook location
4. Map metric ownership: one named person, not a team, for each metric
5. Identify vanity metrics to retire from existing dashboards
6. Specify data pipeline notes: sources, refresh cadence, SLA

## Step 4: Deliver the output
If the mode is metric-framework, produce a **Metric framework** containing: the four layers (North Star, 3 to 5 input metrics, health, business), a definition table (definition, data source, visualisation, target, alert threshold, each target and threshold illustrative until replaced), the review cadence and Gaps and unknowns. If the mode is dashboard-design, produce a **Product Metrics Dashboard** specification containing:
- 3-layer metric hierarchy table with formulas and data sources
- Dashboard view specs for each audience (metrics, tool category, refresh rate or cadence)
- Alert rules table (metric, threshold type, threshold value, owner, priority P0 or P1, runbook location)
- Metric ownership matrix
- Vanity metrics retirement list with replacement metric
- Pipeline requirements (sources, transformations, refresh cadence)
- Gaps and unknowns (each threshold still illustrative, each missing input, each owner not yet named)
