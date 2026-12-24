---
description: "Use when you need to know whether users keep coming back over time, or how cohorts differ by signup period, channel or feature. Returns retention curves, cohort comparison and recommendations."
argument-hint: "<data file or description of what to analyse>"
---

# /pm-analytics:analyze-cohorts: Cohort Analysis

Compare groups of users by when they started and see how many stay active. Share your data or describe the question, and you get retention tables, curve shapes, segment gaps and next actions.

## Invocation

```
/pm-analytics:analyze-cohorts [upload a CSV of user activity data]
/pm-analytics:analyze-cohorts Monthly retention for users who signed up in Jan-Jun, grouped by acquisition channel
/pm-analytics:analyze-cohorts Help me set up a cohort analysis for our onboarding redesign
```

## Workflow

### Step 1: Choose the path

- **You have data**: a CSV or sheet at user level (columns such as user_id, event_type, signup_date and activity_date).
- **You have no data yet**: describe the question and receive the SQL, a spreadsheet layout and the metric definitions to collect it.

### Step 2: Set the cohorts

Ask one batch of at most five questions, each with a default: (1) the product or feature and the decision the result informs (required, no default); (2) the activation event and the retention event (default: the core value action, never a bare login); (3) cohort type and date range (default: monthly cohorts by start date, last six months); (4) segments you can cut by (default: acquisition channel and platform); (5) your own past retention (default: none, so benchmarks stay illustrative). The default depth is Quick: a retention table and the curve shape. Standard fits a why-and-where question. Full fits a decision that is hard to reverse. Quick asks question (1) only; Standard asks (1) to (3). The PM chooses the depth.

### Step 3: Analyse

Use the `cohort-analysis` skill (Analytics):

**With data:**
- Build the cohort tables, by short script if code can run and by spreadsheet formulas if not
- Work out retention per cohort per period
- Draw the retention curves
- Look for improving or declining cohorts, seasonal swings and outliers
- Cut by segment before concluding, because a blended curve hides the cell that explains the gap

**With a description only:**
- Lay out the cohort framework
- Write the SQL that extracts the data
- Provide a spreadsheet template
- Define the metrics and how to chart them

### Step 4: Write the report

```
## Cohort Analysis: [Description]

**Date**: [today]
**Cohort rule**: [e.g., month of signup]
**Retention event**: [e.g., completed a project]
**Granularity**: [weekly/monthly]

### Retention Table
| Cohort | Size | W1 | W2 | W3 | ... | W12 |
|--------|------|----|----|----|-----|-----|

### Retention Curve Shape
[L-shaped / fast-decay / gradual decay / cliff at a tenure / rising in recent cohorts, and what it means for this product]

### Key Findings
1. **[Finding]**: [the numbers behind it]
2. ...

### Cohort Comparison
- **Best-performing cohort**: [which, why]
- **Worst-performing cohort**: [which, why]
- **Trend**: [improving/declining/stable over time]

### Segmentation Findings
[2 to 3 segments with the largest retention difference]

### Retention Benchmarks (illustrative, replace with your own history)
| Period | Your Rate | Benchmark (illustrative) | Gap |
|--------|----------|-------------------|-----|

### Recommendations
1. [A change or an investigation that follows from the findings]
2. ...

### Follow-Up Queries
[SQL for the next round of questions]

### Gaps and unknowns
[each default used, each benchmark not yet replaced with your own figure]
```

When data was supplied, save the result as a markdown report and as a CSV or spreadsheet.

### Step 5: Next steps

- Split the result by one more dimension.
- Set alerts on the retention levels that matter.
- Design experiments aimed at the weakest cohort.

## Notes

- Everything rests on the retention event. Choose a meaningful action, not "logged in".
- The first cohorts often differ because early adopters behave differently. Say so when you compare against them.
- If a script produced the numbers, keep it so the PM can re-run it on new data.
- A calendar effect can look like a trend. Flag any cohort gap that might be seasonal.
- If the activation or retention event changed between cohorts, mark the cohorts on either side of the change as not comparable.
