# Worked example outline: metric-dropped

All figures are illustrative; defaults are taken from the skill.

Request: weekly active users fell from 40,000 to 36,000 over 4 weeks (a drop of 4,000, or 10%).
Answers: active = one core action in the week; baseline = the 4 weeks before; data = pasted table; defaults used for the dormancy threshold.
Metric type: a user count, so the chain starts at step 1 (`growth-accounting`), not the stream split.

1. `growth-accounting` (Standard). Prior base 40,000 in both weeks.
   Baseline week: retained 36,000, new 3,000, resurrected 1,000, churned 4,000 (total 40,000).
   Last week: retained 31,800, new 2,800, resurrected 1,400, churned 8,200 (total 36,000).
   Net change: -200 new, +400 resurrected, -4,200 retained, so -4,000. Diagnosis: churn doubled; new and resurrected barely moved.
2. `funnel-analysis` (Quick). Signup to first core action fell from 58% to 52%; the largest absolute drop is at "invite sent".
3. `cohort-analysis` (Standard). Retention at week 4 is 41% for older cohorts and 33% for the last two signup months; one channel explains most of it.
4. `retention-diagnostics` (Standard diagnosis). Failure type: early churn. Look-back: release notes and pricing changes searched back 8 weeks before the drop, more than one full 4-week retention window; one release 3 weeks ago, no price change. Ranked hypotheses: weaker channel mix, the release 3 weeks ago. Outside product control: seasonality checked against the same weeks last year, no matching dip. PM decides: test the channel mix first.
5. Recommendation: growth owner, check week-4 retention by channel; success is the channel cohort back above 38%.

Combined pack: summary, 4 step sections, decisions (owner role, date), gaps (no cancel reason recorded).
Stop rule shown: if the drop were inside normal weekly variation, stop and ask.
