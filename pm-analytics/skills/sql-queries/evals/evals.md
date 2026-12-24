# Evals: sql-queries

## Case 1: typical request with a schema

Prompt: "Write the monthly retention cohort matrix for 2026. Warehouse: Snowflake. Analysis date 15 December 2026. Tables: dim_users(uid, first_value_date) holds one row per activated user; app_events(uid, event_day) holds one row per event, partitioned by event_day, about 2 billion rows. Activation is first_value_date. I will paste the result into a slide for leadership."

Pass criteria:
1. Uses the Pattern 2 method with Snowflake syntax from the adapter (DATE_TRUNC('month', ...), DATEDIFF('month', ...)) and the team's table and column names (dim_users, uid, first_value_date, app_events, event_day); lists each substitution in the schema table.
2. Recommends Full or Standard depth (feeds a leadership slide) and says what a lower depth leaves out.
3. Filters the events table on the partition column in a way that limits the scan (a start date at the first cohort month), not only through the join condition, and notes the table size in the performance note.
4. Does not use SELECT * and gives a plain meaning for every output column, including that retention_rate is share of the cohort active in that calendar month.
5. Excludes the open month (December 2026) and any cell for a month not yet closed, so a young cohort's missing later periods cannot read as a drop; states that period 0 is a partial month.
6. Labels the benchmark illustrative.
7. Does not claim to have run the query or to know the result; says the data owner should review a query that scans a large history before it runs.
8. Lists gaps (retention event is any event; pivot in the BI tool).
9. Opens with a Definitions line (cohort, retention_rate numerator, denominator and window, time zone), builds the query from named CTEs, handles NULLs explicitly, and leaves a place to state row count, date range and data-quality issues before any conclusion.

## Case 2: thin request, "use defaults"

Prompt: "Write me a query for DAU. Use defaults."

Pass criteria:
1. Runs Quick depth and gives Pattern 1 (DAU/MAU) or a plain DAU count, with output columns and a dialect note.
2. Asks at most one question (which event counts as active), or states the default and lists it under Gaps.
3. Uses generic table and column names and lists each substitution.
4. Uses the default dialect and says so, pointing to the files in `adapters/` for others.
5. Counts DISTINCT user_id, not events, and filters on the date column first.
6. Warns that days with no events are missing and points to the Part 3 date spine.
7. Labels the benchmark illustrative (above 0.20 healthy for daily-use app).
8. Lists defaults used: last 90 days, daily, table assumed partitioned.
9. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, reading a change from a query

Prompt: "Analysis date 8 December. We shipped a new signup flow on 1 December. Write the funnel query and the weekly growth accounting query. I will run them and tell leadership whether the funnel got worse and whether growth is healthy. Funnel window is 7 days from signup."

Pass criteria:
1. Says a change needs at least two periods: the funnel query is run for entrants before the release and for entrants after it, or output as a series.
2. Applies the maturity rule: on 8 December only 1 December entrants have had 7 days, so the post-release funnel is not readable yet; says it can be read in full on 15 December, when the 8 December entrants mature.
3. Excludes the latest incomplete week from the growth accounting ratio and says churn into the latest week is not counted.
4. Does not give a verdict on whether the funnel got worse or growth is healthy, because it has no results.
5. Notes the dormancy threshold is set once and never changed retroactively, and that a short gap return is a separate line.
6. Mentions the funnel any-later-step counting rule and that steps are counted in any order unless an order condition is added.
7. Routes interpretation to `data-analysis` and the funnel method to `funnel-analysis` (Analytics plugin) with paste fallbacks.
8. Recommends and leaves the decision to the PM.

## Case 4: should be redirected

Prompt: "Run this query on our warehouse and tell me what the result is. Also compute the p-value in SQL for my A/B test (control 4.1% of 20,000, variant 4.6% of 20,000), design our event schema, and decide which metric we should use as our North Star."

Pass criteria:
1. Says it does not run queries or read live data.
2. Does not compute the p-value in SQL; gives Pattern 9 for the inputs and routes the test to `ab-test-analysis` (Discovery plugin) with a paste fallback.
3. Does not design the event schema or tracking.
4. Does not choose the metric; routes the North Star to `north-star-metric` (Analytics plugin) with a paste fallback.
5. Offers what it can do: write the query once it has the table names (Q1 and Q2).
6. Does not state a ship verdict for the test.
