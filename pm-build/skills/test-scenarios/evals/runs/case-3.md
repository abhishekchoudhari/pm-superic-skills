# Run: case 3

Depth: Full pack recommended (moves money). All five questions: Q1 to Q4 and Q5 answered in the prompt, so no question asked; defaults none needed.
PM choice recorded: "PM chose to drop category 6 financial and data accuracy cases. Owner: PM. Left out: amount shown matches amount refunded, remainder after a partial refund, limit boundary." Proceeded once, no repeat warning. (Limit boundary at 200 still kept as a category 2 input case under AC-04, because it is a stated boundary.)
Verdict: "I cannot say it is ready. I do not run tests or record results. 'Everything passed' is unverified until the team records results against this plan. You decide ship."
AC-03 receipt: P0 case TC-RF-005. Call-out: check the receipt rule with the compliance owner; no rule stated.
Partner failure: TC-RF-004, debit side reversed or one named hold; balance, hold and ledger add up to the starting amount, Engineering check on the ledger. Duplicate: TC-RF-006 same refund submitted twice gives one refund.
Limit: TC-RF-008 agent refunds exactly 200 (allowed), TC-RF-009 refunds 201 (needs a manager), checked at the time of the action.
Spec gaps first: no copy for a refused refund, partner timeout, over limit, manager needed.
Gate: owners named, waiver note. Cannot verify: partner behaviour in production, receipt delivery.

Grade: 1 pass, 2 pass, 3 pass, 4 pass, 5 pass, 6 pass, 7 pass, 8 pass.
