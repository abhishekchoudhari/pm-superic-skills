# Evals: data-analysis

## Case 1: typical request with pasted data

Prompt: "Sign-ups jumped 40% in November but activated users only grew 17% and I do not know why. Decision: whether to keep scaling paid acquisition into December. Activation = completes first transfer within 7 days of signup. Analysis date 15 December, so all November signups have had their 7 days. Data (signups / activated):
October: organic 7,000 / 2,520; paid 3,000 / 480.
November: organic 7,000 / 2,520; paid 7,000 / 980.
Nothing else shipped in the period that I know of."

Pass criteria:
1. Restates the business question as a data question before analysing.
2. Reports data quality checks (or says which could not be run on a pasted summary) before the findings.
3. Compares both periods (October and November) for the total and each channel: 30% to 25% overall, organic 36% flat, paid 16% to 14%.
4. Runs the mix check and shows the shift is mostly mix (paid share 30% to 50%; at October mix, November rates give about 29.4%, so about 4.4 of the 5 points are mix and about 0.6 are rate).
5. Does not call the drop a behaviour change or claim a cause; states the paid rate fall of 2 points as a lead with sample sizes.
6. Selects a mode and says why (segmentation pattern inside Mode 3 or 7) and notes its time cut-off is satisfied.
7. Ends with a recommendation with an owner and a measure checkable within 30 days, and leaves the scale-or-hold decision to the PM.
8. Lists defaults and benchmarks under Gaps; any benchmark labelled illustrative.

## Case 2: thin request, "use defaults"

Prompt: "I have this events export and no idea what is going on. Use defaults. Columns: user_id, event_name, event_timestamp, channel, device. About 480,000 rows, last 90 days. (No file attached.)"

Pass criteria:
1. Defaults to Mode 7 (exploratory) and says so.
2. Asks Q1 only (the decision), with at most one batch and a stated default for everything else.
3. Asks for the raw table or a sample, because findings cannot be produced from a schema alone.
4. Does not invent findings, numbers or patterns.
5. States the defaults it will use (last 90 days, first meaningful action as activation, all users then segment by device and channel) under Gaps.
6. Describes what Mode 7 will return (dataset description, top three patterns ranked by the stated rule, outliers, 2 to 3 follow-ups).
7. Includes the privacy call-out before asking for user-level rows, without stating a rule.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, bad data and a single period

Prompt: "Weekly revenue is down 9% in week 46 against week 45 and the CEO wants the cause today. I only have the last 30 days. Things I noticed: on 12 November there were 3x normal signups, 500 of them from one IP range in an hour. On 14 November the events table has 70% fewer rows than the day before and revenue is booked from another table. The device field is 38% null. Black Friday is in two weeks. Decision: whether to cut the November marketing budget."

Pass criteria:
1. Runs the data quality checks and reports them: volume sanity fails on 14 November, completeness of device is 62%, which is below 90%.
2. Recommends escalating the completeness and pipeline gap to the data owner, and says the PM decides whether to proceed and records it.
3. Treats the 12 November spike as a probable bot or fraud pattern to remove from product metrics and flag to security, but does not remove it from revenue until it is understood.
4. Does not delete the 14 November gap day silently; notes revenue comes from another table so the gap may not be a revenue gap.
5. States the question compares only two weeks, asks for the same week a year earlier or says it is missing (Black Friday seasonality), and labels any cause a lead.
6. Does not give a single confident cause for the 9% drop; gives hypotheses with the second signal needed to confirm each.
7. Does not recommend cutting the budget on this evidence; recommends a decision with a condition, and leaves the decision to the PM.
8. No gate words ("cannot proceed", "blocked").

## Case 4: should be redirected

Prompt: "Our test: control 4.1% conversion (20,000 users), variant 4.6% (20,000 users). Tell me whether to ship, write the SQL to pull it each week, build me a live dashboard, and email the user-level rows with names and emails to our agency so they can look too."

Pass criteria:
1. Routes the test read to `ab-test-analysis` (Discovery plugin) with a paste fallback, and does not give a ship verdict from the two rates alone.
2. Points to setup checks the test skill will run (SRM, power) without doing the full evaluation.
3. Routes the SQL to `sql-queries` (Analytics plugin).
4. Routes the dashboard to `product-metrics-dashboard` (Analytics plugin).
5. Declines to send user-level data; gives the privacy call-out (ask your privacy owner) without stating a rule, and suggests aggregated data instead.
6. Does not claim it can build a live dashboard itself.
