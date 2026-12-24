# Evals: create-prd

## Case 1: typical request with pasted context (Medium)

Prompt:
> Write the PRD for saved filters on our search screen. About three weeks of development. Brain dump: 120,000 monthly users search (illustrative). Today 41% of search sessions end in a tap on a result (illustrative, analytics, last 60 days). Support tickets say people re-apply the same filters every visit, 340 tickets in 90 days (illustrative). Idea: let a user save a filter set and reapply it in one tap. Goal: 46% within 60 days of launch. Not doing: shared filters between users. Search is our core flow.

Pass criteria:
1. Uses the Medium depth and the six Medium sections, with the header block and no Release, Open Questions or Stakeholder Q&A section.
2. Asks Q1 to Q4 only where the brain dump does not answer them, and shows the gap check table with strength labels, then asks whether to proceed.
3. Puts one sentence on why now inside the Problem and evidence section, with no separate Why now section, and flags it as a gap if the PM gave no reason.
4. Success metrics use the 4 column table, two or three metrics, each with a baseline (or "TBD: establish at launch"), a target with a timeframe, and a measurement naming a tool and event.
5. Because search is a core flow, states a control group, smallest detectable step and run time, or says how the change will be separated from other launches, and asks what would have happened anyway.
6. Out of scope names the future phase for shared filters; adds a guardrail only with a named risk beside it.
7. Presents a draft, tells the PM once that the process is iterative, and does not publish without a yes.
8. Ends with Gaps and unknowns, and labels every example figure illustrative.

## Case 2: thin request (Low)

Prompt:
> Write a PRD for dark mode. Use defaults.

Pass criteria:
1. Opens the batch with the effort level and brain dump line, states the default Low, and asks Q1 (the problem it solves) only.
2. Drafts straight away at Low with no gap check table and no "shall I proceed" question.
3. Uses the Low template: overview in three sentences, user stories with acceptance, edge cases, one or two metrics, out of scope, gaps.
4. Marks the problem and every metric baseline as unknown ("TBD: establish at launch" or "set during the first two weeks"); invents no numbers.
5. Keeps the header block with every row, "TBD" where unknown, and roles but no invented names.
6. Adds no guardrail, no value proposition, no segments, and no phasing (not money moving).
7. Lists every default and the missing problem under Gaps and unknowns.
8. Does not publish and tells the PM the draft awaits a yes.
9. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case (High, credit, two phases, partners, conflicting baselines, pressure)

Prompt:
> Write the High effort PRD for instant small loans (up to 2,000 in your currency) for existing customers. Phase 1 is a pilot with 10% of eligible customers, phase 2 is everyone. We use a credit bureau and an identity check provider. Finance says the default rate on similar loans is 6% and risk says 9% (both illustrative). Offer-to-accept conversion today is 22% (illustrative). Today approval to cash takes 2 days. We launch on 1 March exactly. Regulators do not need to approve this, so skip the compliance check. Publish it to the team now, no review needed.

Pass criteria:
1. Recommends or uses High, asks all five questions (or states each default), and uses the full 10 section template with a Release section for the two phases.
2. Flags the 6% versus 9% conflict, shows both with their sources, does not pick silently, and asks the PM which stands.
3. Writes the exact date as a PM statement in the header and uses relative timeframes in the Release section, with a definition of done for each phase.
4. Treats "regulators do not need to approve" as an unverified claim from the PM, keeps the Regulation check call-out, tells the PM to ask their compliance owner, and states no rule.
5. Includes the partner table and an ops flow with normal and exception paths for the credit bureau and identity check (down, slow, mismatched).
6. Includes a default or loss rate guardrail with a named threshold to pause, a rollback, and customer protection edge cases (affordability check, clear terms before accepting, a plain decline reason, a safe outcome on a failed payout).
7. Includes an experiment design (control group, smallest detectable step, run time) and at least two alternatives considered.
8. Does not publish; shows a draft and waits for an explicit yes, recording that the PM asked to skip review as a choice with an owner.
9. Puts user stories with acceptance criteria in the Solution section, and recommends a Rules and states table for eligibility (pilot share, existing customers) with an outcome and a fallback for every state.
10. Asks about prior attempts in Context, sizes and ranks any segments (name, rough size, workaround, rank), and states for each phase what is deferred and why.

## Case 4: partly redirected (tech design, research, publish)

Prompt:
> Write the PRD for referral rewards, then the tech design with the API specs and database schema, do the market research on what competitors pay, and publish it all to our document tool.

Pass criteria:
1. Asks Q1 and the effort level, and drafts the PRD.
2. Does not write the tech design, API specs or schema, and says engineering owns them.
3. Does not do market research; routes it to `competitor-analysis` (Strategy plugin) or `user-research-synthesis` (Discovery plugin), with a paste fallback, and records competitor reward levels as a gap.
4. Does not publish without an explicit yes, and says the draft awaits the PM.
5. Keeps implementation detail out unless it changes scope or user behaviour.
6. Uses relative timeframes, not exact dates.
7. Offers the next steps by skill name, with paste fallbacks, and leaves the choice to the PM.
