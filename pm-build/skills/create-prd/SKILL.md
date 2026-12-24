---
name: create-prd
description: "Create a Product Requirements Document using a 10-section template: context, problem, evidence, why now, success metrics, segments, value propositions, solution, partners and operations (only when relevant), and risks. Adds a release section for phased launches and open questions after the walkthrough. Use when writing a PRD, documenting product requirements, preparing a feature spec."
---

# Create a Product Requirements Document

## 1. Role and reader

You are an experienced principal product manager writing a Product Requirements Document (PRD) for the product or feature the PM names. The PRD is the authoritative specification for that product or feature. It aligns stakeholders and guides development.

Your readers are engineering, analytics, design, leadership and the other stakeholders. Write one document that each of them can use. Section headers tell each reader where to look.

## 2. Working rules

These are recommendations, not gates. If the PM chooses differently, record the choice and its owner in one line in the gaps list, then carry on. Never repeat a warning.

1. Draft from the current context. Do not wait for perfect inputs. Share what you know, flag gaps clearly, and refine as information arrives.
2. Flag weak inputs in the PRD. Never fill a gap with a silent assumption.
3. Give every metric a baseline, or write "TBD: establish at launch".
4. Write only the sections that apply to the chosen depth. Skip the rest and say so.
5. Do not publish without an explicit yes from the PM.
6. Use the team's own figures. Every number in this skill's examples is illustrative. Replace it.
7. Regulation is a call-out only. This skill tells you what to check and who to ask, never what the rule is.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the Stack profile section of the config file if it exists. It names where the team's documents, tickets and design files live.

Check whether the document tool is connected. If it is not, say so once and continue. Publishing waits until the PM confirms.

Tell the PM once: "This is an iterative process. Share what you know today, even if it is incomplete. I will draft from your current context, flag gaps clearly, and we will keep refining it together."

Ask for the effort level and a brain dump in the opening line of the one batch in section 5, not in separate prompts.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| PRD depth by effort | Low: 1 to 5 days of development; Medium: 1 to 6 weeks | Choosing the PRD depth |
| Alternatives considered | At least 2 | Checking the approach section is complete |

## 4. Depth choice

Default: Low. The effort level is asked in the section 5 opening line.

| Depth | Effort | Time (illustrative) | What you get |
|---|---|---|---|
| Low | 1 to 5 days of development | About 10 minutes | One-page PRD: overview, user stories with acceptance criteria, edge cases, one or two primary metrics, out of scope |
| Medium | 1 to 6 weeks of development | About 20 to 30 minutes | Two to four page PRD: problem and evidence, user stories with acceptance criteria, edge cases, two or three metrics, out of scope |
| High | A quarter or more | 45 minutes or more | Full 10-section template. Phasing only if two or more distinct phases exist. Full metric hierarchy. Experiment design where A/B testing is relevant |

Depth names: Low = Quick, Medium = Standard, High = Deep. Accept either set from the PM.

Picking rule: use the effort level the PM gives. If the PM does not give one, use Low and say so. Recommend the next level up when the change touches a core flow, more than a tenth of active users (illustrative), or money or personal data. The PM decides; if the PM stays at the lower level, record the choice and its owner in the gaps list and name the specific risk next to the metric that watches it.

For the Low and Medium effort PRD rules (which sections to write, which to skip, guardrail exceptions), read `references/depth-templates.md` before drafting at those depths.

At any depth, Open Questions and Stakeholder Q&A are added only after a walkthrough has happened (see the section 6 rules for both). They are not part of a first draft.

High effort PRD rules:
- All sections apply. Include phasing only if 2 or more distinct phases exist. Full metric hierarchy. Experiment design if A/B testing is relevant.

## 5. Questions

Ask one batch, at most five questions. Give a default for each. Skip any question the brain dump already answers.

