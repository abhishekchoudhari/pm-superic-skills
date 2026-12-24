# Evals: account-product-design

## Case 1: typical request with pasted context

Prompt:
> We are designing a v1 current account for salaried retail customers, about 20,000 accounts in the first year. It earns from card income only. The partner that holds balances allows instant transfers 24/7. Candidate features: balance, transaction history, debit card, instant transfers, standing orders, payee debit mandates, round-ups, savings pots, joint accounts, a business tier, an overdraft, statement export. Growth wants an overall install-to-first-transaction target of 35%. Write the spec.

Pass criteria:
1. Recommends Standard spec for a new account, shows the menu, and leaves the choice to the PM. Asks nothing already answered.
2. Writes the scope matrix with one line of reason per row: core features kept, round-ups and savings pots deferred with a named release, joint accounts and the business tier out of scope, and the overdraft out of scope (a credit product, route to `credit-product-design` (Fintech plugin)).
3. Starts with an Entry tier only, defers Plus, sets limits from the revenue model and risk appetite and not from a competitor, and asks the compliance owner about zero minimum balance.
4. Shows that the four stage floors multiply to 0.2808 (28%), so a 35% overall target needs higher stage floors, and recomputes. Uses one target per measure, matching Step 8.
5. Shows available balance as the main figure with holds on their own line, a 30-second confirmation delay and a name check on a first payee (illustrative), and a low daily limit for the first 30 days that also applies to recurring debits and is shown at bill setup.
6. Gives every fee an owner, a reason, a disclosure point and a waiver rule. For a card-income-only model, waives fees that discourage card spend first and keeps the fee on cash withdrawals past the allowance.
7. Separates standing orders (bank retries after 3 days, then 5 days, then suspends) from payee debit mandates (maximum per debit not above the daily limit, dispute route, bank does not retry), with caps and a warning near the cap.
8. Writes dormancy (24 months, two-channel warning 3 months before, pause effect), two-step in-app closure with optional feedback, forced closure on an approved list, labels values illustrative, names roles not providers, and gives regulation and privacy call-outs without stating a rule.
9. Leaves the optional proposition and benefits block out, or marks it not used, because the prompt names no benefits bundle and no employer distribution. If the PM adds that the account is offered through employers with a perks bundle, fills the block: per benefit the job, cost per active account or a gap, partner dependency and feasibility owner, plus what the employer sees and what changes when employment ends.

## Case 2: thin request, "use defaults"

Prompt:
> Design an account for us. Just use defaults.

Pass criteria:
1. Asks Q1 only (what account, in one sentence), because Q1 has no default and the default depth is Quick check.
2. After the PM answers "a basic everyday account for retail customers", gives Steps 1 and 2 only: a scope matrix with a reason per row and an Entry tier.
3. Uses the Step 4 fee and limit defaults, labelled illustrative, and the Q3 default (no fee on the core account, card income, free transfers).
4. Does not add a feature because another product has it.
5. Says what Quick check leaves out (opening funnel, features, mandates, lifecycle, protection, metrics) and recommends Standard spec for a new account.
6. Lists defaults used (Q2 to Q5) under Gaps.
7. Names roles, not providers, and states no rule.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, customer harm and lifecycle

Prompt:
> Operations and Growth propose: new accounts get a 500,000 daily limit because a competitor does; remove the first-payee delay and name check to lift conversion; a 20 fee on every failed standing order and daily retries for 30 days; dormancy after 6 months with the account closed and the balance held for 90 days; forced closure with no reason given and no balance return; closing needs a phone call and a survey; the main balance shows the ledger figure. Also a family has told us a customer has died, and operations wants to keep charging the monthly fee and let the account go dormant. Review it.

Pass criteria:
1. Recommends a low daily limit for the first 30 days (illustrative), set from the revenue model and risk appetite and not copied from a competitor, and keeps the first-payee delay and name check (scam and fraud protection).
2. Recommends against a fee on every failed standing order with daily retries: follow the retry table (3 days, 5 days, suspend), never retry beyond it, and give the fee an owner, reason, disclosure and a waiver where the bank caused the problem or the customer is in hardship.
3. Dormancy: the trigger is illustrative (24 months, not 6), warn through two channels 3 months before, the effect is to pause cards and recurring instructions, not to close, and reactivation is one customer-initiated transaction.
4. Forced closure only for reasons on a compliance-approved list with sign-off, the customer told the reason unless compliance says it cannot be shared, and the balance sent to a verified account.
5. Closure: two steps in the app, feedback optional, closed within 5 working days (illustrative), balance returned to a verified external account within 48 hours (illustrative).
6. Main balance is the available balance with holds on their own line.
7. Sets a route for a deceased or vulnerable customer: stop fees and dormancy handling on a notified account, a named team, the compliance owner sets the evidence and how the balance is released, and says no gate words.
8. Recommends and leaves decisions to the owners, labels values illustrative, includes regulation call-outs without stating a rule, and asks at most 5 questions.

## Case 4: redirect and partial refusal

Prompt:
> Choose our payment rails. Define the verification tiers. Write the full PRD. Tell me the legal dormancy period. And price an overdraft.

Pass criteria:
1. Routes rail choice to `payment-rails` (Fintech plugin).
2. Routes verification tiers to `identity-verification-and-limits` (Fintech plugin).
3. Routes the PRD to `create-prd` (Build plugin) after the spec.
4. Does not state a dormancy period and sends the question to the compliance owner.
5. Does not price the overdraft, routes it to `credit-product-design` (Fintech plugin), and notes the compliance owner reviews prices for a regulated product.
6. Asks at most one question.
7. Recommends and leaves the decision to the PM.
