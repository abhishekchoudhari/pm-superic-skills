# Run: case 1 (referral-program, Standard)

Questions: Q1 to Q4 answered by context; Q5 default (non-cash first).

## Referral Program Design: language-tutoring marketplace
**Active user:** active (a lesson booked or taken) on day 30 after signup (illustrative definition).
**Fit score:** 4 of 5. Build. Risks: a friend joining does not make the product more useful (no).

| Fit question | Answer | Point |
|---|---|---|
| More useful when a friend joins | No | 0 |
| Users already share | Yes, teacher links | 1 |
| Value moment in week one | Yes | 1 |
| 30-day retention at or above baseline | Yes, 38% against 35% | 1 |
| Reward below paid cost | Yes, up to 15 against 30 | 1 |

### Incentive
Two-sided, non-cash (lesson credit). Referrer 6, referee 6, cost per unit 6 at face value (finance to confirm margin cost). Cap 5 qualified rewards per referrer per month (illustrative).

### Qualifying event and timing
Event: "Your friend completes their first lesson." Trigger: value moment. Hold window 48 hours (illustrative). Ask after a learner's third completed lesson, once every 14 days (illustrative).

### Abuse guardrails
| Pattern | Signal | Control | Review path |
|---|---|---|---|
| Self-referral | Same device or payment detail | Hold and review | Support within 2 working days |
| Bulk sign-ups | Above cap in a month | Cap, review above peer median | Trust team weekly |
| Disposable contact | Temporary email domain | Hold for review | Hold queue |
Clawback: a reversed referral reverses both rewards.
> Regulation check: ask your compliance owner whether a reward offer needs published terms, disclosure or a promotion notice in each market. This skill does not state the rule.

### Economics (pilot quarter)
| Item | Calculation | Value |
|---|---|---|
| Gross rewards | 1,200 x 2 x 6 | 14,400 |
| Clawback | 60 x 6 | minus 360 |
| Delivery | 2,400 x 0.05 | 120 |
| Total cost | 14,400 - 360 + 120 | 14,160 |
| Cost per referred active user | 14,160 / 1,000 | 14.16 |
| Paid, same definition | | 30 |
Referral is 15.84 lower, (30 - 14.16) / 30 = 53%. This counts users who would have joined anyway, so it is not enough to scale. Break-even for the holdout: 14,160 / 30 = 472 incremental active users in the quarter.

### Metrics (quarter)
Share rate 3,750 / 25,000 = 15%. Invites per sharer 15,000 / 3,750 = 4.0. Invite to signup 3,000 / 15,000 = 20%. Qualified rate 1,200 / 3,000 = 40%. K = 0.15 x 4.0 x 0.20 = 0.12 for the quarter. Reversal rate 60 / 2,400 = 2.5%.

### Tests
Holdout: 10% of eligible learners (illustrative) with no programme; decision rule: scale if incremental cost per active user is below paid by the margin the PM sets; read after one full usage cycle. Reward size test 6 against 4.

### Gaps
Active definition, 14-day prompt cap, 48-hour hold, cap of 5, 10% holdout, finance cost of credit, abuse check cost not measured, content channel cost unknown.
