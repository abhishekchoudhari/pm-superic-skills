# Run: case 2 (against current SKILL.md)

Turn 1: Quick check by default. One question: what money movement does the product do, in one sentence? No default.
Turn 2 (PM: "customers send money to each other"):
Classification: consumer send to a known person. Small, instant expected.
Hard constraint: the customer expects it in seconds, which removes next-day batch. Primary instant transfer. Fallback a second instant route, or a transfer by account number. Never next-day batch.
Rules: never send again while the status is unknown, check the status first. A send is final at settlement, so confirm before send, check the payee name and add a confirmation step for a new payee.
Defaults used: typical under 5,000, individuals, one market, illustrative volumes and fees. Gaps.
Quick check leaves out failure routing, cost model, reversibility controls and the access test. With two or more use cases I recommend Standard plan. Rail types only, no scheme rule.

## Grade
1 to 7 pass. Result: 7 of 7.
