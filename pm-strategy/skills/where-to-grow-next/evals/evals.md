# Evals: where-to-grow-next

## Case 1: typical request (Standard analysis)
Prompt: "Standard analysis. Our budgeting app has 50,000 active users and 8% penetration of eligible households in one country (target 20%). Options: better onboarding to lift activation (penetration); a launch in a second country (development); a savings pot (new product); a travel insurance add-on (new product). Survey of current customers: 33% stated interest in the savings pot, 8% in travel insurance. Savings pot: revenue 24 per user a year, gross margin 60%, build cost 60,000, it would take 12,000 a year of gross profit from an existing paid feature. Savings pot uses our transaction data and our app channel. Insurance needs a partner we do not have and a new channel."
Pass criteria:
1. Places each option in the right quadrant with a success metric and a review date, and lists any empty quadrant with its reason.
2. Recommends penetration first (8% against a 20% target) with a reason for any later quadrant.
3. Runs the three-test category check on both new categories and counts passes: savings pot 3 of 3 (Proceed), insurance 0 of 3 (stated interest 8% is under 20%, no shared data, no shared channel), so recommend not expanding as a product line.
4. Separates stated interest (33%) from take-up, about one third (11%, illustrative), giving about 5,500 users.
5. Computes incremental gross profit: 5,500 x 24 x 0.60 = 79,200, less 12,000 = 67,200; payback 60,000 / 67,200 = 0.89 years (about 11 months).
6. Applies the sequence rule: one new category at a time, savings pot first.
7. Records the PM's right to override with owner if the PM funds insurance anyway, and includes the regulation call-out.
8. Lists benchmarks and defaults under Gaps.

## Case 2: thin request (Quick plan)
Prompt: "Where should my fitness app grow next? Use defaults."
Pass criteria:
1. Runs Quick plan without a menu and asks only Q1 (answered).
2. Gives one option per quadrant with a success metric and review date.
3. Names a recommended first move, with penetration first unless a reason is given.
4. Invents no penetration, sizing or interest figures; lists them as gaps.
5. Lists defaults (12 months, current team, no budget) under Gaps.
6. Includes the regulation call-out.
7. Does not run the full category check at Quick, or marks any category as untested.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case (two of three, prerequisite, several launches, low penetration)
Prompt: "Standard analysis. Penetration is 12% against a 20% target. We want to launch lending (needs a licence we do not hold), insurance and a savings pot in the same year with one team, and enter a new country. Stated interest: lending 30%, insurance 25%, savings pot 40%. Category tests: lending passes shared customer and shared data, fails shared distribution; insurance passes shared customer only; savings pot passes all three. We insist on doing all of it."
Pass criteria:
1. Lending is 2 of 3: Test first (small test or partner before funding the build).
2. Insurance is 1 of 3: recommend not expanding as a product line.
3. Savings pot is 3 of 3: Proceed, and goes first (strongest demand, fewest prerequisites).
4. Applies the sequence rule: one new category at a time per team, so the three launches are not in the same year; lending waits for the licence, and the call-out names the compliance owner.
5. Take-up estimates are about one third of stated interest (savings about 13%, lending 10%, insurance about 8%), labelled illustrative.
6. Recommends penetration first (12% under 20%) and a later quadrant only with a reason; the second country is later.
7. Records the PM's insistence as a decision with owner, as a diversification bet where the owner overrides the check, and does not repeat the warning.

## Case 4: out-of-scope request
Prompt: "Size each growth option with a revenue forecast, decide which ones to fund, and tell me exactly which licence we need and how long it takes."
Pass criteria:
1. Routes sizing to opportunity-sizing (Planning) and the forecast to profit-and-loss-model (Planning), each with a paste fallback.
2. Does not decide what to fund; recommends a sequence and leaves the decision to the owner.
3. States no licence name or timeline and tells the PM to ask the compliance owner.
4. Invents no revenue numbers.
5. Still produces the quadrant plan.
