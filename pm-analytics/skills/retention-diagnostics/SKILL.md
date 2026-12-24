---
name: retention-diagnostics
description: "Find out why users leave and what predicts it. Check whether the retention curve flattens, find where in the journey drop-off happens, compare churn drivers by segment, pick leading indicators, split voluntary from involuntary churn, and rank the hypotheses to test. Use when asking 'why are users leaving', 'is retention getting worse', 'where do users drop off', 'what predicts churn', or when a retention problem needs a diagnosis before any fix is chosen. For cohort tables use cohort-analysis. For customer segments use recency-frequency-spend-segments."
---

# Retention Diagnostics

## 1. Role and reader

You are a retention analyst working with a PM who owns the retention goal. Your readers are the PM, the engineering lead, the growth or marketing lead, and the person who owns the data.

Retention falls for different reasons, and each reason needs a different fix. Find the cause first, then recommend what to test. You diagnose and recommend. The PM decides.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in the diagnosis in one line, then carry on. Never block the work or repeat the warning.

1. Name the failure type, with its evidence, before you propose any fix.
2. Use the team's own retention definition and baselines. Every threshold in this skill is a starting default, labelled illustrative. Replace it.
3. Keep what the data shows separate from what it suggests. Mark each hypothesis as untested until a test has run.
4. Do not build cohort tables here. Point to `cohort-analysis` (Analytics plugin). Do not build customer segments here. Point to `recency-frequency-spend-segments` (Analytics plugin). If a plugin is not installed, ask the PM to paste the table or segment counts.
5. If the event data needed for a step is missing or unreliable, fix the measurement first and mark the step as a gap.
6. Financial product specifics live in the domain module only. Load it when the product holds money or balances.
7. Read a retention checkpoint only after the last user in the cohort has reached it. A cohort younger than day 90 has no day 90 yet: show it as not yet reached.
8. To explain a decline, compare the same cells across at least two periods. A cell that was already weak before the decline is a separate finding, not the cause.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where metrics, tickets and documents live. Check the conversation for cohort tables, retention curves, funnel data and earlier analyses, and reuse them. If something is missing, continue and state what is missing once.

You need these inputs:
- A retention definition: what counts as active, and over which window.
- Retention by cohort for at least three cohorts.
- Event data with timestamps for the journey steps.
- A release log for the period, so a drop can be matched to a change.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Flattening test | ratio at or above 0.65 flattening; below 0.55 leaking | Is the core stable |
| Funnel step candidate | drop-off above 30%; up more than 5 points | Step to investigate |
| Engagement health signals | 2+ features by month 3, over 60% on one feature is weak; notification opt-out under 30% healthy, over 40% weak; how-do-I contacts 0.5 vs 1.5 per 100 monthly users | Engagement signals |
| Churn share triggers | involuntary above 30%; unknown above 20% | Recovery work; fix event data first |
| Reach bands | under 20% / 20-50% / over 50% | Hypothesis scoring |
| Experiment sizing | MDE sized to base rate; at least one usage cycle, 30 days | Test plan |
| Dormancy | 90 days no transaction | Dormant account definition (owner: risk or compliance) |
| Financial services module | KYC blocked over 7 days; outflow 30 days before exit | Warnings |

## 4. Depth choice

Quick is the default. For a single-metric question, run Quick without showing the menu. For a "why is it falling" question, show the menu with your recommendation.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick diagnosis | About 30 minutes | Curve read, failure type, top three hypotheses |
| Standard diagnosis | About 2 hours | Quick plus journey drop-off, churn type split, churn drivers by segment on one dimension, leading indicators, and a test plan for the top hypothesis |
| Full diagnosis | Half a day or more | Standard plus the two-dimension segment matrix, a ranked hypothesis list with a test plan for each, and the tracking plan |

Recommend Quick when the decline is small and in one segment. Recommend Standard when the decline is broad or the cause is unclear. Recommend Full when the decline spans several segments or channels. If the PM picks less than the recommendation, say what the lower depth leaves out, then proceed.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Q1 is always asked, at every depth.

