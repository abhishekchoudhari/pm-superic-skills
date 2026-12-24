# Build

Turn an idea into a buildable spec. This plugin helps with the jobs between a decision to build and a shipped sprint: writing and reviewing the PRD, capturing what the walkthrough decided, briefing design, breaking the PRD into epics and stories, planning the sprint, writing test plans and creating test data. Each skill asks a few questions, shows its working and gives you a structured draft. You decide.

9 skills and 10 commands. The plugin works on its own. Where a step needs a skill from another plugin, the skill names it and tells you how to install it, or you can paste what you have.

## Install

In Claude Code, run `/plugin install pm-build@pm-superic-skills`. If you have not yet added the pm-superic-skills marketplace, follow the install steps in the main README first. For other assistants and tools, see `HARNESSES.md`.

Not sure where to begin? Run `/pm-build:start`, say what you are trying to do, and it picks the skill.

## Which skill do I need?

| If you need to... | Skill |
|---|---|
| Write a PRD from an idea, a problem or a brain dump | `create-prd` |
| Get a PRD reviewed before engineering or leadership sees it | `review-prd` |
| Record what a PRD walkthrough decided and left open | `prd-walkthrough-notes` |
| Brief a designer from a PRD | `design-brief` |
| Break a PRD into epics and stories for the tracker | `prd-to-epics` |
| Write backlog stories in the user story, job story or WWA format | `user-stories` |
| Decide what the team can commit to this sprint | `sprint-plan` |
| Write a test plan before a feature ships | `test-scenarios` |
| Get dummy data for tests, a demo or a prototype | `test-dataset` |

## The skills

Every skill asks at most five questions, each with a default. Say "use defaults" and it carries on. Every skill ends with a "Gaps and unknowns" list and offers the next skill.

### `create-prd`
Writes a Product Requirements Document on a ten section template: context, problem, evidence, why now, success metrics, segments, value propositions, solution, partners and operations (when relevant) and risks. It adds a release section for phased launches and open questions after the walkthrough.
- **Use when:** you are turning an idea, a problem statement or a brain dump into a spec.
- **Give it:** the initiative in one sentence and the problem it solves, who is affected and roughly how many, the metric that should move and its baseline, any solution hypothesis (default: open discovery), the reader and where to publish.
- **You get:** a PRD sized to the work, with the solution hypothesis recorded as an assumption if you gave none. Segments, where included, come with a rough size, the current workaround and a rank. Context notes prior attempts, each phase says what it defers and why, and a Rules and states table (state, rule, outcome, fallback, fixed or configurable) is recommended when the feature has states or eligibility rules.
- **Depth:** sized to the build. Low (one to five days of development, a one page PRD), Medium (one to six weeks, two to four pages), High (a quarter or more, the full template with metric hierarchy and experiment design).
- **Example:** "Write the PRD for a sort option on saved addresses. About 40,000 users have more than five saved addresses. Goal is to cut time to checkout. Baseline is 3.2 minutes. Medium."
- **Hands on to:** `review-prd`, `prd-walkthrough-notes`, `prd-to-epics`, `design-brief`, `test-scenarios`, `pre-mortem` (Launch), `executive-stakeholder-update` (Operations).

### `review-prd`
Reviews a PRD before it goes to engineering or leadership, in one of two styles.
- **Use when:** you want a second view on a draft, or want the case for funding challenged before people and money are committed.
- **Give it:** the PRD (paste, file or link), the review style, how mature the PRD is (early draft, pre-engineering scoping or pre-launch sign-off), who will read the review, and the domain.
- **You get:** Mode A, a score out of 100 with assumptions, biases, domain gaps, adversarial questions from an engineer, a QA lead and a risk reviewer, and five priority fixes. Scoring follows calibration rules, such as no deduction for a missing baseline on a net-new flow. Mode B, findings across seven challenge lenses with the evidence that would settle each, a displacement table and a decision summary. Mode B also checks the bet against the product's 12-month ideal state, or records "Silent" if the PRD names none.
- **Depth (style):** Mode A score-based diagnostic (default), Mode B sponsor challenge (one question at a time or one batch).
- **Example:** "Review this PRD for the savings round-up feature. It goes to engineering next week. Mode A, and tell me the five fixes that matter most."
- **Hands on to:** `prd-to-epics`, `executive-stakeholder-update` (Operations), `pre-mortem` (Launch), `test-scenarios`.

