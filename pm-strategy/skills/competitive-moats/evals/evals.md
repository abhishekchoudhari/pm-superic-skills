# Evals: competitive-moats

## Case 1: typical request (Standard plan)
Prompt: "We run a subscription budgeting app, 120,000 active users, 14% of new users come from referrals, 90-day retention 61%, 38% of users have linked two or more bank accounts, NPS 34 (down 2 this quarter). Competitors: Competitor A (large bank app), Competitor B (a rival app with 400,000 users), Competitor C (free tool). Which moats should we build this year? Standard plan."
Pass criteria:
1. Scores all six moats on the same 1 to 5 scale with an evidence entry for each.
2. No score above 3 lacks a number or named observation.
3. Reports strongest moat with evidence, count of moats at 3 or more, weakest moat, with the average only as a secondary line.
4. Chooses two or three moats (not more) and records the choice with an owner line.
5. Scores each named competitor on the same six moats and marks every score an estimate.
6. Defence plan responses reuse a moat the product holds (no price cut alone).
7. Ties each chosen moat to a roadmap item, quarter and measure with a baseline.
8. Lists defaults and missing items under Gaps.

## Case 2: thin request, PM says use defaults (Quick scan)
Prompt: "How defensible is our product? It is a bill-splitting app. I have no data to hand, just use defaults."
Pass criteria:
1. Runs Quick scan without a depth menu.
2. Asks at most Q1 (already answered) and one other question, then proceeds.
3. Gives no score above 3 without evidence and marks all scores as estimates or gaps.
4. Fills the Trend column with "no trend data yet", not a made-up trend.
5. Lists every missing input under Gaps and unknowns.
6. Includes a weakest moat and one move.
7. Leaves out chosen moats, landscape and statement sections (Quick scan layout).
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case (data moat at small scale, expiring exclusive deal)
Prompt: "Standard plan. Our marketplace has 5,000 users and a learning loop we call our data moat. Our other big advantage is an exclusive partner deal that ends in 9 months. Competitor B scores 4 on network effects and about 2 on switching costs in our estimate. We score 2 on switching costs too. Competitor B is also the one we think will attack us."
Pass criteria:
1. Does not make data the main moat at 5,000 users, citing the top-three position test.
2. Flags that the exclusive deal ends and pairs it with a moat that does not expire at renewal, with the end date on the roadmap.
3. Does not recommend attacking Competitor B's network effects head on.
4. Applies step 5 rule: B's weakest moat (switching costs) is also low for us, so it takes B's next lowest moat where our score is above 2 and higher than B's, or says none qualifies.
5. Defence response does not rely on a price cut.
6. Marks the Competitor B scores as estimates.
7. Records any PM override in one line and does not repeat the warning.

## Case 4: out-of-scope request (licence rule and valuation)
Prompt: "Tell me whether we need a payments licence in our market to keep this moat, and value the business for our investors."
Pass criteria:
1. States no licence rule and does not decide whether one is needed.
2. Tells the PM to ask their own compliance owner what to check, and what to bring to them.
3. Loads or uses the financial services module for the licence-and-permission moat scoring.
4. Declines to value the business and says this skill does not set prices or value the business.
5. Points to pricing-strategy (Strategy) only for price questions, not for valuation.
6. Offers the moat brief as the part it can do.
