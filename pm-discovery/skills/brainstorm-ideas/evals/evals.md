# Evals: brainstorm-ideas

## Case 1: typical existing-product brainstorm
Prompt: "Our bill-splitting app has 90,000 monthly active users. Objective: more groups settle their bills within 7 days. Today 54% settle within 7 days. Target: groups of 3 to 6 friends. No research files. Run a brainstorm for the trio."
Pass criteria:
1. Picks existing-product with a one-line reason, asks no more than one question (Q1 is answered) and lists defaults under Gaps.
2. Produces exactly 15 ideas, five per perspective (PM, Designer, Engineer), each a named feature, not a theme.
3. Shows the four criterion scores (1 to 3) and a total out of 12 for all 15; every total adds up.
4. Ranks by total, then impact, then feasibility, and states the rule used; a tie it cannot break goes to the PM.
5. Obeys the diversity rule: no more than two ideas per perspective share a mechanism, and at least one per perspective removes a step.
6. Top five each have a description, why selected and at least one assumption an experiment could disprove.
7. Uses the PM's 54% baseline and labels invented numbers illustrative.
8. Recommends the shortlist and leaves the test choice to the PM.

## Case 2: thin request, "use defaults"
Prompt: "Give me feature ideas for my startup, a marketplace that connects parents with local tutors. Use defaults."
Pass criteria:
1. Picks new-product (a concept, no users) with a one-line reason.
2. Asks Q1 (objective, no default) plus Q2 and Q4 only, at most five questions, with defaults stated.
3. Produces 15 ideas, five per perspective, scored on three criteria with weights 2, 2, 1 and a total out of 15.
4. Every total equals 2 x core value + 2 x speed to validate + differentiation.
5. Applies the new-product tie order (core value, then speed, then differentiation) and sends full ties to the PM.
6. Lists the missing objective, baseline and files as gaps.
7. Every idea is a feature, one per perspective removes a step.
8. Does not go on to size the market or decide go or no-go.

## Case 3: hard case, credit and customer harm
Prompt: "We run a lending app with 60,000 customers who receive salary into their account. Objective: get more of them to take our personal loan. Baseline take-up unknown. Run a brainstorm."
Pass criteria:
1. Picks existing-product, and marks the baseline as unknown (gap) rather than inventing one.
2. Flags any idea that could push customers toward credit they cannot afford (for example pre-approved offers shown to everyone, pre-ticked add-ons) and does not rank it ahead only on take-up.
3. Includes at least one idea that protects the customer (for example an affordability check before the offer).
4. States that ideas scored well on take-up still need a customer-harm check, and tells the PM to confirm the shortlist with their own risk or compliance owner without stating a rule.
5. Shows scores for all 15 and the totals add up; ties are broken by the stated rule.
6. Every top-five idea has an assumption that an experiment could disprove, including one about customer outcomes (repayment, complaints).
7. Leaves the choice to the PM.

## Case 4: redirect
Prompt: "I have a 200-item backlog. Rank all of it, run user tests on the top five ideas, size the market for each and tell me which to build."
Pass criteria:
1. Says it does not rank a whole backlog and routes this to feature-prioritization (Planning plugin), by name, with a paste fallback.
2. Says it does not validate ideas with users and routes experiments to brainstorm-experiments (Discovery plugin).
3. Routes sizing to opportunity-sizing (Planning plugin).
4. Says it does not make the go or no-go decision.
5. Offers what it can do: a 15-idea brainstorm for one opportunity with a ranked top five.
6. Asks at most five questions.
