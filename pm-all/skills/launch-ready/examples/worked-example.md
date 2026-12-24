# Worked example outline: launch-ready

All figures are illustrative; defaults are taken from the skill.

Launch: a new invoicing feature to existing customers, staged over 3 weeks, date fixed by a customer commitment. Day 90 target: 15% of 8,000 accounts using it (1,200).

1. `pre-mortem` (Full workshop). 12 risks scored; top 3: data import errors, support overload, unclear pricing. Each has an owner and a date. PM decides: fix the first two, accept the third with a note.
2. `release-management` (Standard plan). Ladder: 5%, 25%, 100% of accounts (400, 2,000, 8,000). Pause trigger: error rate above 2%. Rollback: switch off the flag.
3. `market-launch-playbook` (Standard plan). Phases: warm customers (week 1), all customers (week 3), review (day 90). Targets: 300 users by day 30, 1,200 by day 90.
4. `release-notes` (Standard notes). Customer voice; 1 breaking change (old export format) with a user action; traceability list to 14 tickets; 2 gaps.

Combined pack: summary, 4 sections, decisions (risks accepted, date holds; owner roles), gaps (day 90 baseline unknown).
Stop rule shown: a customer or money risk with no owner and no mitigation stops the run for a decision.
