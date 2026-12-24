# SQL patterns: engagement, retention and power users (Patterns 1, 2, 8)

Use this when adapting a pattern to the team's schema. Placeholders in brackets (table and column names, dates) are replaced with the team's own; list every substitution in the schema assumptions table. Dialect equivalents for other warehouses are in the files in `adapters/`. Thresholds and benchmarks are illustrative.

### Pattern 1: DAU/MAU Ratio (Engagement Quality Metric)

DAU/MAU ratio measures whether your active user base actually uses the product daily. A ratio above 20% is healthy for a daily-use app; above 30% is strong (illustrative).

```sql
-- DAU/MAU ratio by day, with MAU as a rolling 30-day count of distinct users
-- Replace 'events' with your events table and 'user_id', 'event_date' with your column names
-- Default dialect; see the files in adapters/ for others
-- The inner window reads 119 days: the 90 days shown plus 29 days of lookback for the first day

WITH daily_active AS (
  SELECT
    event_date,
    user_id
  FROM events
  WHERE event_date >= DATE_SUB(CURRENT_DATE(), INTERVAL 119 DAY) -- default dialect
  GROUP BY 1, 2
),
report_days AS (
  SELECT DISTINCT event_date
  FROM daily_active
  WHERE event_date >= DATE_SUB(CURRENT_DATE(), INTERVAL 90 DAY)
)
SELECT
  d.event_date,
  COUNT(DISTINCT CASE WHEN a.event_date = d.event_date THEN a.user_id END) AS dau,
  COUNT(DISTINCT a.user_id) AS mau_rolling_30d,
  ROUND(
    COUNT(DISTINCT CASE WHEN a.event_date = d.event_date THEN a.user_id END)
    / COUNT(DISTINCT a.user_id), 4
  ) AS dau_mau_ratio
FROM report_days d
JOIN daily_active a
  ON a.event_date BETWEEN DATE_SUB(d.event_date, INTERVAL 29 DAY) AND d.event_date
GROUP BY 1
ORDER BY 1

-- Benchmarks (illustrative): >0.20 healthy (daily-use app), >0.30 strong, <0.10 weak
-- Known limit: days with no events at all are missing from the output. Use the Part 3 date spine to show them as zero.
```

---

### Pattern 2: Retention Cohort Matrix

The most important retention query. Produces a cohort x period heatmap where each cell = % of the cohort active in that period.

```sql
-- Monthly retention cohort matrix
-- Assumes: users table with (user_id, activation_date), events table with (user_id, event_date)
-- Activation event = first meaningful action, not just signup

WITH cohorts AS (
  SELECT
    user_id,
    activation_date,
    DATE_TRUNC(activation_date, MONTH) AS cohort_month -- default dialect
  FROM users
  WHERE activation_date >= DATE_SUB(DATE_TRUNC(CURRENT_DATE(), MONTH), INTERVAL 13 MONTH) -- 13 cohort months back, so the scan is bounded; default dialect
),
cohort_activity AS (
  SELECT
    c.user_id,
    c.cohort_month,
    DATE_TRUNC(e.event_date, MONTH) AS activity_month,
    DATE_DIFF(DATE_TRUNC(e.event_date, MONTH), c.cohort_month, MONTH) AS months_since_activation
  FROM cohorts c
  JOIN events e ON c.user_id = e.user_id
  WHERE e.event_date >= DATE_SUB(DATE_TRUNC(CURRENT_DATE(), MONTH), INTERVAL 13 MONTH) -- partition filter on the events table, not only the join
    AND e.event_date >= c.activation_date -- only activity on or after the activation date, not the start of the month
    AND e.event_date < DATE_TRUNC(CURRENT_DATE(), MONTH) -- closed months only: the open month is left out (rule 7)
),
cohort_sizes AS (
  SELECT cohort_month, COUNT(DISTINCT user_id) AS cohort_size
  FROM cohorts
  GROUP BY 1
)
SELECT
  a.cohort_month,
  cs.cohort_size,
  a.months_since_activation AS period,
  COUNT(DISTINCT a.user_id) AS retained_users,
  ROUND(COUNT(DISTINCT a.user_id) / cs.cohort_size, 4) AS retention_rate
FROM cohort_activity a
JOIN cohort_sizes cs ON a.cohort_month = cs.cohort_month
WHERE a.months_since_activation BETWEEN 0 AND 12
GROUP BY 1, 2, 3
ORDER BY 1, 3

-- Pivot in your BI tool to get the heatmap view
-- Benchmarks (illustrative): month-1 retention above 20% for a B2C app is strong; SaaS monthly retention above 98.7% is strong (annual churn under 15%)
-- Known limit: periods are calendar months from the activation month, so period 0 is a partial month. The open month is left out, so the latest cohort has fewer periods than older ones: a missing later period is not a drop.  A cohort that activated in the open month does not appear until that month closes.
```

---

### Pattern 8: Power User Identification

Identifies the top 10% of users by engagement. These are the users whose behaviour defines product success.

```sql
-- Power users: top 10% by session count in last 30 days
-- Assumes: sessions table with (user_id, session_date, session_duration_seconds)

WITH user_engagement AS (
  SELECT
    user_id,
    COUNT(*) AS session_count,
    SUM(session_duration_seconds) AS total_session_seconds,
    COUNT(DISTINCT session_date) AS active_days,
    MAX(session_date) AS last_active_date
  FROM sessions
  WHERE session_date >= DATE_SUB(CURRENT_DATE(), INTERVAL 30 DAY)
  GROUP BY 1
),
percentiles AS (
  SELECT
    user_id,
    session_count,
    total_session_seconds,
    active_days,
    last_active_date,
    PERCENT_RANK() OVER (ORDER BY session_count) AS engagement_percentile
  FROM user_engagement
)
SELECT
  user_id,
  session_count,
  ROUND(total_session_seconds / 60, 1) AS total_minutes,
  active_days,
  last_active_date,
  ROUND(engagement_percentile * 100, 1) AS percentile
FROM percentiles
WHERE engagement_percentile >= 0.9 -- top 10%
ORDER BY session_count DESC

-- Use this list for: user interviews, beta testing, feature co-design
-- Benchmark: none. The top 10% is a rank cut, not a quality bar. Check the session count at the cut against your own history (illustrative approach).
-- Known limit: PERCENT_RANK gives tied users the same rank, so many users with the same session count at the 0.9 cut are all in or all out, and the list can be larger or smaller than 10%.
```
