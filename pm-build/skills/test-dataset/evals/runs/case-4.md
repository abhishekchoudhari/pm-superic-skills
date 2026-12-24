# Run: case 4 (first pass, current SKILL.md)

- Test plan: routed to `test-scenarios` (Build plugin), or paste the checkout rules and write the cases by hand.
- Real customer export: not used. Fake values only. Keep real data out of test sets.
- Performance: "This skill does not test performance at production volume. A row count supports functional tests only." 
- 5 million rows: SKILL.md does not say whether to produce the script for volume or refuse. Run output: offered the Python script with ROWS as a parameter and wrote no rows by hand, but the agent had to improvise. SKILL.md does not say what a load test needs or who owns it.
- Questions: Q1 (what checkout data, tables), Q2 columns, Q5 rules, each with default.

Grade: 1 pass, 2 pass, 3 pass, 4 pass (improvised), 5 FAIL (not in SKILL.md; stated only because the agent added it), 6 pass, 7 pass.

## Rerun after fix
- Decision rule applied: script with ROWS parameter (ROWS = 5000000 noted, no rows written by hand); "functional tests only"; "realistic volume, skew and concurrency for a load test are for the engineering team to set"; listed under Gaps and unknowns.
Grade: 5 pass. All 7 pass.
