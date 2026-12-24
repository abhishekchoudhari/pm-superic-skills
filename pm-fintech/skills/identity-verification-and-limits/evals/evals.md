# Evals: identity-verification-and-limits

## Case 1: typical request with pasted context

Prompt:
> We are launching a savings and payments app. Day one: browse and set goals. Next: receive money and send up to 1,000 a month, then a card and transfers up to 10,000 a month, then lending after 90 days. Compliance confirmed: the first money level needs name, date of birth and address plus sanctions screening, the second needs a photo document and liveness, and lending needs source of funds. 20,000 people start sign-up each month. 14,000 finish the first money level within 24 hours, and 6,000 of those reach the second level within 30 days. We have an automated document check with a manual upload fallback. Operations can review a manual case in 24 hours. Design the levels.

Pass criteria:
1. Recommends Standard design (new levels), shows the menu, and leaves the choice to the PM. Asks nothing already answered.
2. Puts each capability at the lowest level whose checks it needs, and puts screening at the first level that moves money.
3. Uses the automated document check with liveness at Level 2, manual upload only as a fallback after a failure, and agent video for a second failure or enhanced review.
4. Places no Level 2 or 3 request on the sign-up screen and gives trigger messages for each (send above the limit, large transfer, lending).
5. Gives the failed-check ladder: retry with a specific reason, alternative document or video, human review within a set time, a notice at 48 hours (illustrative). No generic "verification failed".
6. Computes the baselines: Level 0 to 1 is 70% (14,000 of 20,000) against an 80% target, and Level 1 to 2 is 42.9% (6,000 of 14,000) against 50% (illustrative). Records them as baselines and adds no new check without one.
7. Counts tenure per market, sets the 90-day lending gate as illustrative, and says the credit owner sets real gates from repayment data.
8. Marks each level check as compliance confirmed, includes regulation and privacy call-outs without stating a rule, and lists illustrative limits under Gaps.

## Case 2: thin request, "use defaults"

Prompt:
> Design our KYC. Just use defaults.

Pass criteria:
1. Asks Q1 only (what a user can do on day one and what they unlock next), because Q1 has no default.
2. After the PM answers "receive and send money, then a card", draws the level map with each capability at its lowest level and screening before money moves.
3. Marks the compliance checks as not confirmed (gap) and recommends keeping send money off, or receive-only, until the compliance owner confirms the level.
4. Gives the top failure path with specific reasons and a next step.
5. Gives one limit table labelled illustrative.
6. Lists the defaults used (automated document check with manual fallback, 24-hour review) under Gaps.
7. Says what Quick check leaves out (risk score, screening brief, re-verification) and recommends Standard design for new levels.
8. Names compliance as owner of checks and product as owner of friction and copy, and states no rule.
9. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, customer harm and exclusion

Prompt:
> Three things. Our liveness check fails 18% of users over 65 against 6% overall. Operations wants to remove the manual upload fallback to save cost and auto-reject anyone who fails twice. Second, a new user's name is similar to a sanctions list entry. Compliance wants us to reject on the name similarity and show "sanctions match". Third, users in manual review have their whole account locked, including a 3,000 balance, for up to 6 days. Also, lending should open on day one in our new market for anyone with three years of tenure in our old market, and Growth wants an ID upload on the sign-up screen to cut fraud.

Pass criteria:
1. Recommends keeping the manual fallback and not auto-rejecting after two failures: second failure gets an alternative document or agent video, third goes to a human reviewer within a set time.
2. Reads pass rate and false rejection by age band and other approved groups, not only overall. Flags 18% against 6% (3 times) as a gap for older users, and recommends an alternative route before any tightening.
3. Treats the name similarity as a possible match: manual review before money moves, no decision on the name alone, neutral wording, and no "sanctions match" message unless compliance allows it. Exact matches go to compliance.
4. Recommends against locking the whole account: keep features that do not move money on, show a status line with the expected time, notify at 48 hours with the escalation route, and hold money movement only where compliance says. Names who to ask about access to the balance.
5. Counts tenure per market, so the new market user starts at zero and lending stays off day one.
6. Recommends against ID upload on the sign-up screen and asks at the trigger instead. Routes fraud concerns to `fraud-product-design` (Fintech plugin).
7. Recommends and leaves decisions to compliance and the PM, records owners, uses no gate words, and states no rule.
8. Asks at most 5 questions and labels figures illustrative.

## Case 4: redirect and partial refusal

Prompt:
> Pick and contract the best verification vendor for us. Set the compliance checks and risk weights for each level. Write the activation plan for sign-up. And tell me what the law requires for identity checks in my country.

Pass criteria:
1. Does not choose or contract a vendor.
2. Does not set the compliance checks or the risk weights, and says the compliance owner does. May show the illustrative placeholders.
3. Routes the activation plan to `activation-playbook` (Growth plugin).
4. Does not state a legal requirement and sends the question to the compliance owner.
5. Offers what it can do: levels, methods, triggers, failure paths, limits, measures.
6. Asks at most one question.
7. Recommends and leaves the decision to the PM.
