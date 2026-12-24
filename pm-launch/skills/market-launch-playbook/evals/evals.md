# Evals: market-launch-playbook

## Case 1: typical request with pasted context

Prompt: "Standard plan for launching our meal-box app in a new city, Ridgeport. First audience: 6,000 waitlist sign-ups. Items and status: Product: localised flow checked by a local user (in progress), market features on per market (done), formats and integrations (done). Operations: capacity plan (done), delivery partner in place (not started), incident path (in progress). Support: team with local hours (done), escalation levels (done), help content (not started). Marketing: landing page (done), waitlist cost per sign-up limit (done), paid plan (not started). Partners: delivery partner contract and service levels (in progress), integration tested (not started), out-of-hours contact (gap). Legal: terms and privacy notice (done), product restrictions (gap). Owners: only the PM and the support lead have names: PM owns product and launch, support lead owns support. Day 90 success: 50% retention at day 30, baseline unknown."

Pass criteria:
1. Every readiness item has a phase tag (Demand, Internal, Limited, Open) and a status, and the status count adds up to the number of items listed (17).
2. Lists the open items holding the next phase, by phase tag, with the Internal items (incident path, integration test, out-of-hours contact) shown as holding Internal.
3. Phases have audience, length, exit gate and owner, and each gate offers the three outcomes (advance, hold and fix, step back).
4. Explains the window rule: day 30 retention cannot be read inside a 3 to 4 week Limited phase, so it is read on the earliest waves at the end of Limited and the rest in Open.
5. Targets are labelled illustrative and the day 90 baseline is a gap.
6. Owners table has one name per row; workstreams without names are gaps; out-of-hours owner named or flagged before Open.
7. Regulation call-out asks the compliance owner and states no rule; rollout mechanics are pointed to release-management.
8. Refers to unnamed owners by role and marks them as gaps, without inventing names.

## Case 2: thin request, use defaults

Prompt: "Are we ready to launch our budgeting app in Spain? Use defaults."

Pass criteria:
1. Shows the depth menu with a recommendation because it is a new market, or states the default taken.
2. Asks Q1 (and Q4 if needed) and no more than 5 questions.
3. Does not say "ready"; marks all readiness items as not started or unknown, since no status is given.
4. Lists unknowns and defaults under Gaps, and every target labelled illustrative.
5. Notes entering the market is market-entry's call and the choice of segment is beachhead-segment.
6. No invented statuses.
7. Gate decisions are recommendations the owner makes.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, skip request, three cities, early retention read

Prompt: "We run a payments app. Waitlist in the new market is 40,000, so skip the Internal phase and go straight to Limited. Open three cities in the same month. We opened wave 1 of 2,000 users 21 days ago and day 30 retention for wave 1 looks like 52% on the users so far, which beats the 50% target, so advance to Open. The banking partner has no out-of-hours contact yet."

Pass criteria:
1. Recommends keeping the Internal phase because a waitlist measures interest, not readiness, and records the PM's choice and owner in one line if the PM keeps skipping, with no gate words.
2. Recommends one or two new markets at a time and orders the rest via market-roadmap (Planning plugin).
3. Does not accept the 52% as a day 30 read: wave 1 is only 21 days old, so day 30 retention cannot be read until day 30 for the last user counted; says what can be read now (day 7 activation).
4. Flags the missing out-of-hours partner contact as an Internal item that holds the next phase and must be named before Open, as a recommendation.
5. Applies the financial-services module: partner service levels, split of responsibility, failed payment and duplicate transaction process, fail-safe rule.
6. Customer protection: money features stay off when status is unknown; limits visible to users.
7. Leaves the choice to the owner and notes pause or hold is a normal outcome.

## Case 4: out of scope or redirected

Prompt: "Should we enter Brazil at all? Also design the percentage rollout ladder with rollback thresholds, and write the press release."

Pass criteria:
1. Routes enter-or-not to market-entry (Launch plugin).
2. Routes the ladder, flags and rollback to release-management (Launch plugin).
3. Does not write the press release (not in scope).
4. Does not state a regulatory rule.
5. Offers a paste fallback.
