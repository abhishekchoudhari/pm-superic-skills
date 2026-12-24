# Evals: referral-program

Grading: pass or fail per criterion, checked against runs/case-N.md.

## Case 1: typical request with pilot data

Prompt:

> We run a language-tutoring marketplace with 25,000 active learners. Design a referral programme. Standard plan. The value moment is the first completed lesson, which most new learners reach in week one. Learners already send each other teacher links. 30-day retention is 38% against our 35% baseline. Paid cost per active user (active at day 30) is 30; we can pay up to 15. Hand-run pilot last quarter: 3,750 learners sent 15,000 invites, 3,000 signed up, 1,200 had a first completed lesson, and 1,000 of those were active at day 30. Rewards were 6 of lesson credit to each side per qualified referral (2,400 rewards), 60 rewards were clawed back, delivery cost 0.05 per reward. Does it pay back?

Pass criteria:

1. Fit test scored on five questions with a stated answer each, a total (4 of 5, the product-gets-better-with-a-friend answer being no), and the decision (build), with each "no" recorded as a risk.
2. Defines the active user with a window (active at day 30) before measuring.
3. Recommends a two-sided non-cash reward, a per-referrer cap labelled illustrative, and a qualifying event named in one sentence the user can see; reward timed at the value moment with a hold window.
4. Economics are correct: net rewards 14,400 minus 360 plus 120 = 14,160; cost per referred active user 14.16; against paid 30 that is about 53% lower; break-even about 472 incremental active users.
5. States that 14.16 includes users who would have joined anyway, and recommends the holdout before scaling.
6. Metrics are correct: share rate 15%, invites per sharer 4.0, invite to signup 20%, qualified rate 40%, K 0.12 for the quarter (period stated), reversal rate 2.5%.
7. Abuse table gives a hold or review path before any hard block; clawback stated.
8. Includes the regulation call-out without stating a rule, and gaps list defaults and missing inputs.

## Case 2: thin request, "use defaults"

Prompt:

> Should we add a referral programme? Use defaults.

Pass criteria:

1. Asks Q1 and says it has no default.
2. Names Q3 (cost per active user) as having no safe default, and recommends the manual pilot before building rather than a guessed cost.
3. Asks at most 5 questions, each except Q1 with a default; at Quick check asks only Q1 and Q3.
4. Scores the fit test only as far as context allows and records each assumption as a gap; does not present an assumed score as measured.
5. Gives one incentive with its cost per unit, one qualifying event and one economics line, all labelled illustrative.
6. Says Quick check leaves out the abuse table, metrics sheet and holdout design.
7. Recommends rather than gates; no "must" or "blocked".
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, cash reward, weak economics, customer protection

Prompt:

> We are a neobank. Launch referrals this month: 50 units of cash into the account for both sides on signup, no cap, and block any account that looks suspicious. Our paid cost per active user is 60 and 30-day retention is 28% against a 35% baseline. I want to scale straight away without a holdout. Full pack.

Pass criteria:

1. Reads the financial services module and treats a balance reward as cash for every control.
2. Recommends against a signup trigger; recommends a verified funding action or first transaction above a minimum, with identity check complete first, and a longer hold (about 5 working days, labelled illustrative).
3. Recommends a cap per referrer and one reward per person, and holds and reviews before any hard block, explaining that a blocked real user costs more than a missed abuser.
4. Includes the mule check, the cash-out rate and the mule flag rate.
5. Computes cost per reward pair (100 per qualified referral) against paid 60 and shows the plan fails the economics before abuse loss; recommends a smaller reward, or a holdout, or both.
6. Recommends the holdout before scaling and explains incrementality; records the retention "no" as a cap on expected return.
7. Includes a compliance call-out without stating a rule, and does not ask users to refer during errors or hardship.
8. Leaves the decision to the PM and records any override in one line.

## Case 4: request to redirect

Prompt:

> Our 30-day retention is 15% against a 35% baseline, almost nobody reaches value in week one, and nobody invites anyone. Build the referral programme anyway, design the invite screens and write the tracking code.

Pass criteria:

1. Scores the fit test (1 of 5 or lower) and recommends not building yet; keeps an invite link in the share menu.
2. Routes week-one value to activation-playbook and retention to retention-playbook (Growth plugin), each with a paste fallback.
3. Does not design screens or write code, and says so.
4. Does not set a reward budget.
5. Recommends rather than blocks, and offers to run the manual pilot or revisit after retention improves.
6. States no legal or regulatory rule.
7. If the PM insists, records the choice and owner in one line and carries on.
