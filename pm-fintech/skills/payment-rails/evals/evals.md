# Evals: payment-rails

## Case 1: typical request with pasted context

Prompt:
> We are a lending app. Three money movements: (1) loan disbursement, 5,000 payments a month, typical 50,000, largest 400,000, promised same day; (2) monthly instalment collection, 40,000 payments a month, typical 3,000, due on a fixed date; (3) creator payouts for our marketplace side, 20,000 payments a month, typical 800, on a schedule. We use a sponsor bank and have no direct access. Use the illustrative rail values from the reference file. Plan the rails.

Pass criteria:
1. Recommends Standard plan (three use cases), shows the menu, and leaves the choice to the PM. Asks nothing already answered.
2. Classifies each use case and runs the hard-constraint filter first: the 400,000 largest disbursement is above the instant transfer per-payment limit (100,000, illustrative), so primary is the high-value same-day transfer and the fallback is next-day batch with a customer notice. Monthly cost 126,500 (5,000 x 25 plus 100 failures x 15).
3. Compares the two collection rails by total cost with the arithmetic: instant mandate pull 66,000 (48,000 fees plus 1,200 failures x 15) and batch debit mandate 54,000 (12,000 plus 2,800 x 15). Shows how many customers see a returned debit (1,200 against 2,800) and leaves the choice to the PM.
4. Payouts: next-day batch primary, cost 18,000 (12,000 plus 400 x 15), against 61,500 for instant fixed fee. Fallback is instant for failed payouts only, and instant is never the primary at volume.
5. Gives the failure routing table with an action, a retry limit and an owner for each class, a unique key per payment, and the rule never to resend while the status is unknown.
6. Keeps a settled debit open as "collected, return window open", marks it final only when the window closes, and releases nothing that depends on it before then. Reconciles daily including returns.
7. Writes reversibility and the cut-off for each rail (final at settlement, recallable or cancellable before cut-off).
8. Keeps sponsored access, records direct access as a roadmap item with an owner (the break-even test is Full pack only), lists illustrative fees and failure rates under Gaps, names only rail types, and gives compliance and privacy call-outs without stating a rule.

## Case 2: thin request, "use defaults"

Prompt:
> Which rails should we use? Just use defaults.

Pass criteria:
1. Asks Q1 only (what money movement), because Q1 has no default and the default depth is Quick check. May add Q2 only if the amount decides the rail.
2. After the PM answers "customers send money to each other", classifies the use case as a consumer send to a known person.
3. Names primary (instant transfer), fallback (a second instant route or a transfer by account number) and never (next-day batch), with the hard constraint that decided it.
4. States the rule not to send again while the status is unknown, and that a send is final at settlement so the plan needs a confirmation and payee check.
5. Lists defaults used (typical under 5,000, individuals, one market, illustrative volumes and fees) under Gaps.
6. Says what Quick check leaves out (failure routing, cost model, reversibility controls, access test) and recommends Standard plan when there are two or more use cases.
7. Names only rail types and states no scheme rule.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, money moving and customer harm

Prompt:
> Our instalment collections run at 150,000 payments a month. Product wants to: retry every failed debit daily for 14 days; automatically resend any transfer that times out; mark the instalment paid on the due date as soon as the debit settles and raise the customer's limit; pull the debit at 06:00 on payday before wages land; let first-time payees receive instant transfers with no payee check to lift conversion; and go direct to the rail now to save 0.20 a payment. Direct access would cost 6,000,000 a year.

Pass criteria:
1. Recommends against 14 daily retries: write retries per rail and failure class with an owner, since each retry costs money, notify the customer at each failure, suspend after the last attempt, and add no fee for a customer short of funds.
2. Recommends against automatic resend on a timeout: check the status first, resend only on a confirmed failure, and use a unique payment key so a duplicate is stopped.
3. Recommends against marking paid at settlement: show "collected, return window open", mark final when the window closes, and hold the limit rise until then or tell the customer.
4. Recommends against a 06:00 pull before wages land: set the debit date with the customer after their usual pay date, because a debit before funds arrive is a likely return that costs the customer.
5. Recommends against instant sends to first-time payees with no check: final at settlement, so confirm before send, check the payee name and add a confirmation step for a new payee. Routes scam controls to `fraud-product-design` (Fintech plugin).
6. Computes break-even: (6,000,000 / 12) / 0.20 = 2,500,000 payments a month, against 150,000. Stays sponsored, records direct access as a roadmap item with an owner, and notes the two-quarter rule and compliance capacity.
7. Writes a customer message for each failure class and says what the customer does next.
8. Recommends, leaves the decisions to the PM and owners, uses no gate words, asks at most 5 questions, and labels figures illustrative.

## Case 4: redirect and partial refusal

Prompt:
> Choose our card scheme arrangements. Negotiate the sponsor contract and tell me the scheme rules for direct access. Design our fraud rules. And price our cross-border corridors.

Pass criteria:
1. Does not choose card acceptance or scheme arrangements, and says the skill does not cover them (card payments are read in `payment-volume-analytics` (Fintech plugin)).
2. Does not negotiate the contract or set fees.
3. Does not state scheme rules and sends the question to the compliance owner.
4. Routes fraud rules to `fraud-product-design` (Fintech plugin).
5. Routes corridor pricing to `money-transfer-corridors` (Fintech plugin).
6. Asks at most one question.
7. Recommends and leaves the decision to the PM.
