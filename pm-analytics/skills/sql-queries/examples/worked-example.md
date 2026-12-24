# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The benchmark band and the table names are illustrative. Replace them with your own schema and history.

Archetype: a subscription note-taking app that wants to know whether new users find the export feature in their first month.

## 1. The prompt

> How many users who activated in the last 90 days used the export feature within 30 days of activating? Our events table is called `events`, and the export event is `report_exported`.

## 2. Depth offered and chosen

The agent asks the questions in section 5. The request names one pattern from the pattern table in section 6 (Pattern 4, feature adoption), which alone would give Quick. The number goes into a monthly review, so it is a reported metric, and the rule for a reported metric gives **Full**. The agent recommends Full and offers the menu:

- Quick, about 5 minutes: one query, output columns, dialect note.
- Standard, about 15 minutes: query, schema assumptions, output description, benchmark note, performance note.
- Full, 30 minutes or more: Standard, plus linked queries and the date spine check.

The PM chooses **Standard**, because the query is a single pattern and the PM will check the table names with the data owner. The agent says what Standard leaves out: the linked queries and the date spine check. Q4 and Q5 are still asked, because the number feeds a reported metric and section 5 asks all five for that case. The PM proceeds. Recorded in one line: depth Standard, chosen by the PM against the Full recommendation, owner the PM.

## 3. The questions

The number feeds a reported metric, so section 5 asks all five questions, whatever the depth.

| # | Question | PM's answer |
|---|---|---|
| 1 | Which pattern or question does the query answer? | Feature adoption within 30 days of activation (Pattern 4). |
| 2 | What are the table and column names? | `users` (user_id, activation_date) and `events` (user_id, event_name, event_date). |
| 3 | Which warehouse dialect do you use? | Default dialect, the syntax shown in the patterns (DATE_SUB, DATE_DIFF, COUNTIF, DATE_TRUNC with a date argument). |
| 4 | What date range and grain? | Last 90 days of activations, less the last 30 for the full window. The default grain (daily) does not apply, because Pattern 4 returns one rate, not a series. |
| 5 | Is the table partitioned on the date column? | Assumed yes, pending the data owner's check. Flagged in the performance note. |

## 4. The method, step by step

**Step 1: Pick the pattern.** The pattern table in section 6, Pattern 4 measures the share of users who used a feature within N days of activation. The event name `report_exported` replaces `feature_used_event`.

**Step 2: Substitute the names.** The cohort is users activated 30 to 90 days ago. Users activated in the last 30 days are left out, because they have not had a full 30-day window and would pull the rate down. The feature event must fall between activation and 30 days after it.

**Step 3: Check the logic on a small sample.** Take a sample of three users to confirm the window before the full run.

| user_id | activation_date | export event date | Within 30 days? | Counted as adopter? |
|---|---|---|---|---|
| A | 1 Sep | 10 Sep | 9 days after, yes | Yes |
| B | 1 Sep | 15 Oct | 44 days after, no | No |
| C | 1 Sep | none | none | No |

**Step 4: Run the full query and read the output.** The query returns one row for the cohort activated 30 to 90 days ago.

| total_users | adopted_users | adoption_rate_30d |
|---|---|---|
| 12,000 | 2,640 | 0.2200 |

Check: 2,640 divided by 12,000 is 0.22, so the rate is 22.0%. The adopter count cannot exceed the cohort, and it does not.

Before any conclusion (working rule 10): one row returned, covering activations 30 to 90 days before the run date. Data-quality issues: users with no activation date fall outside the cohort filter, and their count was not checked, so it is listed under Gaps.

**Step 5: Compare to the benchmark.** The benchmark in Pattern 4 is 10 to 20% breadth in 30 days for a non-core feature (illustrative). At 22.0%, export is slightly above that band. Export is a non-core feature here, so the result is a healthy adoption rate. A core feature would be read against the 50% target in the same pattern.

**Step 6: Performance check.** The activation date filter keeps the scan to a 60-day band of activations. The event filter reads only events for those users in the 30-day window.

## 5. The filled query and output

