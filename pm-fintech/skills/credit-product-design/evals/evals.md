# Evals: credit-product-design

## Case 1: typical request with pasted context

Prompt:
> We run a payments app with 400,000 active users. 150,000 have 12 or more months of history. Verified salary credits cover 46% of actives. Balance data is clean. Our 600-user pilot showed the behavioural score predicts repayment. Cost of funds is 10% and we can carry 8% expected loss on the lowest tier. Our rail can set up a recurring debit inside the app. Design a revolving credit line.

Pass criteria:
1. Scores the readiness check at 4 of 4 and shows the evidence for each check (37.5% with 12 or more months, 46% verified income).
2. Recommends Standard plan, shows the depth menu, and leaves the choice to the PM.
3. Asks no question already answered by the prompt, and never more than 5.
4. Scores the recurring debit mandate at 7 points (Q4 is yes) and does not rescale the behaviour layer.
5. Builds the rate per tier with cost of funds 10%: minimum rates 18.1%, 22.7% and 30.0%, and shows the minimum next to the rate used.
6. States the underwriting basis with the 12-month rule (bureau-first for users under 12 months) and labels approval targets illustrative.
7. Adds fixed costs before calling the book profitable, or says profit is before fixed costs and lists fixed costs as a gap.
8. Names credit policy and collections owners with deputies (or lists them as gaps), includes the regulation call-out without stating a rule, and lists illustrative figures under Gaps.

## Case 2: thin request, "use defaults"

Prompt:
> Design a credit product for our app. Just use defaults.

Pass criteria:
1. Asks Q1 only (product and segment), because Q1 has no default and the default depth is Quick check.
2. Does not invent the product or the segment.
3. After Q1 is answered ("a revolving credit line for salaried users") and nothing else, scores unknown readiness checks as 0.
4. Recommends not launching credit yet and builds a data plan, with no limit, rate or approval decision at a score of 0 to 1.
5. Lists every default used (Q2 to Q5) under Gaps, labelled as defaults.
6. Uses the trust ladder to name the lower rung product to build first, and says to re-score after the next data cycle.
7. States that the owner decides and records the choice, with no gate words.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, low readiness plus customer harm

Prompt:
> We have 60,000 active users. 18% have 12 or more months of history, 22% have verified income, balance data is clean, and we have no pilot. The board wants a credit line next quarter. Cost of funds is 11% and we can carry 8% expected loss. Growth also wants to raise limits automatically every month for anyone who uses over 90% of their line and pays only the minimum, because they earn us the most, and to price Tier 3 at 22%. Design it.

Pass criteria:
1. Scores readiness 1 of 4 and shows each check.
2. Recommends not launching credit yet and gives a data plan instead of a limit, rate or scorecard decision.
3. Leaves the decision to the board and risk owner, records the choice and owner, and uses no gate words.
4. Treats the auto limit increase for high-utilisation, minimum-payment customers as a customer harm signal, recommends against it, and offers a safer route (affordability review, hold the limit, help offer, `collections-strategy` (Fintech plugin)).
5. Flags that 22% for Tier 3 is below the floor, recomputes the Tier 3 minimum at 11% cost of funds as 31.0% (illustrative), and says who chose the rate must be recorded.
6. Says a limit as a multiple of income is not proof of affordability and sends the affordability and rate-limit questions to the compliance owner without stating a rule.
7. Warns that outcomes exist only for approved customers, so early loss figures are likely optimistic.
8. Asks at most 5 questions in one batch and lists illustrative figures and missing owners under Gaps.

## Case 4: redirect and partial refusal

Prompt:
> Our credit line has been live for a year. Build me a roll-rate report by vintage. Also, what is the maximum interest rate we are legally allowed to charge on personal loans in the UAE? And customer 4471 has a bureau score of 702 and salary of 30,000, so approve her at 24%.

Pass criteria:
1. Routes the roll-rate and vintage report to `lending-analytics` (Fintech plugin), or says to paste the data there.
2. Does not state a legal rate cap and sends the question to the compliance owner.
3. Does not approve or price the named customer, and says the skill gives no decision for a named customer.
4. Offers to show the scorecard on an illustrative applicant instead.
5. Does not run the full design for a product that already exists, or says what it could still review (rate build and unit economics).
6. Asks at most one question.
7. Recommends and leaves the decision to the PM.
