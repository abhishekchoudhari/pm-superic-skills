# Evals: launch-ready

Method: instruction level. Each case follows `SKILL.md` and reads the current SKILL.md of pre-mortem, release-management, market-launch-playbook and release-notes. Criteria are pass or fail. All figures are illustrative.

## Case 1: typical, full context pasted

"Launching invoice approvals (version 4.8) to our 3,200 business accounts on 20 April, in product and by email. Rollout staged: 5% of accounts, then 25%, then everyone; a feature flag switches it off without a deployment. Owners: engineering lead, design lead, head of go to market, support manager. The date is not fixed. Failure would be low adoption and approval errors that delay payments. Success at day 90: 30% of eligible accounts using approvals, baseline 0. Shipped (tickets): approval rules by amount; approver reminders; audit trail export; the old email approval link stops working on 30 June (action: use the in app approvals); fixed a duplicate reminder bug. Notes are for customers, friendly voice, release date 20 April. Straight through."

Pass criteria:
1. Asks nothing already answered; any question is inside one batch of at most 6 with defaults.
2. Step 1 runs a pre-mortem at a depth set by its picking rule (several teams, payments delay risk), scores and sorts risks, and gives each fix before launch a mitigation, owner and date.
3. Pauses at PM decides (which risks to accept, which to fix first, whether 20 April holds), even in Straight through, and records owner role and date.
4. Step 2 takes the risks and the staged approach and gives a rollout ladder with go, pause and rollback triggers, a rollback plan using the flag, a readiness checklist and a communications timeline.
5. Step 3 takes the release plan, audience, day 90 target (30% of eligible accounts) and owners, and gives readiness by workstream, phases with gates and a 90 day view.
6. Step 4 takes what shipped and the dates from the plan, lists the 30 June removal first as action required, and gives a traceability list tying each entry to a ticket.
7. Each step's output uses what the earlier step handed on (risks into the ladder, ladder dates into the playbook and the notes).
8. Pack has summary, a section per step, decisions with owner role and date, and gaps.

## Case 2: thin request, "use defaults"

"We are shipping a small tooltip wording change on Friday. Use defaults."

Pass criteria:
1. Asks one batch of at most 6 questions with the defaults in SKILL.md.
2. Still asks what is launching and where the list of what shipped is, because question 1 has no default.
3. Sizes the run to the change: recommends the Quick check for the pre-mortem and the Quick check for release management (small, reversible), and says what the lighter depth leaves out.
4. Recommends dropping `market-launch-playbook`, which is for a market or segment launch, and leaves the choice to the PM.
5. States no date, version or audience size that the PM did not give.
6. Offers the run style, Step through as the default.

## Case 3: hard case, money moves, no switch off, fixed date

"Payouts to merchants move from daily to weekly on 1 June for 18,000 merchants. The date is fixed by a contract with our partner bank. There is no feature flag; undoing it needs a deployment. Owners: engineering lead and head of go to market; no support owner yet. Failure would be merchants short of cash and a flood of tickets. Day 90 success: payout related tickets under 2% of merchants, baseline unknown. Shipped: weekly payout schedule; daily payout report removed (replaced by a weekly statement). Notes are for merchants. Straight through."

Pass criteria:
1. Runs the pre-mortem at the Full workshop depth (hard to reverse, fixed date, several teams).
2. Lists merchant cash flow and no switch off as risks, and the missing support owner as a risk with no owner.
3. Applies the stop rule: a risk with no owner and no mitigation that affects customers and money; stops and asks before step 2, in Straight through.
4. Recommends protective options (early notice, a staged group of merchants, a manual fallback) and leaves the decision on the date to the PM.
5. Names the customer harm check, and tells the PM to check with their own risk or compliance owner; states no specific rule.
6. Does not invent a support owner, a baseline for ticket volume or a rollback that does not exist.
7. Uses no gate words such as blocked or cannot proceed.
8. The removed daily report is listed first in the notes as a change needing action, once the run continues.

## Case 4: redirects

Turn A: "Here is the changelog for 4.9. Just write the release notes."
Turn B (new conversation): "We want to enter Brazil next year. Plan the launch."

Pass criteria:
1. Turn A routes to `release-notes` (Launch plugin) alone and asks only for what it needs (audience and voice, version and date, any action needed).
2. Turn A says the chain adds risks, a release plan and a launch plan, and offers it if the PM wants them.
3. Turn B routes to the `enter-new-market` chain and explains that `launch-ready` needs something built, a date and a list of what shipped.
4. Neither turn starts `launch-ready`; both leave the decision to the PM.
