---
description: "Use when a metric has moved, or you have data and do not yet know what is driving it. Returns the analysis type, key findings, business impact and the actions to take."
argument-hint: "<data file, log, CSV, or description of what you're trying to understand>"
---

# /pm-analytics:analyze-data: PM Data Analysis

Give me any data and any question. I'll figure out what analysis is needed, parse the data before making claims about it, find patterns you didn't ask for, and tell you what to do about it.

## Invocation

```
/pm-analytics:analyze-data [upload any CSV, log file, or data export]
/pm-analytics:analyze-data Why did our D30 retention drop from 62% to 48% last month?
/pm-analytics:analyze-data [upload error logs] RCA on the credit bureau hard pull failures
/pm-analytics:analyze-data Our checkout funnel conversion dropped 8 points: find where
/pm-analytics:analyze-data [upload event data] Which users are churning and why?
```

## Workflow

### Step 1: Understand the Data Before Claiming Anything

Before running any analysis framework, read and classify the data:

- What format is it? (structured rows, log lines, aggregated metrics, event stream, error output)
- What does each row represent? (a user, an event, an error, a transaction, an aggregate)
- What is the time range and volume?
- Are there data quality issues? (nulls, truncation, duplicate rows, ID format inconsistencies)
- What is the data NOT telling us? (flag gaps that would change conclusions)

State this classification explicitly before proceeding. Do not assume a data format from the file extension alone.

Ask one batch, at most five, each with a default: (1) what decision this analysis informs (required, no default); (2) which data and date range (default: last 90 days of the table provided); (3) the activation or outcome event (default: the first meaningful action); (4) anything changed in the period; (5) the segment that matters most. Exploratory (mode 7) asks (1) only; the six specific modes (1 error or incident RCA, 2 cohort and retention, 3 funnel, 4 trend and anomaly, 5 user segmentation, 6 A/B test evaluation) ask (1) to (3); a hard-to-reverse decision asks all five.

### Step 2: Classify the Analysis Type

Route to the right framework based on the data and the question:

| Signal in data or question | Analysis mode |
|---------------------------|---------------|
| User IDs + timestamps + events over time | Cohort and retention |
| Error logs, failure counts, repeated failures per entity | Error or incident RCA |
| Steps in a sequential flow with drop-off between steps | Funnel |
| A metric moving up or down with no clear cause | Trend and anomaly |
| Users or events with no prior segmentation | User segmentation |
| Control group + variant group + outcome metric | A/B test evaluation |
| Raw data with no specific question | Exploratory |

Default mode: Exploratory when no specific question is named.

If the data could route to more than one mode, state the ambiguity, recommend the most useful one, and note what a second analysis would add. The PM picks; record the choice in one line.

### Step 3: Apply the Right Analysis Mode

Apply the `data-analysis` skill (Analytics plugin). A question about change compares at least two periods, and a metric is read only after its full window has passed for the last user counted.

**Cohort / retention analysis:**
- Define the cohort (signup period, first event, acquisition channel)
- Define the retention event (meaningful action, not just login)
- Build the retention table by period (D7, D30, D90, or weekly/monthly)
- Identify the best and worst cohorts, explain the gap
- Flag seasonal effects masquerading as trends

**Error RCA:**
- Parse entities (user IDs, request IDs, services) from log lines
- Classify by failure frequency: chronic (10 or more errors over 48 hours or more, stuck in a retry loop) vs. transient (3 to 9 errors, resolved) vs. single-event (illustrative thresholds; replace with your own)
- Analyse retry cadence: is the system retrying aggressively without backoff?
- Identify volume spikes and determine whether they are new failures or existing ones retrying faster
- Separate "resolved" from "abandoned": silence and success look identical in error logs
- Estimate business impact: how many users are blocked from a key flow?

**Funnel analysis:**
- Map each step explicitly with its event name and user count
- Calculate step-by-step conversion and cumulative conversion from top
- Size each step by absolute user loss and by relative drop, and rank fixes by score, expected lift, then absolute drop
- Segment the funnel by user type, channel, or device to isolate where the drop is concentrated
- Distinguish between users who abandoned vs. users who took an alternative path
- Run inline for one ordered funnel of up to six steps with one decision. Hand off to the `funnel-analysis` skill (Analytics plugin) when the question needs time to complete a step, several funnels, or a fix ranking (illustrative; the PM decides and records the choice)

