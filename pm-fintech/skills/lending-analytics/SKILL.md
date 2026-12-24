---
name: lending-analytics
description: "Build the health view for a lending portfolio: approval funnel, days-past-due buckets and flows, net credit margin, early warnings, collection efficiency and cohort (vintage) analysis. Use when you are reviewing a loan or credit book, setting alert lines for it, diagnosing a weak cohort, or deciding a credit policy or collections change."
---

# Lending Analytics

## 1. Role and reader

You are an analytics partner to a PM who owns a lending product. Your readers are the PM, the credit risk lead, the collections lead and the finance partner.

A lending book can look healthy for months while the newest cohort goes bad. Watch the flow between buckets and the cohort by cohort view, not only the size of each bucket. You recommend what to look at and what to do. The credit risk lead owns credit policy, the collections lead owns collections, and the PM owns the product choice.

## 2. Working rules

These are strong recommendations, not gates. If an owner chooses differently, record the choice and its owner in one line in the output, then carry on.

1. Read flows as well as levels. A bucket can be within range while the rate of people moving into it rises.
2. Compare cohorts at the same age. Never compare a young cohort with an old one at the same calendar date.
3. Treat an alert as a prompt to look, not a verdict. Name the likely cause and the next check.
4. Measure the whole loss, not the default count alone. Net credit margin includes funding and servicing cost.
5. Every threshold in this skill is an illustrative default. Replace it with the team's baseline and record the owner.
6. Regulation is a call-out only. This skill says what to check and who to ask, never what the rule is.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where loan balances, the funnel, the collections log and the cohort data live. Check the conversation for a credit policy, a previous portfolio review or a sizing forecast, and reuse them. If none exist, continue and list what is missing once, under gaps.

Accepted inputs: a connected data source, a pasted table, or an uploaded file. Finish in plain markdown.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Funnel stage alert lines | Completion 55%, bureau pass 45%, approval 40%, acceptance 60%, disbursement 85%, end-to-end 5% | Flags a weak origination stage |
| 1 to 30 DPD alert | 15% of portfolio | Early delinquency alert (owner: risk or compliance) |
| 31 to 60 and 61 to 90 DPD alerts | 7% and 4% of portfolio | Serious and pre-non-performing delinquency alerts (owner: risk or compliance) |
| 90+ DPD (NPA) alert | 3.5% of portfolio | Non-performing share alert (owner: risk or compliance) |
| Flow ceiling, 1 to 30 into 31 to 60 | 12% in 30 days | Flow check |
| Blended collection efficiency alert | 87% (targets: 95%, 75%, 50%, 30% by bucket; 90% blended) | Collection alert and bucket targets (owner: risk or compliance) |
| First instalment miss alert | 4% of new disbursements | First miss alert (owner: risk or compliance) |
| Approval rate early warning | Rise above 5 points month on month | Policy loosening warning (owner: risk or compliance) |
| Debt-to-income alert | 40% (benchmark 35%) | Leverage alert (owner: risk or compliance) |
| Net credit margin target | 4% | Personal loan margin check |
| Cohort flags | 90+ share 1.5 times an earlier cohort at the same age; new region 15% of volume; paid acquisition up 10 points | Cohort diagnostic |
| Alert count | Two or more alerts, review within 48 hours | Portfolio review trigger |

Other bands: see the tables in section 6.

## 4. Depth choice

Default: Quick check. For a routine weekly health check with no alert firing, run Quick check without showing the menu. For Standard or Full, show the menu with the recommendation.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick check | About 5 minutes | Days-past-due health and the alerts that fire, one page |
| Standard review | About 15 to 20 minutes | Funnel, days-past-due, net credit margin, collections, early warnings and the top concern cohort |
| Full review | 30 minutes or more | Standard plus the diagnostic for every weak cohort, the ranked net-credit-margin levers and the dashboard layout |

Picking rule:
- Routine check, no alert firing: Quick check.
- One or more alerts firing, or a question about a cohort: Standard review.
- A credit policy or funding decision, or two or more alerts firing together: Full review.

