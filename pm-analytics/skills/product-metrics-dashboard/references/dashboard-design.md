# Mode reference: dashboard-design

Use this file when the metrics are chosen and the PM needs to build the dashboard: hierarchy, views, alert rules, pipeline, ownership. SKILL.md section 6 step 2 points here. Every threshold, benchmark and default in this file is illustrative. Replace it with your own baseline before the dashboard goes live.

Design a metrics dashboard that drives decisions, not just reports numbers. The goal is a system where every metric has an owner, a threshold, and a clear connection to the North Star.

## Part 1: Metrics Hierarchy

Every well-designed dashboard has three layers. Each layer explains the one above it.

### Layer 1: North Star Metric (1 metric)

The single metric that best represents the value your product delivers to users. Choose it with `north-star-metric` (Analytics plugin), or take the one the team has agreed. It must:
- Reflect genuine user value (not proxy metrics like downloads or registrations)
- Correlate with long-term business health (revenue, retention, referral)
- Be actionable: the team can influence it directly

A count can be the North Star only with a rate beside it. A per-active-user rate rises when inactive users leave. Pair it with an absolute count as a guardrail.

**North Star examples by product type (illustrative, each a value moment with a rate beside it):**

| Product type | North Star metric | Rate beside it |
|---|---|---|
| Social app | Users who post or reply 3 or more times in a week | Share of weekly active users |
| E-commerce | Households that complete an order in a month | Share of monthly active users |
| SaaS | Accounts using the core feature in 3 or more weeks of a month | Share of active accounts |
| Subscription service | Subscribers who finish at least 4 sessions in a month | Share of subscribers |
| Marketplace | Buyers with a completed, well-rated transaction in a month | Share of active buyers |
| Financial product | Customers who make 3 or more transactions in a month | Share of funded accounts |

**Not a North Star:**
- Total registered users (includes inactive users, inflates with marketing)
- Total downloads (no engagement signal)
- Revenue, GMV or subscriber count (business outcomes: track them beside the North Star, in the business layer)

### Layer 2: L2 Metrics (3-5 metrics)

L2 metrics explain why the North Star is moving up or down. Each L2 metric covers a pillar of the product.

**Standard L2 framework for a B2C product:**

| L2 Metric | What it measures | Connection to North Star |
|---|---|---|
| Acquisition rate | New activated users per week | North Star grows only if acquisition feeds it |
| D30 retention | % of users active 30 days after activation | North Star stays high if retained users compound |
| DAU/MAU ratio | Engagement frequency of active users | North Star reflects real engagement, not dormant accounts |
| Repeat rate or frequency | Share of users who repeat the value moment, or how often | North Star holds only if users come back to it |
| Likelihood to recommend score or CSAT | User satisfaction leading indicator | North Star is sustainable only if users are satisfied |

Revenue measures such as ARPU, NRR and LTV are business metrics. They sit in a separate business row beside the chain, not among the L2 inputs.

### Layer 3: L3 Diagnostics (10-15 metrics)

L3 metrics diagnose which specific part of the product is driving an L2 change.

**Example L3 metrics under "D30 retention" L2:**
- D1 retention by acquisition channel
- Onboarding completion rate
- Core feature adoption rate (% of users who used the primary feature in first 7 days)
- Day 7 re-engagement rate after dormancy
- Notification opt-in rate (leading indicator of re-engagement surface availability)

## Part 2: Dashboard Types

Build the right dashboard for the right audience and cadence.

### Real-time ops dashboard

**Audience:** on-call engineering, operations team, fraud team
**Cadence:** live / 5-minute refresh
**Metrics (all alert levels illustrative):**
- Payment success rate (alert if below 98%, illustrative)
- API error rate (alert if above 0.5%, illustrative)
- App crash rate (alert if above 0.1% of sessions, illustrative)
- Fraud transaction rate (alert if above 0.5% of transactions, illustrative)
- P99 API latency (alert if above 2 seconds, illustrative)

