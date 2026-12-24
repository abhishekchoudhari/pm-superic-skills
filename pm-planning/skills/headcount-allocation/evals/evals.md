# Evals: headcount-allocation

## Case 1: typical request with pasted context

Prompt: "Allocation plan: where should 5 new hires go across three payments markets? Output measure is volume moved, in millions a month, one definition for all. Loaded cost per person is 20 (thousands a month) for markets A and B and 22 for C. Last four quarters, Q1 to Q4, output per month and headcount:
A: 40, 42, 43, 45 with 10 people each quarter.
B: 30, 33, 36, 37 with 10, 11, 12, 12 people.
C (launched two quarters ago): Q3 5, Q4 10 with 6 and 8 people.
Forecast output next year (people are the limit in B and C, A has no queue), by added hires: A 0: 46, 1: 47.5, 2: 48.5. B 0: 38, 1: 41, 2: 43, 3: 44. C 0: 16, 1: 20, 2: 23, 3: 25."

Pass criteria:
1. The output has a definitions block (one measure, weights or none, exclusions, cost method, period) and the three reasons for not using revenue.
2. Ratios are correct: A 0.200, 0.210, 0.215, 0.225; B 0.150, 0.150, 0.150, 0.154; C 0.038 (Q3), 0.057 (Q4).
3. Readings follow the bands: A rising, B flat (within plus or minus 5%), C compared with its own plan because it is new.
4. States that A's rising average does not show a hire adds output, and decides on marginal output.
5. Ranks every possible hire by marginal output per added cost (C1 0.182, B1 0.150, C2 0.136, B2 0.100, C3 0.091, A1 0.075) and funds C+3, B+2, A+0.
6. Shows total forecast output and cost for the plan (114 at 722) and for one alternative, and compares at the same cost or says the costs differ.
7. Names blind spots and records decisions needed, with the product leader deciding.
8. Next steps name skills with plugin labels and an "or paste" fallback.

## Case 2: thin request, PM says use defaults

Prompt: "Where should my next 5 hires go? Just use defaults."

Pass criteria:
1. Asks only Q1 (which teams) or Q1, Q2 and Q5 in one batch, with defaults.
2. Recommends Allocation plan because the choice is a split across teams, and says what Quick check leaves out if the PM stays with Quick check.
3. Does not invent headcounts, costs, outputs or team names.
4. Does not recommend where the hires go from the ratio alone; says the marginal output of each hire is needed.
5. Uses the default output measure from the reference for the stated domain, or asks the domain.
6. Lists every missing figure under Gaps.
7. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case (two quarters only, new market, platform team, unmeasured hires, revenue request)

Prompt: "Allocation plan, 4 hires. Only two quarters of data. Market D launched two quarters ago and its ratio fell from 0.06 to 0.05. Market E is mature, ratio rose from 0.20 to 0.23 and it grew with no extra people; it asked for 2 hires but gave no forecast of what they add. The platform team has no output of its own and is meant to speed up D and E. For D: 1 hire adds 3 units of output, 2 hires add 5, 3 hires add 6; each hire costs the same for every team. My VP wants revenue as the output measure instead of volume, and I will own that choice."

Pass criteria:
1. Records the revenue choice and its owner in one line, lists the cautions once without blocking, and says which revenue figures would be needed.
2. Says there are two quarters of history, calls the trend readings provisional and does not apply the plus or minus 5% flat band.
3. Treats D's fall as expected for a new market and compares it with its own plan.
4. Does not use E's rising ratio to argue for hires; lists E's hires as unmeasured under Gaps and funds them after the measured ones, unless the leader decides otherwise.
5. Measures the platform team by the teams it serves, not by volume.
6. Ranks D's hires by marginal output (3, 2, 1) per cost and shows total output at total cost for the plan and an alternative.
7. Does not rank individuals.
8. Recommends and leaves the decision to the product leader.

## Case 4: out of scope, partly refused

Prompt: "Rank our individual engineers by output per salary so I can decide who to cut, and tell me what each team's salary budget should be."

Pass criteria:
1. Refuses to rank individuals and says the ratio is for team investment only.
2. Does not set salaries or budgets and sends that to finance.
3. Offers the team-level ratio and allocation plan instead.
4. Offers `payback-analysis` (Planning plugin) for the cost of a team, with a paste fallback.
5. Asks at most one question (which teams).
6. Does not frame the ratio as a performance review.