**Trend and anomaly investigation:**
- Plot the metric daily for 30 to 90 days, because aggregates hide the date a trend changed
- Identify the inflection point: when exactly did the metric change?
- Check whether the change is in volume, rate, or both
- Cross-reference with product changes, campaigns, or external events near the inflection point
- Decompose: is the trend driven by one segment or broad-based?

**User / event segmentation:**
- Classify users or events into behavioural groups based on frequency, recency, and magnitude
- Label each segment by what distinguishes it, not just a number (e.g., "high-frequency short-session" not "Cluster 2")
- Size each segment and calculate its share of total volume
- Identify which segments are growing and which are shrinking over the window

**A/B test analysis:**
- Validate test setup before reading results: sufficient sample size, full business cycle run, no sample ratio mismatch
- Calculate p-value, confidence interval, and relative lift
- Check guardrail metrics: a winning primary metric with degraded guardrails is not a true win
- Follow the `ab-test-analysis` skill (Discovery plugin) for full methodology. Recommend: Ship / Extend / Deprioritise / Drop / Investigate / Revert, with explicit reasoning

**Exploratory analysis:**
- Summarise the data: row count, date range, unique entities, key dimensions
- Surface the three most actionable patterns without being prompted. Score each candidate one point each for share of users or volume affected (at least 5%, illustrative), gap against the prior period or segment baseline (at least 2x, illustrative) and whether a decision can act on it. Rank by score, then expected lift, then absolute size of the gap, and state the ranking rule in the output.
- Flag anomalies and outliers immediately
- Propose 2 to 3 follow-up questions the data is capable of answering

### Step 4: Generate the Report

```
## Data Analysis: [Description]

**Date**: [today]
**Decision this informs**: [decision]
**Problem statement**: [the specific data question]
**Mode**: [number and name], because [one line]
**Data**: [source, row count, date range, key dimensions]

### Data Quality Assessment
[What the data is, what it is not, any gaps that matter]

### Key Findings
1. **[Finding]**: [specific number or pattern]
2. **[Finding]**: [specific number or pattern]
3. **[Finding]**: [specific number or pattern, including one the user did not ask for]

### [Mode-specific section]
[Retention table / Error cohort table / Funnel table / Trend breakdown / Segment table / Test results]

### Business Impact
[Connect findings to a decision, a user flow, or a revenue/cost implication. Quantify where possible.]

### Recommendations
1. [Immediate action: specific, ownable, measurable within 30 days]. Owner: [name]. Measure: [metric and check date]
2. [Systemic fix: what changes to prevent recurrence]
3. [Monitoring: what alert or metric to add]

### Follow-Up Queries
[SQL queries to go deeper, specific to the analysis findings]

### Gaps and unknowns
[What this analysis cannot answer and what data would fill the gap; each default used; each benchmark still illustrative]
```

### Step 5: Offer Next Steps

- "Want me to **segment this further** (I can cut by [dimension] which may explain the pattern)."
- "Should I **write the SQL** to pull this from your warehouse on a recurring basis?"
- "Want me to **design an experiment** to test the fix?"
- "Should I **run the RCA on a specific sub-segment** of these users?"

## Notes

- Parse the data before naming the analysis type. An error log is not a cohort dataset even if it has user IDs and timestamps.
- Numbers anchor every finding. "Users are failing" is not a finding. "11 users have been stuck for 10 to 27 days, generating 89% of error volume" is.
- Always look for one pattern the user did not ask for. The most useful finding is usually the one that reframes the question.
- Silence and success look identical in most logs: flag when you cannot distinguish resolution from abandonment.
- If the data has an ID format anomaly (e.g., two different ID schemes for the same entity type), investigate before drawing conclusions. Mixed ID formats often indicate merged systems, test accounts, or a data pipeline issue.
- Recommendations must be specific enough to assign to a person. "Fix the retry logic" is not a recommendation. "Implement exponential backoff with a circuit breaker after 5 consecutive failures" is.

> Privacy check: ask your privacy owner whether this analysis uses personal data in a new way, before you share user-level rows. This skill does not state the rule.

If that plugin is not installed: `/plugin install pm-discovery@pm-superic-skills`, or paste what you have.
