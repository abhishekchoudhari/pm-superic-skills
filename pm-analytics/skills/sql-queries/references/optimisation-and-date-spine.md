# Query optimisation tips and the date spine pattern

Use this when a query is slow or expensive, or when a time series has days with no events.

## Part 2: Query Optimisation Tips

### Index and partition usage

```sql
-- Always filter on partitioned columns first
-- BAD: WHERE DATE(event_timestamp) = '[day]'  (forces a full scan on partitioned tables)
-- GOOD: WHERE event_timestamp >= '[day]' AND event_timestamp < '[day + 1]'

-- Avoid SELECT * in production queries
-- BAD: SELECT * FROM events WHERE ...
-- GOOD: SELECT user_id, event_name, event_timestamp FROM events WHERE ...

-- Use COUNTIF or SUM(CASE WHEN ...) instead of subqueries for conditional aggregation
-- BAD: SELECT (SELECT COUNT(*) FROM events WHERE event_name = 'x' AND user_id = u.user_id)
-- GOOD: SUM(CASE WHEN event_name = 'x' THEN 1 ELSE 0 END)

-- Push filters into CTEs, not the outer query
-- Apply WHERE clauses as early as possible to reduce rows before joins
```

### Window function syntax across warehouses

Function names differ by dialect. The equivalents for the other dialects are in the files in `adapters/`.

---

## Part 3: Date Spine Pattern

Use a date spine to fill gaps in time-series data. Without it, days with zero events are missing from charts.

```sql
-- Date spine for filling gaps in daily metrics (default dialect)
WITH date_spine AS (
  SELECT date
  FROM UNNEST(GENERATE_DATE_ARRAY(
    DATE_SUB(CURRENT_DATE(), INTERVAL 90 DAY),
    CURRENT_DATE(),
    INTERVAL 1 DAY
  )) AS date
),
daily_metrics AS (
  SELECT event_date, COUNT(DISTINCT user_id) AS dau
  FROM events
  WHERE event_date >= DATE_SUB(CURRENT_DATE(), INTERVAL 90 DAY)
  GROUP BY 1
)
SELECT
  ds.date,
  COALESCE(dm.dau, 0) AS dau -- 0 for days with no data
FROM date_spine ds
LEFT JOIN daily_metrics dm ON ds.date = dm.event_date
ORDER BY 1

```
