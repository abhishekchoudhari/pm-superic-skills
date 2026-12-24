# Instrumentation requirements and the 5-step SQL template (Parts 8 and 9)

Use this when checking that the events needed for a funnel exist, or when writing the funnel query.

### Part 8: Instrumentation Requirements

Before you can run this analysis, the following events must be tracked. Use this as a checklist when instrumentation is incomplete.

### Required events per step

Each funnel step needs:
- **event_name**, standardised string (snake_case recommended: `checkout_started`, not "Checkout Started")
- **user_id**: consistent identifier across sessions
- **event_timestamp**: UTC, millisecond precision preferred
- **session_id**: to group events within a session
- **step properties**: any attributes needed for segmentation (device_type, acquisition_channel, plan_tier)

### Recommended naming convention

```
[object]_[action]
Examples:
  checkout_started
  payment_submitted
  payment_succeeded
  onboarding_step_1_completed
  feature_first_used
```

Avoid event names that are ambiguous across platforms or that change meaning over time. Document every event name in a tracking plan before implementation.

---

### Part 9: SQL Template for a 5-Step Funnel

```sql
-- 5-step funnel with per-step and cumulative conversion, segmented by device type
-- Replace event names, table names, and column names to match your schema

WITH user_events AS (
  SELECT
    user_id,
    -- one device per user (device at first event), so device switchers are not split into two rows
    ARRAY_AGG(device_type ORDER BY event_timestamp LIMIT 1)[OFFSET(0)] AS device_type,
    MAX(CASE WHEN event_name = 'signup_started'           THEN 1 ELSE 0 END) AS raw_1,
    MAX(CASE WHEN event_name = 'email_verified'           THEN 1 ELSE 0 END) AS raw_2,
    MAX(CASE WHEN event_name = 'profile_completed'        THEN 1 ELSE 0 END) AS raw_3,
    MAX(CASE WHEN event_name = 'first_feature_used'       THEN 1 ELSE 0 END) AS raw_4,
    MAX(CASE WHEN event_name = 'first_transaction_completed' THEN 1 ELSE 0 END) AS raw_5
  FROM events
  WHERE event_timestamp >= TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 37 DAY) -- 30 days of entrants plus a 7 day window; date functions: adjust to your warehouse
  GROUP BY user_id
  -- keep only users who entered at least 7 days ago (rule 7), so every user has had the full window
  -- first event in the window stands in for entry; use the signup table if you have one
  HAVING MIN(event_timestamp) <= TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 7 DAY)
),
funnel_steps AS (
  -- a user reached a step if they reached it or any later step (counting rule: users are counted at every step they reached)
  SELECT
    user_id,
    device_type,
    GREATEST(raw_1, raw_2, raw_3, raw_4, raw_5) AS step_1,
    GREATEST(raw_2, raw_3, raw_4, raw_5) AS step_2,
    GREATEST(raw_3, raw_4, raw_5) AS step_3,
    GREATEST(raw_4, raw_5) AS step_4,
    raw_5 AS step_5
  FROM user_events
),
aggregated AS (
  SELECT
    device_type,
    SUM(step_1) AS s1, SUM(step_2) AS s2, SUM(step_3) AS s3,
    SUM(step_4) AS s4, SUM(step_5) AS s5
  FROM funnel_steps
  GROUP BY device_type
)
SELECT
  device_type,
  s1 AS step_1_users,
  s2 AS step_2_users,
  s3 AS step_3_users,
  s4 AS step_4_users,
  s5 AS step_5_users,
  ROUND(s2 / NULLIF(s1, 0), 4) AS s1_to_s2,
  ROUND(s3 / NULLIF(s2, 0), 4) AS s2_to_s3,
  ROUND(s4 / NULLIF(s3, 0), 4) AS s3_to_s4,
  ROUND(s5 / NULLIF(s4, 0), 4) AS s4_to_s5,
  ROUND(s5 / NULLIF(s1, 0), 4) AS cumulative_conversion
FROM aggregated
ORDER BY device_type
```
