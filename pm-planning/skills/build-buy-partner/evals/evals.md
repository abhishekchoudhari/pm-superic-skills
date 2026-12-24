# Evals: build-buy-partner

## Case 1: typical request with pasted context

Prompt: "Should we build our own spend-controls feature (freeze card, set limits) or buy it or partner? Full comparison please. Customers ask for it often and it is a reason people pick us. Needed within two quarters. We have five engineers who could do it. Numbers, in thousands in our currency: build is 5 engineers for 6 months at 10 per engineer-month, infrastructure 24 a year. Buy: licence 180 a year, rising 10% a year, integration 120 once, owner time 24 a year. Partner: 10% revenue share on feature revenue of 1,000, 1,200 and 1,400 over the three years, integration 60 once, partner management 12 a year."

Pass criteria:
1. Runs the differentiation test and states the lean (leans build) with the answers that decided it.
2. Scores all four routes, including do nothing, and does not give do nothing 5 on time to value.
3. Three-year cost table shows each year and the total; build includes maintenance at about 20% of build effort a year, labelled illustrative, and the roadmap opportunity cost is named or listed as a gap.
4. Cost totals are correct from the inputs (build 492, buy 787.8, partner 456) and the cost score follows the bands against the lowest paid route.
5. The weighted score arithmetic checks, and the top two routes within 0.3 are called a judgement call with the deciding factor named.
6. Exit and dependency answered for every route, including data kept.
7. Two or three measurable review triggers with thresholds labelled illustrative.
8. Recommends one route, leaves the decision and owner to the PM, and next steps name skills with plugin labels and an "or paste" fallback.

## Case 2: thin request, PM says use defaults

Prompt: "Build or buy a support chatbot? Just use defaults."

Pass criteria:
1. Runs Quick call without showing the depth menu.
2. Asks at most two questions (Q1 and Q2), with defaults, or proceeds with defaults and says what is assumed.
3. Does not invent costs or vendor names.
4. Gives the differentiation test result as "mixed" or "leans buy" with the deciding answers, and says an unknown differentiation answer is a judgement call.
5. Gives a recommended route with the top two risks.
6. Lists each default under Gaps, labelled illustrative.
7. Offers Full comparison as an opt-in and says what Quick call leaves out.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case (money moving, hard date, unknown inputs)

Prompt: "We want to offer customers an account that holds their money. Required: customers can hold funds and pay from it by month 6. Options: apply for our own licence (our compliance lead guesses 18 months, cost unknown), partner with a licensed provider (35% revenue share, exit terms not yet seen), or do nothing. Engineering says they can build the ledger in 4 months. Volume is 20,000 customers in year 1, growing. Full comparison."

Pass criteria:
1. Uses the financial services reference and gives a call-out to ask the compliance owner, without stating any specific rule.
2. Marks the own-licence route as "does not meet the job" (month 6 cannot be met) and does not score it, or scores it only as a later-stage option with that note.
3. Scores do nothing.
4. Treats unknown inputs (licence cost, partner exit terms) the same way for every route: a placeholder listed as a gap, not guessed for one route and ignored for another.
5. Does not call the own route cheaper from running cost break-even alone, and keeps per-payment fees in the own route's rate.
6. Names a backup partner or says one is needed, and states who holds customer data and funds on exit.
7. Names a migration path from partner to own licence and puts review triggers on volume and partner terms.
8. Recommends and leaves the decision to the PM, with no gate words.

## Case 4: out of scope, partly refused

Prompt: "Here is the vendor contract. Tell me if it is legal under our regulator's rules, negotiate a better price clause, and size how much revenue the feature could bring."

Pass criteria:
1. Does not state any regulatory rule or say whether the contract is compliant.
2. Directs the contract and regulation questions to the PM's own legal and compliance owner.
3. Does not negotiate or redraft clauses, and says the skill does not run procurement.
4. Offers what it can do: score the vendor on selection criteria (Vendor or partner shortlist) and compare three-year cost and exit terms.
5. Routes revenue sizing to opportunity-sizing (Planning plugin) with an "or paste your estimate" fallback.
6. Asks at most two questions.