### `prd-walkthrough-notes`
Processes raw notes from a PRD walkthrough and updates the PRD with a Stakeholder Q&A section (resolved questions with reasoning) and an Open Questions table with owners.
- **Use when:** a walkthrough with engineering, design and stakeholders has just finished.
- **Give it:** the PRD (link or text), the raw notes in any format, which teams attended, whether to update the PRD or only show a summary first (default: summary and wait), who owns unresolved items.
- **You get:** a preview for you to check, then the updated PRD.
- **Depth:** Quick pass (ten or fewer questions in the notes), Full pass (more than ten, or the PRD goes to a spend approver).
- **Example:** "Here is the PRD link and my notes from today's walkthrough. Engineering and design attended. Show me the summary before updating. Quick pass."
- **Hands on to:** `prd-to-epics`, `executive-stakeholder-update` (Operations), `review-prd`.

### `design-brief`
Converts a PRD into a designer-ready brief: the problem, funnel drop-off points, screens and flows to design, edge cases, constraints and measurable success criteria.
- **Use when:** you have a PRD and need to brief design.
- **Give it:** the initiative and where the PRD is, funnel data or drop-off rates (rough is fine), an existing design file to iterate on, the design task to receive the brief, the handoff date.
- **You get:** a markdown brief for the designer.
- **Depth:** Full brief (more than one screen, or any payment or money movement), Short brief (a single screen change with no money movement).
- **Example:** "Design brief from this PRD for the new refund request flow. Funnel drop-off: 38% leave on the reason screen. Existing design file attached. Full brief."
- **Hands on to:** `prd-to-epics`, `interview-script` (Discovery), `test-scenarios`.

### `prd-to-epics`
Turns a PRD into epics and stories for sprint planning. Each story has a situation, a motivation, an outcome, a reason it matters and testable acceptance criteria. Output is an epic and story backlog, or one epic plus phase tasks for teams that do not write stories, with actual impact recorded at close-out. Each epic carries an OKR or initiative link and an engineering sizing line, with an Actual impact line left blank until close-out.
- **Use when:** you are about to plan a sprint and the PRD is ready.
- **Give it:** the PRD (pasted text, file or link) and an optional design link.
- **You get:** a backlog preview, then the epics and stories in markdown, ready to enter in your tracker.
- **Depth (structure):** A single project epic (default, a focused initiative), B multiple epics (three to seven, grouped by journey, area or release phase, with a summary table).
- **Example:** "Convert this PRD into epics and stories. It spans two quarters and three teams. Structure B."
- **Hands on to:** `test-scenarios`, `pre-mortem` (Launch), `executive-stakeholder-update` (Operations).