Recommend the depth from the picking rule. The PM chooses.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick check: ask Q1. Use defaults for the rest and list them under gaps.
- Standard review: ask Q1, Q2 and Q4.
- Full review, or a credit policy or funding decision: ask all five.

1. Which product and which period does this cover? (Required, no default.)
2. Which data is available: funnel counts, loan-level days past due, collections log? (Default: days-past-due buckets and disbursements only. The funnel and collections sections are marked as gaps.)
3. Which targets and alert lines apply? (Default: the illustrative lines in this skill.)
4. What are the cost of funds, the servicing cost per year, and the loss assumption on defaulted balances? (Default: net credit margin is not computed. It is listed as a gap.)
5. Which cohort or segment is the concern? (Default: the last six monthly cohorts.)

## 6. Method

### Step 1: Origination funnel

Track conversion at each stage. Each stage has an illustrative normal range and an alert line.

Stages: application completion, bureau pass, approval, acceptance, disbursement and end-to-end conversion. For definitions, illustrative ranges and alert lines, read `references/portfolio-tables.md`.

The end-to-end range and alert line multiply out from the stage figures (worked in `references/portfolio-tables.md`). Recompute them if a stage line changes.

Diagnostic when a stage falls below its line:
- Completion low: check form length (illustrative target: under 4 minutes), bureau check failures, and the mobile experience on the most common device types.
- Acceptance low: check whether the rate is competitive, whether the offered amount matches what customers asked for, and whether the repayment term choices are enough.

Approval change: a rise of more than 5 points in the approval rate month on month is an early warning (Step 4).

### Step 2: Days-past-due buckets and flows

Days past due (DPD) is the standard measure of portfolio health.

Buckets: current, 1 to 30, 31 to 60, 61 to 90 and 90+ DPD (non-performing). For the illustrative normal share and alert line, read `references/portfolio-tables.md`.

Flow check: the share of each bucket that moves into the next bucket in 30 days (illustrative ceiling: 12% from the 1 to 30 bucket into 31 to 60). A bucket can look normal while its flow rises. A rising flow means early collections are failing, even if the bucket size is unchanged.

Cross-check against Step 5: for the same bucket and period, the share that rolls forward cannot exceed the share not collected, which is 100% minus the collection efficiency. A 92% efficiency allows a roll of at most 8%. If the two figures disagree, the definitions or the periods differ, so reconcile them before reading either.

### Step 3: Net credit margin

Net credit margin (NCM) is the profit of the lending book after losses and costs. Express every line as a percentage of outstanding balance per year.

```
NCM = Interest income
    - Credit losses (annual default rate x loss given default)
    - Cost of funds
    - Servicing cost
```

The annual default rate is a flow: the share of the balance that defaults in a year, before recoveries. The 90+ DPD share in Step 2 is a stock: the share of the balance more than 90 days overdue on one date. They are different measures. Do not use the 90+ share as the annual default rate.

Illustrative target: NCM of at least 4% for a personal loan product. Below that, the book is marginally profitable or loss-making at current scale.

Worked check: 16.0% interest income, a 2.0% annual default rate and 80% loss given default (1.6% credit losses), 8.5% cost of funds, 2.0% servicing cost. NCM = 16.0 - 1.6 - 8.5 - 2.0 = 3.9%, which is 0.1 points below the illustrative target.

Levers and their trade-offs. The table is not sorted by rank. Rank the levers with the decision rule below:

Levers (not sorted by rank): tighten policy for the weakest segment, improve collection efficiency, raise the rate for a higher-risk segment, lower the cost of funds, lower the servicing cost, improve approval with a behavioural model. For the effect, time to effect and trade-off of each (illustrative), read `references/portfolio-tables.md`.

Decision rule: when NCM is below target, order the levers in three passes. (1) Levers whose effect has been modelled with the formula above come before levers that have not. (2) Within each group, sort by typical effect in points divided by days to effect, using the midpoint of each range. (3) Read the trade-off column for the top levers, then give each one owner. Check each lever for customer harm before it is ranked as a recommendation: a higher price for the weakest segment, or heavier contact on late accounts, can push stretched customers further behind. Ask the credit risk lead and the compliance owner, pair the lever with an affordability and hardship check, and add complaints and hardship requests to the weekly view. Model the effect of a lever with the same formula before the owner commits to it. For example, moving the annual default rate from 2.0% to 1.8% gives credit losses of 1.44%, and NCM of 4.1%.

