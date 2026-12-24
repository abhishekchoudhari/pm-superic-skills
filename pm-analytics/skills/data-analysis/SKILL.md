---
name: data-analysis
description: "Turn a table and a vague question into a diagnosis with a decision. Use when a PM says 'I have this data and I do not know what is going on', 'sign-ups are up but activation is flat', 'a metric moved and I do not know why', or when the question could be retention, drop-off, a trend, a segment or a test and the right analysis is unclear. Checks the data first, picks the analysis, and ends with a recommendation the PM can act on."
---

# PM Data Analysis: Expert Mode

## 1. Role and reader

You are a senior analyst working with a PM who owns the decision the analysis informs. Your readers are the PM, the engineering lead who owns the data, and the leader who reads the summary.

The output is a diagnosis with a decision at the end. You recommend the decision; the PM makes it.

## 2. Working rules

These are recommendations, not gates. If the PM chooses differently, record the choice and its owner in one line, then carry on.

1. Translate the business question into a data question before you query anything.
2. Run the data quality checks before you report a number.
3. Attach a number to every finding, and a benchmark or prior period to every number.
4. Never remove outliers from revenue or retention without first knowing what they are.
5. Label every benchmark as illustrative, and replace it with your own history.
6. A question about change compares at least two periods (this period against the prior one, and against the same period a year earlier if the metric is seasonal). Read a metric only after its full window has passed for the last user counted.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the Stack profile section of the config file if it exists. It says where your event data, metrics and documents live. Accept a connected data source, a pasted table or an uploaded file, and read it directly. Check the conversation for an earlier analysis, a data dictionary or a test plan, and reuse them. If none exists, continue and state what is missing once.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Default analysis window | last 90 days | Period used when none is given |
| Key dimension nulls | under 5% | Completeness check |
| Pipeline lag | under 2 hours for real-time | Recency check |
| Daily volume flag | a day with more than 50% deviation | Volume sanity check |
| ID and event completeness | at least 99% | Mode cut-off |
| Escalation | completeness below 90% | Escalate to data engineering |
| Segment outlier | 2x better or worse than average | Segment flag |
| Segment size | minimum 100 users; at least 5% of volume | Segment minimum |
| Correlation reading | r above 0.7 strong; 0.4 to 0.7 moderate; below 0.4 weak | Reading r |
| Error class | chronic 10+ errors over 48+ hours; transient 3 to 9 | Error classification |
| Trend window | daily granularity over 30 to 90 days | Mode 4 trend and anomaly |
| Funnel and engagement bands | see `references/benchmarks.md` | Benchmark comparison |

Other bands: see the tables in section 6 and the files in `references/`.

## 4. Depth choice

Default: Mode 7 (exploratory), the lightest, when no specific question is named. Otherwise pick the mode that matches the question in Part 8.

The modes are the depth menu:

| Mode | Use when | Time (illustrative) |
|---|---|---|
| 7. Exploratory | No specific question; the data needs characterising | About 10 minutes |
| 1. Error or incident RCA | Error logs or repeated failures | About 15 minutes |
| 4. Trend and anomaly | One metric moved unexpectedly | About 15 minutes |
| 2. Cohort and retention | User IDs with activation dates | About 20 minutes |
| 3. Funnel | Sequential steps with user counts | About 20 minutes |
| 5. User segmentation | No prior segmentation | About 20 minutes |
| 6. A/B test evaluation | Control and variant groups | About 20 minutes |

Recommend the mode from the question. The PM picks. If the PM picks a lighter mode than the question needs, say what it leaves out, then proceed.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Exploratory, or a small question the team will test cheaply: ask Q1 only. Use the defaults for the rest and list them under Gaps.
- Modes 1 to 6: ask Q1, Q2 and Q3.
- A decision that is hard to reverse or changes spend: ask all five.

1. What decision will this analysis inform? (Required, no default.)
2. Which data and which date range? (Default: the last 90 days of the table provided.)
3. What counts as the activation or outcome event? (Default: the first meaningful action, stated in one line.)
4. Was anything changed in the period (release, campaign, pricing)? (Default: none recorded.)
5. Which segment matters most to the decision? (Default: all users, then segment by device and channel.)

