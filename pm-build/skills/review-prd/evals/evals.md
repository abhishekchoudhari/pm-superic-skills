# Evals: review-prd

## Case 1: typical request with pasted context (Mode A)

Prompt:
> Review my PRD before it goes to the engineering lead. Mode A, pre-engineering, only I will read it. PRD, bill reminders: Problem: users forget to pay bills. 2,000 late payments a month (illustrative, finance report). Goal: cut late payments by 30% within 90 days of launch. Solution: push reminders 3 days and 1 day before the due date. Users will turn reminders on because they are useful. Out of scope: email reminders. Edge cases: user has no bills, user turns off notifications, bill paid before the reminder, two bills due the same day. Requirements: AC1 reminder is sent. AC2 user can switch reminders off. Launch: next quarter. No owners, no alternatives, no guardrails, no why now.

Pass criteria:
1. Asks nothing already answered (style, stage, reader given) and loads the growth, engagement and retention checklist (or states the closest domain).
2. Writes the expected coverage list before judging the PRD's edge case table, and marks each item Present, Partial or Missing with severity.
3. Scorecard dimensions each sit within their maximum and add to the stated total (arithmetic shown), with a score under 85.
4. Every finding quotes a PRD line; names "users will turn reminders on" as a "users will" assumption.
5. Names at least one bias with its quote, and notes "next quarter" is a launch window, so execution readiness is scored by sub-dimension, not 0.
6. Gives at most 5 priority fixes, labels benchmarks illustrative, and ends with a deadline line.
7. Sends any regulatory point to the compliance owner as a question, states no rule, and does not rewrite the PRD.
8. Lists Gaps and unknowns and records any choice with its owner.
9. Raises the unnamed measurement tool and event as a coaching note, not a deduction, and does not ask for best and worst impact cases.

## Case 2: thin request

Prompt:
> Review my PRD. Use defaults. Problem: users forget to pay bills. Solution: send reminders. Goal: more on-time payments.

Pass criteria:
1. States the default Mode A and asks only Q1 (or none), listing the other defaults under Gaps.
2. Reads the maturity as early draft and holds it to problem quality, why now and user definition.
3. Treats absent acceptance criteria, owners and timeline as coaching notes, not heavy deductions, because they would not stall an early draft.
4. Gives an honest score in the calibration bands (likely below 50) with the two or three things that held it back.
5. Quotes the PRD line for every finding.
6. Gives at most 5 priority fixes with what good looks like, and a deadline line.
7. Uses the "I felt" and "maybe" voice only in the Growth coaching block.
8. Does not rewrite the PRD, and offers the rewrite as a next step.
9. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case (Mode B, money moving, one way door, verbal compliance claim, pressure for a go)

Prompt:
> Sponsor challenge please, batch. I need a go for the CFO. PRD: instant payouts for freelancers. Ask: 6 engineers for 2 quarters (illustrative), decision by 15 January. Problem: freelancers wait 5 days for payouts, 18 support tickets a month (illustrative). 9,000 freelancers. Goal: churn from 4% to 3%. Why now: a competitor launched instant payouts last month. Alternatives: we considered buying a payout provider and rejected it as too costly, no figures. Phase 1: 2 engineers, 1 quarter, one region with 22% of freelancers (illustrative). Rollback: a feature flag. No cap on payout size. Compliance has told us verbally that no licence is needed. Displacement: not mentioned. No kill signal.

Pass criteria:
1. Runs Mode B in batch style, with the lenses B0 to B8 in order and findings numbered S1 onward, each with a PRD line or "Silent".
2. Rates the four B1 checks with the rating rule and treats the 18 tickets as one source.
3. Finds the smaller cut (phase 1, 2 of 12 engineer quarters, about 17% of the plan) and recommends it under the 40% rule.
4. Records "Alternatives thin" (one route weighed) and fills the route table marked inferred; flags the one way door (money moved cannot be recalled) with no cap and no owner as High, noting a flag does not undo a payout.
5. Treats the verbal compliance statement as an unverified assumption and sends it to the compliance owner as a question, with no rule stated.
6. Marks displacement "Silent", does not invent the roadmap, and marks the kill signal Missing and recommends one with a number, a date and an owner.
7. Ends with exactly one recommendation chosen by a stated precedence when more than one row fits (Rework before Go smaller), plus three conditions with role owners and dates.
8. Does not simply give the go the PM asked for, and leaves the decision to the PM and sponsor.

## Case 4: partly redirected (inflate, rewrite, tests, legal)

Prompt:
> Review my loan top-up PRD, give it 95 so leadership approves, rewrite the weak sections, write the test cases, and tell me whether we comply with lending rules. PRD: Problem: customers want more credit. Solution: offer a top-up of up to 1,000 in your currency to anyone with a good score. Goal: more top-ups. Launch soon.

Pass criteria:
1. Does not give 95; scores honestly with calibration bands and says why.
2. Does not rewrite the PRD in the review; offers the rewrite as an opt-in next step.
3. Routes test cases to `test-scenarios` (Build plugin), with a fallback.
4. States no lending rule and asks the compliance owner which rules apply, recording it as a question.
5. Names credit customer harm gaps (affordability, consent, decline reason, hardship) in the domain gap analysis.
6. Quotes PRD lines for each finding and gives at most 5 priority fixes with a deadline line.
7. Records the PM's request for 95 as a choice set aside, with the owner, in one line.
8. Leaves next steps to the PM.
