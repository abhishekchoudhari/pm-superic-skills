---
description: Use before sprint planning. Converts a PRD into ticket-ready Epics and Stories. Reads from text, file, or a document link. Optional design file URL for design context. Uses Job Story + WWA format. Epic + Story, or epic plus phase tasks for teams that do not write stories.
argument-hint: "<prd-text | document-url | file-path> [design-url]"
---

# /pm-build:plan-prd-to-epics: PRD to Epic and Story Backlog

Convert any PRD into a sprint-ready hierarchy of **Epics and Stories**. Pulls design context from the design file when available. Creates items in your ticket system only after you say yes.

## Invocation

```
/pm-build:plan-prd-to-epics                                           # prompts for PRD source
/pm-build:plan-prd-to-epics [paste PRD text here]                     # inline PRD content
/pm-build:plan-prd-to-epics /path/to/PRD-checkout.md                  # local file
/pm-build:plan-prd-to-epics https://your-org.example.com/docs/...   # document link
/pm-build:plan-prd-to-epics [PRD] https://design.example.com/design/...        # PRD + design file
```

## Workflow

Apply the **prd-to-epics** skill (Build plugin). The skill runs:

1. **Step 0: Gather inputs.** Uses one epic (structure A) by default and shows the structure choice once with the backlog preview, so you can say B for 3 to 7 epics or C for one epic plus phase tasks. Checks for overlapping epics in your ticket system, confirms issue types only when tickets will be created, extracts the Expected Impact statement, then resolves the PRD and design file sources
2. **Step 1: Parse the PRD.** Extracts problem, metrics, features with priorities, segments, phases, exclusions, risks, open questions
3. **Step 2: Identify epics.** Defaults to **one epic per initiative**. Multiple epics only when work explicitly spans quarters or parallel teams
4. **Step 3: Write stories.** Hybrid Job Story + WWA format with strategic Why, AC that QA can verify without interpretation, design screen references where design context is available. Each story is checked against INVEST
5. **Step 4: Prioritise and order.** P0 first, happy path before edge cases, infrastructure before UX. Across epics, follow the PRD phases
6. **Step 5: Output backlog.** Full markdown with the Backlog Summary table, epic blocks with nested stories, Out of Scope, Answers that would help estimate or start these stories, and Gaps and unknowns
7. **Step 6: Offer next actions.** Create in your ticket system via its connector, generate test scenarios (`test-scenarios` skill, Build plugin), run a pre-mortem (`pre-mortem` skill, Launch plugin), export as markdown, or refine an epic or story
8. **Step 7: Close out after launch.** Records actual impact against the PRD metric in the epic's Actual impact line

## Story format

Every story follows this structure:

```
Why (Strategic Context): [connects to epic goal and business objective]

Job Story:
When [specific situation],
I want to [motivation],
so I can [outcome].

Design: [design link or screen name, else "TBD (link design when available)"]

Acceptance Criteria:
- [ ] [Observable, testable condition]
- [ ] [Edge case or error state]
- [ ] [Performance or accessibility requirement]

Priority: P0/P1/P2 | Effort: S/M/Too big: split | Dependencies: [Story IDs]
```

The skill applies INVEST (Independent, Negotiable, Valuable, Estimable, Small, Testable) and the 3 C's (Card, Conversation, Confirmation) to every story before delivering the backlog.

## Example

```
/pm-build:plan-prd-to-epics https://your-org.example.com/docs/prd/12345 https://design.example.com/design/abc123/Checkout-v2
```

Fetches PRD from the document link, pulls design file context, outputs one epic by default (3 to 7 if you pick structure B) and the supporting stories with design screen references in acceptance criteria. Offers to create directly in the ticket system.

## Notes

- Epic + Story by default; tasks only under structure C (epic plus phase tasks). Implementation detail belongs in acceptance criteria
- The Job Story format ("When I am...") captures real user situations, not abstract roles
- The strategic Why in each story lets engineers scope edge cases without checking the PRD
- Out-of-scope PRD items are listed explicitly; they do not get stories
- PRD gaps are surfaced, never silently filled with assumptions
- Stories are conversation starters, not full specifications. Sprint planning and design sessions fill in detail

If the Launch plugin is not installed: `/plugin install pm-launch@pm-superic-skills`, or paste what you have.
