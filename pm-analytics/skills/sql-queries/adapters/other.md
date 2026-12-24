# Dialect notes for the SQL patterns

The patterns in SKILL.md use the default dialect. If your stack profile names your warehouse, use the matching lines below in place of the default-dialect syntax. Each line is labelled with the pattern it belongs to and the dialect it is for.

## Pattern 1: DAU/MAU ratio (rolling 30-day MAU)

- Date window of 119 days, Snowflake: `DATEADD(day, -119, CURRENT_DATE())`
- Date window of 119 days, Redshift: `DATEADD(day, -119, CURRENT_DATE)`
- Date window of 119 days, Postgres style: `CURRENT_DATE - 119`
- Same changes for the 90-day filter: replace 119 with 90.
- Rolling window start, Snowflake and Redshift: `DATEADD(day, -29, d.event_date)` in place of `DATE_SUB(d.event_date, INTERVAL 29 DAY)`
- Rolling window start, Postgres style: `d.event_date - 29`

## Pattern 2: Retention cohort matrix

- Month start, Snowflake and Redshift: `DATE_TRUNC('month', activation_date)`
- Months since activation, Snowflake: `DATEDIFF('month', c.cohort_month, DATE_TRUNC('month', e.event_date))`
- Months since activation, Redshift: `DATEDIFF(month, c.cohort_month, DATE_TRUNC('month', e.event_date))`
- Open month and 13 month start, Snowflake and Redshift: `DATE_TRUNC('month', CURRENT_DATE)` and `DATEADD(month, -13, DATE_TRUNC('month', CURRENT_DATE))` in place of `DATE_TRUNC(CURRENT_DATE(), MONTH)` and its `DATE_SUB` form
- Open month and 13 month start, Postgres style: `DATE_TRUNC('month', CURRENT_DATE)` and `DATE_TRUNC('month', CURRENT_DATE) - INTERVAL '13 months'`

## Pattern 3: Funnel conversion rates

- 30-day window, Snowflake: `DATEADD(day, -30, CURRENT_TIMESTAMP())`
- 30-day window, Redshift: `DATEADD(day, -30, GETDATE())`
- 30-day window, Postgres style: `CURRENT_TIMESTAMP - INTERVAL '30 days'`

## Pattern 4: Feature adoption rate

- Cohort window, Snowflake and Redshift: `DATEADD(day, -90, CURRENT_DATE)` and `DATEADD(day, -30, CURRENT_DATE)` in place of the two `DATE_SUB` lines
- Cohort window, Postgres style: `CURRENT_DATE - 90` and `CURRENT_DATE - 30`
- 30 days after activation, Snowflake and Redshift: `DATEADD(day, 30, u.activation_date)`
- 30 days after activation, Postgres style: `u.activation_date + 30`

## Pattern 5: Growth accounting (weekly)

- Week start, Snowflake and Redshift: `DATE_TRUNC('week', event_date)`
- One week earlier or later, Snowflake and Redshift: `DATEADD(week, -1, s.week)` and `DATEADD(week, 1, w0.week)`
- Weeks between two active weeks, Snowflake: `DATEDIFF('week', s.prev_active_week, s.week)`
- Weeks between two active weeks, Redshift: `DATEDIFF(week, s.prev_active_week, s.week)`

## Pattern 6: Likelihood to recommend score

- Promoter count, Snowflake and Redshift: `SUM(CASE WHEN category = 'promoter' THEN 1 ELSE 0 END)` in place of `COUNTIF`
- Promoter count, Postgres style: `COUNT(*) FILTER (WHERE category = 'promoter')` in place of `COUNTIF(category = 'promoter')`
- 90-day filter, Snowflake and Redshift: `DATEADD(day, -90, CURRENT_DATE)` in place of `DATE_SUB(CURRENT_DATE(), INTERVAL 90 DAY)`
- 90-day filter, Postgres style: `CURRENT_DATE - 90`
- Month start, Snowflake and Redshift: `DATE_TRUNC('month', survey_date)`

## Pattern 7: Revenue cohort analysis

