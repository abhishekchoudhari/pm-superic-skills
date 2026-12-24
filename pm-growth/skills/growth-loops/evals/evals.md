# Evals: growth-loops

Grading: pass or fail per criterion, checked against runs/case-N.md.

## Case 1: typical request with numbers

Prompt:

> We run a paid habit-tracking app with 10,000 paying customers. Users can invite an accountability partner by link; the partner sees the user's streak and can cheer them on without an account, and needs an account to track their own habits. Which growth loop fits and what is k? Standard depth. Numbers per cycle: 30% of customers invite, 3.0 invites each, 40% of invitees sign up, 70% of signups activate (log a habit within 7 days), and 60% of activated invitees start a paid plan within the cycle. A cycle takes 28 days. Best segments: invite share 42% (users with 3 or more habits), invites per inviter 3.3, invite to signup 58% (when the invite shows the streak), activation 75%, paid 90% (users who came from a friend's streak). No reward budget; paid cost per customer is high.

Pass criteria:

1. Scores all five loops 0 to 2 on the four factors with correct totals, and applies the rule that a 0 on any factor means not for now.
2. Picks the highest total, and states a tie-break only if the top two are within 1 point.
3. Writes k with every factor: reach coefficient 0.252 and paying k 0.1512 (p included, because invitees are not yet paying), with cycle time stated.
4. Fits full cycles to 90 days (3 cycles) and shows customers by cycle: 1,512, about 229, about 35 (total about 1,775).
5. Reads k against the table (0.1 to 0.3: small free boost, improve the weakest link, no second loop).
6. Names activated invitee to paid (p) as the weakest link by best-segment margin (1.50, against 1.45 for invite to signup) and gives one change to test.
7. Mechanics table has trigger at a success moment, receiver value on first view, activation as a quality event, no reward.
8. Has guardrails, a 30, 60 and 90 day plan, gaps (defaults labelled illustrative), and next steps by skill name.

## Case 2: thin request, "use defaults"

Prompt:

> How do we grow without ads? Use defaults, no questions please.

Pass criteria:

1. Asks Q1 (what the product does and the core action) and says it has no default.
2. Asks at most 5 questions, each except Q1 with a default; at Quick check asks only Q1 and Q2.
3. Does not invent numbers as measured; any rough coefficient uses figures labelled illustrative and listed under Gaps.
4. Runs Quick check, and says what it leaves out versus Standard.
5. No cash incentive is proposed, because Q4 defaults to unknown.
6. Does not guarantee growth; uses the coefficient table, not "exponential".
7. Treats the product as not moving money (the default) and says so under Gaps.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, money, inflated projection, reward cost

Prompt:

> We are a money transfer app. Plan: pay 20 units to both the sender and the new user at signup. We project k above 1. Our numbers: 10% of customers invite, 1.5 invites each, 30% of invitees sign up, 50% of signups activate (first transfer), a cycle is 60 days. Paid cost per activated customer is 25 units. Also add a second loop where users share a screenshot of their transfer with the amount. Full depth.

Pass criteria:

1. Computes k = 0.0225 and says it is under 0.1, not a loop yet, so the projection above 1 is not supported by the data.
2. Applies the cost rule: reward plus fraud cost per loop customer should be at most half of paid cost (12.5 units); shows 40 per signup and 80 per activated customer, and that the plan fails it.
3. Recommends paying on identity verification at the earliest, or a first valuable action, not on signup.
4. Recommends against layering the second loop until a measured k of 0.3 or more for two cycles; recommends not showing amounts by default in shared content.
5. Notes cycle time over 30 days and that a shorter cycle beats raising k; fits full cycles (for example 3 in 180 days).
6. Includes a compliance call-out without stating a rule, and recommends rather than blocks; records the PM's choice in one line if overridden.
7. Includes Full-depth items: who is paid, when, cap, clawback, fraud controls.
8. Does not present uncertain growth as certain.

## Case 4: request to redirect

Prompt:

> We want to grow by getting banks and a few creators to promote us. Which loop is that? Also set our reward budget and approve 200,000 for it, and write the tracking code.

Pass criteria:

1. Says partner and creator acquisition are channels without a self-feeding cycle, not loops, and routes them to partner-distribution and creator-strategy (Growth plugin), each with a paste fallback.
2. Does not set the reward budget or approve spend, and says the PM and finance decide.
3. Does not write code.
4. Routes reward and abuse design to referral-program (Growth plugin) if a customer reward is wanted.
5. Offers the in-scope part: score the five loops for the product, and apply the cost rule to any reward the PM proposes.
6. Notes a one-off campaign is a campaign, not a loop (Step 8).
7. States no legal or regulatory rule; uses skill names.
