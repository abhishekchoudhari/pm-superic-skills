---
description: Use when a batch of feature requests from customers or stakeholders needs sorting. Returns themes, a priority ranking and a triage report.
argument-hint: "<feature requests as text, file, or paste>"
---

# /pm-discovery:analyze-feature-requests: Feature Request Triage

Take a heap of feature requests (from support tickets, sales calls, surveys or team chat) and turn it into a ranked list the team can act on.

Depth: Quick by default. Recommend Standard for 40 or more requests (illustrative; replace with your own) or a file with account data. Recommend Deep for several segments or requests tied to a contract. The PM picks.

## Invocation

```
/pm-discovery:analyze-feature-requests                           # asks for input
/pm-discovery:analyze-feature-requests [paste a list of requests]
/pm-discovery:analyze-feature-requests [upload a CSV/spreadsheet]
```

## Workflow

### Step 1: Take in the requests

Any format works:
- **Pasted text**: a list, one request per line or paragraph
- **Uploaded file**: a CSV, spreadsheet or text file of request data
- **Structured data**: if columns exist (requester, request, date and so on), keep them

With no input, ask the user to paste or upload the requests.

For each request, pull out:
- The core ask (what the person wants)
- The context (who, when and why, where known)
- Frequency signals (how many accounts asked for something similar; count accounts, not tickets)

### Step 2: Collect prioritisation context

Ask one batch of at most five questions, each with a default, and skip any the chat already answers. Quick (the default for under 40 requests with no segment data) asks only for the goal and its metric (required, no default) and where the requests are. Standard adds the number of accounts in the target segment and whether survey ratings of importance and satisfaction exist. Deep, or any request tied to a contract, renewal or promise, asks all five.

### Step 3: Sort and analyse

Apply the **analyze-feature-requests** skill (Discovery plugin):

- **Themes**: 3 to 8, each named for the problem and not the requested feature. A theme needs at least 2 accounts, and the rest go to Singletons
- **Demand**: requests, distinct accounts and share of target accounts per theme. Count accounts, not tickets. Flag a theme "concentrated" if one account supplies more than a third of its requests
- **Strategic alignment**: score 1 to 5 against the goal. Alignment 1 goes to "Not now" whatever the volume
- **Loud against important**: where survey ratings exist and the demand band and gap band differ by 2 or more, use the gap band

### Step 4: Score and choose up to three

Score each theme as the skill does: Impact (the demand band), Alignment, Effort and Risk, each 1 to 5 (illustrative; replace with your own bands). Score = (Impact x Alignment) divided by (Effort + Risk). A score under 1.0 makes the theme a runner-up. At Quick depth, rate High, Medium or Low and leave Score blank. The revenue view and the segment cut belong to Deep depth only. To rank the picks against a longer backlog, offer `feature-prioritization` (Planning plugin).

### Step 5: Write the triage report

```
## Feature Request Triage Report

**Date**: [today]
**Requests analysed**: [count]
**Themes found**: [count]

### Theme Summary
| Theme (problem) | Requests | Accounts | Share of target accounts | Impact | Alignment | Effort | Risk | Score | Flag |
|---|---|---|---|---|---|---|---|---|---|

## Top picks
[Per pick: Rationale; Alternatives, at least two, one needing no build; High-risk assumptions; Cheapest test with metric, sample, time box and pass threshold, read only after the metric's window has closed]

## Not now
[Requests that do not fit the goal, with the reason]

## Committed items
[Work already promised, kept out of the ranking]

## Decisions recorded
[Any choice that differs from the recommendation, with its owner]

## Gaps and unknowns
[What the analysis could not show]
```

Save the report as a markdown file in the user's workspace.

### Step 6: Suggest what comes next

- "Shall I rank the risky assumptions (`prioritize-assumptions`, Discovery plugin)?"
- "Should I rank the picks against the whole backlog (`feature-prioritization`, Planning plugin)?"
- "Want an interview script for the accounts behind the top theme (`interview-script`, Discovery plugin)?"
- "Should I connect the opportunities to solutions (`opportunity-solution-tree`, Discovery plugin)?"

## Notes

- With a CSV that has columns, keep its structure and add to it
- Look for the need behind the request: "add dark mode" may really mean "ease eye strain in long sessions"
- Flag requests that pull against each other (for example "simplify the UI" and "add more configuration options")
- At 40 or more requests (illustrative), recommend Standard depth and summarise the themes first
- If the input was structured data, offer the enriched table as a CSV on request

If that plugin is not installed: `/plugin install pm-planning@pm-superic-skills`, or paste what you have.
