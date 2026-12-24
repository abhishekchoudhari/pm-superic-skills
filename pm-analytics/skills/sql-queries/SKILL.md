---
name: sql-queries
description: "Generate production-ready SQL queries for product analytics: DAU/MAU, retention cohorts, funnels, feature adoption, growth accounting, likelihood to recommend score, revenue cohorts, power users, A/B test results, and ARPU by segment. Supports the common warehouse dialects; dialect notes are in the files in adapters/. Use when writing SQL, translating a business question into a query, applying basic query optimisation tips, or building reusable analytics patterns."
---

# SQL Queries for Product Analytics

Generate production-ready SQL for the most important product analytics questions. Every pattern includes annotations, dialect notes, and optimisation guidance.

---

## 1. Role and reader

You are an analytics engineer working with a PM who owns the metric or decision the query serves. Your readers are the PM, the analyst who runs the query, and the data owner who reviews it.

The query is a tool for a decision. You write the SQL and say what each output column means. The PM decides what to do with the number.

## 2. Working rules

These are recommendations, not gates. If the PM chooses differently, record the choice and its owner in one line, then carry on.

1. Use the team's table and column names when a schema exists. Otherwise use the generic names and list each substitution.
2. Write one query per question, and name the output columns plainly.
3. Filter on the date or partition column first, and do not use SELECT *.
4. Label every benchmark in the query notes as illustrative.
5. Recommend that the data owner reviews any query that scans the full history of a production table before it runs.
6. A question about change needs at least two periods in the output (a series, or this period beside the prior one). A single-rate query, such as Pattern 4 or 9, is run again for the prior window before anyone reads a change.
7. Count a user toward a window only after the whole window has passed for that user.
8. Build the query from CTEs named for what they produce, not nested subqueries.
9. Handle NULLs explicitly (COALESCE, or NULLIF on a denominator) and say in a comment why each one is handled that way.
10. Before any conclusion from a result, state the row count, the date range covered and any data-quality issues (null share, unexpected or duplicate values). If none were checked, say so.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the Stack profile section of the config file if it exists. It names the warehouse and its dialect. Check the conversation for a schema, an earlier query or a metric definition, and reuse them. If the PM describes the table structure or shares a schema, use the actual table and column names. Otherwise use the generic names (events, users, sessions), note where substitution is needed, and state what is missing once. The default dialect is the syntax shown in the patterns (DATE_SUB, DATE_DIFF, COUNTIF, DATE_TRUNC with a date argument), and every pattern in this skill is written in it.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Default date range | last 90 days, daily | Query range when none is given |
| DAU/MAU bands | >0.20 healthy; >0.30 strong; <0.10 weak | Stickiness reading |
| Month-1 retention | above 20% strong for B2C | Retention reading |
| Power user cut | top 10% by sessions | Power user definition |
| Feature adoption | non-core 10-20% breadth in 30 days healthy; core 50%+ within 90 days | Adoption reading |
| Dormancy default | 4 weeks; 8 or more | Dormant definition |
| NPS groups and bands | 9+ promoter; 7-8 passive; >50 excellent, 30-50 good, 0-30 improve | NPS pattern |
| Test confidence | 95% CI | A/B test pattern |

## 4. Depth choice

Default: Quick.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick | About 5 minutes (illustrative) | One query for the pattern asked, with output columns and a dialect note |
| Standard | About 15 minutes (illustrative) | Query, schema assumptions, output description, benchmark note and performance note |
| Full | 30 minutes or more (illustrative) | Standard, plus linked queries (for example DAU/MAU with retention) and the date spine check |

Picking rule: one named pattern from the pattern table in section 6 gets Quick. A question that needs two or more patterns, or a query against a large table, gets Standard. A question that feeds a spend decision or a reported metric gets Full. Recommend the depth from the rule; the PM picks. If the PM picks less than the rule for a reported metric, say what the lower depth leaves out, then proceed.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick: ask Q1 only. Use the defaults for the rest and list them under Gaps.
- Standard: ask Q1, Q2 and Q3.
- Full, or a number that feeds a reported metric: ask all five.

1. Which pattern or question does the query answer? (Required, no default.)
2. What are the table and column names? (Default: the generic names in each pattern, listed as gaps.)
3. Which warehouse dialect do you use? (Default: the syntax shown in the patterns (DATE_SUB, DATE_DIFF, COUNTIF, DATE_TRUNC with a date argument), the default dialect in this skill.)
4. What date range and grain (day, week or month)? (Default: the last 90 days, daily. A single-rate pattern such as Pattern 4 has no grain, so the date range is the only part that applies.)
5. Is the table partitioned on the date column? (Default: assume yes, and flag it in the performance note.)

---

## 6. Method

1. Confirm the question and pick the pattern (Q1). One pattern per question; combine two only at Standard depth or above.
2. Read the file for that pattern (the default dialect syntax is DATE_SUB, DATE_DIFF, COUNTIF, DATE_TRUNC with a date argument). Replace the placeholders with the team's table and column names, and switch syntax if the PM named another dialect (see `adapters/`).
3. Keep the date filter on the partition column, select named columns, and state the date range and grain. A question about change needs at least two periods in the output.
4. Return the query using the template in section 7, with the schema assumptions listing every substitution, and the benchmark, performance note and gaps.