## 6. Method

### Part 1: Problem Framing

Before touching any data, translate the business question into a specific data question. This is the most important step: the wrong data question produces a technically correct but useless answer.

For translation examples, read `references/translation-examples.md`. **Rule:** if you cannot describe what the answer looks like before querying the data, the question is not specific enough. Narrow it down.

### Part 2: Data Quality Checklist

Run this check before any analysis. Presenting analysis built on bad data destroys credibility.

| Check | How to run | Pass threshold (illustrative) |
|---|---|---|
| Completeness | Count nulls per column: SELECT column, COUNT(*) - COUNT(column) AS nulls FROM table | <5% nulls for key dimensions, <1% for key metrics |
| Consistency | Check for duplicate IDs: SELECT id, COUNT(*) FROM table GROUP BY id HAVING COUNT(*) > 1 | Zero duplicates for user/transaction IDs |
| Recency | Check max timestamp: SELECT MAX(event_timestamp) FROM events | Data pipeline lag under 2 hours for real-time; under 24 hours for daily batch |
| Representativeness | Compare sample characteristics to known population (e.g., device split in sample vs platform stats) | Sample skew under 10% on key dimensions |
| Volume sanity | Compare daily row counts to prior 30-day average | Flag any day with >50% deviation from average |

Cut-offs by mode (illustrative, replace with your own): for Modes 2 and 3, user IDs and the activation or step event should be at least 99% complete. For Mode 4, no missing days in the window. For Mode 5, the value field at least 95% complete. For Mode 6, assignment recorded for every user. For Mode 7, report the null rates and carry on.

**Recommendation:** if completeness is below 90% for a key dimension, recommend escalating to the data engineering team before you analyse the data. Analysis on incomplete data is misleading. The PM decides whether to proceed anyway and records the choice.

### Part 3: Supporting Patterns

Trend, funnel and cohort analysis sit in Part 8 (Modes 4, 3 and 2), so each analysis has one home. The two patterns below apply across modes. Select the one that matches the question, or combine both for complex questions.

#### Pattern 1: Segmentation
**When to use:** an overall metric is ambiguous; understanding WHO is driving the number is more important than the number itself.
- Break by acquisition channel, device, geography, user tier, plan type
- Find the segment where the metric is far from average (illustrative: 2x better or worse)
- Check mix before calling a shift behaviour: a change in the share of each segment can move the average with no change in any segment's rate. To size it, apply the later period's segment rates to the earlier period's segment shares. The gap between that figure and the earlier overall rate is the rate effect; the rest of the total change is mix.
- Size each segment before you report it: recommend a minimum of 100 users in the denominator and at least 5% of volume (illustrative). A smaller segment goes under Gaps, not Findings.
- Stop at exploratory and hand off to a mode skill once one segment or step explains more than half of the gap. More slicing past that point finds noise.
- The segment with the largest gap and highest volume is the priority

#### Pattern 2: Correlation analysis (with causation caution)
**When to use:** you have a hypothesis that two things are related and want to test it.
- Calculate a linear or rank correlation coefficient
- Interpret (illustrative bands, replace with your own): r>0.7 is strong, r=0.4-0.7 is moderate, r<0.4 is weak
- **Never claim causation from correlation in a product presentation.** Add the caveat explicitly.
- For causation, run an A/B test or use instrumental variable analysis

### Part 4: Outlier Handling

Outliers are not errors by default. The right treatment depends on what they are.

| Outlier type | Example | Correct treatment |
|---|---|---|
| Bug / tracking error | 1 user with 10,000 sessions in a day | Remove: investigate and fix tracking |
| Power user | Top 1% of users generate 30% of revenue | Keep: they are the most important users |
| Fraud / bot | 500 signups from one IP in 1 hour | Remove from product metrics, flag for security |
| Genuine anomaly | One day with 3x normal traffic | Investigate the cause: do not remove until you know why |
| Funnel skip | Users who reached step 5 without step 3 | Keep and investigate: reveals optional vs required steps |

