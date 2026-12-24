---
description: "Use in a weekly or monthly growth review when you need to know whether growth comes from new users or from retained ones. Returns the new, retained, resurrected and churned table, quick ratio, net revenue retention and the lever to pull."
argument-hint: "<MAU or MRR by bucket, or raw user or revenue data>"
---

# Analyse Growth Accounting

You are invoking the **growth-accounting** skill (Analytics plugin).

## Step 1: Load the growth accounting framework
Apply the **growth-accounting** skill (Analytics plugin).

## Step 2: Gather context
Ask one batch, at most five: (1) the active event, and weekly or monthly period (required, no default); (2) dormancy threshold (default for illustration: 30 days for daily-use, 60 weekly, 90 monthly, 180 low-frequency; fix it before the first report and never change it); (3) recurring revenue data by customer (default: no, user view only); (4) what changed in product, pricing or acquisition last period; (5) D30 retention for the same periods (default: no, flag the gap). Default depth: Quick (table and quick ratio for the latest two periods). Standard adds four periods, the diagnosis and one action. Full adds the revenue view with NRR and the SQL. A revenue question gets Full. The PM picks.

## Step 3: Run the analysis
Following the growth-accounting skill:
1. Build the growth accounting table: Net MAU change = New + Resurrected minus Churned, and MAU = Retained + New + Resurrected
2. Compute quick ratio for users: (New + Resurrected) / Churned. Read it as a band (illustrative): 4 or more hyper-growth, 2 up to 4 healthy, 1 up to 2 struggling, below 1 shrinking. Show it next to D30 retention, never alone.
3. For revenue: compute NRR = (Starting MRR + Expansion minus Contraction minus Churn) / Starting MRR, counting only customers in the starting MRR. NRR benchmarks are annual: annualise a monthly figure before comparing.
4. Diagnose the scenario: identify which bucket is the primary drag or driver. Do not clear or blame an acquisition change using same-month intake and churn; split later churn by join month.
5. Match the scenario (Part 4, scenarios 1 to 5) and map it to the lever: acquisition, retention, expansion or resurrection. Label both provisional if churn is not cut by tenure.

## Step 4: Deliver the output
Produce a **Growth Accounting Report** containing:
- Growth accounting table with all 4 buckets and net change
- Quick ratio with band (illustrative: B2C app in growth phase 3 to 5, mature product 1.5 to 2.5; replace with your own history)
- Revenue version with NRR if applicable
- Scenario diagnosis: which bucket is driving / dragging growth
- Single highest-leverage lever recommendation with expected impact
- 10-minute leadership summary in four parts, in this order: the number, the breakdown, the diagnosis, the action (lead with the number, never with methodology)
- Dormancy threshold stated once for all periods
- Gaps and unknowns
