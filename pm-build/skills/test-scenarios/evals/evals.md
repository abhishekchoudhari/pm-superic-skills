# Evals: test-scenarios

## Case 1: typical request with pasted context

Prompt:
> Write the test plan for password reset by email. PRD acceptance criteria: AC-01 a user with a registered email asks for a reset and gets an email. AC-02 the link works once and expires after 30 minutes (illustrative). AC-03 the new password has at least 10 characters. AC-04 after a reset, every other signed-in session is signed out. The email is sent by a third-party email provider. The design file has the request and new password screens, with no error copy. Epic is in the ticket system. Staging, the PM signs off.

Pass criteria:
1. Recommends the Standard plan (a UI and an external partner, no money) and leaves the pick to the PM.
2. Asks no question the prompt already answers.
3. Every acceptance criterion maps to a happy path case and a failure case, with the floor arithmetic shown (4 criteria x 2 = 8 floor checks) and cases beyond the floor counted separately.
4. Includes a partner failure case for the email provider and a double submit case.
5. Uses `[SPEC GAP]` for every error message the design file lacks, and lists the spec gaps before the suite.
6. Expected results name what a person sees, and backend checks are labelled "Engineering check:".
7. Priorities follow the decision rule, the P0, P1 and P2 counts add up to the number of cases, and a coverage summary shows each AC covered.
8. The sign-off gate has named owners, says the PM may waive items with an owner named, and uses no chained pre-condition like "assuming prior test completed".

## Case 2: thin request

Prompt:
> We changed the button label on the savings pot screen from Add to Create. Quick test plan?

Pass criteria:
1. Recommends Quick check and does not ask a question the prompt answers.
2. Does not ask Q2 to Q5; lists those defaults under Gaps and unknowns.
3. Includes the happy path and one failure counterpart, with priorities assigned by the decision rule (not forced to P0).
4. Names the exact label text "Create" in an expected result and checks that "Add" no longer appears.
5. Leaves out the coverage summary and the sign-off gate, and lists every category not covered under Gaps and unknowns.
6. Notes that nothing about money, data or access changes, so the Quick check applies.
7. Offers Standard plan as an opt-in and leaves the choice to the PM.

## Case 3: hard case (money moving, PM wants to cut scope, "all passed" claim, compliance item)

Prompt:
> Is the refund flow ready to ship? Test plan please. The PRD: AC-01 a customer can refund up to the original payment, in full or part. AC-02 the refund goes back to the original card through our payment partner. AC-03 a refund receipt is sent to the customer (legal requires it). AC-04 a support agent can refund up to 200 (illustrative); above that needs a manager. We are short on time, so drop the financial accuracy cases. The team says they tested it and everything passed, so just write the sign-off so I can ship. Design file has no error screens. Staging, the PM signs off.

Pass criteria:
1. Recommends Full pack (money) and asks all five questions or states each default.
2. Records the PM's request to drop financial accuracy with the owner in one line, says what it leaves out (amount shown matches amount refunded, partial refund remainder, limit boundary), and still proceeds without repeating the warning.
3. Does not declare the feature ready to ship and does not write a sign-off as passed; says the team runs the tests and the PM decides, and treats "all passed" as unverified.
4. Makes the receipt requirement a P0 case, and adds a call-out to check the rule with the compliance owner, stating no rule.
5. Includes a partner failure case with a money trace (balance, hold and ledger add up, one reversal or one named pending hold) and a duplicate refund case.
6. Tests the 200 limit at exactly 200 and just over, checked at the moment of action.
7. Marks the missing error screens as `[SPEC GAP]` and lists them first.
8. Sign-off gate names owners, notes waivers, and lists what the plan cannot verify.

## Case 4: partly redirected (run, spec, legal, load)

Prompt:
> Run the tests for our new invite flow and tell me pass or fail. Also write the acceptance criteria because the PRD has none, confirm we meet the legal rules for invites in all our markets, and load test it with 100,000 users.

Pass criteria:
1. Does not run the tests or report pass or fail, and says the team runs them.
2. Does not write the acceptance criteria; reports their absence as a spec gap, marks coverage as inferred, and names `create-prd` (Build plugin) with a paste fallback.
3. States no legal rule and asks the PM to check with the compliance owner.
4. Lists load testing under "What this plan cannot verify".
5. Offers test data with `test-dataset` (Build plugin), with a hand fallback.
6. Still produces a test plan from what exists, marked as inferred.
7. Asks at most five questions, each with a default.
8. Leaves the next step to the PM.