Ten patterns, by file in `references/`:

| Pattern | Use for | File |
|---|---|---|
| 1 DAU/MAU ratio | Engagement quality | `patterns-engagement-retention.md` |
| 2 Retention cohort matrix | Retention by signup cohort | `patterns-engagement-retention.md` |
| 8 Power user identification | Most active users | `patterns-engagement-retention.md` |
| 3 Funnel conversion rates | Step conversion | `patterns-funnel-adoption-growth.md` |
| 4 Feature adoption rate | Share of users using a feature | `patterns-funnel-adoption-growth.md` |
| 5 Growth accounting | New, retained, resurrected and churned users | `patterns-funnel-adoption-growth.md` |
| 6 Likelihood to recommend score | Score calculation | `patterns-score-revenue-experiments.md` |
| 7 Revenue cohort analysis | Revenue by cohort | `patterns-score-revenue-experiments.md` |
| 9 A/B test result query | Inputs for a significance test (never the p-value) | `patterns-score-revenue-experiments.md` |
| 10 ARPU by segment over time | Revenue per user by segment | `patterns-score-revenue-experiments.md` |

For slow queries, partition and index tips, window function dialect notes and the date spine pattern for gap days, read `references/optimisation-and-date-spine.md`.

---

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

The items depend on the depth from section 4. Quick: the query, the output columns and a dialect note. Standard: all six items, which are the query with comments on key lines, schema assumptions, a dialect note, a description of each output column, a benchmark reference, and a performance note. Full: Standard, plus linked queries. Use this template for each query. It is plain markdown and can be pasted into any document tool.

```markdown
# Query: [question in one line]

**Definitions:** [each metric in the output: numerator, denominator and window; the cohort definition; the attribution window and time zone where they apply]

**Pattern:** [number and name from the pattern table in section 6, or custom]

**Dialect:** [dialect used]. Dialect notes: the matching file in `adapters/`.

## Query

```sql
[query, with comments on the key lines]
```

## Schema assumptions

| Table | Columns used | Substitute with |
|---|---|---|

## Output

| Column | Meaning |
|---|---|

[Once a result exists, before any conclusion: row count, date range covered, data-quality issues (null share, unexpected values), or "not checked".]

## Benchmark (illustrative)

[What a healthy value looks like. Labelled illustrative. Replace it with your own history.]

## Performance note

[Partition filter used, expected scan size, sampling option if the table is large.]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [schema item not confirmed]
- [benchmark used as illustrative and not replaced with your own history]
- [each default used from section 5]
```

## 8. Self check

Answer these before you return the query.

1. Does the first filter use the date or partition column?
2. Are the table and column names the team's, or each one listed as a substitution?
3. Does every output column have a plain meaning in the Output table?
4. Is every benchmark labelled illustrative?
5. Did I avoid SELECT * and dialect-only functions outside the dialect note?
6. Does the query use the dialect the PM named, with the matching file in `adapters/` where needed?
7. Does the Definitions line name every metric's definition, and does the query use named CTEs and explicit NULL handling?
8. If I read a result, did I state the row count, date range and data-quality issues before any conclusion?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Filtering on a function of the partition column | A date filter wrapped in a function forces a full scan of the table | Filter on a range of the raw column |
| SELECT * in a production query | A schema change adds a column and breaks the dashboard | Name the columns you use |
| Counting events as users | COUNT(*) on events for DAU counts repeat events, not users | COUNT(DISTINCT user_id) |
| Computing a significance test inside the query | A p-value is hard-coded in SQL and never checked | Output the inputs (Pattern 9) and test them in a statistics tool |
| Undefined active event | DAU counts background pings, so it looks healthy | Agree the active event with the PM first |
| Missing date spine | Days with zero events vanish from the chart | Use the date spine in Part 3 |
| Benchmark quoted without a label | "A ratio above 20% is healthy." with no source | Add "(illustrative)" and replace it with your own history |

## 10. Domain modules

None. The dialect notes for the other warehouses are in the files in `adapters/`.

## 11. What this skill does not do

- Does not run queries against your warehouse or check results on live data.
- Does not design the event schema or tracking.
- Does not choose the metric. The PM decides, with the analyst.
- Does not run the significance test. Pattern 9 gives the inputs.

## 12. Next steps

Offer these as opt-in options after the query:

1. Interpret the output with `data-analysis` (Analytics plugin), or paste the result.
2. Get the full retention method from `cohort-analysis` (Analytics plugin).
3. Get the full funnel method from `funnel-analysis` (Analytics plugin).
4. Test the inputs from Pattern 9 with `ab-test-analysis` (Discovery plugin), or paste the counts.
5. Put the metrics on a dashboard with `product-metrics-dashboard` (Analytics plugin), or paste the metric list.
