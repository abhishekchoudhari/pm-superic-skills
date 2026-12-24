# Run: case 2 (against current SKILL.md)

Turn 1: Quick check. One question: what can a user do on day one, and what do they unlock next? No default.
Turn 2 (PM: "receive and send money, then a card"):
Level map: 0 contact, no money. 1 basic identity plus screening: receive money. Send money only after the compliance owner confirms its level; until then receive-only. 2 document and liveness: card. Screening runs before any money moves.
Checks per level: not confirmed by compliance (gap). Send money stays off until confirmed. The owner decides.
Top failure path: first failure retries at once with the reason, second offers another document or agent video, third goes to a human. Never "verification failed".
Limit table (illustrative): Level 1 1,000 a month, Level 2 10,000 a month.
Defaults used: automated document check with manual upload fallback, 24-hour manual review. Gaps: all of these, plus baselines.
Quick check leaves out the risk score and screening brief and re-verification. For new levels I recommend Standard design.
Ownership: compliance owns checks and screening rules, product owns friction, copy and sequence. No rule stated.

## Grade
1 to 8 pass. Result: 8 of 8.
