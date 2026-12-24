# Analysis modes (Part 8)

Use this when the data and question match one of the seven modes. Thresholds are illustrative. Modes 2, 3, 5 and 6 point to their own skills for the full method.

Select the mode that matches the data and question.

#### Mode 1: Error / incident RCA
Use when data is error logs, failure counts, or repeated failures per entity.
- Classify each entity as: chronic (10+ errors over 48+ hours), transient (3-9 errors, resolved), or single-event (illustrative thresholds)
- Analyse retry cadence: high concentration in under-20-minute buckets = aggressive retrying without backoff
- Calculate: total entities affected, % still active, estimated conversion impact

#### Mode 2: Cohort and retention analysis
Use when data has user IDs, activation dates, and subsequent activity.
- Define activation event and retention event precisely
- Produce a cohort x period retention table
- Compare recent cohorts to older cohorts for trend direction
- Identify curve shape and compare to benchmarks
- For full methodology, follow the `cohort-analysis` skill (Analytics plugin)
- Cut-off: user IDs and the activation event at least 99% complete (illustrative)

#### Mode 3: Funnel analysis
Use when data has sequential steps with user counts per step.
- List all funnel steps with event names and user counts
- Calculate step-to-step and cumulative conversion from step 1
- Size each step by absolute loss and by relative drop. Rank fixes by score, then expected lift, then absolute drop (the `funnel-analysis` Part 7 scale)
- Segment by device, channel, and user type
- Cut-off: user IDs and the step event at least 99% complete (illustrative)
- Hand-off rule (illustrative): run inline for one ordered funnel with one decision, such as which step to fix first, and up to six steps. Hand off to the `funnel-analysis` skill (Analytics plugin) when the question needs time to complete a step, several funnels, or a fix ranking. The owner decides and records the choice.

#### Mode 4: Trend and anomaly investigation
Use when a specific metric is moving unexpectedly.
- Plot daily granularity for 30 to 90 days, because aggregates hide the date a trend changed. If only period totals were pasted, decompose by segment from the totals, label the result a first read, and list the daily data needed under Gaps.
- Find the exact inflection date at daily granularity
- Decompose the metric into components (for example DAU = new + retained + resurrected)
- Inflection date (illustrative rule): the first day the 7-day average sits outside the prior 30-day mean plus or minus two standard deviations, and stays outside for three consecutive days
- Anomaly (illustrative rule): one day outside that band is an anomaly to investigate. A shift is a change in level that holds for seven days or more.
- Match inflection to product or external events. A match is a lead, not proof.
- Validate hypothesis with a second signal

#### Mode 5: User segmentation
Use when raw user or event data has no prior segmentation.
- Follow the `recency-frequency-spend-segments` skill (Analytics plugin) for full methodology
- Calculate RFM dimensions (recency, frequency, magnitude/value)
- Classify into behavioural segments with descriptive names
- Size each segment and show the trend (growing or shrinking)

#### Mode 6: A/B test evaluation
Use when data has control and variant groups.
- Follow the `ab-test-analysis` skill (Discovery plugin) for full methodology
- Validate setup before reading results (SRM check, power analysis)
- Apply the decision framework: ship / extend / deprioritise / drop / investigate / revert

#### Mode 7: Exploratory analysis
Use when there is no specific question and the data needs characterisation.
- Describe the dataset: row count, date range, unique entities, null rates
- Surface the three most actionable patterns. Score each candidate 1 point for each of: (a) share of users or volume affected, at least 5% (illustrative), (b) gap against the prior period or the segment baseline, at least 2x (illustrative), (c) a decision can act on it. Rank by score, then by expected lift (users affected times the gap), then by absolute size of the gap. Keep the top three, and state the ranking rule in the output.
- Flag statistical outliers
- Propose 2-3 follow-up questions the dataset can answer
