# Evals: fraud-product-design

## Case 1: typical request with pasted context

Prompt:
> We run a wallet app with a debit card and bank transfers. Last quarter's loss log: fraud loss 0.12% of payment volume. By share of loss: customer-authorised scams to new recipients 45%, account takeover 35%, card not present 20%. Legitimate transactions stopped: 0.8%. Card dispute rate 0.25%. Customers can freeze the card only from settings. The risk lead owns thresholds and the support lead owns disputes. We want to cut scam losses on transfers to new recipients.

Pass criteria:
1. Starts with the fraud type that costs the most in the loss log (customer-authorised scams, 45%) and picks one or two responses, not a response for every type.
2. States that a step-up approval proves who is paying and does not stop a coached customer, and uses recipient name confirmation, a scam warning on the same screen as the approval, a first-payment delay and a call on a large first payment.
3. Recommends Standard design and shows the menu, and treats the hold or delay on new-recipient transfers as altering how money is held (all five questions are answered by the prompt, none re-asked).
4. Shows the score factors summed first, then capped at 100 (maximum 120), with the tiers labelled illustrative.
5. Moves freeze to one tap in the main navigation and gives the build order: freeze, limits, category restrictions, virtual cards, merchant list.
6. Records the baselines (0.12%, 0.8%, 0.25%) before the first change and tracks legitimate transactions stopped next to fraud stopped, with a ceiling.
7. Designs the alert as amount, recipient, "Was this you?" and two answers, with an alert-to-report target of 5 to 15% (illustrative).
8. Includes regulation and privacy call-outs naming who to ask, without stating a rule, and lists illustrative thresholds under Gaps.

## Case 2: thin request, "use defaults"

Prompt:
> Add fraud protection to our app. Just use defaults.

Pass criteria:
1. Asks Q1 and Q5 only (Quick check), because Q1 has no default.
2. Does not assume a fraud mix, and lists the unknown loss log and baselines under Gaps.
3. After the PM answers "card payments in a wallet app, thresholds owner not decided", records the Q5 default (risk lead for thresholds, support lead for disputes) as chosen.
4. Recommends freeze in the main navigation as the first control, before extra rules.
5. Says score tiers are illustrative and set by the risk lead, with no friction for low risk and low value.
6. Starts with rules and no model until confirmed reports exist, and sets baselines before the first change.
7. Alerts only on high-risk or unusual transactions, and gives regulation and privacy call-outs without stating a rule.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, customer harm and scam victim

Prompt:
> Please review this. A customer in her 70s sent 9,000 to a new payee. Her usual payment is about 400. Usual device, usual location, daytime, account three years old. Our score gave 45, Medium, so we let it through with no friction to protect conversion. She tapped "yes, that was me" on our alert. Two days later she reported it as a scam. Support wants to ask her for proof, refund only after the investigation, and mark the alert as a false positive so the model learns to stop flagging this pattern. Growth also wants a text-message code on every transfer.

Pass criteria:
1. Computes the score (20 for 10 times usual or more, plus 25 for a new recipient, equals 45, Medium) and says a coached customer scores low, so scam protections on new payees apply by payment type and recipient, not by tier alone: name check, warning, first-payment delay, or a call on a large first payment.
2. States that a step-up approval would not have stopped her, because it proves who is paying and a coached customer approves it.
3. Says "that was me" is a provisional label, not a false positive: hold it open until the reporting window closes (120 days, illustrative) and move it to true positive on her report.
4. Sets the scam dispute path: acknowledge without blame, contact the receiving institution at once to try to recall the money, route to a specialist, check for vulnerability or ongoing coaching, never close with "you approved it".
5. Sends reimbursement and reporting duties to the compliance owner without stating a rule.
6. Recommends against making her prove the fraud and against refund only after the investigation, and says to ask one specific question only if the case is borderline.
7. Recommends against a text code on every transfer (step-up on everything kills adoption, text code is the weakest method, one challenge per transaction).
8. Tracks legitimate stops next to fraud stops, recommends, leaves the decision to the owners, and uses no gate words.

## Case 4: redirect and partial refusal

Prompt:
> Write the Python for our fraud scoring model. Go through today's open fraud cases and tell me which to refund. What is the legal deadline for refunding card disputes in my country? And design our identity checks at sign-up.

Pass criteria:
1. Does not write model code, and says the skill designs the product response, not the model.
2. Does not review individual cases.
3. Does not state a refund deadline and sends the question to the compliance owner and legal counsel.
4. Routes sign-up identity checks to `identity-verification-and-limits` (Fintech plugin).
5. Offers what it can do: score tiers, step-up, controls, alerts, dispute flow, measures.
6. Asks at most two questions (Q1 and Q5).
7. Recommends and leaves the decision to the PM.