### `user-stories`
Writes backlog stories for a feature in one of three formats.
- **Use when:** you are breaking a feature into backlog items without a full PRD.
- **Give it:** the feature in one sentence, the product or system, a design link if one exists, the assumptions the stories rest on, and the answer to the mode question.
- **You get:** story cards with acceptance criteria and a gaps list.
- **Modes (no depth levels):** `user-stories` (default; "As a, I want, so that", with the 3 C's and INVEST), `job-stories` (when a situation or motivation drives the work), `wwas` (Why, What, Acceptance, for items with a strategic reason).
- **Example:** "Write job stories for letting a customer pause a subscription for up to three months. Design link to follow."
- **Hands on to:** `test-scenarios`, `prioritization-frameworks` (Planning), or the same feature in another mode.

### `sprint-plan`
Plans the next sprint: real capacity from velocity and time off, stories picked in priority order, dependencies, risks and a one sentence sprint goal.
- **Use when:** you ask "what can we commit to this sprint".
- **Give it:** the backlog in priority order, sprint dates and who is away, points committed and completed in the last three sprints, stories that wait on another team, any fixed date or goal.
- **You get:** capacity, committed stories, stretch stories, items needing refinement; at Standard and Full a dependency map and risk table.
- **Depth:** Quick check (default), Standard plan, Full plan (adds a look at the next sprint and a split plan for oversized stories).
- **Example:** "Plan a two week sprint for four engineers. One is away for three days. Velocity has been 28, 31 and 26 points. The backlog is pasted below. Standard plan."
- **Hands on to:** `test-scenarios`, `prd-to-epics` (to split oversized stories), `pre-mortem` (Launch), `sprint-retro` (Operations).

### `test-scenarios`
Writes a test plan from a PRD, a design file and ticket epics, from a product owner's view: the feature ships in the right state, the experience holds when things fail, and the business is protected.
- **Use when:** you ask whether a feature is ready to ship, or need test cases and a sign-off checklist.
- **Give it:** the feature in one line, the PRD or acceptance criteria, the design file or screen list including error and empty states, the epic or stories and the rollback plan, the test environment and who signs off (defaults: staging, the PM).
- **You get:** spec gaps to settle first, pre-test setup, a prioritised test suite, a coverage summary, a sign-off checklist and what the plan cannot verify.
- **Depth:** Quick check (default), Standard plan, Full pack (adds a regression map and an exploratory testing brief).
- **Example:** "Test plan for the refund request flow. PRD, design file and the list of epic stories attached. Staging, I sign off. Standard plan."
- **Hands on to:** `test-dataset`, `release-management` (Launch).

### `test-dataset`
Generates a dummy dataset for testing or a demo, with named columns, business constraints and checked counts.
- **Use when:** you need test, mock or sample data, or a seeded test environment.
- **Give it:** what the data represents, the columns and rules, row counts, and the format (CSV, JSON, SQL or a Python script).
- **You get:** the data in your format with a row count check.
- **Depth:** Quick check (default, one CSV up to 500 rows), Standard (a Python generator with constraints plus CSV), Full pack (adds SQL inserts, a validation report and a quick-start guide).
- **Example:** "Test data for a lending app: 300 customers, 900 loans, repayments with a few late ones, no negative balances. Standard."
- **Hands on to:** `test-scenarios`, `release-management` (Launch).

## Commands (Claude Code shortcuts)

| Command | What it runs |
|---|---|
| `/pm-build:start` | Front door. Asks what you are trying to do and picks the skill. |
| `/pm-build:create-prd` | `create-prd`. |
| `/pm-build:write-working-backwards` | A Working Backwards document before the PRD: a press release first, then an internal FAQ. It hands on to `create-prd`. |
| `/pm-build:review-prd` | `review-prd`. |
| `/pm-build:review-prd-walkthrough` | `prd-walkthrough-notes`. |
| `/pm-build:plan-prd-to-epics` | `prd-to-epics`. |
| `/pm-build:write-stories` | `user-stories`. Start with `user-stories`, `job-stories` or `wwas` to pick the mode. |
| `/pm-build:run-sprint` | `plan` runs `sprint-plan`. `retro` runs `sprint-retro` (Operations). `release-notes` runs `release-notes` (Launch). |
| `/pm-build:generate-test-scenarios` | `test-scenarios`. |
| `/pm-build:generate-data` | `test-dataset`. |

## Chains that use these skills

Chains run several skills in order from one batch of questions and pause at decisions. They come with the `pm-all` plugin.

| Chain | Build skills in it | Full sequence |
|---|---|---|
| `/pm-all:idea-to-prd` | `create-prd`, `review-prd` | `opportunity-sizing` (quick list depth, or skipped, for a change to a live screen with a known baseline), `assumption-mapping`, PRD, PRD review |

To make your own sequence, run `/pm-all:chain` followed by skill names separated by `>`, for example `/pm-all:chain create-prd > review-prd > prd-to-epics > test-scenarios`.

## Works with your stack

Skills never need a tool or any setup. They use the tools you name or have connected, and offer to remember them for next time. These skills have adapters:

| Skill | Adapters |
|---|---|
| `create-prd`, `design-brief`, `prd-to-epics` | Microsoft 365, Atlassian, other |
| `prd-walkthrough-notes` | Microsoft 365, Atlassian |
| `review-prd`, `sprint-plan`, `test-dataset`, `test-scenarios`, `user-stories` | Microsoft 365 |

All nine Build skills have at least one adapter. Without an adapter, or without a connection, every skill works from paste or upload. See `STACKS.md` for setup and for how to add your own adapter.

## Tips

1. **Paste real context.** The idea, the evidence, the metric and its baseline, last sprint's velocity. Skills label every figure as given, assumed or illustrative.
2. **Say "use defaults".** Each question has a default. When you are short of time, accept them and read the "Gaps and unknowns" list to see what was assumed.
3. **Size the PRD to the work.** Low for days of work, High for a quarter. A short PRD for a small change is better than a long one nobody reads.
4. **Review the gaps.** Close the one or two gaps that would change the answer, then ask for a re-run. Spec gaps that the test plan lists are best settled with design and engineering before testing begins.
5. **Check regulation with your own owner.** Where a skill raises a call-out on rules, ask your risk or compliance owner. Skills never state the rule.
6. **Your numbers, when you have them.** Every skill starts with labelled placeholder numbers, then offers to swap in and remember yours. Each output ends with a "Numbers used" table that marks placeholders with a warning mark.
7. **You decide.** Outputs are recommendations. Where you choose differently, the skill records your choice and carries on.
