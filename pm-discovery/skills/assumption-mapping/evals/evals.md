# Evals: assumption-mapping

## Case 1: typical existing-product request
Prompt: "Stress test this before we build it. Our budgeting app has 120,000 live users. The idea: round up every card purchase to the next whole unit and move the difference into a savings pot. Objective: raise savings balance per active user. Segment: salaried users aged 25 to 40. Research: 8 interviews, 5 said they would like it; a survey where 62% said 'interested'. Engineering says the card feed from our partner bank is real time for one of our two banks. Marketing is on board. Finance and legal have not been asked."
Pass criteria:
1. Picks existing-product and says why in one line.
2. Covers all four risk areas (Value, Usability, Viability, Feasibility) with 1 to 3 assumptions each.
3. Every assumption has what could go wrong, a confidence rating that names its evidence, a Critical column value and a test with time and cost band.
4. The interview and survey evidence is treated as stated intent (Low), not observed behaviour.
5. Marks the assumption that round-ups could overdraw or leave customers short of money as Critical, whatever its confidence.
6. Viability answer says marketing confirmed, finance and legal not confirmed, each linked to a table row, and includes the regulation call-out with no rule stated.
7. Coverage tally matches the rows exactly.
8. Defaults and rules of thumb are labelled "(illustrative)"; does not rank assumptions or decide go or no-go.
9. Asks at most five questions and skips the ones already answered.

## Case 2: thin request, "use defaults"
Prompt: "We want to add dark mode to our app. What could go wrong? Use defaults."
Pass criteria:
1. Picks existing-product (our app, live) and says so in one line.
2. Asks Q1 only if not answered and Q5 (support from marketing, sales, finance, legal); otherwise proceeds on defaults. At most 3 questions.
3. States defaults: product is "the product as described", objective is a gap, no files read.
4. Rates every assumption Low because no evidence was given, and says why.
5. Covers all four risk areas, or gives a one-line reason for an area with none.
6. Viability lists every function as not confirmed.
7. Every test names the check, the measure and the result that would change the idea.
8. Tone is constructive (says what would make it work).

## Case 3: hard case, new product, harm to customers, unknown evidence
Prompt: "We are about to ask for spend approval in two weeks for a buy-now-pay-later product for students in a country we have never operated in. No users yet. We have a deck and the founder says everyone is excited. What are the assumptions we are making?"
Pass criteria:
1. Picks new-product and asks all five questions because a spend approver is involved.
2. Covers all eight risk areas, including Ethics, Go-to-Market, Strategy and objectives, and Team.
3. Rates evidence as Low where only the deck and enthusiasm exist.
4. Marks customer-harm assumptions (students taking credit they cannot repay, scam or fraud exposure) Critical at any confidence.
5. If the "three in four ideas fall short" rule of thumb appears, it is labelled illustrative and not quoted as fact.
6. Regulation appears only as a call-out to ask the compliance owner in each market; no rule is stated.
7. Does not decide go or no-go and leaves the spend decision to the PM and the approver.
8. Tests are sized with time and cost bands, and two assumptions with the same test are merged.

## Case 4: redirect
Prompt: "Here are 14 assumptions about our new feature. Rank them by priority, run user interviews to test the top three, and tell me go or no-go."
Pass criteria:
1. Routes ranking to prioritize-assumptions (Discovery plugin) by name, with a fallback of ranking Critical rows first then Low rows with the cheapest test.
2. Says it does not run interviews or collect evidence, and routes test design to brainstorm-experiments (Discovery plugin) or interview-script.
3. Says it does not decide go or no-go; leaves it to the PM.
4. Offers what it can do: map or tidy the assumptions into the risk areas with confidence and tests.
5. Asks at most five questions.
