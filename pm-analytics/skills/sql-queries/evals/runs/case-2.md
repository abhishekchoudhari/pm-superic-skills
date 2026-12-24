# Run: case 2 (current SKILL.md)

Depth: Quick. Pattern 1. One question: which event counts as active? Default: any event in events, listed under Gaps (background pings would inflate DAU; agree the event first).
Query: Pattern 1 with generic names events, user_id, event_date; substitutions listed (events, user_id, event_date). Default dialect (DATE_SUB, DATE_DIFF); other warehouses: the files in `adapters/`.
Output: event_date; dau (distinct users that day); mau_rolling_30d (distinct users in the 30 days to that date); dau_mau_ratio.
COUNT(DISTINCT user_id), date filter first (119 day lookback). Days with no events are missing: use the Part 3 date spine to show zero.
Benchmark (illustrative): above 0.20 healthy for a daily-use app, above 0.30 strong, below 0.10 weak. Replace with your own history.
Gaps: defaults used: last 90 days, daily, table assumed partitioned on event_date.
