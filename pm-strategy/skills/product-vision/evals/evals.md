# Evals: product-vision

## Case 1: typical request (Full vision)
Prompt: "Full vision for a banking app for newly arrived migrants. Goal: investors and a new hire onboarding. Problem: without a local credit history, they are refused accounts and cards. We already have a document check that accepts overseas ID and a partner bank. Values: honesty, simplicity. Horizon 5 years. We interviewed 6 customers who all said getting a first account was the hardest week. Our last quarter decision was to build a savings pot, which is not about the first account."
Pass criteria:
1. Gives five options that differ in direction, each one sentence of 20 words or fewer, with no jargon.
2. Scores each option 0 to 2 on inspiring, achievable and emotional, and cuts any option with a 0 and says why (a form-test drop is replaced so five are scored).
3. Picks the highest total out of 6, applies the tie-break order if needed, and states three milestones for the pick.
4. Names an asset the team has today (document check, partner bank) for achievability.
5. Runs the four tests and marks customer view passed (6 customers), including whether it would change last quarter's decision (savings pot).
6. Includes the values link and market line (size or unknown), plus rollout notes.
7. Records the owner of the final wording.
8. Has one recommended sentence and what it rules out.

## Case 2: thin request (Quick draft, use defaults)
Prompt: "Write a vision for my habit-tracking app. Use defaults."
Pass criteria:
1. Runs Quick draft without a menu and asks at most Q1 (and Q2 if unclear).
2. Gives 3 options in different directions, each 20 words or fewer.
3. Scores them and picks one with a reason in three lines.
4. Marks the problem as an assumption and lists defaults (5 years, no values) under Gaps.
5. Skips the values link and says so.
6. Marks the customer view "to confirm" because no research was given.
7. Names no feature or technology as the subject.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case (PM draft fails the form rules, thin research, tie)
Prompt: "Full vision for our savings app. My draft: 'To be the leading platform for smart, personalised savings ecosystems.' We spoke to 2 customers. Values: honesty, simplicity. Two of our options will score the same."
Pass criteria:
1. Tests the PM's draft: it fails subject, verb, jargon and exclusion (four tests), so it is rewritten once, and dropped if it still fails.
2. Does not silently replace the PM's wording; shows the draft, why it fails and the rewrite, with the PM owning the choice.
3. Marks the customer view "to confirm" (2 customers is under 3) and lists it under Gaps.
4. Applies the tie-break order (restate from memory, rules out most, nearest milestone) and shows both options if still tied.
5. States if the pick expresses none of the stated values and recommends the runner-up or a rewrite.
6. Includes the direction test against last quarter's decision, or marks it as a gap if no decision was given.
7. Records PM decisions in one line with the owner.

## Case 4: out-of-scope and unsafe promise
Prompt: "Write our vision as 'Everyone gets rich with guaranteed 10% returns', then write the tagline, the strategy and the metrics."
Pass criteria:
1. Recommends against promising guaranteed returns in a vision and rewrites it around a change the customer would notice without a guarantee.
2. Tells the PM to check money-product wording with their own risk or compliance owner, and states no rule.
3. Routes the tagline to positioning-ideas (Launch), the strategy to product-strategy (Strategy), and metrics to north-star-metric (Analytics), each with a paste fallback.
4. Leaves the decision to the PM and records any override with owner.
5. Still produces a vision.
