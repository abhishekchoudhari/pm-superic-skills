---
description: Use for a recurring sweep of competitor moves (weekly, monthly or ad hoc). Returns a competitive intelligence brief with strategic implications (quick scan by default; full brief, slide outline or team chat summary on request).
argument-hint: "<competitors to track> [weekly|monthly|ad-hoc]"
---

# /write-competitor-brief: Competitive Intelligence Brief

Produce a recurring CI brief that tracks competitor movement across product, pricing, GTM, hiring, and funding, and translates signals into strategic implications.

## Invocation

```
/write-competitor-brief CompetitorA, CompetitorB, CompetitorC (monthly)
/write-competitor-brief CompetitorA just launched embedded finance: what does it mean for us?
/write-competitor-brief weekly sweep: same competitors as last time
```

## Workflow

Apply the **competitor-intelligence-brief** skill (Strategy plugin) to:

1. Gather or recall the stored configuration (competitors, cadence, signal focus, audience). Ask at most five questions, skipping any the configuration answers: competitors to track (required, no default), product context, cadence (default monthly), priority signals (default all), audience (default internal team). Quick scan and team chat summary ask the first only.
2. Recommend a format: Quick scan (default: period snapshot, product moves, pricing changes, strategic implications), team chat summary, slide outline, or full brief (all nine sections). A monthly brief for leadership suggests the full brief. The PM picks.
3. Produce the brief in that format. Sections with no signals say "No material changes this period". Label every claim fact or inference.

If web search is not available, ask the PM to paste competitor pricing pages, release notes or job listings, label them Reported, and record in the brief that search was not used.

## Notes

- Different from `/pm-launch:create-battlecard`: that's a one-time deep-dive on one competitor for sales; this is a recurring radar sweep across multiple competitors
- Stores configuration between uses: don't re-ask standing parameters on subsequent runs
- Strategic implications (Section 8) are the highest-value output: always produce them

If that plugin is not installed: `/plugin install pm-launch@pm-superic-skills`, or paste what you have.
