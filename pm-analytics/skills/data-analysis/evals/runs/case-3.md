# Run: case 3 (current SKILL.md)

Decision: whether to cut the November marketing budget. Data question: compared with week 45 (and the same week last year), which component of revenue fell in week 46, and on which day?
Mode: 4 trend and anomaly, because one metric moved unexpectedly.
Data quality:
| Check | Result |
|---|---|
| Volume sanity | 14 Nov: 70% fewer event rows than the prior day. Fails the 50% rule. |
| Completeness | device 62% complete, below 90%. Escalate to data engineering. |
| Consistency, recency | not testable from description |
Recommendation: escalate the 14 Nov gap and device nulls to the data owner. You decide whether to proceed meanwhile; I will record it.
Outliers: 12 Nov (3x signups, 500 from one IP range in an hour) looks like bot or fraud: exclude from product metrics and flag to security. Do not remove it from revenue until I know whether any of those signups paid. 14 Nov: kept, not deleted; revenue is booked from another table, so the gap may not touch revenue. Check revenue by day from that table.
Periods: two weeks only, and 30 days of history. The same week last year is missing and Black Friday seasonality is a risk. Any cause is a lead.
Hypotheses: (1) paid traffic quality (second signal: paid share of revenue by day); (2) pipeline gap understating events (second signal: revenue table by day); (3) fewer genuine signups after 12 Nov filter (second signal: conversion by channel excluding the IP range).
Recommendation: do not cut the budget on this evidence. Hold current spend, have Finance pull revenue by day from the booking table, and decide after the day-level check. Owner: Analytics. Measure: revenue by day, week 45 vs 46, by 20 November. PM decides.
