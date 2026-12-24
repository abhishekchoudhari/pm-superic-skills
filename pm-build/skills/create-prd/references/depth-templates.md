# Create PRD: Low and Medium depth templates

Use the Low template for a 1 to 5 day initiative and the Medium template for a 1 to 6 week initiative. Each has the header block, the sections for that depth and the gaps list. Phasing, value propositions and market segments are skipped, and there is no Release section.

## Depth rules

Low effort PRD rules:
- Sections: Overview (3 sentences), User Stories with acceptance criteria, Edge Cases, Success Metrics (1 to 2 primary only; for a new flow, a primary metric may have its baseline marked "set during the first two weeks"), Out of Scope
- Skip entirely: phasing, value proposition, market segments, detailed open questions
- Guardrail metrics: skip, with one exception. If the feature moves money or extends credit, add one guardrail metric that watches the main risk (for example a loss rate, a refund rate or a complaint rate), name the risk beside it, and put the regulation check under Edge cases

Medium effort PRD rules:
- Sections: Overview, Problem and evidence (brief, with one sentence on why now and one on prior attempts inside this section; there is no separate Why now section at Medium), User Stories with acceptance criteria, Edge Cases, Rules and states (optional: recommended when the feature has states or eligibility rules), Success Metrics (2 to 3, no guardrails unless a specific risk warrants it; if one is added, name the risk next to it), Out of Scope
- Skip entirely: phasing (unless 2 or more distinct phases exist), value proposition, market segments

At any depth, Open Questions and Stakeholder Q&A are added only after a walkthrough has happened. They are not part of a first draft.

## Templates

Low effort template (use this instead of the full template in SKILL.md section 7; it has the header block, the five Low sections, and the gaps list):

```markdown
| **Product overview** |  |
| --- | --- |
| Target date | [date or TBD] |
| Document status | [DRAFT / REVIEW / FINAL] |
| Team members | [roles; the PM adds names] |
| **Quick links** |  |
| Design link | [link or TBD] |
| Work tracker | [link or TBD] |
| Demo link | TBD |

## Overview
[Three sentences: the problem and how we know it, why it cannot wait, what we are building]

## User stories
As a [user], I want [action], so that [benefit].
Acceptance: [testable condition]

## Edge cases
[Case] | Handling: [what happens]

[Money-moving or credit feature: add the Regulation check call-out from the full template here]

## Success metrics
| Metric | Current | Target | Measurement |
|---|---|---|---|
[Money-moving or credit feature: add one guardrail row and name the risk it watches]

## Out of scope
[Each item and the phase it moves to]

## Gaps and unknowns
- [each default not replaced with a team figure]
- [each missing input and the default used]
- [each PM choice that differs from the recommendation, with its owner]
```

Medium effort template (use this instead of the full template in SKILL.md section 7; it has the header block, the six Medium sections, the optional Rules and states table, and the gaps list. Phasing, value propositions and market segments are skipped, and there is no Release section):

```markdown
| **Product overview** |  |
| --- | --- |
| Target date | [date or TBD] |
| Document status | [DRAFT / REVIEW / FINAL] |
| Team members | [roles; the PM adds names] |
| **Quick links** |  |
| Design link | [link or TBD] |
| Work tracker | [link or TBD] |
| Demo link | TBD |

## Overview
[Two to three sentences: the problem, why it matters now, what we are building]

## Problem and evidence
[The problem in plain words. Quantitative and qualitative evidence, each with its source. One sentence on why now. One sentence on prior attempts: what was tried before and what happened, or "none known".]

## User stories
As a [user], I want [action], so that [benefit].
Acceptance: [testable condition]

## Edge cases
[Case] | Handling: [what happens]
Rollback: [how the change is switched off]

> Regulation check: ask your compliance owner whether this change needs approval or notification in each market where it will be live. This skill does not state the rule.

## Rules and states (optional: recommended when the feature has states or eligibility rules)
| State | Rule | Outcome | Fallback | Fixed or configurable |
|---|---|---|---|---|

## Success metrics
| Metric | Current | Target | Measurement |
|---|---|---|---|

[Two or three metrics. Add a guardrail only for a named risk, and name the risk beside it.]

## Out of scope
[Each item. Name the future phase it moves to, if one is planned. Do not add a Release section.]

## Gaps and unknowns
- [each default not replaced with a team figure]
- [each missing input and the default used]
- [each PM choice that differs from the recommendation, with its owner]
```
