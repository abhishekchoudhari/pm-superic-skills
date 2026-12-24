---
description: "Use when a product question needs a SQL query that is commented and easy to read. Returns the query, what it returns, its assumptions and notes."
argument-hint: "<what you want to know, in plain English>"
---

# /pm-analytics:write-sql: SQL Query Generator

Say what you want to know in plain English and receive a commented query in your dialect. Share a schema file if you have one and the query will use its real names.

## Invocation

```
/pm-analytics:write-sql Show me daily active users for the last 30 days, broken down by plan tier
/pm-analytics:write-sql Find users who signed up last month but never completed onboarding
/pm-analytics:write-sql [upload a schema diagram] What's the conversion rate from trial to paid by cohort?
```

## Workflow

### Step 1: Pin down the question

Read the request and extract:
- The measure, its dimensions and filters
- The time range and grain
- How to group and order the result
- The shape of the output (raw rows, aggregate, ranked list)

The default depth is Quick: one query, its output columns and a dialect note. Standard fits two or more patterns or a large table. Full fits a metric that will be reported. Quick asks only which question the query answers.

### Step 2: Find the schema

If you have a schema (diagram, DDL or a description):
- Match the request to tables and columns
- Work out the joins

If you have none:
- Ask which database type is in use (cloud warehouse, relational database and so on)
- Fall back to generic names (events, users, sessions), list every substitution and ask the PM to confirm
- The default dialect is the one used in the skill's patterns. Ask which warehouse dialect applies and use the matching adapter file

### Step 3: Write the query

Use the `sql-queries` skill (Analytics):

- Write for the right dialect
- Favour clarity first, then speed
- Comment the key logic
- Use CTEs once a query has more than a couple of steps
- Cover NULLs, time zones and duplicates
- Filter on the date or partition column first and avoid SELECT *
- Leave significance tests out of SQL. Return the counts and test them elsewhere

### Step 4: Present and iterate

```
## Query: [question in one line]
**Pattern**: [number and name, or custom]
**Dialect**: [dialect used]

### Query
[SQL code block with comments on key lines]

### Schema assumptions
| Table | Columns used | Substitute with |

### Output
| Column | Meaning |

### Benchmark (illustrative)
[what a healthy value looks like; replace with your own history]

### Performance note
[partition filter used, expected scan size, sampling option]

### Gaps and unknowns
- [schema item not confirmed]
- [each default used]
```

Then offer:
- Adjust this one: add filters, regroup, or widen the date range.
- Write a companion query for a related metric.
- Turn this into a dashboard.
- Rework it as a cohort analysis.

## Notes

- Comment the SQL throughout. A PM often hands the query to an analyst, who needs to see the intent.
- Prefer CTEs to nested subqueries, and plain code to clever code.
- Warn when a query may be slow on a large table and suggest a cheaper version.
- If a term is ambiguous (for example "active users"), ask the PM to define it exactly.
- Offer other dialects when the PM is unsure which database they have.
- Suggest that the data owner reviews any query that scans a production table's full history before it runs.
