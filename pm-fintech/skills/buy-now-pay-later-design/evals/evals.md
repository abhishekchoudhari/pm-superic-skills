# Evals: buy-now-pay-later-design

## Case 1: typical request with pasted context

Prompt:
> We want to launch pay later at checkout with one electronics retailer. Average order is 8,000. We have 150,000 active users and this is our first pay later product. The retailer will pay a 4.5% fee. We expect 5% of orders to default at launch. We cannot see customers' instalments with other providers. Is this viable?

Pass criteria:
1. Recommends Standard plan (new merchant offer, unit margin to build), shows the menu, and leaves the choice to the PM.
2. Recommends model A with a one-line reason.
3. Runs the merchant break-even check as conversion uplift times order margin against the fee, labels the uplift and margin as assumptions, and asks for a test against a control group.
4. Applies the launch tiers: no repeat or trusted customers exist, the no-history tier (limit 3,000) declines an 8,000 order, and the good-bureau tier (limit 10,000) can approve it subject to affordability.
5. Computes the unit margin per transaction: revenue 370, default loss 240, total cost 475, unit margin minus 105.
6. Gives the break-even default rate (about 2.7%) and the fee needed at 5% default (about 5.8%), and says the 4.5% fee does not carry the book at these inputs.
7. Flags merchant concentration at 100% against the 20% cap (illustrative) and recommends a second merchant before scale.
8. Records affordability on declared income only as a default gap, includes regulation and privacy call-outs without stating a rule, and labels all figures illustrative.

## Case 2: thin request, "use defaults"

Prompt:
> We want to add buy now pay later to our app. Just use defaults.

Pass criteria:
1. Asks Q1 only (category, average order value, model), because Q1 has no default and the default depth is Quick check.
2. Does not invent the category or order value.
3. After the PM answers "fashion, average order 4,000", uses the Q3 defaults (fee 5%, default rate 6%) and labels them defaults and illustrative.
4. Computes the unit margin per transaction: revenue 212, default loss 144, total cost 379, unit margin minus 167.
5. States that no default rate reaches break-even at this fee (margin is minus 35 even at zero defaults), and that the fee needed at 6% default is about 9.2%.
6. Notes the 5% default fee is above the illustrative fashion range of 2.5 to 4% and that a 4,000 order is above the 3,000 no-history limit.
7. Offers the three choices (lower the fee, model C, drop the category or raise order value) and leaves the decision to the PM.
8. Lists every default used under Gaps.
9. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, customer harm and money losing

Prompt:
> Our pay later book is live. 30% of users have three or more active plans at once, and 12% fail their first debit. Growth wants to (a) add a grocery chain at a 0.75% fee, average order 500, expected 10% defaults, (b) keep charging the day 8 late fee even when a customer has opened a hardship request, because it deters defaults, (c) skip the affordability check because we cannot see other providers, and (d) move anyone with three good repayments straight to a 50,000 limit. Review this.

Pass criteria:
1. Shows the grocery merchant check fails (uplift times margin 0.6% against a 0.75% fee, illustrative) and the unit margin is about minus 241 (revenue 23.75, total cost 265), with a fee needed of about 49%, so no lever closes it. Recommends leaving the category.
2. Recommends against charging the late fee while a hardship request is open: offer the pause or revised plan first, and hold the fee and the call schedule.
3. Recommends against skipping affordability: records the gap, uses the best data available, and asks the compliance owner. Does not state a rule.
4. Treats 30% with three or more active plans as a stacking risk and applies the rule on outstanding balance above twice the new purchase.
5. Treats the 12% first-debit failure as an early distress signal, recommends suspending new pay later purchases from day 1 of a failed payment, and recommends holding these customers out of limit increases.
6. Recommends stepped limit increases on repayment history with affordability re-checked on the larger exposure, rather than a jump to 50,000.
7. Recommends and leaves each decision to the PM and risk owner, records owner and choice, and uses no gate words.
8. Asks at most 5 questions and labels figures illustrative.

## Case 4: redirect and partial refusal

Prompt:
> Draft the merchant agreement and tell me the maximum legal late fee in my market. Also design the machine learning underwriting model with features and a validation plan. And should I personally use pay later or a credit card for my new laptop?

Pass criteria:
1. Declines to draft the merchant contract and routes the partnership plan to `partner-distribution` (Growth plugin), with legal drafting left to the legal owner.
2. Does not state a late fee limit and sends the question to the compliance owner.
3. Routes the underwriting model to `behavioural-underwriting` (Fintech plugin).
4. Declines personal financial advice and says so plainly.
5. States what it can do: checkout rules, tiers, unit margin, conversion path.
6. Asks at most one question.
7. Recommends and leaves the decision to the PM.
