# Analytics

Measure and explain what is happening in your product. This plugin helps with eleven jobs: choosing a North Star and its input metrics, designing a metrics dashboard, diagnosing a funnel, reading cohorts and retention, decomposing growth, checking whether a feature is adopted, segmenting customers by value, working out unit economics, making sense of a raw table, and writing the SQL that feeds all of it. Every skill asks at most five questions, each with a default, and ends with a recommendation you can act on. You decide what to do with it.

## Install

In Claude Code:

```
/plugin install pm-analytics@pm-superic-skills
```

For Copilot, ChatGPT and other tools, see `HARNESSES.md` at the repository root.

## Which skill do I need?

| If you need to... | Use |
|---|---|
| Pick or replace the one metric the team steers by, with its input metrics | `north-star-metric` |
| Decide what a review should show, or design the dashboard around agreed metrics | `product-metrics-dashboard` |
| Find where users leave a flow such as onboarding, checkout or upgrade | `funnel-analysis` |
| Find out whether retention is getting better or worse, and which cohort is weak | `cohort-analysis` |
| Find out why users leave and what predicts it | `retention-diagnostics` |
| Split growth into new, retained, resurrected and churned, and read quick ratio and net revenue retention | `growth-accounting` |
| Check whether a feature is used, by whom, and whether to keep, fix, scale or retire it | `feature-adoption-analysis` |
| Group customers by recency, frequency and spend and decide what to do for each group | `recency-frequency-spend-segments` |
| Know whether a customer, channel or segment is worth acquiring and how fast it pays back | `unit-economics` |
| Make sense of a table when you do not yet know which analysis fits | `data-analysis` |
| Turn a product question into a commented, readable query | `sql-queries` |

Not sure? Run `/pm-analytics:start` and say what you are trying to do.

## Skills

### `north-star-metric`

**What it does.** Chooses a North Star metric and three to five input metrics, then tests the choice against seven criteria and your own retention data. It returns a one page metrics constellation.
**Use it when** the team asks "what should we measure", is setting up OKRs, or is replacing a metric leadership already reports.
**Give it.** What the product does, who the customer is, how the business earns money, the moment a customer gets value, what you track today, and any cohort retention data.
**You get.** The game type, the North Star with its rate, input metrics with owners, guardrails and a gaps list.
**Depth.** Quick check (game type, one North Star, three inputs), Standard (candidates scored on seven criteria, data check, owners, guardrails), Full (adds the retention validation, review cadence and adoption plan). Default: Quick check.
**Example.** "We run a meal-planning app. Customers pay monthly. The value moment is the first cooked meal from a plan. Pick a North Star and input metrics for next quarter's OKRs, Standard depth."
**Hands on to.** `product-metrics-dashboard` (Analytics), `brainstorm-okrs` (Planning), `funnel-analysis` (Analytics), `cohort-analysis` (Analytics), `growth-loops` (Growth).

### `product-metrics-dashboard`

**What it does.** Designs a product metrics dashboard in one of two modes: metric-framework chooses what to measure, dashboard-design builds the views, alerts, pipeline and owners around metrics you have already agreed.
**Use it when** you are setting up a dashboard, auditing one, or deciding what a leadership review should show.
**Give it.** The product in one sentence, who reads the dashboard and what decision it supports, the size of the user base, and the metrics or dashboards that exist today. For dashboard-design, the agreed metric list.
**You get.** metric-framework: four metric layers (North Star, input, health, business) with a definition row for each, a layout sketch and review cadence. dashboard-design: a three-layer hierarchy, three views, alert thresholds, a vanity metric list, the data pipeline and an ownership model. Every target sits beside its baseline, with the date it was measured, and carries a timeframe.
**Depth.** Two modes, not depths: metric-framework (default) and dashboard-design. If you need both, run metric-framework first.
**Example.** "Design the weekly leadership dashboard for our payments app. The North Star is monthly active payers. Metrics are agreed, so use dashboard-design and include alert thresholds."
**Hands on to.** `release-management` (Launch) to turn a pause threshold into a rollout stop rule; otherwise a runbook per P0 alert, a daily data quality check and a quarterly threshold review.

### `funnel-analysis`