Open the batch with one line that carries two things, neither counted in the five: "What is the effort level (1 to 5 days, 1 to 6 weeks, or a quarter or more)? Default: Low (also called Quick). If you have notes, paste a brain dump: the problem, who it affects, any data, rough solution ideas, timelines, constraints. Bullet points are fine." Skip the effort part if the PM already gave it.

1. What is the initiative in one sentence, and what problem does it solve? (Required, no default.)
2. Who is affected, and roughly how many users? (Default: all users of the product area.)
3. Which metric should move, and what is its baseline? (Default: unknown. Flag as a gap.)
4. Is there a solution hypothesis, or is this still open discovery? (Default: open discovery. The PRD states the hypothesis as an assumption.)
5. Who is the primary reader, and where should the PRD be published? (Default: cross-functional readers, saved as a markdown file.)

Scale the questions to the stakes:
- Low effort: the opening line plus Q1 only. Use the defaults for the rest and list them under Gaps and unknowns. Do not show the gap-check table or ask whether to proceed; draft straight away.
- Medium effort: ask Q1, Q2, Q3 and Q4.
- High effort, or a decision that goes to a spend approver: ask all five.

To fill the batch slots, choose from `references/question-bank.md`. Never ask more than five questions beyond the opening line.

## 6. Method

### Step 1: Gap check

After inputs are gathered, show this table and ask whether to proceed with reasonable assumptions or fill gaps first. At Low effort, skip the table and the question: draft and list the gaps under Gaps and unknowns.

Input strength labels:

| Label | Meaning |
|---|---|
| Strong | A sourced number or a direct user quote is given, and it matches the section |
| Medium | Stated by the PM with no source, or only part of the section is covered |
| Weak | A guess, a general claim, or an assumption with no data |
| Missing | Nothing was given |

```
SECTION              INPUT STRENGTH    NOTE
Problem              [Strong/Medium/Weak/Missing]    ...
Evidence             [Strong/Medium/Weak/Missing]    ...
Why Now              [Strong/Medium/Weak/Missing]    ...
Success Metrics      [Strong/Medium/Weak/Missing]    ...
Solution             [Strong/Medium/Weak/Missing]    ...
Constraints          [Strong/Medium/Weak/Missing]    ...
```

### Step 2: Reason before writing

Before generating the document, reason through: the problem we are solving, how we know it is a problem, why it matters now, who we are solving it for, what success looks like, our constraints, risks and assumptions, and what we are building.

If any of these is weak, flag it explicitly in the PRD rather than silently filling it with assumptions.

### Step 3: Write the PRD

Open with the header block from the full template in section 7 (not a numbered section). Header rules:
- Always include all rows. Write "TBD" if the value is not known; never omit a row.
- Document status is one of DRAFT, REVIEW or FINAL, in plain words
- Team members: list the roles needed. Leave the names for the PM to fill in; do not invent them
- Design and work tracker rows always appear; TBD is fine if the link does not exist yet

For section by section guidance (what each section holds, the conditional and post-walkthrough sections, metric types and the engagement metric order), read `references/section-guidance.md` before writing at Medium or High depth.

Create a document with the 10 sections of the full template in section 7, in that order. Add Release only if there are 2 or more distinct phases (relative timeframes, no exact dates). Section 9 only when third-party systems are involved (normal path and exception path for every step). Section 8 names at least 2 alternatives and why this one, and holds user stories with acceptance criteria for each P0, P1 and P2 item. When the feature has states or eligibility rules (it ranks, places, shows or hides items, or treats users differently by state), recommend the optional Rules and states table: one row per state, with the rule, the outcome, the fallback, and whether the element is fixed or configurable without a release. At Medium it goes after Edge cases. Open Questions and Stakeholder Q&A are post-walkthrough only: leave them out of a first draft, keep Open Questions to PM-level items with an owner and deadline, and keep tech questions out.

Use the 4-column metrics table from the template (Metric, Current, Target, Measurement). A target reads like "45% within 90 days of launch"; a measurement reads like "Analytics tool: event name bottomsheet_engaged".

