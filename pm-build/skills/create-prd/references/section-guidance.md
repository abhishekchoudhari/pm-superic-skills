# Create PRD: section by section guidance

This file holds the detailed guidance for writing each section of the PRD (full depth). The section numbers match the full template in SKILL.md section 7. Sections marked conditional or post-walkthrough follow the inclusion rules stated for them.

Create a document with these 10 sections:

   **Context** (2 to 3 sentences)
   - What changed in the business/product/market?
   - What triggered this PRD now?
   - One-line framing of the opportunity
   - Prior attempts: has this been tried before, here or elsewhere, and what happened? If unknown, say so and ask

   **What is the problem we are trying to solve**
   - Precise description of the problem
   - User impact (who feels this and how)
   - Business impact (revenue/retention/growth)
   - What's the objective? Why does it matter?

   **How do we know this is a problem**

   - Data evidence quantitative, funnel drop, revenue loss, retention issue, low engagement, other metrics
   - Qualitative data through satisfaction surveys, user research, support themes or other means

   **Why Now**
   - What makes this urgent vs. 6 months ago?
   - What capabilities/data are now ready?
   - What happens if we don't solve this?

   **What does success look like**
   How would we know we have solved the problem?
   Key Results: How will you measure success? Name the metric, baseline, target and date.

   Always use this 4-column table format for metrics:

   | Metric | Current | Target | Measurement |
   |--------|---------|--------|-------------|
   | [Name] | [Baseline or "TBD: establish at launch"] | [Number + timeframe, e.g. "45% within 90 days of launch"] | [Tool + event, e.g. "Analytics tool: event name bottomsheet_engaged"] |

   Table rules:
   - Never leave Current blank: write "TBD: establish at launch" if unknown
   - Target must include a timeframe; "increase X" is not a target
   - Measurement must name the tool or event, not just "tracked in the analytics tool"
   - No "improve X" targets; always directional with a number

   Metric types:
   - **Primary metrics**: metrics with an existing baseline that directly reflect the feature's core job and are attributable to this feature. Use these first. Exception for a new flow with no history: a primary metric may have Current written as "set during the first two weeks" (measure the baseline in the first two weeks after launch, then fix the target), and a guardrail is added wherever money or credit moves.
   - **Secondary metrics**: new behaviours with no baseline (label as "TBD: establish at launch"), downstream signals, or metrics influenced by multiple features simultaneously.
   - **Guardrail metrics**: what must NOT worsen. Named specifically, not "we'll monitor."

   Engagement metrics priority order (when choosing which metrics to track):
   1. Reach: users shown the feature vs total eligible
   2. Engagement: users who interacted vs users shown
   3. Dismissal: users who dismissed without action (negative signal)
   4. Sentiment: satisfaction scores, app store reviews, qualitative feedback
   5. Outcome: downstream conversion tied to the feature's job

   **Market Segment(s)**
   Optional, do only if needed, validate from the user
   - For whom are we building this? One row per segment: name, rough size, current workaround, rank (who first, and why)
   - What constraints exist?
   - Note: Markets are defined by people's problems/jobs, not demographics

   **Value Proposition(s)**
   - What customer jobs/needs are we addressing?
   - What will customers gain?
   - Which pains will they avoid?
   - Which problems do we solve better than competitors?

   **Solution**
   - Approach overview
   - Alternatives considered (at least 2, and why this approach was chosen)
   - Key Features (detailed feature descriptions)
   - UX/Prototypes (wireframes, user flows)
   - Prioritisation (P0/P1/P2), with a user story and acceptance criteria for each item
   - Rules and states (optional: recommended when the feature ranks, places, shows or hides items by user state, or has eligibility rules): a decision table with one row per state (State | Rule | Outcome | Fallback | Fixed or configurable). Label each element fixed or configurable without a release. Every state, and every combination the rules depend on, gets an outcome and a fallback; a TBD cell gets an owner
   - Out of scope (explicit)
   - Implementation details (optional): only include here if they directly affect product scope or user behaviour: e.g. a specific API field that determines what is shown, or a third-party SDK that changes the UX. Do not include service architecture, infra specifics, or internal API design; those belong in the tech design document that engineering produces.

   **External Partners & Ops Flow** (conditional: include only when the feature depends on third-party systems)
   - Include this section when the feature involves payment gateways, compliance bodies, identity verification (KYC) providers, messaging vendors, or any third-party system the team does not control.
   - **Partner table**: name | type | role in this flow.
   - **End-to-end ops flow**: numbered steps from user action to ops cycle complete. For each step, state the normal-path behaviour AND the exception / fallback. Do not describe only the happy path.
   - If a sequence diagram exists, embed it above the text description.
   - Why this matters: tech and ops cannot estimate, build, or operate the feature without knowing who owns which step. Without this section, they ask the same questions repeatedly or ship the wrong assumption.

   **Edge Cases & Risks**
   - Edge cases with handling
   - Risks with mitigation
   - Rollback plan

   > Regulation check: ask your compliance owner whether this change needs approval or notification in each market where it will be live. This skill does not state the rule.

   **Release**
   - ONLY include this section if the initiative has 2 or more distinct, sequenced phases. If everything ships in a single phase, skip this section entirely.
   - Phase breakdown with scope
   - Dependencies and sequencing
   - Avoid exact dates; use relative timeframes
   - Definition of done per phase (how you know when to move to the next phase)
   - Deferred and why: for each phase, what it leaves out and the reason (risk, dependency, evidence still needed)

   **Open Questions**
   - This is a **post-walkthrough section**. Do NOT populate at first draft. An Open Questions table at draft time fills with questions the PM should answer before publishing, not questions reviewers raised.
   - After the walkthrough, list only PM-level items that remain unresolved: things the PM needs to chase to close out the PRD.
   - Do NOT include tech questions. Engineering owns their open questions in the tech design document.
   - If no genuine PM-level unresolved questions exist, omit this section entirely.
   - Format: Question | Owner | Deadline. Owner is a named person, or a role if no name is known yet. Tech-owned questions never go in this table.

   **Stakeholder Q&A** (post-walkthrough only: do not include in first draft)
   - Add this section ONLY after a walkthrough has happened. At draft time, this section does not exist.
   - Format: numbered Q&A pairs, one per question raised. Put the reasoning in the answer, not in the question. Write each question in bold with its number (`**Q1. [question]**`), then the answer as a paragraph, with no horizontal rules between entries. This is the same format `prd-walkthrough-notes` (Build plugin) writes.
   - Resolved questions live here. Anything still unresolved after the walkthrough moves to Open Questions instead.
