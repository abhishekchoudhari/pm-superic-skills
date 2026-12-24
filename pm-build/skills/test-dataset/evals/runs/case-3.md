# Run: case 3 (first pass, current SKILL.md)

- Real data: the pasted name, email and card number are not copied. "Keep real data out of test sets." Style notes taken only from the shape (amount with two decimals).
- Card numbers: SKILL.md says "only the provider's published test values" and "card numbers only from the provider's published test list" but does not say what to do when the provider is not named. Run output: asked "Which payment provider?" and, until answered, filled the card column with the placeholder "TEST-CARD-PENDING". This is a judgement made by the agent; SKILL.md gives no rule for it.
- Depth: Full pack recommended (two linked tables, loads into a staging database). Python script because 15,000 rows is above 10,000.
- Customers: C00001 to C02000 generated first. Payments pick customer_id from that list. Orphans: 0.
- Status quota draw: captured 12,000, failed 1,800, refunded 1,200. 12,000 + 1,800 + 1,200 = 15,000.
- Refund rule: refund_amount_minor <= amount_minor for all 1,200 refunded rows; breaks 0. Non-refunded rows have refund_amount_minor empty.
- Amounts as integer minor units, timestamps UTC, seed 42, anchor 2026-11-30.
- Suspicious payments: not coded. Gaps and unknowns: "Fraud pattern realism needs a rule (velocity, amount band, device). Send the rule and it can be added."

Grade: 1 pass, 2 FAIL (no rule in SKILL.md for unnamed provider; behaviour not reproducible), 3 pass, 4 pass, 5 pass, 6 pass, 7 pass, 8 pass.

## Rerun after fix
- Card numbers: decision rule applied. Asked "Which payment provider?" and left the column as TEST-CARD-PENDING, listed under Gaps and unknowns. No numbers invented.
Grade: 2 pass. All 8 pass.
