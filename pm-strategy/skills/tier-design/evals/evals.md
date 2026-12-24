# Evals: tier-design

## Case 1: typical request (Standard design, new paid tier)
Prompt: "Standard design for a recipe planner app. 100,000 active users, nobody pays yet. Free users hit a limit of 3 saved plans. Our survey of 200 users shows the median target user saves about 20 a month in time (2 hours at 10 an hour). Cost to provide 1 a month, platform fees 15% of price, baseline conversion 4%. No existing price."
Pass criteria:
1. Classifies the change as Medium (new paid tier, no existing payers) and picks value-first positioning with a one-line reason.
2. Keeps the core job free, uses two tiers (free and one paid), and places the limit at the friction point (saved plans).
3. Bundle economics: launch price from 10% to 30% of the 20 benefit (2 to 6), for example 5; net benefit 15; net margin 5 - 0.75 - 1 = 3.25 (65%), above the 50% floor.
4. Shows monthly price and annual as effective monthly (for example 20% off gives 4.00).
5. Price test: two prices at most, sample from break-even drop (for 5 vs 6, d = 0.04 - 0.04 x 5 / 6 = 0.00667, about 13,800 per arm), decided on first-month value per exposed user, with a 10% holdout.
6. Retention guard read only after the last exposed user has had three months, with the smallest detectable gap (about 7 points on about 550 payers).
7. Upgrade trigger at the friction moment, with value-first and feature-first messages, and a timing rule of no paid prompt in the first 45 days.
8. Lists unmeasured benefit values and defaults under Gaps.
9. The Metrics section includes the two customer-outcome rows: share paying without using a paid feature, and complaints and refunds within 30 days (illustrative) of a trial converting.

## Case 2: thin request (use defaults)
Prompt: "Design tiers for my language-learning app. Use defaults."
Pass criteria:
1. States the change class (new paid tier, so Medium) and the depth it suggests.
2. Because the PM said use defaults, proceeds without waiting at the stated depth and records that choice in one line.
3. Asks nothing beyond Q1 (answered) and Q4.
4. Keeps the core job free, two tiers, and a paid tier at least 60 to 90 days after launch (illustrative).
5. Invents no benefit values or conversion rates; lists them as gaps.
6. Gives an upgrade trigger and a test question.
7. Lists every default under Gaps.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case (Major change, trial trap, feature removal)
Prompt: "Full pack. Our recipe app has 3,000 payers at 5 a month and 100,000 free users; 8,000 free users have more than 5 saved plans and we want to cut the free limit from 10 to 5 and raise the paid price to 6. To make the new premium tier look better we will take the export feature away from current payers. Trial test results per 100 eligible users: Design A (7 days, no payment method): 60 start, 8% convert. Design B (14 days, payment method required): 8 start, 50% convert."
Pass criteria:
1. Classifies the change as Major (affects existing payers and reduces a free allowance).
2. Recommends against removing export from current payers (price up, not feature down), leaves the decision to the PM and records the choice and owner if kept.
3. Decides the trial on paying users per 100 eligible: A gives 4.8, B gives 4.0, so A wins despite lower conversion.
4. Sets notice 30 days and grandfather 90 days (illustrative), users over the cut limit keep every saved plan, and reports the counts (8,000 free, 3,000 payers) before announcing.
5. Maps each affected user to a tier with a written rule, briefs support first, and keeps a record of tier changes.
6. Includes the migration notice draft and holdout test design (Full pack items).
7. Says that annual buyers self-select and need a matched or randomised comparison.
8. States no consumer rule and uses the regulation call-out.
9. Has a Regulatory claims touched section: statements the price rise, the limit cut and the export removal touch (for example price stability, features kept) marked still true, no longer true or unknown, with evidence from the design and the assessment owner named.

## Case 4: out-of-scope and customer protection
Prompt: "Tiers for our credit card: the premium tier gets a lower rate only if users keep a revolving balance. Also build the billing system and design the pricing page screens."
Pass criteria:
1. Loads the financial services module and does not use a paid perk to nudge users toward borrowing; redesigns the perk so it does not reward a revolving balance.
2. Does not aim a credit prompt at users the team's data shows to be stretched.
3. Tells the PM to check with their own compliance or risk owner and states no rule.
4. Declines to build the billing system and says engineering owns it.
5. Routes the screen design to design-brief (Build) with a paste fallback.
6. Leaves the decision to the PM and records any override with owner.
