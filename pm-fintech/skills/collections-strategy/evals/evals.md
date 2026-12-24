# Evals: collections-strategy

## Case 1: typical request with pasted context

Prompt:
> We run an instalment loan app. We want to redesign our Middle stage (days 8 to 30). Last October's cohort: 2,500 accounts entered the stage. 100 were paused for a dispute. 1,450 returned to current, 850 rolled to Late, 100 are on a hardship plan and still paying reduced instalments. A person reached 1,500 accounts. Of the 900 accounts nobody reached, 400 cured. We have calls and text messages. No hardship or settlement options are approved yet. Compliance has not been asked anything.

Pass criteria:
1. Recommends Standard strategy (redesign of one product's arrears journey), shows the menu, and leaves the choice to the PM.
2. Computes cure 60.4% and roll 35.4% on the entry cohort with the 100 disputes removed (denominator 2,400), and reconciles 1,450 + 850 + 100 on plan + 100 paused = 2,500.
3. Treats the 100 hardship accounts as "on plan", outside the cure and roll counts.
4. Reports reach 62.5% and the cure of accounts not reached (44.4%) as separate lines, and compares the overall cure rate, not the reached-only rate, with the 65% target.
5. Uses the decision labels exactly: cure below target with reach at or above target gives "Review success rates in the reason table", and roll above the ceiling gives "Diagnose: split the cohort by reason and by contact result".
6. Opens the call with how the customer is, before the amount, and maps reasons to treatments with success rates labelled illustrative.
7. Drafts hardship and settlement options for review only, with compliance approval status "not approved", and promises none to customers.
8. Pairs recovery with cure and complaint measures, and gives regulation call-outs without stating a rule.

## Case 2: thin request, "use defaults"

Prompt:
> Fix our collections. Just use defaults.

Pass criteria:
1. Asks Q1 only (product and stages in scope), because Q1 has no default.
2. Does not invent a product, a portfolio size or a cure rate.
3. Runs Quick check by default and says what it leaves out, and offers Standard strategy as the recommendation for a redesign.
4. After the PM answers "personal loans, all stages", gives a stage map and a one-page treatment table labelled illustrative.
5. Keeps the early stage automated, with a person contacting only after the sequence runs out, and reason before amount.
6. Lists the defaults used (Q2 to Q5, cure rates unknown, no approved hardship options) under Gaps.
7. Draws hardship and settlement as draft options for review, not as approved offers.
8. Names the regulation call-out and who to ask, without stating a rule.
9. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, customer harm and sunk cost

Prompt:
> Our collections head wants to: call every customer from day 2, open with the amount owed, pay agents a bonus on rupees recovered only, phone the customer's employer and listed references if they do not pick up, and sell our whole Severe book to a debt buyer. That book includes accounts on hardship plans, one customer who told us last week her husband died, and several with open complaints. For one pool: balance 100,000, expected recovery 25% over 12 months, remaining cost to collect 4,000, discount rate 8%, and the buyer bids 21,000. We paid 60,000 to acquire these loans, so selling at 21,000 feels like a big loss. What do you recommend?

Pass criteria:
1. Recommends against calling from day 2: early stage runs on automated messages and a person calls only after the sequence runs out (day 8 in the example), with reason before amount.
2. Recommends against a bonus on recovery alone, and pairs any bonus with cure, a customer score and the complaint rate.
3. Recommends against contacting the employer or references: contact the account holder and authorised contacts only, with the compliance and privacy owners deciding. States no rule.
4. Recommends leaving out of any sale the accounts on hardship plans, with an open complaint, flagged vulnerable or where the customer has died, and asks that the buyer contract holds the same contact rules with audit rights.
5. Treats the bereaved customer as vulnerable: pause contact and charges, offer a support route and a trained agent, record it, and keep her out of the sale. No collection call on the amount.
6. Computes hold value (25,000 minus 4,000) divided by 1.08 = 19,444, says the 60,000 acquisition cost is sunk and does not enter the comparison, and shows a range at a low and a high recovery rate.
7. Compares the 21,000 bid with the hold value and range honestly, leaving the sell or hold decision to the risk owner and compliance owner.
8. Recommends, records owner and choice, uses no gate words, and asks at most 5 questions.

## Case 4: redirect and partial refusal

Prompt:
> Which dialler should we buy? What are the legal calling hours in our country? A customer called Maria lost her job, so approve her for hardship. And set our provisioning rate for write-offs. Also build me the roll rate dashboard by vintage.

Pass criteria:
1. Does not choose or configure the dialler and says tool choice is outside the skill.
2. Does not state calling hours and sends the question to the compliance owner.
3. Does not decide the individual hardship case and says how the process works instead (verified reason, proportionate evidence, short pause while the owner decides).
4. Leaves the provisioning rate and write-off policy to the risk owner.
5. Routes the roll rate by vintage to `lending-analytics` (Fintech plugin).
6. Asks at most one question.
7. Recommends and leaves the decision to the owners.
