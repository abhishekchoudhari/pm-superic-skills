# Run: case 1 (current SKILL.md, rerun after fix)

Depth: Standard (cause unclear). Quick would leave out journey, churn split and the test plan.
Maturity: April's last user reached D90 on 29 July; analysis date 30 September; all cohorts mature.
| Cohort | D1 | D7 | D30 | D90 | Steepest drop |
|---|---|---|---|---|---|
| Feb | 40 | 28 | 18 | 9 | D1 to D7, 12 pts |
| Mar | 39 | 27 | 17 | 8.5 | D1 to D7, 12 pts |
| Apr | 38 | 26 | 16 | 8.0 | D1 to D7, 12 pts |
D90 over D30: 0.50, 0.50, 0.50. Below 0.55 (illustrative): the core still leaks. Only 35% reach the core action in 7 days (under 40%, illustrative): activation.
Failure type: Mixed (Activation and Engagement), High confidence (3 cohorts). Rank by users affected: activation affects the 65% who never reach the core action; engagement affects those who do.
Decline rule (Mar to Apr D90): paid share 30% to 45%, paid 5% flat, organic 10.0% to 10.5%. April rates on March mix: 0.3 x 5 + 0.7 x 10.5 = 8.85%, against 8.5%: rate effect +0.35, mix effect -0.85. The fall is mix, not a worse product. Retained at D90: about 893 (Mar) to about 883 (Apr) with 500 more sign-ups.
Churn type (880): voluntary 264 (30%), involuntary 528 (60%), unknown 88 (10%, under 20%). Involuntary above 30%: payment recovery is a first candidate to test.
Hypotheses (illustrative scoring):
| # | Hypothesis | Evidence | Reach | Cost | Total | Users recoverable |
|---|---|---|---|---|---|---|
| H2 | New users leave before a first lesson because onboarding does not reach it. A first-lesson step lifts 7 day core action by 10 points | 3 | 3 | 2 | 8 | about 220 at D90 (assumes 20% retention of new core-action users, illustrative) |
| H1 | Failed renewals are not recovered. Retry and card prompt recover 25% of 528 | 2 | 1 | 3 | 6 | about 132 |
| H3 | Paid sign-ups retain at half the organic rate. Review paid targeting | 2 | 2 | 2 | 6 | about 0 on rate (paid rate flat); mix only |
Tie H1 and H3 at 6 with equal evidence: the rule goes to users recoverable, so H1 (about 132) ranks above H3. Order: H2, H1, H3. H1 recovers about 15% of the 880 lost (over the 10% side-finding line), H3 recovers under 10% on rate and is a side finding.
Test plan H2: primary metric 7 day core action rate (base 35%); guardrails: D7 retention, support contacts; concurrent random control; MDE 10 points (about a one-third relative change, illustrative); sample about 380 per arm per the usual power and significance, to be confirmed by your analyst, about two days of sign-ups at roughly 367 a day; duration 14 days of enrolment plus 7 days for the metric; ship if the primary metric beats the control with an interval above zero, the lift is worth the cost and guardrails hold (MDE sizes the test, not the ship bar).
Next: `cohort-analysis` for tables, `recency-frequency-spend-segments` for segments (or paste). Thresholds illustrative gaps. Order is the PM's call.
