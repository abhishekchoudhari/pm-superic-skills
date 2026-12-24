---
description: Create a comprehensive Product Requirements Document from a feature idea, problem statement, or brain dump. Iterative, sized to your initiative, publishable to your document tool.
argument-hint: "<feature idea, problem statement, or brain dump>"
---

# /pm-build:create-prd: Product Requirements Document

Create a structured PRD that aligns stakeholders and guides development. Works from anything: a vague idea, a data insight, a chat thread, or a detailed brief. Iterative by design: share what you know and refine as you learn more.

## Invocation

```
/pm-build:create-prd SSO support for enterprise customers
/pm-build:create-prd Users are dropping off during onboarding: step 3 has a 60% drop
/pm-build:create-prd [upload a brief, research doc, strategy deck, or design file link]
```

## Workflow

Apply the **create-prd** skill (Build plugin). The skill runs in three phases:

1. **Setup**: checks document tool connectivity, asks the effort sizing question (see below), gathers inputs through a guided brain dump and a question bank scoped to actual gaps, shows a section-strength table before drafting (Medium and High only; Low drafts straight away)
2. **Write**: applies the 10-section PRD template calibrated by effort level. Header metadata block always included. Open Questions and Stakeholder Q&A only populated post-walkthrough
3. **Review and publish**: rates the draft, presents for explicit confirmation, then publishes to your document tool only after your explicit yes (or saves a markdown file named PRD-[product-name].md if no document tool is connected)

## Effort sizing: the first question the skill asks

| Effort | Dev time | What you get |
|---|---|---|
| **Low** (Quick) | 1 to 5 days | One-page PRD: overview, user stories, edge cases, 1 to 2 metrics, out of scope |
| **Medium** (Standard) | 1 to 6 weeks | Two to four page PRD: problem and evidence, user stories, edge cases, 2 to 3 metrics, out of scope |
| **High** (Deep) | A quarter or more | Full PRD: all sections, full metric hierarchy, experiment design where A/B testing applies, phasing only if there are 2 or more distinct phases |

The answer drives section selection, depth, and metric count throughout. See the SKILL for the per-level section rules.

Default: Low, if you do not say.

## After the PRD is delivered

The skill offers these opt-in next steps. Picking one routes to the matching skill with the PRD already in context. No re-paste needed.

| Offer | Skill |
|---|---|
| "Stress-test this PRD with an adaptive review (score-based or CEO mode)" | `review-prd` skill (Build plugin) |
| "Review the draft with the team in a walkthrough" | `prd-walkthrough-notes` skill (Build plugin) |
| "Break this into epics and user stories" | `prd-to-epics` skill (Build plugin) |
| "Write a designer brief" | `design-brief` skill (Build plugin) |
| "Generate the test plan" | `test-scenarios` skill (Build plugin) |
| "Run a pre-mortem on the highest-risk failure modes" | `pre-mortem` skill (Launch plugin) |
| "Draft a stakeholder update to socialise this" | `executive-stakeholder-update` skill (Operations plugin) |

If a plugin named in the table is not installed, run `/plugin install pm-build@pm-superic-skills`, `/plugin install pm-operations@pm-superic-skills` or `/plugin install pm-launch@pm-superic-skills`, or paste what you have.

## Notes

- A tight PRD is better than an expansive vague one: be opinionated about scope
- Phasing appears only when there are two or more distinct phases
- Non-goals prevent scope creep: they get the same weight as goals
- Flag assumptions explicitly rather than presenting them as facts
- The iterative process means a weak first draft is fine: keep refining
- Publishing is explicit: the skill asks for your confirmation and never publishes without it
