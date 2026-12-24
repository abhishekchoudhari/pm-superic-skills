# SQL for growth accounting (Part 6)

Use this when writing the growth accounting query. Replace the bracketed table and column names with the team's own and list each substitution.

```sql
-- Monthly growth accounting: new, retained, resurrected, churned
-- Period: calendar month. dormancy_periods is the dormancy threshold in whole periods
-- (threshold in days divided by 30, rounded up: 30 days = 1, 60 days = 2, 90 days = 3). Set it once and keep it.
-- If the threshold is longer than one period, a user who returns after a shorter gap is labelled
-- short_gap_return. Report that line on its own and do not count it as resurrected, or switch to a
-- period as long as the threshold.
-- Assumes: events table (user_id, event_date)
-- Known limit: the latest period is incomplete. Churn is not counted for the latest active month,
-- so the most recent churned figure is not reported.

WITH params AS (
  SELECT 1 AS dormancy_periods -- change once, never retroactively
),
monthly_active AS (
  SELECT
    user_id,
    DATE_TRUNC(event_date, MONTH) AS activity_month -- default dialect; see the files in adapters/
  FROM events
  GROUP BY 1, 2
),
sequenced AS (
  SELECT
    user_id,
    activity_month,
    LAG(activity_month) OVER (PARTITION BY user_id ORDER BY activity_month) AS prev_active_month
  FROM monthly_active
),
user_states AS (
  SELECT
    s.user_id,
    s.activity_month,
    CASE
      WHEN s.prev_active_month IS NULL THEN 'new'
      WHEN s.prev_active_month = DATE_SUB(s.activity_month, INTERVAL 1 MONTH) THEN 'retained'
      -- periods fully inactive between the two active months
      WHEN DATE_DIFF(s.activity_month, s.prev_active_month, MONTH) - 1 >= p.dormancy_periods THEN 'resurrected'
      ELSE 'short_gap_return'
    END AS user_state
  FROM sequenced s
  CROSS JOIN params p
),
churned AS (
  -- Users active last month but not this month
  SELECT
    prev.user_id,
    DATE_ADD(prev.activity_month, INTERVAL 1 MONTH) AS activity_month,
    'churned' AS user_state
  FROM monthly_active prev
  WHERE NOT EXISTS (
    SELECT 1 FROM monthly_active curr
    WHERE curr.user_id = prev.user_id
    AND curr.activity_month = DATE_ADD(prev.activity_month, INTERVAL 1 MONTH)
  )
  -- upper bound: the latest active month is open, so churn into it or after it is not counted
  AND DATE_ADD(prev.activity_month, INTERVAL 1 MONTH) < (SELECT MAX(activity_month) FROM monthly_active)
),
all_states AS (
  SELECT user_id, activity_month, user_state FROM user_states
  UNION ALL
  SELECT user_id, activity_month, user_state FROM churned
)
SELECT
  activity_month,
  user_state,
  COUNT(DISTINCT user_id) AS users
FROM all_states
GROUP BY 1, 2
ORDER BY 1, 2
```
