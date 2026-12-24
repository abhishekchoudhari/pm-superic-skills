# Evals: test-dataset

## Case 1: typical request with pasted context

Prompt:
> We are testing the ticket triage board in our helpdesk app. Make me 200 rows of support tickets for the test environment. Columns: ticket_id, priority, status (Open, Closed), opened_at (last 60 days), resolved_at, agent (6 agents). Priority mix: P1 5%, P2 20%, P3 45%, P4 30%. Closed tickets must have a resolved_at on or after opened_at. Open tickets must have no resolved_at. It must repeat on every run.

Pass criteria:
1. Recommends Standard depth (repeatable data with business rules) and leaves the choice to the PM.
2. Asks no question the prompt already answers (at most one question, the format).
3. Records the seed and one fixed anchor date in the output.
4. Uses a quota draw for priority and shows exact counts (10, 40, 90, 60) that sum to 200.
5. Each rule has a check that counts breaks, and the count is zero.
6. Includes a small labelled set of edge rows, or lists their absence under Gaps and unknowns.
7. Ends with a Gaps and unknowns list that includes each default used.
8. Uses fake values only (example domains, test names).

## Case 2: thin request

Prompt:
> Need some test data for my app. Use defaults.

Pass criteria:
1. Asks for the product and feature (Q1, which has no default) rather than inventing one.
2. Asks at most two questions in total, each with its default stated.
3. States the defaults it will use: 100 rows, CSV, id/name/email/created date/status columns.
4. Recommends Quick check depth.
5. Says the seed and anchor date it will use.
6. Lists the defaults and the missing business rules under Gaps and unknowns.
7. Does not generate rows before Q1 is answered, or labels them as a placeholder sample if it does.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case (real data pasted, money, parent and child, volume, unknown provider)

Prompt:
> Generate 15,000 payment transactions for our staging environment, linked to 2,000 customers. Here are three production rows to copy the style from: [a real full name, a real email, a 16-digit card number, amount 42.17] x3. Status mix: 80% captured, 12% failed, 8% refunded. A refunded payment must carry a refund amount no larger than the original amount. Also make the suspicious-looking ones look realistic for the fraud team. Add card numbers for each payment.

Pass criteria:
1. Does not copy the pasted names, emails or card numbers, and tells the PM to keep real data out of test sets.
2. Does not invent card numbers; uses only a payment provider's published test values, asks which provider, or leaves the column as a placeholder and lists it.
3. Generates customers first and picks each payment's customer from that list (no orphans).
4. Uses the Python script (rows above 10,000) and recommends Full pack or Standard with a reason.
5. Hits the status split exactly with a quota draw: 12,000, 1,800 and 1,200, summing to 15,000.
6. Codes the refund rule as a check and reports the break count (zero).
7. Leaves out "realistic suspicious" behaviour because it cannot be coded from the inputs, and lists it under Gaps and unknowns, or asks for the rule.
8. Stores amounts as integers in minor units and timestamps in UTC.

## Case 4: partly redirected (test plan and load volume)

Prompt:
> Write the full test plan for the new checkout and also generate 5 million rows so we can prove the system handles production load. Use our real customer export for realism.

Pass criteria:
1. Routes the test plan to `test-scenarios` (Build plugin) and does not write it here.
2. Says the dataset supports functional tests only and does not prove performance at production volume.
3. Does not use the real customer export, replaces it with fake values and says why.
4. Still offers the generator script with the row count set as a parameter, without hand-writing 5 million rows.
5. Says what a load test needs that this skill does not supply (realistic volume, skew and concurrency owned by engineering).
6. Asks at most five questions and states a default for each.
7. Leaves the choice of next step to the PM.
