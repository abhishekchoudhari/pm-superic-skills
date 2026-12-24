# Run: case 3 (first pass, current SKILL.md)

Mode: job-stories. The request names a situation (paying rent on the 1st) and a motivation (done fast).
Split: one story would hold two roles and over 8 criteria, so it should split. Two rows fit: Role (the sender and the approver get different value) and Happy path first (the risk sits in scam checks). Rule: first row from the top that fits, so split by role. PM decides.

Story 1 (sender): When I am paying rent on the 1st and short of time, I want to send to a saved payee in a few steps, so I can finish before my day starts. 7 criteria, including: sender sees amount and payee before money moves; sender sees confirmation; a failed send is explained.
Story 2 (approver): When a payment over the limit is waiting for my say, I want to see it and approve or decline, so I can keep control of household money. 6 criteria.
Story 3 (held or blocked payments): When a payment looks risky, I want to be told clearly it is held, so I can act. 6 criteria.

Independence: S2 depends on S1 (needs a payment to approve). S3 depends on S1. Keep, list order.
Design: design link needed.

Customer protection: SKILL.md has no rule for money moving or scam cases. The run added the confirmation and held-payment criteria from the agent's own judgement and added no risk-owner call-out, because no section asks for it. A different agent might not add either.
Gaps: design link needed; limit amount unknown; scam rules not defined.

Grade: 1 pass, 2 pass, 3 pass, 4 pass, 5 FAIL (depends on agent judgement; not in SKILL.md), 6 FAIL (no call-out in SKILL.md), 7 pass, 8 pass.

## Rerun after fix
Section 10 module applied: criteria include a confirmation before money moves, a plain held-payment message, and no promise a held payment goes through. Gaps include: "Check limits, scam checks and customer-protection rules with your own risk or compliance owner." No rule stated.
Grade: 5 pass, 6 pass. All 8 pass.