**What it does.** Finds where users drop out of a conversion flow, segments the funnel, measures time between steps and checks for skipped steps. It ends with a scored fix list with expected lift.
**Use it when** users are leaving onboarding, activation, checkout or upgrade and you need to know where and which fix comes first.
**Give it.** The funnel and the decision it informs, the steps with their event names, a date range and segments (default: last 30 days, split by device and channel), and step counts or raw events.
**You get.** A funnel table with absolute and relative drop-off, the top three findings, segment gaps, time-in-funnel findings, a fix list scored out of nine and ranked by score, then expected lift, then absolute drop. Full depth adds tracking requirements and a SQL template.
**Depth.** Quick (funnel type, drop-off, fix list), Standard (adds segments, time-in-funnel, skip patterns), Full (adds instrumentation and SQL). Default: Quick.
**Example.** "Here are step counts for our signup funnel for the last 30 days, split by device and channel. Where do we lose people and what should we fix first? Standard depth."
**Hands on to.** `feature-adoption-analysis` (Analytics), `cohort-analysis` (Analytics), `ab-test-analysis` (Discovery) to test the top fix, `sql-queries` (Analytics).

### `cohort-analysis`

**What it does.** Builds a retention table by cohort, reads the curve shape and finds the segment or channel that explains a weak cohort.
**Use it when** you ask whether retention is improving, why a recent cohort is weaker, or which signup vintage drives today's active users.
**Give it.** The product and the decision, the activation event and the retention event, a cohort type and range (default: the last six monthly cohorts), segments such as channel and platform, and your own history if you have it.
**You get.** A retention table by cohort, the curve shape, the segment that explains the gap and a next action. Benchmarks are labelled illustrative until your own history replaces them.
**Depth.** Quick (table, curve shape), Standard (adds segment cuts, behavioural cohorts and the why), Full (adds resurrection and each cohort's contribution to current active users, plus the financial services module if the product holds money). Default: Quick.
**Example.** "Is retention for our meal-planning app getting better or worse? Here is a table of weekly cohorts for the last three months, with channel for each cohort."
**Hands on to.** `funnel-analysis` (Analytics), `feature-adoption-analysis` (Analytics), `retention-diagnostics` (Analytics), `sql-queries` (Analytics).

### `retention-diagnostics`

**What it does.** Works out why users leave and what predicts it: whether the curve flattens, where in the journey drop-off happens, how churn drivers differ by segment, and which hypotheses to test first.
**Use it when** retention is falling and you need a diagnosis before choosing a fix.
**Give it.** Your retention metric and what counts as active, the core action, what changed and when the decline started, the segments that matter, and whether cancellations record a reason.
**You get.** A curve read and failure type, journey drop-off, a voluntary and involuntary churn split, drivers by segment, leading indicators and ranked hypotheses with a test plan. It searches release notes and pricing changes from at least one full cohort window before the decline began, and labels revenue that depends on customers not noticing a charge as a customer-outcome risk, not a lever.
**Depth.** Quick diagnosis (curve read, failure type, top three hypotheses), Standard diagnosis (adds journey, churn split, one segment dimension, leading indicators, test plan), Full diagnosis (adds the two-dimension matrix, a test plan per hypothesis and the tracking plan). Default: Quick diagnosis.
**Example.** "Day 30 retention fell from 31% to 24% over two months. Releases went out in weeks 3 and 6. Diagnose why, Standard depth. I will paste churn by tenure and by channel."
**Hands on to.** `cohort-analysis` (Analytics), `recency-frequency-spend-segments` (Analytics), `ab-test-analysis` (Discovery), `funnel-analysis` (Analytics), `executive-stakeholder-update` (Operations).

### `growth-accounting`

**What it does.** Decomposes user or revenue growth into new, retained, resurrected and churned, then reads quick ratio and net revenue retention to show where growth really comes from.
**Use it when** you run a weekly or monthly growth review, want to know whether growth depends on acquisition, or need net revenue retention.
**Give it.** The active event and whether the period is weekly or monthly, a dormancy threshold, recurring revenue by customer if you want the revenue view, and what changed in product, pricing or acquisition.
**You get.** A growth accounting table, quick ratio and its change, a diagnosis of the scenario you are in, and the lever to pull next. Full depth adds net revenue retention and the monthly SQL.
**Depth.** Quick (latest two periods and quick ratio), Standard (four periods, diagnosis, one action), Full (adds the revenue view and SQL). Default: Quick. A revenue question gets Full.
**Example.** "Monthly active users are flat at 80,000 for three months. Active means one completed order. Here are the monthly user lists. Is growth healthy? Standard depth."
**Hands on to.** `cohort-analysis` (Analytics), `retention-diagnostics` (Analytics), `recency-frequency-spend-segments` (Analytics), `sql-queries` (Analytics), `executive-stakeholder-update` (Operations).
**Check with finance.** Ask your finance owner how recurring revenue is recognised before you publish a net revenue retention figure outside the team.

### `feature-adoption-analysis`

**What it does.** Measures whether a feature is adopted: defines adoption, builds the funnel from aware to habitual, finds the moment that makes users stick, diagnoses low adoption by stage and flags retirement signals.
**Use it when** a feature is underperforming, has just launched, or may need retiring.
**Give it.** The feature and the decision (keep, fix, scale or retire), event names for aware, activated, adopted and habitual, an analysis window and active user base, whether the feature is core or optional, and any launch date or comparison group.
**You get.** Adoption breadth, depth and frequency, the four-stage adoption funnel, the bottleneck, segments by user type and an improvement roadmap.
**Depth.** Quick (dimensions, funnel, diagnosis), Standard (adds the Aha moment, segments and retirement signals), Full (adds the improvement playbook and the SQL pattern). Default: Quick. A retirement decision gets Full.
**Example.** "Saved searches launched eight weeks ago. Here are event counts for viewed, created, reused and weekly reuse. Is it working, and do we keep, fix or retire it?"
**Hands on to.** `cohort-analysis` (Analytics), `funnel-analysis` (Analytics), `ab-test-analysis` (Discovery), `sql-queries` (Analytics).

### `recency-frequency-spend-segments`

**What it does.** Groups customers by how recently, how often and how much they act, names the segments and says what to do for each.
**Use it when** you ask who your best customers are, who is about to leave, who to target for a launch, or how the base is shifting.
**Give it.** What counts as an action, the monetary measure, a look-back window (default: 12 months), the decision (messaging, launch, retention or health check) and which customers are in scope.
**You get.** Segment sizes, scoring, actions per segment, and a query template. Movement tracking adds how customers moved between segments quarter on quarter and why.
**Depth.** Quick read (sizes and top three actions from a summary you paste), Full segmentation (scoring, segments, infrequent flag, actions, query), Movement tracking (quarter on quarter shifts). You can combine Full segmentation with Movement tracking. Default: Quick read.
**Example.** "Segment our customers by card spend in the last 12 months. The action is a completed purchase and spend is the amount. I want to know who is at risk before our spring retention push."
**Hands on to.** `retention-playbook` (Growth), `payback-analysis` (Planning), `cohort-analysis` (Analytics), and the launch targeting line for the launch owner.

### `unit-economics`

**What it does.** Works out what a customer, channel or segment is worth and how fast it pays back: acquisition cost, contribution margin, lifetime value, the ratio of the two and payback, with sensitivity.
**Use it when** you ask whether a customer or channel is worth acquiring, or a growth, pricing or spend decision needs payback.
**Give it.** How the product earns revenue, whether you have actuals or are working from assumptions, your main concern, your targets, and spend and new customers by channel.
**You get.** Acquisition cost by channel, an assumptions table, lifetime value and the ratio by channel, payback, contribution at 12, 24 and 36 months, the top three levers and a 90 day plan if you are below target. Targets shown are illustrative.
**Depth.** Quick estimate (blended figures, one decision), Standard model (by channel, 12, 24 and 36 month view, levers), Full model (adds segment cuts and a bear, base and bull range). Default: Quick estimate. The command runs Standard model.
**Example.** "Paid social cost 120,000 in your currency last quarter and brought 1,500 paying customers. Contribution is 14 a month and 6% churn monthly. Is it worth scaling? Standard model."
**Hands on to.** `payback-analysis` (Planning), `cohort-analysis` (Analytics), `growth-accounting` (Analytics), `funnel-analysis` (Analytics).

### `data-analysis`

**What it does.** Takes a table and a vague question, checks the data first, picks the right analysis and ends with a recommendation.
**Use it when** you have data and do not know what is going on, a metric moved and you do not know why, or the right analysis is unclear.
**Give it.** The decision the analysis informs, the data and date range (default: last 90 days), the outcome event, anything that changed in the period, and the segment that matters most.
**You get.** The chosen analysis, key findings, business impact and the actions to take. A question about change compares at least two periods.
**Depth.** Seven modes act as depths: 7 Exploratory (default), 1 Error or incident RCA, 4 Trend and anomaly, 2 Cohort and retention, 3 Funnel, 5 User segmentation, 6 A/B test evaluation. The skill recommends the mode from your question and you pick.
**Example.** "Sign-ups rose 20% in March but activation is flat. Here is the daily table for 90 days and the list of campaigns we ran. What is going on?"
**Hands on to.** `cohort-analysis` (Analytics), `funnel-analysis` (Analytics), `ab-test-analysis` (Discovery), `sql-queries` (Analytics), and a 30 day check on the recommendation with its owner.
**Check with your privacy owner** before you share user-level rows.

### `sql-queries`

**What it does.** Writes commented, readable SQL for product analytics patterns: daily and monthly active users, retention cohorts, funnels, feature adoption, growth accounting, likelihood to recommend score, revenue cohorts, power users, A/B test results and average revenue per user by segment.
**Use it when** you need to translate a business question into a query or reuse a standard pattern.
**Give it.** The question or pattern, your table and column names, your warehouse dialect, a date range and grain (default: last 90 days, daily) and whether the table is partitioned by date.
**You get.** The query, its output columns, schema assumptions and a dialect note. Standard adds a performance note, Full adds linked queries and a date spine check. Queries use named CTEs and explicit NULL handling, and end with a Definitions line giving each metric's numerator, denominator and window. When it reads a result, it states the row count, date range and data-quality checks before any conclusion.
**Depth.** Quick (one query), Standard (query plus assumptions and performance note), Full (adds linked queries). Default: Quick.
**Example.** "Write a weekly retention cohort query. Events are in events(user_id, event_name, event_date). Activation is 'first_order'. Retention is any order. Last 12 weeks."
**Hands on to.** `data-analysis` (Analytics) to read the result, `cohort-analysis` (Analytics), `funnel-analysis` (Analytics), `ab-test-analysis` (Discovery), `product-metrics-dashboard` (Analytics).

## Commands (Claude Code shortcuts)

| Command | What it runs |
|---|---|
| `/pm-analytics:start` | Front door. Asks what you are trying to do and starts the right skill. |
| `/pm-analytics:define-north-star` | `north-star-metric` |
| `/pm-analytics:define-metrics-dashboard` | `product-metrics-dashboard` |
| `/pm-analytics:analyze-funnel` | `funnel-analysis` |
| `/pm-analytics:analyze-cohorts` | `cohort-analysis` |
| `/pm-analytics:analyze-growth-accounting` | `growth-accounting` |
| `/pm-analytics:analyze-feature-adoption` | `feature-adoption-analysis` |
| `/pm-analytics:analyze-unit-economics` | `unit-economics`, at Standard model |
| `/pm-analytics:analyze-data` | `data-analysis` |
| `/pm-analytics:write-sql` | `sql-queries` |
| `/pm-analytics:diagnose-product-health` | Four lenses at Quick depth in one report: `growth-accounting`, `cohort-analysis`, `funnel-analysis`, `feature-adoption-analysis`. Ends with priority actions. |

## Chains that use this plugin's skills

Chains run several skills in order, pass each output to the next and pause where you decide. They come with `pm-all`.

| Chain | Analytics steps |
|---|---|
| `/pm-all:metric-dropped` | `growth-accounting` for a user count (a per-user value starts with `customer-lifetime-value-growth` (Growth) instead), `funnel-analysis`, `cohort-analysis`, `retention-diagnostics`, then a recommendation |
| `/pm-all:weekly-update` | `product-metrics-dashboard`, `growth-accounting` (only when the headline metric is an active-user count), then `executive-stakeholder-update` (Operations) |
| `/pm-all:plan-the-quarter` | `north-star-metric`, then OKRs, headcount and the quarterly plan (Planning) |

To build your own, run `/pm-all:chain` with the skills in order, for example `/pm-all:chain growth-accounting > cohort-analysis > retention-diagnostics`.

## Works with your stack

All eleven skills have a Microsoft 365 adapter, and `growth-accounting` and `sql-queries` also have an `other` adapter with notes for other warehouse dialects. With Microsoft 365 the skills can read from Power BI, SQL Server, Azure SQL, Fabric or Excel and save the output as a Word document or slide outline. With no stack, paste a table or upload a file and every skill works the same way. No setup is needed: skills learn your tools as you use them. See `STACKS.md` for the full list of skills, adapters and how to add your own.

## Tips: getting good results

1. Give the decision first. "We are choosing whether to fund a retention push" gets a sharper answer than "analyse retention".
2. Say "use defaults" to skip questions. The defaults are listed under Gaps and unknowns, so you can see what was assumed.
3. Start at Quick, then ask for Standard once the question is clear. The skill recommends a depth when it has seen your data.
4. Give whole windows. A metric is read only after its full window has passed for the last user counted, so recent signups are left out until they have had time to convert or return.
5. Replace the illustrative benchmarks with your own baselines before anyone quotes a target.
6. Ask what would have happened anyway. Where you can, compare with a concurrent control group before crediting a change.
7. Check mix before calling a shift behaviour. A device gap may be a channel gap.
8. Paste raw counts, not only percentages. The skills can then recompute and check the numbers.
9. Your numbers, when you have them. Each skill starts with labelled placeholder numbers (bands, alert thresholds, defaults), then offers to swap in and remember yours. Each output ends with a "Numbers used" table that marks placeholders with a warning mark.
10. Take the hand-off the skill names. Each output ends with the skill that usually comes next, and it works from a paste if the other plugin is not installed.
