# Run: case 1 (current SKILL.md, rerun after fix)

Depth: Full (a number that feeds a leadership slide). Lower depth would leave out the schema table, performance note and linked queries.
Pattern 2, Snowflake. Substitutions: users to dim_users, user_id to uid, activation_date to first_value_date, events to app_events, event_date to event_day.
```sql
WITH cohorts AS (
  SELECT uid, first_value_date, DATE_TRUNC('month', first_value_date) AS cohort_month
  FROM dim_users
  WHERE first_value_date >= DATEADD(month, -13, DATE_TRUNC('month', CURRENT_DATE)) -- 13 cohort months back
),
cohort_activity AS (
  SELECT c.uid, c.cohort_month,
         DATE_TRUNC('month', e.event_day) AS activity_month,
         DATEDIFF('month', c.cohort_month, DATE_TRUNC('month', e.event_day)) AS months_since_activation
  FROM cohorts c JOIN app_events e ON c.uid = e.uid
  WHERE e.event_day >= DATEADD(month, -13, DATE_TRUNC('month', CURRENT_DATE)) -- partition filter on app_events
    AND e.event_day >= c.first_value_date
    AND e.event_day < DATE_TRUNC('month', CURRENT_DATE) -- closed months only: December 2026 is left out
),
cohort_sizes AS (SELECT cohort_month, COUNT(DISTINCT uid) AS cohort_size FROM cohorts GROUP BY 1)
SELECT a.cohort_month, cs.cohort_size, a.months_since_activation AS period,
       COUNT(DISTINCT a.uid) AS retained_users,
       ROUND(COUNT(DISTINCT a.uid) / cs.cohort_size, 4) AS retention_rate
FROM cohort_activity a JOIN cohort_sizes cs ON a.cohort_month = cs.cohort_month
WHERE a.months_since_activation BETWEEN 0 AND 12
GROUP BY 1, 2, 3 ORDER BY 1, 3
```
Scan: app_events is filtered on event_day from the first cohort month, so partitions are pruned on a 2 billion row table; it is still a large scan, so the data owner reviews it before it runs.
Open month: December 2026 is left out, so a young cohort's missing later periods are not drops; period 0 is a partial month; a December cohort appears once the month closes.
Output columns: cohort_month, cohort_size (activated users), period (calendar months since cohort month, 0 is partial), retained_users, retention_rate (share of the cohort with any event in that month). Benchmark (illustrative): month-1 above 20% strong for B2C. Not run; data owner to review the scan.
