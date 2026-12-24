---
description: Use when a whole study's worth of user research needs synthesising before a decision. Returns JTBD themes, segment patterns, satisfaction signals and traceable recommendations.
argument-hint: "<paste transcripts/notes or describe the study>"
---

# /pm-discovery:summarize-research: User Research Synthesis

Transform a corpus of raw user research into structured product insight: JTBD themes, segment patterns, satisfaction signals, and decision-ready recommendations.

## Invocation

```
/pm-discovery:summarize-research [paste 8 interview transcripts from churned users]
/pm-discovery:summarize-research 12 usability tests + 200 recommend score responses: need insights for Q2 planning
/pm-discovery:summarize-research [describe the study and decision you're trying to inform]
```

## Workflow

Apply the **user-research-synthesis** skill (Discovery plugin). Recommend a format by the next step the PM names: Executive summary (default), PRD input, Slide outline or Full synthesis report; the PM picks. Ask at most five questions: what you researched and the decision it informs (both required, no default), then sources, participant counts and participant types. Executive summary asks only the first two. PRD input and Slide outline add sources. Full synthesis report asks all five. Then:

1. Understand the research corpus (sources, participants, decision to inform)
2. Extract raw signals across all sources
3. Identify 3 to 6 JTBD themes, each tied to at least two signals, with frequency, intensity and a count and share behind each label (in an exit-heavy corpus, intensity comes from the open sources only)
4. Surface segment patterns where themes diverge by user type
5. Sort signals into four buckets: celebrate, tolerate, abandon or avoid, ask for (at least 3 data points each, illustrative; fewer go under informational only)
6. Name a confidence level (High, Medium, Low) on every theme and say when the corpus is too thin to decide
7. Produce specific, traceable recommendations
8. Flag research gaps and decision readiness

> Privacy check: ask your privacy owner whether the research records, stores or shares personal data in a new way. This skill does not state the rule.

## Notes

- Different from `/pm-discovery:run-interview`: that handles a single session; this synthesises a whole study
- Handles mixed sources: transcripts, surveys, recommend scores, support tickets, app reviews
- Always asks what decision the research needs to inform: synthesis without a decision target is documentation, not insight