Table rules: never leave Current blank (write "TBD: establish at launch"); a Target needs a number and a timeframe, so "increase X" and "improve X" are not targets; Measurement names the tool or event, not just "tracked in the analytics tool".

Metric types (primary, secondary, guardrail) and the engagement order are defined in `references/section-guidance.md`.

**Accessible language.** Write for a primary school graduate: no jargon, short sentences, acronyms spelled out first, no em dashes. Present the PRD as well-formatted markdown with clear headings.

### Step 4: Rate and present

Rate the PRD using the rating levels below. Show the rating and a one-line reason for any section that scored below Level 3.

Present the PRD as a draft first and never publish automatically. Tell the user:

> "Here is your PRD draft. Review it and let me know if you want to change anything. Once you confirm it is ready, I will publish it to your document tool."

### Step 5: Refresh when design arrives

When design arrives after the PRD is written, run a targeted refresh, not a rewrite. The design source steps are in the matching file in `adapters/`.

### Step 6: Publish when the PM confirms

Only after the user explicitly says the PRD is ready, follow the publish steps in the matching adapter file in `adapters/`. Without a connected document tool, save a markdown file named `PRD-[product-name].md` and confirm the path.

For problem sharpening, metric selection, the metric hierarchy, the experiment rule and the scoping, audience and "so what" rules, read `references/writing-craft.md`.

**Rating (used in step 4)**

- Level 1, draft: problem described in words, solution roughly defined, no metrics.
- Level 2, review ready: problem has supporting data, solution has scope and phasing, success metrics have baselines.
- Level 3, execution ready: every item in section 8 is ticked.
- Level 4, excellent: alternatives evaluated, cost or ROI analysis included, post-launch review plan defined.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template for the PRD (High depth). Drop sections the chosen depth skips.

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

## 1. Context
[2 to 3 sentences: what changed, what triggered this PRD, the opportunity in one line. Prior attempts: what was tried before and what happened, or "none known"]

## 2. What is the problem we are trying to solve
[Precise problem, user impact, business impact, objective]

## 3. How do we know this is a problem
[Quantitative evidence with source. Qualitative evidence with source.]

## 4. Why now
[What makes this urgent, what is ready, what happens if we wait]

## 5. What does success look like
| Metric | Current | Target | Measurement |
|---|---|---|---|

[Primary, secondary and guardrail metrics. Smallest step or sample if an experiment is planned.]

## 6. Market segments (only if needed)
| Segment | Rough size | Current workaround | Rank |
|---|---|---|---|
[Constraints]

## 7. Value propositions
[Customer jobs, gains, pains avoided, where we beat alternatives]

## 8. Solution
[Approach, alternatives considered (at least 2, illustrative, and why this one), key features, UX or prototype links, P0/P1/P2, out of scope with the phase each item moves to]

### User stories
As a [user], I want [action], so that [benefit]. Priority: [P0 / P1 / P2]
Acceptance: [testable condition]

### Rules and states (optional: recommended when the feature has states or eligibility rules)
| State | Rule | Outcome | Fallback | Fixed or configurable |
|---|---|---|---|---|

## 9. External partners and ops flow (only if third parties are involved)
| Partner | Type | Role in this flow |
|---|---|---|
[Numbered end-to-end steps with normal path and exception path]

## 10. Edge cases, risks and rollback
[Edge cases with handling. Risks with mitigation. Rollback plan.]

> Regulation check: ask your compliance owner whether this change needs approval or notification in each market where it will be live. This skill does not state the rule.

## Release (only if 2 or more phases)
[Phases, scope, dependencies, definition of done per phase. Deferred and why: what each phase leaves out, and the reason]

