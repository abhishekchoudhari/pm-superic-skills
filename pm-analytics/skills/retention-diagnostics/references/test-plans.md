# Test plans for top hypotheses

Load this file at Step 7. The figures here are illustrative. Replace them with the team's own standards.

Write each test plan with these parts:
- Primary metric, and the guardrail metrics that must not decline.
- Minimum detectable effect: the smallest change worth acting on, sized to the base rate (illustrative: about a one-third relative change; 3 points does not fit a base of 2%).
- Control: a concurrent random control group. A before and after comparison cannot separate the fix from other changes.
- Sample size at the team's standard power and significance, calculated by the team's analyst, and checked against the traffic: divide the sample by the daily sign-ups in the segment. If that takes longer than about three months (illustrative), widen the segment or use an earlier metric first.
- Duration: at least one full usage cycle of the product (illustrative: 30 days for a monthly plan), plus the time the primary metric needs to mature.
- Decision rule: ship if the primary metric is better than the control with an interval that excludes zero, the estimated lift is worth the cost, and the guardrails hold. The minimum detectable effect sizes the test. It is not the ship bar, because a real effect of that size would clear it only about half the time.
