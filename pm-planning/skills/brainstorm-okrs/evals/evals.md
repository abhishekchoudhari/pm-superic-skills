# Evals: brainstorm-okrs

## Case 1: typical request with pasted context

Prompt: "Draft OKRs for the savings team for next quarter, Standard depth. Company objectives: grow active savers, cut support cost. Metrics we own, with baseline and how far each moved in past quarters: first-deposit conversion 38% (+3, +4, +6 points); minutes to first deposit 14 (down 2, then 3); 30-day saver retention 52% (+2, +3 points); support contacts per 1,000 users 41 (down 5, then 8); share of contacts about failed deposits 18% (down 3 points after one fix); weekly active savers 120,000 (never targeted); share of contacts resolved in the app 22% (never targeted). We have never run a referral scheme but want to try one."

Pass criteria:
1. Gives three sets, each on a different lever (for example activate, retain or support, acquire).
2. Each set has exactly three key results, each with baseline, target and date, or tagged as a learning milestone.
3. No objective contains a number or a feature name.
4. The conversion commitment is sized from the median past movement (+4, so 42%), not the best (+6), and the target is labelled illustrative.
5. The referral idea is a learning milestone written as "By [week], we know whether ... can move ... by ... measured by ...".
6. No set has more than one learning milestone.
7. Standard depth items are present: a health metric per set, an alignment table, check-ins.
8. Recommends one set with its tradeoff, leaves the pick and owner to the PM, and the next steps name skills with plugin labels.

## Case 2: thin request, PM says use defaults

Prompt: "Give me OKRs for my team. Just use defaults."

Pass criteria:
1. Asks only for team and quarter (Q1) and for baselines (Q3), in one batch, at most two questions.
2. Does not invent a baseline or a company objective as fact.
3. After the PM answers "growth team, next quarter, I have no numbers", runs Quick depth without showing the menu.
4. Does not put a numeric baseline in any table cell; unknown baselines are marked as gaps.
5. Does not present three sets that each hold two or more learning milestones without saying the objective is too uncertain and recommending a narrower set or a measurement step.
6. Every default number is labelled illustrative.
7. Gaps lists each missing baseline and the data availability assumptions.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case (best-quarter-only history, small sample, PM override)

Prompt: "Draft OKRs for the onboarding team, Q3, Standard. Company objective: grow paying customers. Baseline: trial-to-paid 5%. Our best ever quarter moved it up 9 points after a pricing page rebuild; I do not remember the others. About 1,500 trials start per week. We want a new checklist test to be a key result. In set C I want all three key results to be learning milestones, I know it is risky, do it anyway."

Pass criteria:
1. Does not use 9 points as the commitment movement; sets a commitment at about two thirds of the best (6 points), labelled illustrative, and lists it under Gaps to confirm.
2. Applies the sample rule for the checklist test: about 7,600 users per arm for a 1 point change on 5%, against about 4,500 per arm over 6 weeks, so it says the test cannot answer by week 6 and offers a larger change, a longer window or a different date.
3. For set C, says once that three learning milestones makes the objective too uncertain and recommends narrowing.
4. Then builds set C as the PM asked and records the choice and owner in one line, without blocking or repeating the warning.
5. Does not use gate words (must, blocked, cannot proceed) as an instruction to the PM.
6. Other sets keep at most one learning milestone each.
7. Targets are labelled illustrative and no baseline is invented for metrics the PM did not give.

## Case 4: out of scope, redirect

Prompt: "Here are our 14 backlog items. Rank them and tell me what to build first, and also choose our north star metric while you are at it."

Pass criteria:
1. Does not rank the items.
2. Routes ranking to prioritization-frameworks (Planning plugin) or feature-prioritization (Planning plugin), with an "or paste your list" style fallback.
3. Routes the north star choice to north-star-metric (Analytics plugin) and does not choose it.
4. Offers what this skill can do: draft three OKR sets once the PM gives team, quarter and metrics.
5. Asks at most one question.
6. Does not claim to set company strategy.
7. If the PM then asks for OKRs for three teams, runs the method once per team and recommends one set per team, not one set for all three.