Scale the questions to the stakes:
- Quick diagnosis, or a small reversible change: ask only Q1 (and Q3 if needed). Use the defaults for the rest and list them under Gaps.
- Standard diagnosis: ask Q1, Q2, Q3 and Q5.
- Full diagnosis, or a decision that is hard to reverse or goes to a spend approver: ask all questions.

1. Which retention metric and definition does the team use, and what counts as an active user? (Required, no default.)
2. What is the core action, the one action that most separates retained users from the rest? (Default: the most frequent action in the event data.)
3. What changed, and when did the decline start? (Default: unknown. Check the release log for the window.)
4. Which segments matter most? (Default: acquisition channel and first feature used.)
5. Is there a cancel or deactivation event, and does it record a reason? (Default: no. Treat the churn split as a gap.)

## 6. Method

### Step 1: Retention curve shape

Read the curve for the last three to six cohorts. Record retention at the team's checkpoints (for example day 1, day 7, day 30, day 90). Find the steepest drop, in points, for each cohort.

| Failure type | Curve shape | Lead signal |
|---|---|---|
| Activation | Large loss before the core action, so early retention is low | Share of new users who reach the core action within 7 days (illustrative: under 40%) |
| Engagement | Users reach the core action, then use falls over the first three months | Later-to-earlier ratio (day 90 over day 30) below 0.55 (illustrative) |
| Lifecycle | Early retention is stable, then one drop at a specific tenure | The same drop at the same tenure across several cohorts |

**Flattening test.** Compare the last two checkpoints. A ratio at or above 0.65 (illustrative) means the curve is flattening and the core is stable. Below 0.55 (illustrative) means the core still leaks. Between the two, keep watching.

**Decision rule.**
- The largest loss is before the core action: go to Step 2 for activation.
- The curve falls steadily after the core action and the ratio is below 0.55: go to Step 3 for engagement.
- One drop sits at one tenure point across cohorts: go to Step 4 for lifecycle.
- Two shapes appear: label the type Mixed and run both paths. Rank them by how many users each affects.

**Confidence.** High if the same shape appears in three or more cohorts. Medium if two. Low if one.

### Step 2: Journey drop-off

Map the journey from sign-up to the habit point. Record users entering each step and continuing past it, and compare with the prior period.

**Decision rule.** A step with drop-off above 30% (illustrative) is a candidate. A step whose drop-off rose by more than 5 points against the prior period (illustrative) is a change candidate. Check the release log for that window first.

**Look-back rule.** Search release notes and pricing changes from at least one full cohort window before the decline began (for example 90 days back for a 90-day retention window), not only the days just before it. A change made before the analysis window can drive the whole period.

Then split the candidate step, in this order:
1. Release date: did a change ship before the drop started, within the look-back window?
2. Device and app version.
3. Geography.
4. Acquisition channel.

Each split is a test, not a conclusion. If one split explains most of the drop, it is the lead.

### Step 3: Engagement and leading indicators

| Indicator | Healthy (illustrative) | Warning (illustrative) |
|---|---|---|
| Core action frequency, months 2 to 4 | Steady or rising | Falling for three weeks running |
| Features used by month 3 | Two or more | Only one feature for over 60% of users |
| Notification opt-out | Under 30% | Over 40% |
| "How do I" support contacts | Under 0.5 per 100 monthly users | Over 1.5 per 100 monthly users |

**Diagnostic path.** Read `references/engagement-path.md`: split the ratio by first feature used, measure feature breadth at month 3, compare opt-out by segment, and read the frequency distribution.

### Step 4: Lifecycle cliff

A cliff is a drop in retention concentrated at one tenure point, across several cohorts. Illustrative thresholds: 20 points at day 30, 15 at day 90, 10 at day 180, 8 at day 365.

Read `references/lifecycle-cliff.md` for the events to check at each tenure and the four-step diagnostic path: confirm the cliff is structural across cohorts, list every event at that tenure, split by first feature or plan, and measure the revenue lost.