```markdown
# Query: export feature adoption within 30 days of activation

**Definitions:** adoption_rate_30d = users who fired `report_exported` within 30 days of activation, divided by users activated 30 to 90 days before the run date. Cohort: activation date in that band. Attribution window: 30 days from activation. Time zone: the warehouse default, unconfirmed.

**Pattern:** 4, feature adoption rate.

**Dialect:** default dialect. Dialect notes: `adapters/other.md`.

## Query

```sql
WITH user_cohort AS (
  SELECT user_id, activation_date
  FROM users
  WHERE activation_date >= DATE_SUB(CURRENT_DATE(), INTERVAL 90 DAY)
    AND activation_date <= DATE_SUB(CURRENT_DATE(), INTERVAL 30 DAY)
),
feature_adoption AS (
  SELECT DISTINCT e.user_id
  FROM events e
  JOIN user_cohort u ON e.user_id = u.user_id
  WHERE e.event_name = 'report_exported'
    AND e.event_date <= DATE_ADD(u.activation_date, INTERVAL 30 DAY)
    AND e.event_date >= u.activation_date
)
SELECT
  COUNT(DISTINCT uc.user_id) AS total_users,
  COUNT(DISTINCT fa.user_id) AS adopted_users,
  -- NULLIF returns NULL, not a divide-by-zero error, if the cohort is empty
  ROUND(COUNT(DISTINCT fa.user_id) / NULLIF(COUNT(DISTINCT uc.user_id), 0), 4) AS adoption_rate_30d
FROM user_cohort uc
LEFT JOIN feature_adoption fa ON uc.user_id = fa.user_id
```

## Schema assumptions

| Table | Columns used | Substitute with |
|---|---|---|
| users | user_id, activation_date | Your sign-up or activation table |
| events | user_id, event_name, event_date | Your events table |

## Output

| Column | Meaning |
|---|---|
| total_users | Users activated 30 to 90 days ago |
| adopted_users | Cohort users who used the export feature within 30 days of activation |
| adoption_rate_30d | adopted_users divided by total_users |

Sample output: 12,000 total users, 2,640 adopted users, rate 0.2200 (22.0%). One row, covering activations 30 to 90 days before the run date. Null activation dates: not checked.

## Benchmark (illustrative)

10 to 20% breadth in 30 days is healthy for a non-core feature. Core features should reach 50% within 90 days. Replace both with your own history.

## Performance note

The activation date filter limits the scan to users activated 30 to 90 days ago. The event filter reads only the 30-day window for those users. If the events table is partitioned on event date, the date conditions on `e.event_date` make the scan cheaper. If the cohort is very large, a sample of users will give a close estimate.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Default date range | last 90 days | Placeholder ⚠ |
| Feature adoption | non-core 10-20% breadth in 30 days healthy | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- The table and column names in the schema assumptions are generic. Confirm them with the data owner.
- The event `report_exported` is assumed to be tracked on every export. Confirm with the tracking owner.
- The benchmark band is illustrative. Replace it with your own history.
- This is one window (users activated 30 to 90 days ago). It shows the level, not a change. Run the same query for the 90 days before it (shift both dates back by 90 days) before saying export adoption has moved (working rule 6).
- Users activated in the last 30 days are excluded. Their number is not in this rate, and they get a rate once their window closes.
- The agent recommended Full for a reported metric. The PM chose Standard, so no linked queries or date spine check were run.
- Q4: the daily grain does not apply to a single rate.
- Partitioning is assumed (Q5). Confirm it before the query runs on the full history.
- Users with a null activation date are outside the cohort. Count them before the rate is reported.
- Time zone for the date boundaries is the warehouse default. Confirm it with the data owner.
```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **DAU/MAU:** "Write a daily DAU/MAU query for the last 60 days from our sessions table. Our date column is session_date and our user column is account_id."
2. **Power users:** "Find the top 5% of users by sessions in the last 30 days, with their active days and last active date. We need it for a beta invitation list."
3. **A/B test inputs:** "Give me the conversion query for our pricing experiment. Assignments are in a table called experiment_assignments, and conversions are in a table called purchases."