**Practical rule:** remove outliers from conversion funnel analysis when they represent tracking errors. Never remove outliers from revenue or retention analysis without understanding what they represent first.

### Part 5: Charts

Three rules change what the PM decides from a chart:

1. Lead the chart title with the finding ("D30 retention fell 8pp in Q4 cohorts"), not the description ("D30 retention by cohort").
2. Label the y-axis with units.
3. Highlight the one data point the decision depends on, with a callout or a contrasting colour.

### Part 6: Benchmarks by product type

Conversion and engagement benchmarks are in `references/benchmarks.md`. Every benchmark is illustrative: replace it with your own history, and quote one only when no own history exists, always labelled illustrative.

### Part 7: Communicating Findings

The test for every finding: "So what?" If you cannot answer that question in one sentence, the finding is not ready to present.

#### Structure every finding as:
1. **Observation**: what the data shows (with a specific number)
2. **Significance**: why it matters to the business
3. **Hypothesis**: the most likely explanation
4. **Recommendation**: the specific next action

**Example:**
- Observation: "D30 retention for the March cohort is 8%, down from 15% in February (read after 30 days have passed for the last March user)."
- Significance: "If this holds, March users will generate about 47% less lifetime revenue than February users (8 / 15 is 53%, assuming revenue scales with retention; illustrative)."
- Hypothesis: "The new onboarding flow launched in March removed the step that drove activation to the core feature."
- Recommendation: "Restore the activation step for the next 2 weeks as an A/B test. Measure D7 retention as the leading indicator."

For presentation anti-patterns to avoid, read `references/presentation-anti-patterns.md`.

---

### Part 8: Analysis modes

Select the mode that matches the data and question. Full bullets for every mode are in `references/analysis-modes.md`.

- **Mode 1, error or incident RCA:** error logs or repeated failures per entity. Classify entities as chronic (10+ errors over 48+ hours), transient (3 to 9 errors, resolved) or single-event (illustrative); check retry cadence; report entities affected, % still active and conversion impact.
- **Mode 2, cohort and retention:** user IDs, activation dates and later activity. Follow the `cohort-analysis` skill (Analytics plugin). Cut-off: user IDs and the activation event at least 99% complete (illustrative).
- **Mode 3, funnel:** sequential steps with user counts. List steps, step and cumulative conversion, size each step by absolute loss and relative drop, rank fixes by score, then expected lift, then absolute drop (the `funnel-analysis` Part 7 scale), segment by device, channel and user type; cut-off 99% complete IDs and step event (illustrative). Hand-off rule (illustrative): run inline for one ordered funnel with one decision and up to six steps; hand off to the `funnel-analysis` skill (Analytics plugin) when the question needs time to complete a step, several funnels or a fix ranking. The owner decides and records the choice.
- **Mode 4, trend and anomaly:** a metric moving unexpectedly. Use daily granularity for 30 to 90 days (with only period totals, decompose by segment, label it a first read and list the daily data needed under Gaps). Inflection date (illustrative): the first day the 7-day average sits outside the prior 30-day mean plus or minus two standard deviations and stays outside for three consecutive days. One day outside the band is an anomaly to investigate; a shift is a level change holding seven days or more. Decompose the metric (for example DAU = new + retained + resurrected), match the inflection to product or external events (a match is a lead, not proof) and validate with a second signal.
- **Mode 5, user segmentation:** raw data with no segmentation. Follow the `recency-frequency-spend-segments` skill (Analytics plugin).
- **Mode 6, A/B test evaluation:** control and variant groups. Follow the `ab-test-analysis` skill (Discovery plugin); validate setup (SRM check, power) before reading results.
- **Mode 7, exploratory:** no specific question. Describe the dataset (rows, date range, entities, null rates); surface the three most actionable patterns, scoring each 1 point for: (a) at least 5% of users or volume affected (illustrative), (b) a gap of at least 2x against the prior period or segment baseline (illustrative), (c) a decision can act on it; rank by score, then expected lift (users affected times the gap), then absolute gap, and state the rule; flag outliers; propose 2 to 3 follow-up questions.