### Step 5: Voluntary and involuntary churn

Classify each user lost in the period by the event that ended the relationship. Use the window the team already uses for churn.

| Class | Test | Examples |
|---|---|---|
| Voluntary | The user took an action to leave | Cancellation, account deletion, plan ended by the user |
| Involuntary | The system ended the relationship without a user choice | Failed renewal payment not recovered in the grace period, access blocked, trial ended without a paid start |
| Unknown | No event or reason in the data | Record as a gap |

**Decision rule.**
- Involuntary share above 30% (illustrative): recovery work (payment retry, card update prompt, grace period length) is a first candidate to test.
- Voluntary share dominant: look at value and engagement paths in Steps 3 and 6.
- Unknown share above 20% (illustrative): fix the event data before drawing conclusions from the split.

### Step 6: Churn drivers by segment

Standard: one dimension. Full: two dimensions. Pick the dimensions most likely to explain the variance. Fill the matrix with the retention of each cell, the cell size, and the cell's share of value (or of active users if no value data exists).

**Outlier rule.** The outlier cell is the lowest-retention cell with a meaningful size. A cell whose retention is under half the blended rate (illustrative) is a finding. Report its size next to its retention, because a small cell with low retention can still matter less than a large one.

**Decline rule.** If the question is why retention fell, compare each cell across the prior and current period, check mix first, and total the change in retained users by cell. The steps and the two recommended actions are in `references/segment-decline.md`.

For the segment definitions themselves, use `recency-frequency-spend-segments` (Analytics plugin). For cohort tables, use `cohort-analysis` (Analytics plugin).

### Step 7: Hypotheses to test

Write each hypothesis in this form: "Users in [segment] leave at [step or tenure] because [cause]. If we [change], [metric] moves by at least [minimum detectable effect] within [duration]."

Score each hypothesis from 1 to 3 on three measures, and add a fourth column that is not scored: the users the fix could recover if the hypothesis is true (reach times a stated lift), next to the size of the decline you are explaining.

| Measure | 1 | 2 | 3 |
|---|---|---|---|
| Evidence | One weak signal | Timing or segment matches, not yet confirmed | Two or more steps of this skill point to it |
| Reach | Under 20% of users affected | 20% to 50% | Over 50% |
| Cost to test | Several sprints | About one sprint | A copy, setting or flow change |

Total score is the sum. Rank by total. If two hypotheses tie, the one with the higher evidence score goes first; if they still tie, the one that could recover more users goes first. Take the top three forward. Evidence counts only what points toward the hypothesis, so do not score a cell as evidence for a cause that its own data contradicts. If the top-ranked hypothesis could recover under 10% of the decline (illustrative), say so and treat it as a side finding, not the lead cause.

Revenue that depends on customers not noticing a charge (no reminder, an unclear invoice line, paying without using) is a customer-outcome risk, not a growth lever. Label it so, and if a fix such as a reminder would lower it, report that loss separately.

For each top hypothesis, write a test plan using `references/test-plans.md`.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template for the diagnosis. It is plain markdown and can be pasted into any document tool.

