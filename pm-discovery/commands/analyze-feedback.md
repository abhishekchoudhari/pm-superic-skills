---
description: Use when you have a large pile of user feedback (reviews, surveys, support tickets, recommend score responses) to make sense of. Returns a sentiment breakdown, ranked themes, segment patterns and actionable insights.
argument-hint: "<feedback data as CSV, text, or file>"
---

# /pm-discovery:analyze-feedback: User Feedback Analysis

Work through a large body of user feedback (reviews, surveys, support tickets, recommend score responses) and return sentiment, ranked themes and patterns by segment.

## Invocation

```
/pm-discovery:analyze-feedback [upload a CSV of likelihood to recommend responses]
/pm-discovery:analyze-feedback [paste app store reviews or survey responses]
/pm-discovery:analyze-feedback [upload support ticket export]
```

## Workflow

### Step 1: Take in the feedback

Any of these will do:
- A CSV or spreadsheet holding the feedback text, with optional extras such as date, segment or rating
- Pasted text (reviews, survey answers, team chat messages)
- Documents or exports from feedback tools

Ask one batch of at most five questions, each with a default: (1) the product or feature the feedback concerns, and the decision it feeds (required, no default); (2) where the feedback sits and about how many items there are; (3) the period and sources (default: all of it, period unknown, flagged); (4) whether segments already exist or should be found by job to be done (default: find them by job); (5) whether the data includes a rating or a likelihood to recommend question.

Depth: Quick by default (a segment table with scores and the top three issues). Under 50 items, run Quick with no menu. For 50 to 500 items, or a roadmap decision, recommend Standard. For more than 500 items, or several sources, recommend Deep. Quick asks question (1) only.

### Step 2: Analyse

Apply the **customer-sentiment-analysis** skill (Discovery plugin):

- **Sentiment**: label each item positive, neutral or negative
- **Themes**: find the recurring topics and cluster related items
- **Frequency**: count how often each theme comes up
- **Segments**: group by the job the writer is trying to do and the context. Use tier, plan or geography only if the PM asks
- **Trend**: where dates exist, look for sentiment shifts over time

### Step 3: Write the report

```
## Feedback Analysis Report

**Date**: [today]
**Items analysed**: [count]
**Source**: [recommend score survey / app reviews / support tickets / etc.]
**Period**: [date range, if known]

### Overall Sentiment
- Positive: [X%] | Neutral: [Y%] | Negative: [Z%]
- Sentiment score: [(positive minus negative) / items]. Firm at 30 or more items, directional at 10 to 29, description only below 10 (illustrative)
- Trend: [improving / stable / declining]

### Top Themes
| # | Theme | Items | Severity (1 to 3) | Priority (share x severity) | Tier (Fix first / Fix next / Watch) |
|---|---|---|---|---|---|

### Theme Deep-Dive

#### Theme 1: [Name], [X] mentions, [sentiment]
- **What users say**: [summary, with representative quotes]
- **Root cause**: [what drives this feedback]
- **Impact**: [effect on retention, satisfaction or revenue]
- **Recommendation**: [what to do]

[Repeat for the leading themes. A theme needs at least 3 items. Write the pain behind each request.]

### Segment Analysis
| Segment | Volume | Score (firm or directional) | Band (Healthy / Mixed / At risk) | Top Theme | Key Difference |
|---------|--------|---|---|-----------|---------------|

### Notable Quotes (short, names and personal details removed)
> "[quote]", [segment, sentiment]

### Trends Over Time
[With dates: data ready to chart showing sentiment shifts]

### Actionable Insights
1. [Insight and the action it points to]
2. ...

### Gaps and unknowns
[What the feedback cannot tell you, and the research that would]
Unassigned items: [n, share]. Dropped items: [n, reason].
```

Save as markdown. When the input was structured data (CSV), also save the enriched data with sentiment scores as a CSV.

### Step 4: Suggest what comes next

- "Shall I **build user personas** from these patterns?"
- "Should I **triage the leading themes as feature requests**?"
- "Would an **interview script** help dig into one theme?"

## Notes

- Sentiment coding is approximate, so flag hard cases such as sarcasm, mixed feeling and non-English text
- Look for the need behind a request, not only the topic on the surface
- A segment with fewer than 10 items is described only. With 10 to 29 items its score is labelled directional
- Report a likelihood to recommend score for a segment only when at least 30 of its items state an intent: share who would recommend minus share who would not. Otherwise leave it out and list it as a gap.
- When the input is structured, return the enriched CSV so the user can work with it in their own tools

> Privacy check: ask your privacy owner whether the feedback may be used for this purpose, and whether quotes can be shared outside the team.