- Closed months only: use the open month line from Pattern 2 in `r.revenue_month < DATE_TRUNC(CURRENT_DATE(), MONTH)`.
- Month start, Snowflake and Redshift: `DATE_TRUNC('month', signup_date)` in place of `DATE_TRUNC(signup_date, MONTH)`
- Months since signup, Snowflake: `DATEDIFF('month', c.cohort_month, DATE_TRUNC('month', t.transaction_date))` in place of `DATE_DIFF(...)`
- Months since signup, Redshift: `DATEDIFF(month, c.cohort_month, DATE_TRUNC('month', t.transaction_date))`
- Months since signup, Postgres style: `(EXTRACT(YEAR FROM DATE_TRUNC('month', t.transaction_date)) - EXTRACT(YEAR FROM c.cohort_month)) * 12 + EXTRACT(MONTH FROM DATE_TRUNC('month', t.transaction_date)) - EXTRACT(MONTH FROM c.cohort_month)`

## Pattern 8: Power user identification

- 30-day filter, Snowflake and Redshift: `DATEADD(day, -30, CURRENT_DATE)` in place of `DATE_SUB(CURRENT_DATE(), INTERVAL 30 DAY)`
- 30-day filter, Postgres style: `CURRENT_DATE - 30`
- `PERCENT_RANK() OVER (ORDER BY session_count)` is written the same way in every dialect in this table.

## Pattern 9: A/B test result query

- Date literal `DATE '[test_start_date]'`: the same in Snowflake, Redshift and Postgres.
- The rate and both CI terms divide counts. See the ratio note below before running this pattern in Redshift or Postgres.

## Ratio columns (Patterns 1, 2, 3, 4, 6, 7, 8 and 9)

Any ratio that divides one count by another (DAU/MAU, retention rate, funnel step conversion, adoption rate, revenue per cohort user, conversion rate, recommend score) can truncate to a whole number in dialects where integer division truncates, Redshift and Postgres included. Cast one side to a decimal type before dividing, for example `CAST(converted_users AS DECIMAL(18, 4)) / total_users`. Without the cast, 2,640 / 12,000 returns 0 instead of 0.22.

- Pattern 6: the recommend score divides (promoters minus detractors) by total_responses and multiplies by 100. Cast the numerator first, for example `CAST(promoters - detractors AS DECIMAL(18, 4)) / total_responses * 100`. Without it, the score truncates to 0 in integer-division dialects.
- Pattern 8: `total_session_seconds / 60` for minutes truncates to a whole number in integer-division dialects. Cast the numerator first.

## Pattern 10: ARPU by segment over time

- 12-month window, Snowflake and Redshift: `DATEADD(month, -12, CURRENT_DATE)`
- 12-month window, Postgres style: `CURRENT_DATE - INTERVAL '12 months'`

## Date spine (Part 3)

- Date spine, Snowflake: use `GENERATOR(ROWCOUNT => 90)` with `DATEADD`.
- Date spine, Redshift: use a numbers table or a recursive CTE.

## Window function and function names (verbatim reference table)

| Function | BigQuery | Snowflake | Redshift | Postgres |
|---|---|---|---|---|
| Row number | ROW_NUMBER() OVER (...) | Same | Same | Same |
| Running total | SUM(col) OVER (ORDER BY date) | Same | Same | Same |
| Lag/lead | LAG(col, 1) OVER (...) | Same | Same | Same |
| Date truncation | DATE_TRUNC(date, MONTH) | DATE_TRUNC('month', date) | DATE_TRUNC('month', date) | DATE_TRUNC('month', date) |
| Date difference | DATE_DIFF(d1, d2, DAY) | DATEDIFF('day', d2, d1) | DATEDIFF(day, d2, d1) | d1 - d2 (returns whole days for dates) |
| Conditional count | COUNTIF(condition) | SUM(IFF(condition, 1, 0)) | SUM(CASE WHEN condition THEN 1 ELSE 0 END) | COUNT(*) FILTER (WHERE condition) |
| Approx distinct | APPROX_COUNT_DISTINCT(col) | APPROX_COUNT_DISTINCT(col) | APPROXIMATE COUNT(DISTINCT col) | COUNT(DISTINCT col) (no built-in approximate count) |

The BigQuery column is the default dialect used in SKILL.md. Read the other columns with the dialect your stack profile names.