**Tool category:** your monitoring tool (dashboards plus paging)

### Weekly product dashboard

**Audience:** product team, growth team, weekly standup
**Cadence:** weekly, refreshed early each week
**Metrics:** North Star, DAU/MAU, D7 and D30 retention (latest cohort), weekly new activations, ARPU, funnel conversion by step
**Tool category:** your product analytics tool, or a query and dashboard tool

### Monthly leadership dashboard

**Audience:** CEO, VP Product, VP Engineering, board
**Cadence:** monthly, shared first week of the month
**Metrics:** MAU, MoM MAU growth %, D30 retention (3-month trend), ARPU, NRR or revenue cohort LTV, likelihood to recommend score
**Tool category:** your business intelligence tool, or a spreadsheet with embedded charts

## Part 3: Common B2C Product Dashboard (Benchmarks, illustrative)

A standard B2C product dashboard should include these metrics. The ranges below are illustrative benchmarks, not facts. Replace each with your own baseline and your own healthy range before you use it.

| Metric | Poor (illustrative) | Median (illustrative) | Strong (illustrative) | Alert threshold (illustrative) |
|---|---|---|---|---|
| MAU growth (MoM %) | Below 0% | 3-8% | Above 10% | Alert if negative for 2 consecutive months |
| DAU/MAU ratio | Below 10% | 15-25% | Above 30% | Alert if drops more than 20% WoW |
| D1 retention | Below 15% | 25-35% | Above 40% | Alert if latest cohort drops more than 5 points vs 4-week average |
| D30 retention | Below 5% | 10-15% | Above 20% | Alert if latest cohort drops more than 3 points vs 4-week average |
| Activation rate (signup to first value) | Below 20% | 35-50% | Above 60% | Alert if drops more than 5 points WoW |
| Likelihood to recommend score | Below 10 | 30-50 | Above 60 | Alert if drops more than 10 points MoM |
| ARPU | Product-specific | Product-specific | Product-specific | Alert if drops more than 10% MoM |

## Part 4: Alert Threshold Design

Alerts should fire for actionable problems, not every routine fluctuation. Three threshold types. The example values are illustrative.

### Absolute threshold
Fires when a metric drops below a fixed floor.
- Example: "Alert if payment success rate drops below 97%" (illustrative)
- Best for: SLAs, safety metrics, metrics with known minimum acceptable values

### Relative threshold
Fires when a metric drops more than X% compared to a prior period.
- Example: "Alert if DAU drops more than 15% vs same day last week" (illustrative)
- Best for: engagement metrics, conversion metrics with natural week-over-week variation. Compare the same weekday, because weekdays differ.

### Anomaly detection threshold
Fires when a metric deviates more than 2 standard deviations from its recent trend.
- Example: "Alert if today's DAU is more than 2 standard deviations below the 30-day rolling average" (illustrative)
- Best for: mature products with stable baselines; less useful for early-stage products with high natural variance

### Alert fatigue prevention

| Rule | Implementation |
|---|---|
| Every alert must have an owner | Assign each alert to a specific person, not a team |
| Every alert must have a runbook | Document what to check and what to do when it fires |
| Review alert thresholds quarterly | Thresholds become stale as product scales |
| Separate P0 (wake someone up) from P1 (check next business day) | Not all alerts are equally urgent |

## Part 5: Vanity Metrics to Avoid

Replace these with the metric in the "Use instead" column.

| Vanity metric | Problem | Use instead |
|---|---|---|
| Total registered users | Includes dormant and fake accounts | MAU (active in last 30 days) |
| Total downloads | No engagement signal | Activated users (completed onboarding) |
| Total messages sent | Bots and noise inflate the number | Unique senders or threads with a reply |
| Page views | Session and bounce patterns matter more | Session depth, scroll depth, or task completion rate |
| Total revenue | Hides churn and contraction | Net Revenue Retention (NRR) or ARPU |
| App store rating | Recency and sample bias issues | Likelihood to recommend score from active users |
| Social media followers | Reach without engagement tells you little | Engagement rate (comments + shares / impressions) |