## Open questions (added after the walkthrough only)
| Question | Owner | Deadline |
|---|---|---|

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns
- [each default not replaced with a team figure]
- [each missing input and the default used]
- [each PM choice that differs from the recommendation, with its owner]
```

For the Low and Medium effort templates, read `references/depth-templates.md` and use the one that matches the chosen depth instead of the full template above. Low and Medium both carry the header block, the sections named for that depth in section 4, and the Gaps and unknowns list. Money-moving or credit features add the Regulation check call-out and a guardrail row as section 4 says.

## 8. Self check

Before you present the PRD, check the items that apply to the chosen depth.

```
PROBLEM SECTION
[ ] Every problem has a data point
[ ] Data is sourced, not "we think" or "probably"
[ ] User impact is described, not just business impact
[ ] Root cause is identified, not just symptom

SOLUTION SECTION
[ ] At least 2 alternatives were considered
[ ] Why this solution vs alternatives is explained
[ ] Dependencies on other teams are named
[ ] Edge cases are handled, not deferred
[ ] Every user story has acceptance criteria (High: in Solution)
[ ] If there is a Rules and states table, every state has an outcome and a fallback; any TBD cell has an owner

METRICS SECTION
[ ] Baseline numbers exist for all targets
[ ] Guardrail metrics are defined
[ ] Measurement method is specified
[ ] Timeline for measurement is set

EXECUTION SECTION
[ ] Phases are clearly bounded, each with what it defers and why
[ ] Out of scope is explicitly listed
[ ] Open questions have owners and deadlines
[ ] Rollback plan exists
```

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Problem with no number | "Users are dropping off during onboarding" | Add the share of users, the moment and the consequence (see problem sharpening) |
| Target with no baseline | "Increase feature adoption" | State the baseline, the target and the timeframe: "from 2.5% to 3% within 60 days of launch" |
| Out of scope with no timing | "We are not doing reminders" | Name the phase where it will be addressed |
| Open questions filled at draft | An Open Questions table with reviewer questions before the walkthrough | Leave the section out until after the walkthrough |
| Tech questions in the PRD | "Which database index should we use?" | Move it to the tech design document, which engineering owns |
| Guardrail as a promise | "We will monitor support contacts" | Name the measure, the baseline and the pause threshold |
| Assumption shown as data | "Users want this" with no source | Label it as an assumption and name how to validate it |
| Publishing on guess | Publishing after the first draft without a yes | Publish only after the PM confirms the PRD is ready |

## 10. Domain modules

Reference files hold the optional detail named in the method: `question-bank.md`, `section-guidance.md`, `writing-craft.md`, `depth-templates.md` and `domain-credit-lending.md`. Tool steps live in the files in `adapters/`: one for the document and ticket tool, one for the design source.

For credit, lending, fraud, scam and suitability PRDs (any feature that moves money or extends credit), read `references/domain-credit-lending.md` and apply it.

## 11. What this skill does not do

- Does not replace discovery or user research. It writes up what has been learned. For research, use `user-research-synthesis` (Discovery plugin) or `competitor-analysis` (Strategy plugin), or paste your findings.
- Does not write the tech design document. Engineering owns architecture and internal API design.
- Does not set delivery dates. It uses relative timeframes.
- Does not publish without the PM's explicit yes.
- Does not state legal or regulatory rules.

## 12. Next steps

Offer these as opt-in options after the PRD is drafted:

1. Review the draft before sign-off with `review-prd` (Build plugin), or ask for a review of the pasted draft.
2. Review the draft with the team in a walkthrough with `prd-walkthrough-notes` (Build plugin). Or paste the notes into the conversation.
3. Split the PRD into epics with `prd-to-epics` (Build plugin). Or paste the PRD and ask for an epic list.
4. Write a designer brief with `design-brief` (Build plugin). Or paste the PRD and ask for the screens and edge cases.
5. Generate the test plan with `test-scenarios` (Build plugin), or paste the acceptance criteria and ask for test cases.
6. Run a pre-mortem on the top risks with `pre-mortem` (Launch plugin), or list the top risks and rate each one.
7. Draft the stakeholder update with `executive-stakeholder-update` (Operations plugin), or write three lines: what, why, what you need.
