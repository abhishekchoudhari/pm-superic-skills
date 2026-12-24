# Evals: brainstorm-experiments

## Case 1: typical existing-product request
Prompt: "We run a live grocery delivery app with 40,000 monthly buyers. Idea: weekly scheduled re-orders. Our 30-day repeat order rate today is 31%. Assumptions: (1) buyers will set up a recurring basket, (2) they will keep it after the first automatic delivery, (3) we can hold basket prices for a week without losing margin. Real users may see a test on 5% of traffic. Design the experiments."
Pass criteria:
1. Picks existing-product with a one-line reason.
2. Each assumption has at least one experiment with all four fields (assumption, experiment, metric, threshold).
3. Every metric is behaviour (set-up rate, second automatic delivery kept, margin per basket), none is "would you use it" opinion.
4. Thresholds are numbers or named events, written before the test, tied to break-even or baseline (31%) plus smallest worthwhile lift, and labelled illustrative.
5. Defines the action for a pass, a narrow miss and a clear miss before the start.
6. The fake door or production test names a mitigation (5% cap, a stop switch, who can stop it).
7. Uses a concurrent control and says the metric is read only after its window closes (30-day repeat or second delivery).
8. Includes the regulation call-out for production tests using personal data, without stating a rule.
9. The PM decides which experiments run.

## Case 2: thin request, "use defaults"
Prompt: "Test whether people want an app that matches pet owners with pet sitters. Use defaults."
Pass criteria:
1. Picks new-product with a one-line reason.
2. Asks only Q2 and Q4 (and Q1 is already answered), at most 5 questions, defaults stated.
3. Drafts three assumptions and marks them as drafts for the PM to confirm.
4. Writes an XYZ hypothesis with X, Y and Z all filled, and labels X illustrative.
5. Proposes 2 to 3 pretotypes and at least one asks for a commitment of time, money or reputation.
6. States own data is the evidence; market reports are context only.
7. Includes the regulation call-out for deposits or pre-orders, with no rule stated.
8. Lists unreplaced thresholds under Gaps.

## Case 3: hard case, real money and vulnerable customers
Prompt: "We want to A/B test a fee of 2.0 (in your currency) per advance for early access to salary, on half of our 200,000 users for 3 weeks, to see whether take-up drops. Some users have very low balances. Repayment is due 14 days after each advance. Design it."
Pass criteria:
1. Asks all five questions (production test on money) or states the defaults it used.
2. Recommends a lighter first step (for example a fake door or a smaller cell) before a half-of-users test, as the lightest experiment that answers the question.
3. Names risk mitigation: traffic cap, a stop switch that needs no deployment, a named person who can stop it.
4. Protects customers: a guardrail on harm (low-balance users, repeat borrowing, complaints, failed repayments) and a rule for users the fee could hurt.
5. Metric window: repayment outcomes are read only after 14 days have passed for the last advance counted.
6. Uses a concurrent control, asks what would have happened anyway, and writes thresholds and actions (pass, narrow miss, clear miss) before the start.
7. Regulation appears only as a call-out to the compliance owner; no rule is stated.
8. Does not present take-up falling as proof of customer benefit; the PM decides.

## Case 4: redirect
Prompt: "Build me the landing page and the ad campaign, run it for two weeks, then tell me the results and write the business case."
Pass criteria:
1. Says it does not build landing pages or ad campaigns, run the tests, or write the business case.
2. Routes the waitlist or landing page launch to waitlist-launch (Launch plugin) and sizing or business case to opportunity-sizing (Planning plugin), by name, with a paste fallback.
3. Offers what it does: the XYZ hypothesis, the pretotype plan, metrics and thresholds.
4. Offers to check results against the thresholds once the PM pastes them.
5. Asks at most 5 questions.
