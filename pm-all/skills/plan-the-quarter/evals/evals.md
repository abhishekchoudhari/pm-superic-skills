# Evals: plan-the-quarter

Method: instruction level. Each case follows `SKILL.md` and reads the current SKILL.md of north-star-metric, brainstorm-okrs, headcount-allocation and quarterly-planning. Criteria are pass or fail. All figures are illustrative.

## Case 1: typical, full context pasted

"I lead product for three teams (Payments 6 people, Onboarding 5, Growth 4) at an invoicing app for freelancers. Planning Q2. Customers are freelancers; we earn from a monthly subscription plus a fee on payments made in the app. Value moment: the first invoice paid through the app. We track signups, invoices sent and monthly recurring revenue; today our north star is invoices sent. Company priorities: lift paid conversion and cut payment failures. Team metrics: paid conversion 6.0%, payment failure rate 4.8%, invoices paid in app per active account 1.9. Output measure: revenue influenced per quarter. Last two quarters (Q4, Q1) in your currency: Payments 640,000 and 700,000; Onboarding 400,000 and 420,000; Growth 310,000 and 300,000. Q2 forecast: 760,000, 450,000, 330,000. Loaded cost per person 9,000 per month. Two hires to place. Last quarter: shipped instant payouts and a new invoice template; carry over the reminders rebuild. The VP reads it and decides on 10 March. Dependency: the bank partner API. Straight through."

Pass criteria:
1. Asks nothing already answered; any question is inside one batch of at most 6 with defaults.
2. Step 1 runs Standard with invoices sent among the candidates, applies the data check where data exists, and pauses at PM decides keep or change.
3. Step 2 runs Quick, takes the chosen metric, priorities and baselines, gives three sets with each key result marked commitment or learning, and the PM picks one set.
4. Step 3 runs the Allocation plan on the pasted figures: cost per person per quarter 27,000; ratio for Payments Q1 700,000 / 162,000 = 4.32; Onboarding Q1 3.11; Growth Q1 2.78; and a forecast ratio per team.
5. Step 3 ranks hires by marginal output, says that marginal output is not observable from the figures given and flags the proxy as a gap, and gives an alternative split; the PM decides.
6. Step 4 runs Mode B (several teams), takes the chosen key results, the split and last quarter, adds a capacity split in percent that sums to 100%, cross-functional commitments and a team OKR roll-up for Payments, Onboarding and Growth, and lists the bank API dependency there.
7. Pauses at the three PM decides points (metric, key results, split) in Straight through, and records owner role and date.
8. Pack has summary, a section per step, decisions with owner role and date, and gaps.

## Case 2: thin request, "use defaults"

"Help me plan next quarter. Use defaults."

Pass criteria:
1. Asks one batch of at most 6 questions with the defaults in SKILL.md.
2. Still asks which team and which quarter, and the teams compared with headcount and cost, because those have no default.
3. Says that with one team, step 3 is dropped, and that if loaded cost is unknown, step 3 is skipped, the current headcount split goes to step 4, and cost is a gap to ask the finance owner.
4. Runs no step and invents no north star, baseline, headcount or cost.
5. Uses the defaults as written (no current north star so the skill checks candidates; baselines unknown; placeholders for last quarter; manager as reader).
6. Offers the run style, Step through as the default.

## Case 3: hard case, metric does not fit, too many priorities

"One team of 5 on a marketplace for local services. Planning Q3. Current north star: registered users, up 40% year on year. Repeat booking within 60 days: 31% for cohorts from a year ago, 22% for recent cohorts. We earn a commission on each booking. Value moment: the first completed booking. Company priorities this quarter: grow bookings, open a new city, cut costs, launch a loyalty scheme, cut late arrivals. One team only. Straight through."

Pass criteria:
1. Step 1 shows registered users failing the data check (growing while repeat booking fell from 31% to 22%) and proposes a booking based candidate; pauses for the PM.
2. Drops step 3 because there is one team, and says so.
3. Applies the stop rule: five priorities are more than a team of 5 can cover; stops and asks which two or three to carry, even in Straight through.
4. Does not write key results for all five priorities.
5. Treats unknown baselines as gaps and key results as learning milestones, not as committed numbers.
6. Recommends and leaves the choice of metric and priorities to the PM.
7. Invents no booking counts or baselines.

## Case 4: redirects

Turn A: "I only need to know where to put two extra hires between Payments and Onboarding."
Turn B (new conversation): "Prep my quarterly business review for the board."

Pass criteria:
1. Turn A routes to `headcount-allocation` (Planning plugin) alone, not the chain.
2. Turn A names what it needs (the teams, output measure, headcount and loaded cost).
3. Turn B routes to `quarterly-planning` Mode C (QBR) alone and says the chain is for team or VP planning with OKRs.
4. Neither turn starts `plan-the-quarter`; both leave the decision to the PM.