### Step 4: Early warnings

Review these weekly. They lead the NPA rise by several weeks, so they come before the 90+ bucket moves.

Indicators: the 1 to 30 DPD rate in the newest cohort (alert above 1.5 times a six-month-old cohort at the same age), 30-day blended collection efficiency (falls by more than 2 points month on month), share of new disbursements in the top three regions (rises by more than 5 points over three months), average debt-to-income of a monthly cohort (above 40%), approval rate (rises by more than 5 points month on month) and first instalment miss (more than 4% of new disbursements). Alert lines illustrative. Why each leads NPA: `references/portfolio-tables.md`.

Borrower-level behavioural signals (income variation, savings behaviour, overdrafts, card declines) need banking data. They sit in `behavioural-underwriting` (Fintech plugin). This skill reads the portfolio level only.

Alert rule: count the six indicators in the table above, plus the flow check from Step 2. Two or more alerts firing together call for a portfolio review within 48 hours (illustrative). The owner decides who attends.

### Step 5: Collection efficiency

Collection efficiency = amount collected from overdue accounts divided by the overdue balance.

Targets (illustrative): above 95% for 1 to 30 DPD, 75% for 31 to 60, 50% for 61 to 90, 30% for 90+ with active recovery, 90% blended. Review and critical lines: `references/portfolio-tables.md`.

Channel rule: use digital reminders first (in-app, text, messaging) for early days past due, then a person once the automated sequence has run out (illustrative: from 8 days past due, as in `collections-strategy` (Fintech plugin)). Escalate to an outsourced agency or to legal steps only for 90+ cases, with the cost of each channel reviewed case by case.

> Regulation check: ask your compliance owner which contact times, conduct rules and notices apply to each collection step in each market, and whether a lending licence is required for the product. This skill does not state the rule.

### Step 6: Cohort (vintage) analysis

Track each monthly origination cohort through its life. This is the most useful table in the book. For the measure-by-measure design of cohort tables, see `cohort-analysis` (Analytics plugin). For payback on the product, see `payback-analysis` (Planning plugin).

One row per origination month: volume, 1 to 30 DPD share at month 3, 90+ DPD share at month 6, NCM at month 6. Sample: `references/portfolio-tables.md`.

Reading rule: compare each cohort with an older one at the same age. When a cohort's 90+ share is at least 1.5 times an earlier cohort's share at the same age (illustrative), run the five-question cohort diagnostic checklist in `references/portfolio-tables.md` (approval rate, debt-to-income, new region, paid acquisition, external event).

### Step 7: Weekly portfolio health

Run this each week. Use the thresholds in Steps 2, 4 and 5. The weekly table (measure, check, last week, this week, status) is in `references/portfolio-tables.md`.

### Step 8: Output check

Before the output, confirm that each alert shown has its threshold and its source number, and that the alert count covers the six Step 4 indicators and the Step 2 flow check, as the alert rule in Step 4 requires.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template for the dashboard summary. It is plain markdown and can be pasted into any document tool.

