# SQL patterns: funnel, feature adoption and growth accounting (Patterns 3, 4, 5)

Use this when adapting a pattern to the team's schema. Placeholders in brackets (table and column names, dates) are replaced with the team's own; list every substitution in the schema assumptions table. Dialect equivalents for other warehouses are in the files in `adapters/`. Thresholds and benchmarks are illustrative.

### Pattern 3: Funnel Conversion Rates

Computes step-by-step and cumulative conversion through a multi-step funnel.

```sql
-- 5-step funnel: adjust event names and step count for your funnel
-- Assumes events table with (user_id, event_name, event_timestamp)
-- Each step is defined by completing a specific event

WITH funnel_steps AS (
  SELECT
    user_id,
    GREATEST(MAX(CASE WHEN event_name = 'signup_started' THEN 1 ELSE 0 END),
             MAX(CASE WHEN event_name = 'email_verified' THEN 1 ELSE 0 END),
             MAX(CASE WHEN event_name = 'profile_completed' THEN 1 ELSE 0 END),
             MAX(CASE WHEN event_name = 'first_feature_used' THEN 1 ELSE 0 END),
             MAX(CASE WHEN event_name = 'first_transaction_completed' THEN 1 ELSE 0 END)) AS step_1,
    GREATEST(MAX(CASE WHEN event_name = 'email_verified' THEN 1 ELSE 0 END),
             MAX(CASE WHEN event_name = 'profile_completed' THEN 1 ELSE 0 END),
             MAX(CASE WHEN event_name = 'first_feature_used' THEN 1 ELSE 0 END),
             MAX(CASE WHEN event_name = 'first_transaction_completed' THEN 1 ELSE 0 END)) AS step_2,
    GREATEST(MAX(CASE WHEN event_name = 'profile_completed' THEN 1 ELSE 0 END),
             MAX(CASE WHEN event_name = 'first_feature_used' THEN 1 ELSE 0 END),
             MAX(CASE WHEN event_name = 'first_transaction_completed' THEN 1 ELSE 0 END)) AS step_3,
    GREATEST(MAX(CASE WHEN event_name = 'first_feature_used' THEN 1 ELSE 0 END),
             MAX(CASE WHEN event_name = 'first_transaction_completed' THEN 1 ELSE 0 END)) AS step_4,
    MAX(CASE WHEN event_name = 'first_transaction_completed' THEN 1 ELSE 0 END) AS step_5 -- each step counts users who reached it or any later step
  FROM events
  WHERE event_timestamp >= TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 37 DAY) -- 30 days of entrants plus a 7 day window; default dialect
  GROUP BY user_id
  HAVING MIN(event_timestamp) <= TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 7 DAY) -- full 7 day window passed
),
funnel_counts AS (
  SELECT
    SUM(step_1) AS s1_users,
    SUM(step_2) AS s2_users,
    SUM(step_3) AS s3_users,
    SUM(step_4) AS s4_users,
    SUM(step_5) AS s5_users
  FROM funnel_steps
)
SELECT
  'Step 1: Signup Started' AS step,
  s1_users AS users,
  1.0 AS step_conversion,
  1.0 AS cumulative_conversion
FROM funnel_counts
UNION ALL
SELECT 'Step 2: Email Verified', s2_users,
  ROUND(s2_users / NULLIF(s1_users, 0), 4),
  ROUND(s2_users / NULLIF(s1_users, 0), 4)
FROM funnel_counts
UNION ALL
SELECT 'Step 3: Profile Completed', s3_users,
  ROUND(s3_users / NULLIF(s2_users, 0), 4),
  ROUND(s3_users / NULLIF(s1_users, 0), 4)
FROM funnel_counts
UNION ALL
SELECT 'Step 4: First Feature Used', s4_users,
  ROUND(s4_users / NULLIF(s3_users, 0), 4),
  ROUND(s4_users / NULLIF(s1_users, 0), 4)
FROM funnel_counts
UNION ALL
SELECT 'Step 5: First Transaction', s5_users,
  ROUND(s5_users / NULLIF(s4_users, 0), 4),
  ROUND(s5_users / NULLIF(s1_users, 0), 4)
FROM funnel_counts

-- Size each step by absolute drop and by % drop, then rank fixes with funnel-analysis Part 7 (score, lift, absolute drop)
-- Known limit: steps are counted in any order, so add an order or time condition if the steps must be sequential. Users who entered in the last 7 days are excluded (full window rule). To read a change, run this again for the prior 30 days of entrants.
```

---

### Pattern 4: Feature Adoption Rate

Measures what % of users used a specific feature within N days of activation. Only users whose full N-day window has passed are counted.

