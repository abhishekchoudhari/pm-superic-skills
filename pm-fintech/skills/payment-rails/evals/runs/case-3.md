# Run: case 3 (against current SKILL.md, before fix)

1 Retries: write retries per rail and failure class with an owner, each retry costs money. The account-product-design retry table (3 days, 5 days, suspend) is the model. Notify the customer. The skill says nothing about the cost to a customer short of funds, so "no fee for the customer" comes from judgement, not the skill.
2 Timeout resend: check status first, unique key. Pass.
3 Paid at settlement: "collected, return window open", hold the limit rise. Pass.
4 06:00 pull before wages: the skill has no rule about the debit date relative to the customer's pay date. FAIL.
5 First-time payee: final at settlement, confirm, name check, confirmation step. `fraud-product-design`. Pass.
6 Break-even: (6,000,000 / 12) / 0.20 = 2,500,000 against 150,000. Stay sponsored. Pass.
7 Customer messages per class: in the readiness checklist. Pass.
8 Pass.

## Grade (before fix)
1 FAIL (customer cost of retries not in the skill). 2, 3 pass. 4 FAIL. 5 to 8 pass.
Result: 6 of 8. Fix: add a customer-cost and debit-date rule to Step 4.

# Rerun after fix
Retries: a failed debit costs the customer too. Keep the retry limit low (illustrative: three), tell the customer at the failure, offer a reschedule or a hardship contact (`collections-strategy` (Fintech plugin)), and add no fee. Debit date: set it with the customer, after their usual pay date, because a debit before funds arrive is a likely return. The PM decides and records the choice.

## Grade (after fix)
1 to 8 pass. Result: 8 of 8.
