---
description: "Use when users are leaving a flow such as onboarding, activation, checkout or upgrade and you need to know where. Returns the funnel table, segment gaps, time-in-funnel findings and a scored fix list."
argument-hint: "<funnel name, step counts or raw events>"
---

# Analyse Funnel

You are invoking the **funnel-analysis** skill (Analytics plugin).

## Step 1: Load the funnel analysis framework
Apply the **funnel-analysis** skill (Analytics plugin).

## Step 2: Gather context
Ask one batch, at most five, each with a default: (1) which funnel this is and what decision the result informs (required, no default); (2) the steps and the event name for each (default: the stages of the matching funnel type, mapped to your events); (3) date range and segments (default: last 30 days, split by device type and acquisition channel); (4) expected conversion at each step (default: illustrative medians, replace with your own), and the conversion window (default: 7 days from entry, counting only users whose window has passed); (5) whether tracking is complete for those events (default: assume complete, list any gap).

Default depth: Quick (funnel type, drop-off, fix list). Standard adds segments, time-in-funnel and skip patterns. Full adds instrumentation requirements and the SQL template. Recommend a depth once you have the data; the PM picks and the choice is recorded in one line. Quick asks the funnel and decision question only.

## Step 3: Run the analysis
Following the funnel-analysis skill:
1. Identify the funnel type (acquisition, activation, purchase, feature adoption or re-engagement) and map all steps
2. Compute absolute drop-off (users lost) and relative drop-off (% who left) per step
3. Size each step by absolute users lost and by relative drop, then rank fixes in the scored table below (score, then expected lift, then absolute drop)
4. Segment analysis: split by device type and acquisition channel at minimum, and flag any segment converting at 2x the overall average (illustrative), and check its mix and size before calling it behaviour. Report the gap between best and weakest segment as a separate line.
5. Time-in-funnel: median time between each pair of steps, split by users who completed the next step and users who left. Read bands as illustrative: under 2 minutes normal, 2 to 10 minutes investigate, over 10 minutes abandoned and resumed or needs outside action. Long time where most users convert is not friction; long time where most users leave is.
6. Skip pattern check: identify users who bypassed steps and whether they convert better/worse

## Step 4: Deliver the output
Produce a **Funnel Analysis Report** containing:
- Funnel table with step names, users entering, users completing, absolute drop-off, relative drop-off %
- Top 3 drop-off findings with evidence
- Segmentation findings: which segments over/under-perform vs baseline
- Time-in-funnel insights
- Scored fix prioritisation table: drop-off volume (1 to 3) plus business impact (1 to 3) plus ease of fix (1 to 3), maximum 9; P0 is 8 to 9, P1 6 to 7, P2 4 to 5, P3 3 or below (illustrative cut-offs). Within a band, rank by score, then expected lift (same target method for every fix), then absolute drop. Top 3 recommended fixes.
- SQL template for the identified funnel pattern, in the PM's dialect (Full depth only)
- Gaps and unknowns (missing events, unconfirmed steps, each benchmark not replaced with your own figure)