```sql
-- Feature adoption: % of users who used feature X within 30 days of activation
-- Replace 'feature_used_event' with your specific feature event name
-- Cohort = users activated 30 to 90 days ago, so every user has had a full 30-day window

WITH user_cohort AS (
  SELECT user_id, activation_date
  FROM users
  WHERE activation_date >= DATE_SUB(CURRENT_DATE(), INTERVAL 90 DAY)
    AND activation_date <= DATE_SUB(CURRENT_DATE(), INTERVAL 30 DAY) -- excludes users still inside their 30 days
),
feature_adoption AS (
  SELECT DISTINCT e.user_id
  FROM events e
  JOIN user_cohort u ON e.user_id = u.user_id
  WHERE e.event_name = 'feature_used_event'
    AND e.event_date <= DATE_ADD(u.activation_date, INTERVAL 30 DAY)
    AND e.event_date >= u.activation_date
)
SELECT
  COUNT(DISTINCT uc.user_id) AS total_users,
  COUNT(DISTINCT fa.user_id) AS adopted_users,
  ROUND(COUNT(DISTINCT fa.user_id) / COUNT(DISTINCT uc.user_id), 4) AS adoption_rate_30d
FROM user_cohort uc
LEFT JOIN feature_adoption fa ON uc.user_id = fa.user_id

-- Benchmark (illustrative): 10-20% breadth in 30 days = healthy for non-core features
-- Core features should reach 50%+ within 90 days
-- Known limit: users activated in the last 30 days are left out, because counting them would understate the rate. Report that exclusion with the number.
```

---

### Pattern 5: Growth Accounting

Classifies every user by their state each week: new, retained, resurrected, or churned.

```sql
-- Weekly growth accounting: new, retained, resurrected, churned
-- Dormancy threshold: dormancy_weeks in params (default 4; use 8 or more for lower-frequency products).
-- A returning user counts as resurrected only after at least dormancy_weeks fully inactive weeks.
-- A user who returns after a shorter gap is labelled short_gap_return. Report it on its own line.

WITH params AS (
  SELECT 4 AS dormancy_weeks -- change once, never retroactively
),
weekly_active AS (
  SELECT
    user_id,
    DATE_TRUNC(event_date, WEEK) AS week -- default dialect
  FROM events
  GROUP BY 1, 2
),
sequenced AS (
  SELECT
    user_id,
    week,
    LAG(week) OVER (PARTITION BY user_id ORDER BY week) AS prev_active_week
  FROM weekly_active
),
user_weeks AS (
  SELECT
    s.user_id,
    s.week AS current_week,
    CASE
      WHEN s.prev_active_week IS NULL THEN 'new'                                   -- first active week ever
      WHEN s.prev_active_week = DATE_SUB(s.week, INTERVAL 1 WEEK) THEN 'retained'  -- active last week too
      WHEN DATE_DIFF(s.week, s.prev_active_week, WEEK) - 1 >= p.dormancy_weeks
        THEN 'resurrected'                                                         -- away for the full threshold
      ELSE 'short_gap_return'                                                      -- away, but less than the threshold
    END AS user_state
  FROM sequenced s
  CROSS JOIN params p
),
churned AS (
  -- Users active last week but not this week
  SELECT
    w0.user_id,
    DATE_ADD(w0.week, INTERVAL 1 WEEK) AS current_week,
    'churned' AS user_state
  FROM weekly_active w0
  WHERE NOT EXISTS (
    SELECT 1 FROM weekly_active w1
    WHERE w1.user_id = w0.user_id
    AND w1.week = DATE_ADD(w0.week, INTERVAL 1 WEEK)
  )
  -- upper bound: the latest week is open, so churn into it is not counted
  AND DATE_ADD(w0.week, INTERVAL 1 WEEK) < (SELECT MAX(week) FROM weekly_active)
)
SELECT
  current_week,
  user_state,
  COUNT(DISTINCT user_id) AS users
FROM (SELECT user_id, current_week, user_state FROM user_weeks
      UNION ALL
      SELECT user_id, current_week, user_state FROM churned)
GROUP BY 1, 2
ORDER BY 1, 2

-- Quick ratio = (new + resurrected) / churned
-- Bands (illustrative, same edges as growth-accounting Part 2): 4 or more: hyper-growth; 2 up to 4: healthy; 1 up to 2: struggling; below 1: shrinking
-- Known limit: the latest period is incomplete. Churn is not counted into the latest active week, and the last week in the data has partial activity, so leave it out of the ratio. Churned means absent for one week, whatever the threshold. A churned user who returns inside the threshold appears later as short_gap_return.
```
