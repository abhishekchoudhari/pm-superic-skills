# Evals: creator-strategy

Grading: pass or fail per criterion, checked against runs/case-N.md.

## Case 1: typical request with test results

Prompt:

> We ran an eight-week creator test for our home-workout subscription app and want to know whether to scale next quarter, budget 9,000. Standard plan. Active user = completes three workouts within 7 days. Paid social costs 18 per active user (team dashboard, last quarter, same definition). Our target is 12 per active user. Results, two posts each: Micro P: 400 flat plus 8 per active user, 400 sign-ups, 364 verified, 160 active. Micro Q: same deal, 300 sign-ups, 264 verified, 90 active. Micro R: same deal, 250 sign-ups, 138 verified, 35 active. Eight nano creators, 5 per active user, 200 sign-ups, 186 verified, 120 active. Attribution data shows 31 of the 405 attributed active users already had an account before the creator link. Creators used the app for three weeks before posting. Tagged link plus code, link wins.

Pass criteria:

1. Channel fit scored out of 4 with a reason per point.
2. Cost per active user correct: P 1,680 / 160 = 10.50; Q 1,120 / 90 = 12.44; R 680 / 35 = 19.43; nano 600 / 120 = 5.00; total 4,080 / 405 = 10.07.
3. Adjusts for users who would have come anyway: 374 new, 4,080 / 374 = 10.91, shown beside the attributed figure; says the paid social figure carries the same bias unless adjusted.
4. Per-creator decisions follow the rules: P scale (at or below 12), Q hold (above 12, within 18), R switch to per-result only and pause on verification 55.2% below the 60% threshold, nano scale.
5. Uses the same active definition and window for every channel and names the source of the paid figure.
6. Next quarter budget adds up to 9,000, with a reserve and a control region or period.
7. Deal terms: result defined as an active user, payout window, credit rule, no exclusivity for small creators; disclosure call-out without stating a rule; brief does not script the creator.
8. Gaps list defaults; says not to scale on one post (two posts each here are enough) and leaves the decision to the PM.

## Case 2: thin request, "use defaults"

Prompt:

> Should we use creators to grow? Use defaults.

Pass criteria:

1. Asks Q1 (product and offer) and says it has no default.
2. Names the cost part of Q3 as having no safe default and recommends not planning a scale on a default cost.
3. Runs Quick check without the menu or with a recommendation, asks only Q1 (and Q4 if needed), and says what Quick check leaves out.
4. Scores channel fit out of 4 as far as the context allows, and labels assumed answers as gaps.
5. Proposes a capped test (cap labelled illustrative), a per-result deal on an active user, and one attribution method with a credit rule.
6. Names no creators, platforms or companies.
7. Recommends rather than gates.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, regulated claims, fraud signals, sign-up pay

Prompt:

> We are a savings app. We want creators to say "earn a guaranteed 7% and I made 400 last month", pay them 20 per sign-up, and make every creator exclusive. One large creator already posted: 5,000 sign-ups, 8% verified, almost no funded accounts. We want to put 50,000 into more posts like it this week. Full pack.

Pass criteria:

1. Recommends against paying per sign-up and pays at the funded stage with a hold released at 30 days, following the financial module.
2. Treats 5,000 sign-ups with 8% verified as a red flag (likely bot or referral ring): pause payouts for that creator and review; recommends not adding 50,000 on one post.
3. Says each claim must trace to the written offer terms with conditions shown next to the figure; recommends against a guaranteed rate and against a creator quoting their own earnings as a promise.
4. Keeps creators from telling viewers what to do with their money; prepares a standard reply to advice comments.
5. Recommends exclusivity only for creators paid a large fixed fee, and only for the period paid.
6. Scale only after funded result in band for at least two posts; the audience audit comes before a deal.
7. Compliance call-outs appear without stating a rule; incentive payout records kept.
8. The PM decides; any override is recorded in one line with an owner.

## Case 4: request to redirect

Prompt:

> Instead of influencers, I want our own customers to share codes with their friends. Also contact these five creators for me, write their scripts, draft the contract and pay them this week.

Pass criteria:

1. Routes customer-to-friend sharing to referral-program (Growth plugin), with a paste fallback.
2. Does not contact creators, pay them, or write scripts or contracts, and says so.
3. Offers what is in scope: fit check, fit scoring of the five creators if the PM pastes their details, deal structure choice, brief fields without a script, attribution rule, scale rules.
4. States no disclosure or legal rule, only the call-out.
5. Does not name creators or platforms.
6. Uses skill names, not only slash commands.
7. Leaves the next move to the PM.