## Part 6: Tool Categories

Name the category, not the product. Let the PM pick the product that fits the stack profile.

| Use case | Tool category | Backup option |
|---|---|---|
| User behaviour and funnel analytics | Your product analytics tool | An open-source product analytics tool |
| SQL-based ad hoc analysis | Your warehouse with a query tool | A second query tool that reads the same warehouse |
| Business intelligence and leadership dashboards | Your business intelligence tool | A free, shared reporting tool |
| Real-time ops and infrastructure | Your monitoring tool | A hosted monitoring service |
| A/B testing and feature flags | Your experimentation and flag tool | A second experimentation tool |
| Customer satisfaction | Your survey tool (likelihood to recommend score) | A general form tool |

## Part 7: Instrumentation-to-Dashboard Pipeline

Understanding the full pipeline prevents gaps between what happened and what the dashboard shows.

```
[User action in app]
       ↓
[Event fired: event_name, user_id, properties, timestamp]
       ↓
[Event ingested: event collector or SDK]
       ↓
[Data warehouse]
       ↓
[Transformation: modelling layer (SQL views or models) that clean and aggregate raw events]
       ↓
[BI layer: query tool or business intelligence tool against transformed tables]
       ↓
[Dashboard: charts, alerts, and weekly digest emails]
```

**Common pipeline failures:**
- Events fire but are missing required properties (user_id is null = cannot attribute to user)
- Modelling run happens before all events land in the warehouse (data lag causes today's numbers to be understated until next run)
- Schema changes in raw events break downstream models without alerting anyone
- BI tool caches queries aggressively and shows stale data

**Recommendation:** build a data quality check at the warehouse layer: a daily query that counts events by type and alerts if counts drop more than 30% vs the same weekday last week (illustrative).

## Part 8: Metric Ownership Model

Unowned metrics don't move. Assign an owner to every metric before publishing the dashboard.

| Metric level | Owner | Accountability |
|---|---|---|
| North Star | VP Product or Product Lead | Presents to leadership monthly; explains YoY and MoM movement |
| L2 metrics | Product Manager for each area | Reviews weekly; owns the roadmap to move the metric |
| L3 diagnostics | PM or analyst assigned to the feature | Monitors daily; escalates anomalies |
| Ops metrics (latency, error rate) | Engineering on-call | Responds to alerts within SLA |
| Revenue metrics | Finance or growth PM | Owns ARPU, NRR, LTV reporting |

## Part 9: Dashboard Design Output Format

When designing a dashboard for a user, produce this specification. Return it as plain markdown in chat.

```
## Product Metrics Dashboard: [Product Name]

Mode: dashboard-design

### North Star Metric
[Metric name]: [definition], [current value or target]

### L2 Metrics
| Metric | Definition | Owner | Current value | Target | Alert threshold |
|---|---|---|---|---|---|
| | | | | | |

### Business and health metrics (beside the chain)
[Revenue metrics such as ARPU or NRR, with owner and threshold; health guardrails]

### L3 Diagnostics
[List by L2 metric: 3 diagnostic metrics per L2]

### Dashboard views to build
1. Real-time ops: [metrics list, tool category, refresh rate]
2. Weekly product: [metrics list, tool category, audience]
3. Monthly leadership: [metrics list, tool category, audience]

### Alert rules
| Metric | Threshold type | Threshold value | Owner | Priority | Runbook location |
|---|---|---|---|---|---|
| | | | | | |

### Data pipeline notes
[Any gaps in current instrumentation that need to be filled before this dashboard can go live]

### Vanity metrics to retire
[List current metrics in reports that should be replaced]

### Gaps and unknowns
[Each threshold still illustrative, each missing input, each owner not yet named]
```
