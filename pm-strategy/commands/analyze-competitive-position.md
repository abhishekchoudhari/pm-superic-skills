---
description: "Use when you need the full competitive picture for a product or market: landscape structure, user sentiment on competitors and ongoing monitoring. Returns a competitive position report with differentiation opportunities and a standing monitoring config."
argument-hint: "<product or market> [known competitors]"
---

# Analyse Competitive Position

You are building a comprehensive competitive picture across three lenses: structural analysis (what competitors do and how they're positioned), perception analysis (what users say about them), and ongoing intelligence (what signals to track going forward). These three together give both the static competitive map and the dynamic monitoring system.

Apply this workflow to the product or market the user names.

---

## Context intake

Ask before loading any skill:
1. What product or company are we doing competitive analysis for?
2. Who are the known competitors? (list up to 5, or "unknown, please identify")
3. What is the primary competitive concern? (new entrant threat / losing deals / pricing pressure / feature gaps / positioning confusion)
4. What decision does this analysis need to support? (roadmap prioritisation / pricing decision / GTM strategy / investor narrative)
5. What markets / geographies are in scope?

Store as **Competitive Brief**.

Default depth for every lens: Quick. Recommend Standard when the result feeds a PRD or roadmap decision. The PM picks and the choice is recorded in one line.

---

## Step 1: Deep competitive analysis

Apply the **competitor-analysis** skill (Strategy plugin).

Run the skill at Quick depth for each of the top 3 competitors (the PM may pick Standard for a PRD or roadmap input). Recommend asking the clarifying questions and sharing a research plan at Standard and Forensic only. Then combine the profiles into: a grouped landscape (Group A direct, Group B adjacent, Group C emerging), a feature matrix from the feature inventory and minimum match sections, pricing and positioning from the revenue model section, and differentiation opportunities from the wedge sections. Label every claim Confirmed, Estimated or Unknown, with source grade and confidence.

---

## Step 2: Sentiment analysis. What do users say?

Apply the **customer-sentiment-analysis** skill (Discovery plugin):

For the top 2 to 3 competitors from Step 1, ask the PM to paste or upload competitor feedback (reviews, community threads, social posts), or use public search where available, and label each source. Run the skill at Quick depth:
- Segment by the job the writer is trying to do, not by demographics
- Every theme carries a count; themes need at least 3 items
- Identify top praise themes (table stakes) and top pain themes (differentiation opportunities), ranked by count share times severity
- Keep quotes short and free of names

> Privacy check: ask your privacy owner whether the feedback may be used for this purpose and whether quotes can be shared outside the team.

This reverses the typical analysis: instead of "what do we do better", ask "what do users wish competitors did better."

Output: per competitor, a segment table with scores, the top three pain themes, the main praise themes and one short quote each.

---

## Step 3: Ongoing competitive intelligence setup

Apply the **competitor-intelligence-brief** skill (Strategy plugin).

Using competitors identified in Step 1:
- Set up standing CI config (which competitors to track, which signal categories: product / pricing / GTM / hiring / funding / sentiment)
- Run a first pass of the CI brief in quick-scan format
- Identify the 3 signals that would most change your strategy if they shifted

Output: CI brief + standing monitoring config for future runs. Future runs with `/pm-strategy:write-competitor-brief` will use this config.

---

## Competitive position report

```
COMPETITIVE POSITION: [Product] | Date: [date]
──────────────────────────────────────────────
LANDSCAPE
  Group A (direct): [competitors]
  Group B (adjacent): [competitors]
  Biggest threat: [competitor], why: [reason]

FEATURE GAPS
  We're behind on: [features]
  Table stakes we're missing: [features]
  Our advantages: [features]

DIFFERENTIATION OPPORTUNITIES
  1. [gap in competitive landscape we can own]
  2. [gap in competitive landscape we can own]
  3. [gap in competitive landscape we can own]

USER SENTIMENT (top competitor)
  Users love: [themes]
  Users hate: [themes] ← your opportunity
  Key quote: "[quote]"

STRATEGIC RECOMMENDATIONS
  1. [action based on competitive gap]
  2. [action based on sentiment pain]
  3. [monitoring trigger: if [competitor] does X, we should respond with Y]

CI MONITORING
  Tracking: [N] competitors | Signals: [categories]
  Next refresh: run /pm-strategy:write-competitor-brief

GAPS AND UNKNOWNS
  [each default used, each unknown figure, each source not checked]
```

If that plugin is not installed: `/plugin install pm-discovery@pm-superic-skills`, or paste what you have.