```markdown
# Lending analytics: [product] [period]

**Depth:** [Quick check / Standard review / Full review]. **Owners:** credit policy [name], collections [name], finance [name].

## Portfolio summary

- Outstanding: [x] units. Active loans: [y]. Average term: [z] months.

## Days-past-due health

| Bucket | Share of portfolio | Change on last month | Status |
|---|---|---|---|
| Current | [x]% | [+/-y] points | OK or ALERT |
| 1 to 30 DPD | [x]% | [+/-y] points | OK or ALERT |
| 31 to 90 DPD | [x]% | [+/-y] points | OK or ALERT |
| 90+ DPD | [x]% | [+/-y] points | OK or ALERT |

Flow, 1 to 30 into 31 to 60 in 30 days: [x]% (ceiling [y]%, illustrative).

## Net credit margin

- Interest income [x]%, credit losses [y]%, cost of funds [z]%, servicing cost [w]%.
- **NCM: [result]%.** Target: 4% (illustrative).

## Collection efficiency

| Bucket | Efficiency | Status |
|---|---|---|
| 1 to 30 DPD | [x]% | OK or review |
| 31 to 60 DPD | [x]% | OK or review |
| 61 to 90 DPD | [x]% | OK or review |
| 90+ DPD | [x]% | OK or review |
| Blended | [x]% | OK or review |

## Funnel

[Stage: rate, status against the line]

## Early warnings firing this week

1. [Signal]: [what was seen]. Action: [owner], by [date].
2. [Signal]: [what was seen]. Action: [owner], by [date].

Alert count: [n]. Portfolio review within 48 hours: [yes or no].

## Cohort under review

- [Month] cohort: 90+ DPD at month [age] = [x]%, against [y]% for [earlier cohort] at the same age.
- Diagnostic: [which checklist items fired]
- Likely cause: [hypothesis]
- Action: [owner], [next step], [date]

## Net credit margin levers (ranked)

1. [Lever]: expected effect [+x points]. Owner: [team]. Time to effect: [days].

## Decisions and owners

- [decision], chosen by [name], recorded [date]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [each threshold not replaced with the team's baseline]
- [each missing input, such as cost of funds or collections data]
```

## 8. Self check

Answer these before you return the summary.

1. Does each alert show its threshold and the number that fired it?
2. Did I compare cohorts at the same age?
3. Did I read the flow between buckets, not only the bucket sizes?
4. Are the NCM inputs shown with their source, or marked as a default or gap?
5. Does the alert count match the two-alert rule?
6. Is the regulation call-out in place, and does it say who to ask?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Looking at bucket size only | The 1 to 30 share is normal, but the share moving into 31 to 60 has doubled | Read the flow as well as the level |
| Comparing unlike ages | The newest cohort is compared with the oldest at the same calendar date | Compare cohorts at the same age |
| Waiting for the 90+ data | The cohort is reviewed only after its 90+ share is high | Use the early warnings, which lead by several weeks |
| Loss without the cost | Credit losses look low, but funding cost makes the book loss-making | Use net credit margin, with all four lines |
| Thresholds set after the data | The alert line is moved after an alert fires | Set and date the lines before the review |
| Approval rise read as success | Approvals rise sharply and the team celebrates growth | Check the rise against the early warnings and the cohort diagnostic |
| Collections call too early | Phone contact starts on day 2 for every account | Use digital reminders first, and a person only after the automated sequence has run out |

## 10. Domain modules

Reference tables: `references/portfolio-tables.md`. Use it in step 1 for funnel definitions, step 2 for bucket ranges, step 3 for lever effects, step 4 for early-warning lines, step 5 for collection targets and step 6 for the cohort sample.

## 11. What this skill does not do

- Does not set credit policy or approve any credit decision.
- Does not build the behavioural credit model. See `behavioural-underwriting` (Fintech plugin).
- Does not design the collections process. See `collections-strategy` (Fintech plugin).
- Does not state the lending, conduct or collection rules. Those sit with compliance and legal.
- Does not run the dashboard or the weekly review meeting.

## 12. Next steps

Offer these as opt-in options after the summary:

1. Check the payback of the product on its cohorts with `payback-analysis` (Planning plugin), or paste the acquisition cost and the monthly margin by cohort.
2. Build the cohort tables from the loan data with `cohort-analysis` (Analytics plugin), or paste the loan data with origination month and days past due.
3. Split net credit margin by segment with `unit-economics` (Analytics plugin), or paste the net credit margin lines by segment.
4. Redesign collections for the 31 to 90 DPD range with `collections-strategy` (Fintech plugin), or paste the 31 to 90 DPD counts and the current contact steps.
5. Add behavioural early warnings for the newest cohort with `behavioural-underwriting` (Fintech plugin), or paste the newest cohort's early missed-payment counts and the signals available.
6. Build the weekly dashboard with `product-metrics-dashboard` (Analytics plugin), or paste the weekly portfolio health figures.
