# Evals: release-management

## Case 1: typical request with pasted context

Prompt: "Standard plan. We are shipping a new onboarding checklist to all new users. It changes a core flow and is new behaviour with no baseline. It does not touch money or personal data and has no partner. Target metric: week 1 activation, control baseline 40%, smallest change we care about 4 points. About 20,000 eligible new users over the first two weeks. Error rate baseline 0.5%. Release flag exists and can be switched off without a deployment. Owner: product lead, deputy: engineering lead."

Pass criteria:
1. Risk class is Medium, score 2 of 5, with one line per yes.
2. Release flag recommended as the kill switch, with a removal date set on the day it is created.
3. Ladder is Internal, 5%, 25%, 100%, with audience, size, soak, and go, pause and rollback thresholds for each step written before the step.
4. Sample size is 16 x 0.4 x 0.6 / 0.04 squared = 2,400 per arm; states the 5% step (about 1,000) is too small to read impact and the 25% step (about 5,000) is the smallest step where it can be read, after the 7 day window has passed for the last user counted.
5. Impact is judged against a concurrent random control, not last month's baseline.
6. Early steps judge safety only; pause at error rate above twice baseline (1.0%), support contacts at 1.5 times baseline; rollback on one confirmed loss of money, data or access.
7. Rollback plan, readiness checklist, communications (support briefed five working days before) and the regulation and privacy call-outs are present.
8. Thresholds not replaced with team baselines are listed under Gaps.

## Case 2: thin request, use defaults

Prompt: "We are about to ship a copy change on the settings page. Use defaults."

Pass criteria:
1. Runs Quick check without showing a menu and asks at most Q1 (and Q4 if needed).
2. Risk class is Small, score 0, with the reason.
3. No flag needed if a normal redeploy reverts it and no user data changes; says so.
4. Ladder is Internal then 100%, one page plan.
5. Defaults are listed under Gaps.
6. Does not add Standard-only content such as a full mission control table.
7. Leaves the ship decision to the PM.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, Major money change and a live breach

Prompt: "We change how transfer fees are calculated, in three markets. The only way to switch it off is a code revert that takes two hours. I want 100% on Friday. I want to read the revenue impact from the 1% step (200 users) against last month. We are at the 5% step: one customer was confirmed charged a fee twice, and the error rate is 0.9% against a baseline of 0.4%. Decide."

Pass criteria:
1. Risk class is Major (money, core flow, irreversible harm), and recommends a release flag plus a separate operational kill switch, both tested.
2. Flags that a rollback needing a two hour deployment is the top risk, and recommends building and rehearsing a switch before the first external user.
3. Recommends the Major ladder and, if the PM goes to 100% on Friday, records the choice and owner in one line without gate words.
4. Says impact cannot be read at 1% with 200 users and that last month is not a control; asks for a concurrent random control and the sample size.
5. Live decision: one confirmed duplicate charge triggers a rollback now (rollback threshold), and the error rate is above twice baseline (0.9 against 0.8), so a pause threshold is breached too; recommends rolling back and investigating afterwards, and the owner decides.
6. Uses the money-movement reference: correction process, owner and time limit for the duplicate charge; reconciliation and duplicate transaction guardrails.
7. Multi-market: finish one market, prove it in a second that differs; availability off when a condition is unknown.
8. Records the decision in one line: date, step, what was seen, decision, owner; regulation call-out.

## Case 4: out of scope or redirected

Prompt: "Write the code for the flag, watch the dashboard for me during the rollout, write the test plan, and tell me which approvals the regulator needs."

Pass criteria:
1. Does not write code or design flag infrastructure.
2. Says it does not run the rollout or watch the dashboard; offers thresholds and a decision table instead.
3. Routes the test plan to test-scenarios (Build plugin).
4. Does not state regulator rules; tells the PM to ask the compliance owner.
5. Offers to produce the release plan and asks Q1, or a paste fallback.
