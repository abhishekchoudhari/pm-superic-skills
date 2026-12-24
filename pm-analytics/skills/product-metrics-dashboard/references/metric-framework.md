# Mode reference: metric-framework

Read this file when the PM needs to decide what to measure. SKILL.md section 6 step 2 points here. Every threshold in this file is illustrative. Replace it with your own baseline.

## Domain context

**Three terms**: a metric is anything you can measure. A KPI is one of the few metrics you track over a long period against a goal. The North Star Metric is the single customer-centred KPI that best predicts business success.

**Four tests for a good metric**: (1) Understandable, so everyone speaks the same language. (2) Comparative, shown over time rather than as one snapshot. (3) A ratio or rate, which tells more than a raw total. (4) Behaviour-changing. The rule behind all four: if a number would not change what you do, drop it.

**Eight kinds of metric**, in four pairs: vanity or actionable (only the actionable kind changes decisions); qualitative or quantitative (the first tells you why, the second tells you what, so keep talking to customers); exploratory or reporting (exploring data can surface what nobody asked about); lagging or leading (leading signals shorten the learning cycle, for example complaints that foreshadow churn).

**Five actions**:
1. Check each current metric against the four tests.
2. Update the dashboards so that every key metric passes.
3. Spot the vanity metrics and handle them with care.
4. Label each metric leading or lagging.
5. Choose one problem and go deep on its data.

## Step 1: Choose the framework

Arrange metrics in four layers.

| Layer | What it is | How many |
|---|---|---|
| North Star Metric | The one metric that best shows the core value reaching customers | 1 |
| Input Metrics | The levers that move the North Star | 3 to 5 |
| Health Metrics | Guardrails on the overall condition of the product | Set by the team |
| Business Metrics | Revenue, cost and unit economics | Set by the team |

Run every candidate through the four tests before it joins the framework. A metric that fails test 4 goes on the health or reporting list, not in the levers.

**One feature, not a whole product.** When the scope is a single feature, list its metrics in this order, so a weak outcome can be traced to where users drop away:

| Order | Metric | Typical definition |
|---|---|---|
| 1 | Reach | Users shown the feature, divided by eligible users |
| 2 | Engagement | Users who used it, divided by users shown |
| 3 | Dismissal | Users who closed or skipped it without acting, divided by users shown (a negative signal) |
| 4 | Sentiment | Feedback on the feature: ratings, comments, support contacts |
| 5 | Outcome | The downstream result tied to the feature's job, against a control where possible |

Outcome is usually the input metric that links to the North Star; reach, engagement and dismissal explain it.

## Step 2: Define each metric

Give each metric one row.

| Metric | Definition (numerator, denominator, window) | Source | Chart type | Baseline | Target | Alert level |
|---|---|---|---|---|---|---|
| [Name] | [Formula as written out] | [System or table] | [Line / Bar / Number / Funnel] | [Value now, or "TBD: establish at launch"] | [Goal and the date it is due] | [Level that fires an alert] |

A definition names its numerator, its denominator and its time window. A rate without a window cannot be checked. A target without a baseline or a timeframe cannot be judged.

## Step 3: Lay out the dashboard

Draw the page so the reader meets the North Star first, then the levers, then the guardrails and business figures.

```
┌─────────────────────────────────────────────┐
│  NORTH STAR: [name] = [value now]           │
│  Change since the last period: [+/- x%]     │
├──────────────────┬──────────────────────────┤
│  Input 1         │  Input 2                 │
│  [small trend]   │  [small trend]           │
├──────────────────┼──────────────────────────┤
│  Input 3         │  Input 4                 │
│  [small trend]   │  [small trend]           │
├──────────────────┴──────────────────────────┤
│  HEALTH: [Latency] [Error rate]             │
│  [Likelihood to recommend score]            │
├─────────────────────────────────────────────┤
│  BUSINESS: [MRR] [CAC] [LTV] [Churn]        │
└─────────────────────────────────────────────┘
```

Swap the bracketed items for the metrics chosen in step 2. Keep the whole thing on one screen.

## Step 4: Fix the review rhythm

| Cadence | What the team looks at |
|---|---|
| Daily | Service health: errors, latency, the critical user flows |
| Weekly | Input metrics and how engagement is trending |
| Monthly | The North Star, the business figures and OKR progress |
| Quarterly | Strategy, and whether the metric set still fits |

## Step 5: Design the alerts

For every alert, settle three things:
- Which thresholds start an investigation
- Who is told, and by which channel
- How fast they are expected to respond

The rules for alert design, threshold types and alert fatigue sit in `references/dashboard-design.md`, Part 4. Apply them once the metric list is final.

## Step 6: Suggest tool categories

Match tool categories to the team's setting. Do not name products; use the categories below and leave the product choice to the PM.

| Need | Tool category |
|---|---|
| Product analytics | Your product analytics tool |
| SQL-based dashboards | Your query and dashboard tool |
| Operational health | Your monitoring tool |

Return the specification as plain markdown in chat.