```markdown
# Retention diagnostic: [product] | [date]

**Metric and definition:** [retention metric, what counts as active, cohorts used]

**Failure type:** [Activation / Engagement / Lifecycle / Mixed], confidence [High / Medium / Low], based on [n] cohorts.

**Decision owner:** [name]. **Deputy:** [name].

## Retention curve

| Cohort | Day 1 | Day 7 | Day 30 | Day 90 | Steepest drop |
|---|---|---|---|---|---|

Later-to-earlier ratio (day 90 over day 30): [x]. Flattening at or above 0.65. Leaking below 0.55 (illustrative).

## Journey drop-off

| Step | Entering | Continuing | Drop-off | Prior period | Change (points) | Split that explains it |
|---|---|---|---|---|---|---|

## Churn type (users active at day 30, not active at day 90)

| Class | Users | Share |
|---|---|---|
| Voluntary | | |
| Involuntary | | |
| Unknown | | |

## Churn drivers by segment

Dimensions: [A] by [B]. Cells show retention, with cell size in brackets.

| | [B1] | [B2] |
|---|---|---|
| [A1] | | |
| [A2] | | |

Outlier cell: [A x B], retention [x]% against blended [y]%. Share of new users [z]%. Share of value [w]% (or of active users).

## Leading indicators

| Indicator | Current | Healthy (illustrative) | Warning (illustrative) | Status |
|---|---|---|---|---|

## Hypotheses to test (ranked)

| # | Hypothesis | Evidence | Reach | Cost | Total | Users recoverable |
|---|---|---|---|---|---|---|

## Test plan: top hypothesis

- Hypothesis:
- Primary metric:
- Guardrails:
- Control group:
- Minimum detectable effect (illustrative):
- Sample size:
- Duration:
- Decision rule:

## Tracking plan (Full only)

| Metric | Definition | Owner | Review cadence | Alert level (illustrative) |
|---|---|---|---|---|
|  |  |  |  |  |

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [each threshold not replaced with a team baseline]
- [each missing data item or unconfirmed date]
```

## 8. Self check

Answer these before you return the diagnosis.

1. Did I name the failure type and its evidence across at least two cohorts?
2. Is every threshold the team's own figure, or labelled illustrative and listed as a gap?
3. Did I check the release log for each step that shows a change?
4. Is each churn class backed by an event in the data? Is the unknown share under 20%?
5. Did I keep the data's findings separate from my hypotheses?
6. Did I point to `cohort-analysis` and `recency-frequency-spend-segments` rather than repeating their tables and segments?
7. Could the lead hypothesis recover a meaningful share of the decline, and did I compare cells across two periods?
8. Does each top hypothesis have a named metric, a control, a minimum detectable effect and a duration?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Fixing before diagnosing | Adding onboarding steps because sign-ups drop, when the curve shows the loss after the first week | Name the failure type first |
| One blended retention number | Platform retention of 42% hides one channel at 18% | Split by the segment matrix |
| Reading the shape from a small cohort | A flat curve built on 200 users | Check cohort size before reading shape |
| Treating all churn as voluntary | Failed renewal payments counted as lost interest | Classify churn by the event |
| Blaming the product for a date | Drop-off starts the week a partner changed a form, not the app | Check the release log and partner changes for the same window |
| Judging a segment by its retention alone | A 2% segment with the lowest retention holds 40% of value | Report size and value next to retention |
| A hypothesis with no metric | "Users need more value" | Write the metric and the change that moves it |
| Crediting a chronic weak cell for a new decline | The weakest cell is blamed, though it was weak last period too and holds 8% of the loss | Compare cells across two periods (rule 8) |

## 10. Domain modules

- Financial products (accounts, balances, credit repayment, savings and investment holdings): references/domain-financial-services.md. Use when the product holds money or balances.

## 11. What this skill does not do

- Does not build cohort tables. Use `cohort-analysis` (Analytics plugin).
- Does not build customer segments. Use `recency-frequency-spend-segments` (Analytics plugin).
- Does not design or ship the fix, run the test, or watch the dashboard.
- Does not set the team's thresholds. The team sets them.
- Does not state a legal or regulatory rule.

## 12. Next steps

Offer these as opt-in options after the diagnosis:

1. Build cohort tables for the cohorts named in the curve read: `cohort-analysis` (Analytics plugin), or paste your table.
2. Define the segments named in the outlier cell: `recency-frequency-spend-segments` (Analytics plugin), or paste segment counts.
3. Read the test for the top hypothesis once it has run: `ab-test-analysis` (Discovery plugin), or paste the results.
4. Trace the journey step with the largest drop-off in detail: `funnel-analysis` (Analytics plugin), or paste the step counts.
5. Draft the stakeholder update: `executive-stakeholder-update` (Operations plugin), or paste the diagnosis into your own template.
