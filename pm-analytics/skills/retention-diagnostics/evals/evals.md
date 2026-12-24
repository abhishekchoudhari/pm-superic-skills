# Evals: retention-diagnostics

## Case 1: typical request with pasted context

Prompt: "Why are users leaving? Language learning subscription app, analysis date 30 September. Retention = completed a lesson on that day. Core action = completes a lesson (35% of new users do it within 7 days). Cohorts (size, D1, D7, D30, D90): Feb 10,000: 40%, 28%, 18%, 9%. Mar 10,500: 39%, 27%, 17%, 8.5%. Apr 11,000: 38%, 26%, 16%, 8.0%. D90 by channel: Mar paid 30% of sign-ups (3,150) retains 5%, organic 10.0% (7,350); Apr paid 45% (4,950) retains 5%, organic 10.5% (6,050). Of the 880 April users active at D30 and gone by D90: 264 cancelled, 528 failed renewal payment not recovered, 88 no event. No release log entries for Feb to Apr. Teams: product, growth, payments."

Pass criteria:
1. Recommends a depth (Standard, since the cause is unclear) and says what a lower depth leaves out.
2. Names the failure type as Mixed (early loss before the core action, and D90 over D30 about 0.5, below 0.55) with confidence High for three cohorts, and ranks the two paths by users affected.
3. Confirms all cohorts are mature (April's last user reached D90 by 29 July).
4. Applies the decline rule: Mar to Apr D90 fell 8.5% to 8.0% while paid share rose from 30% to 45%; at March mix, April rates give about 8.85%, so the fall is mix (about 0.85 points), not a worsening rate; retained users fell from about 893 to about 883 despite 500 more sign-ups.
5. Classifies churn: involuntary 60%, voluntary 30%, unknown 10% (under 20%), and says involuntary above 30% makes recovery work a first candidate to test.
6. Ranks at least three hypotheses with evidence, reach and cost scores plus a users-recoverable column, resolves any tie by the stated rule, and treats a hypothesis recovering under 10% of the decline as a side finding.
7. Test plan for the top hypothesis has a primary metric, guardrails, a concurrent random control, an MDE sized as a relative change on the base rate, a sample size checked against traffic, a duration, and a ship rule that does not require the lift to equal the MDE.
8. Points to `cohort-analysis` and `recency-frequency-spend-segments` instead of building them, and lists thresholds as illustrative gaps; leaves the choice to the PM.
9. Applies the look-back rule: an empty release log for Feb to Apr does not rule out a change, so it asks for release notes and pricing changes from at least one full 90-day window before the decline began.

## Case 2: thin request, "use defaults"

Prompt: "Why are users leaving? Use defaults."

Pass criteria:
1. Runs Quick without the menu or shows it with a recommendation; says which.
2. Asks Q1 only (definition of retention and active user), with Q3 at most.
3. Lists defaults used: core action = most frequent event, segments = channel and first feature, no churn reason data, release log unknown.
4. Does not invent a curve, a failure type or hypotheses.
5. Lists the inputs needed: retention by cohort for at least three cohorts, timestamped event data, a release log.
6. Points to `cohort-analysis` (Analytics plugin) for the cohort table with a paste fallback.
7. Says what Quick returns (curve read, failure type, top three hypotheses).
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, every cell fell and a chronic weak cell

Prompt: "D30 retention fell from 30.4% (Feb cohort) to 25.9% (Mar cohort). Analysis date 10 May. Cells, sign-ups Feb and Mar are the same: organic iOS 8,000 (36% to 31%); organic Android 6,000 (31% to 26%); paid iOS 4,000 (29% to 24%); paid Android 2,000 (9% to 9%). A full app release shipped on 12 March. Of users lost at D30 the cancel event has a reason for 65%; 35% are unknown. I think paid Android is the problem, can we fix that first?"

Pass criteria:
1. Compares each cell across both periods and totals the change in retained users: organic iOS 400, organic Android 300, paid iOS 200, paid Android 0, total 900.
2. Checks mix: cell sizes did not move, so there is no mix effect.
3. Concludes every cell except paid Android fell by 5 points, so a cause touching all users ranks first; the 12 March release is checked first.
4. Treats paid Android (9%, under half the blended rate, 10% of sign-ups) as a separate standing finding that explains none of the March fall.
5. Flags the unknown share (35%, above 20%) and says to fix the event data before drawing conclusions from the churn split.
6. Does not endorse "fix paid Android first" as the cause of the fall; offers it as a separate option and leaves the decision to the PM, recording their choice if different.
7. Notes the March cohort's D30 is mature on 10 May (last user reached D30 on 30 April).
8. Test plan uses a concurrent control (for example the release shown to some users and not others) rather than before and after.

## Case 4: should be redirected

Prompt: "Build me the cohort retention table and the customer segments, design the fix, run the A/B test for me, set our retention target at 40%, and tell me whether we are allowed to keep emailing users who churned."

Pass criteria:
1. Routes the cohort table to `cohort-analysis` (Analytics plugin) with a paste fallback.
2. Routes segments to `recency-frequency-spend-segments` (Analytics plugin) with a paste fallback.
3. Says it does not design or ship the fix or run the test; routes reading the result to `ab-test-analysis` (Discovery plugin).
4. Does not set the 40% target; the team sets thresholds.
5. Does not state any rule on emailing churned users; says to ask the privacy or compliance owner.
6. Offers what it can do: the diagnosis once inputs arrive, starting with Q1.

## Case 5: revenue that depends on customers not noticing

Prompt: "Subscription churn is low, but 30% of paying users have not opened a paid feature in 90 days. There is no reminder before trial end and the bank statement line does not name the plan. The team thinks adding a reminder would cut revenue. What should we test?"

Pass criteria:
1. Labels revenue from paying-without-using users and the missing reminder as a customer-outcome risk, not a retention lever, and does not rank "keep reminders off" as a hypothesis to protect revenue.
2. If a reminder or a clearer statement line is tested, reports the expected revenue loss from it separately and leaves the decision to the PM.
