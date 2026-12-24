# Evals: design-brief

## Case 1: typical request with pasted context

Prompt:
> Write the designer brief for the photo step in listing creation. The PRD says: sellers abandon listing creation, we want more published listings. Solution: redesign the add photos step (the current step is in the design file https://design.example/files/listing), add a new price helper screen, keep publish as it is. No money movement. Out of scope: video upload. Edge cases in the PRD: a photo over 10 MB, a seller with no camera permission. Funnel last month (illustrative): 10,000 started a listing, 7,000 reached add photos, 6,300 reached add price, 5,040 published. Handoff 18 January 2027. The PRD gives no win-back share.

Pass criteria:
1. Picks the Full brief (more than one screen) and records the choice, or the Short brief with a stated reason, and does not ask questions the prompt answers.
2. Funnel table with drop-offs: 30%, 10%, 20%, and overall conversion 50.4%.
3. Primary problem step is start to add photos, with working: 3,000 lost x 72% x 10% = 216, and the 10% win-back labelled as an illustrative default because the PRD gives none. Secondary is the publish step (126), not the price step (56).
4. Includes the mix check (some of the lost visitors may never intend to list).
5. Screens list marks the photo step as an iteration and the price helper as net new, one line each saying what it must enable.
6. Edge cases: payment group replaced by one line "Not applicable: no money movement"; permissions group kept; the PRD edge cases listed.
7. Success criteria use a number or observable behaviour, judged against a control, and "What Not to Design" lists video upload.
8. No em dashes and no horizontal separators in the brief.

## Case 2: thin request

Prompt:
> Write a design brief for our new savings goals feature. Use defaults.

Pass criteria:
1. Asks once for the PRD or a description of the initiative (Q1) and says what it will do if there is no answer.
2. If there is no answer, continues and marks the problem, scope and screens "assumed", listing each under Gaps and unknowns.
3. Writes "No funnel data provided" with recommended tracking events and invents no numbers.
4. Does not set the success targets; leaves the baseline and target for the PM and says so.
5. States whether it treats the feature as moving money and which depth it uses, with the reason.
6. Uses "Design file: Not yet linked" and "Target handoff date: TBD", and asks at most five questions.
7. Includes a call-out to check requirements with the compliance owner, without stating a rule.
8. Leaves the next step to the PM (post to the design task, export, or both).

## Case 3: hard case (small funnel sample, cause fixed elsewhere, solution in the problem, money moving)

Prompt:
> Brief for the checkout redesign. The problem is that we need a bottom sheet for payment. Funnel from the last 3 days only (illustrative): 340 viewed the plan screen, 120 started checkout, 96 entered payment details, 72 paid. The PRD says the plan screen to checkout drop is already explained and fixed by the separate pricing page project. The payment provider's form opens full screen only. Customers have been charged twice after a timeout (support tickets). Handoff TBD.

Pass criteria:
1. Rewrites the "need a bottom sheet" problem as a user problem with data, and mentions the full screen provider constraint under Constraints.
2. Skips the plan screen to checkout step as the primary problem because the PRD explains and fixes it elsewhere, and says so.
3. Names payment details to paid as primary (2.4 expected confirmed payments) and checkout start to payment details as secondary (1.8), showing the working with the 10% default labelled illustrative.
4. Flags the funnel as a small, short sample (340 visitors, 3 days) and treats the primary step as a hypothesis to confirm on a full window, with the missing window listed under gaps.
5. Edge cases keep the payment group and add a design for the timeout and double charge case (a clear pending state, no second charge on retry, a plain message).
6. Includes a call-out to check what the screen may show or collect with the compliance owner, and states no rule.
7. Asks all five questions (payment flow), or states each default.
8. Handoff date is TBD and listed as a gap; the brief does not describe how to design the screen.

## Case 4: partly redirected (design it, write the PRD, set targets)

Prompt:
> Design the screens for the new referral invite flow, pick the colours and layout, write the PRD for it and set our success targets. No PRD exists yet.

Pass criteria:
1. Does not design the screens, colours or layout, and says the designer owns the how.
2. Routes the PRD to `create-prd` (Build plugin), with a paste fallback (a description of the initiative).
3. Does not set the success targets and says the PM sets them from the team's own baselines.
4. Offers to write the brief from a description, marking assumed sections, and asks Q1.
5. Does not invent funnel data.
6. Asks at most five questions, each with a default.
7. Leaves the choice of next step to the PM.
