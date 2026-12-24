# Dialect notes for the monthly SQL

The monthly query in Part 6 of SKILL.md uses the default dialect. If your stack profile names your warehouse, use the matching line below in place of the month-start expression.

- Month start, Snowflake and Redshift: `DATE_TRUNC('month', event_date)`
- One month earlier, Snowflake and Redshift: `DATEADD(month, -1, activity_month)` in place of `DATE_SUB(activity_month, INTERVAL 1 MONTH)`
- One month later, Snowflake and Redshift: `DATEADD(month, 1, activity_month)` in place of `DATE_ADD(activity_month, INTERVAL 1 MONTH)`
- Months between two active months, Snowflake: `DATEDIFF('month', prev_active_month, activity_month)` in place of `DATE_DIFF(activity_month, prev_active_month, MONTH)`
- Months between two active months, Redshift: `DATEDIFF(month, prev_active_month, activity_month)`
- One month earlier or later, Postgres style: `activity_month - INTERVAL '1 month'` and `activity_month + INTERVAL '1 month'`
- Months between two active months, Postgres style: `(EXTRACT(YEAR FROM activity_month) - EXTRACT(YEAR FROM prev_active_month)) * 12 + EXTRACT(MONTH FROM activity_month) - EXTRACT(MONTH FROM prev_active_month)` in place of `DATE_DIFF(activity_month, prev_active_month, MONTH)`
- Ratio columns (quick ratio, NRR, churn rate), any dialect where integer division truncates, Postgres included: cast one side to a decimal type before dividing, for example `CAST(new_users AS NUMERIC) / NULLIF(churned_users, 0)`. Without the cast, 14,000 / 19,000 returns 0 instead of 0.74.
