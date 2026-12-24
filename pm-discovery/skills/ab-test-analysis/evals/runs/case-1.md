# Run: case 1 (as SKILL.md reads before changes)

Depth: the prompt asks to ship to 100%, so Standard analysis. Questions 1 to 4 are answered in the prompt (change, metric and baseline, planned lift, guardrail). Nothing left to ask.

Design checks: SRM 25,000 / 25,000, chi-squared 0, pass. Duration 14 days, pass. Maturity: purchase and refund request windows not stated, listed under Gaps. Novelty: no week split supplied, Gaps. SUTVA: single-user checkout, pass.

| Metric | Control | Variant | Abs | Rel | p | 95% CI | Sig? |
|---|---|---|---|---|---|---|---|
| Purchase (primary) | 1,750/25,000 = 7.0% | 1,900/25,000 = 7.6% | +0.6 pp | +8.6% | 0.010 (z 2.58) | +0.1 to +1.1 pp | Yes |
| Refund requests (guardrail) | 250 = 1.00% | 255 = 1.02% | +0.02 pp | +2% | 0.82 | -0.15 to +0.19 pp | No |

Sample: 7.84 x 2 x 0.07 x 0.93 / 0.007^2 = 20,800 per arm needed, 25,000 actual, powered.
Practical significance: the six weeks of build are sunk and do not count. Only remaining rollout work and upkeep count. Break-even not set: gap. Lower CI end 0.1 pp is thin, so the owner should set the figure.

| Segment | Control | Variant | Lift | Consistent? |
|---|---|---|---|---|
| Mobile | 1,000/15,000 = 6.7% | 1,140/15,000 = 7.6% | +0.9 pp | Yes |
| Desktop | 750/10,000 = 7.5% | 760/10,000 = 7.6% | +0.1 pp | Yes |
New vs returning: not cut (no data).

Decision: Ship, if the owner's break-even is at or below the lower CI end; otherwise Extend. Owner: PM. Next step: owner records break-even this week; analytics owner confirms the refund window closed.
Gaps: break-even, refund window, novelty split, new vs returning.
