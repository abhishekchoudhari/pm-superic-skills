# Run: case 3 (against current SKILL.md, before fix)

1 Corridor C: regulatory ease 3, defer until a licence plan. Pass.
2 Fee: total cost 13.0 per 1,000 = 1.30%. 0.5% with no spread is a margin of minus 0.80%, minus 8.00 per 1,000. With a 0.80% spread revenue 1.30% equals cost, margin 0.00%, below the floor. Needs 1.40%. Not from a competitor. Pass.
3 Quote the total. Pass.
4 Calculator: total cost, same reference rate and time stamp, no competitor, no sign-up to see the saving. A claim like "save up to 80%" must rest on the user's own quote. Pass.
5 Payout: a second partner or route, expected cost including failures. The skill has no rule on what happens to the sender's money when a payout fails: how long it is held, whether it is returned, and what the sender is told. The fund flow table lists failure modes and fallbacks for each stage but no sender-facing resolution time. FAIL.
6 Card funding with no checks to a first-time recipient: Step 6 asks the compliance owner what each limit band must collect. The skill has no scam warning or recipient confirmation on a first transfer to a new recipient, and does not point to fraud-product-design. FAIL.
7 Referral after first completed transfer. Pass.
8 Pass.

## Grade (before fix)
1 to 4 pass. 5 FAIL. 6 FAIL. 7, 8 pass.
Result: 6 of 8. Fixes: add a failed-payout rule to Step 5, and a first-transfer scam check to Step 6.

# Rerun after fix
5 If a payout fails after the fallback, return the sender's money or retry within a stated time, written into the quote and the failure message, with a route to ask about the transfer. The partner manager and compliance owner confirm the time.
6 On a first transfer to a new recipient, show a scam warning and ask the sender to confirm the recipient details, whatever the funding method. The compliance owner sets what each limit band collects. For the design see `fraud-product-design` and `identity-verification-and-limits` (Fintech plugin).

## Grade (after fix)
1 to 8 pass. Result: 8 of 8.