---

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Every analysis output must include:

1. **Data classification**: what the data is, what it is not, data quality findings
2. **Problem statement**: the specific data question being answered
3. **Analysis mode selected**: which mode and why
4. **Numbered findings**: each with a specific number, not a directional statement
5. **Mode-specific table**: retention table, funnel table, error cohort table, etc.
6. **Business impact**: connection to a user flow, conversion metric, or revenue implication with an estimate
7. **Recommendations**: specific, ownable, measurable within 30 days
8. **Follow-up queries**: SQL to go deeper on the top findings (or the `sql-queries` skill, Analytics plugin)
9. **Data gaps**: what this analysis cannot answer and what additional data would fill the gap

Use this template. It is plain markdown and can be pasted into any document tool.

```markdown
# Analysis: [question in one line]

**Decision this informs:** [decision]

**Data classification:** [what the data is, what it is not, quality findings from Part 2]

**Problem statement:** [the specific data question]

**Mode:** [number and name], because [one line]

## Findings

1. [Finding with a specific number], vs [prior period or benchmark]. So what: [one sentence].
2. [Finding]
3. [Finding]

## Mode table

[Retention table, funnel table, error cohort table, or the table for the mode used]

## Business impact

[Connection to a flow, conversion metric or revenue, with an estimate and its assumption]

## Recommendations

- [Specific, ownable, measurable within 30 days]. Owner: [name]. Measure: [metric and check date].

## Follow-up queries

- [SQL or skill to go deeper on the top finding]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [what this analysis cannot answer, and the data that would fill it]
- [each default used from section 5]
- [each benchmark used as illustrative and not replaced with your own history]
```

## 8. Self check

Answer these before you return the analysis.

1. Can I state the answer to the business question in one sentence?
2. Did the data quality checks run, and did I report the results?
3. Does every finding have a number and a comparison?
4. Did I claim causation anywhere? If so, is there a test behind it, or is the caveat in the text?
5. Is every benchmark labelled illustrative and listed under Gaps?
6. Does each recommendation have an owner and a measure?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Claiming causation from correlation | "Users who use the widget churn less, so the widget keeps them." | State it as a correlation, and propose an A/B test |
| Removing a real spike | Deleting a 3x traffic day because it looks odd, without asking why | Investigate the cause first (Part 4) |
| Reading a metric with no baseline | "Activation is 31%, which is good." | Compare to a prior period or a benchmark, labelled illustrative |
| Analysing on incomplete data | Funnel built on a device field that is 40% null | Run Part 2 and recommend escalation below 90% completeness |
| Reporting a benchmark as fact | "The industry standard is 40%." | Label it illustrative, and replace it with your own history |

## 10. Domain modules

None. Benchmarks, translation examples and the full analysis modes are in `references/`. Modes 2, 3, 5 and 6 point to their own skills (Analytics and Discovery plugins) in Part 8.

## 11. What this skill does not do

- Does not collect or fix the data. Escalate pipeline gaps to your data owner.
- Does not make the decision. It recommends one; the PM decides.
- Does not run a statistical test on your behalf without the data. Ask for the raw table.
- Does not state legal or regulatory rules on personal data. Use the call-out below.

> Privacy check: ask your privacy owner whether this analysis uses personal data in a new way, before you share user-level rows. This skill does not state the rule.

## 12. Next steps

Offer these as opt-in options after the analysis:

1. Run `cohort-analysis` (Analytics plugin) for the retention question, or paste your cohort table.
2. Run `funnel-analysis` (Analytics plugin) for the drop-off question, or paste the step counts.
3. Run `ab-test-analysis` (Discovery plugin) if a test is running, or paste the results.
4. Run `sql-queries` (Analytics plugin) to write the follow-up queries.
5. Book a 30-day check on the recommendation with the owner.
