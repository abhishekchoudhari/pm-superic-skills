# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. Every baseline, target and threshold is illustrative. Replace each with the team's own figure.

Archetype: a grocery delivery app with about 400,000 monthly active users. The product lead wants a dashboard that tells the team whether the app is growing for the right reasons.

The main example uses **metric-framework**, the default mode. A short second example at the end shows **dashboard-design**.

## Part A: metric-framework (main example)

### 1. The prompt

> We have a grocery delivery app and no clear set of metrics for the weekly product review. Help us decide what to measure.

### 2. Mode chosen

The request asks what to measure, and no metrics are agreed. The agent chooses **metric-framework** and says so in one line: "Mode: metric-framework, because no metric list is agreed yet. You can switch to dashboard-design later."

### 3. The five questions

| # | Question | PM's answer |
|---|---|---|
| 1 | What product or feature is this for, in one sentence? | The grocery ordering app, all customers, for the weekly product review. |
| 2 | What is the product type and the primary business model? | Not asked at this depth. Default used: inferred from the request, grocery delivery earning a margin on each order. |
| 3 | How big is the user base? | Not asked at this depth. Default used: unknown, flagged as a gap. The 400,000 monthly active users and 40,000 weekly orders below are placeholders from this example, not answers. |
| 4 | Who reads the dashboard, and what decision does it support? | The product team, weekly. The decision is whether to invest in onboarding or in delivery reliability next quarter. |
| 5 | Which metrics or dashboards already exist? | Not asked at this depth. Default used: none, start from the framework. |

Questions 1 and 4 were asked. Questions 2, 3 and 5 were not asked at this depth, so their defaults apply.

### 4. Method, step by step

#### Step 1: Confirm the decision and the reader

| Item | Written down |
|---|---|
| Decision | Onboarding investment or delivery reliability investment next quarter |
| Reader and cadence | Product team, weekly |
| Scope | The grocery ordering app, all customers |

#### Step 2: Apply the mode's reference file (metric-framework, Steps 1 to 6)

**Framework step 1: choose the North Star from candidates.** Each candidate is tested against the four criteria.

| Candidate | Understandable | Comparative over time | Ratio or rate | Behaviour-changing | Result |
|---|---|---|---|---|---|
| Total registered users | Yes | Yes | No (a count) | No (it moves with marketing) | Fails |
| Weekly households that place at least one order | Yes | Yes | No (a count) | Yes | Fails criterion 3 as the North Star, so it is reported beside it |
| Weekly orders per 1,000 monthly active users | Yes | Yes | Yes | Yes | Passes |

Chosen North Star: **weekly orders per 1,000 monthly active users.** Baseline 100 (illustrative): 40,000 orders divided by 400,000 monthly active users, times 1,000. A per-active-user rate rises when inactive users leave, so the absolute count of weekly orders (40,000) sits beside it as a guardrail, to review if it falls 5% in a week (illustrative). The full North Star choice, with value moment and retention check, belongs to `north-star-metric` (Analytics plugin).

**Framework step 1 (continued): pick input, health and business metrics.**

- Input metrics (3): activation, repeat order rate, on-time delivery rate.
- Health metrics (2): order error rate, support contacts per 1,000 orders.
- Business metrics (2): contribution per order, and weekly contribution.

**Framework step 2: define each metric.**

Weekly figures below use one week of 40,000 orders (illustrative).

Weekly ordering households (36,000, illustrative) is a count, so it is reported beside the North Star, not used as the headline.

- Activation: new households that place a first order within 7 days of sign-up, divided by sign-ups. Week: 7,500 divided by 10,000 sign-ups = **75%** (illustrative).
- Repeat order rate: households that place a second order within 14 days, divided by households whose first order fell in a 4 week period that ended at least 14 days ago, so every household has had its full 14-day window. Newer households are excluded. Cohort: 9,000 divided by 30,000 = **30%** (illustrative).
- On-time delivery rate: orders delivered within the promised window, divided by all orders. 37,600 divided by 40,000 = **94%** (illustrative).
- Order error rate: orders with a missing or wrong item, divided by all orders. 800 divided by 40,000 = **2.0%** (illustrative).
- Support contacts per 1,000 orders: support contacts about orders, divided by orders, times 1,000. 2,080 divided by 40,000, times 1,000 = **52** (illustrative).
- Contribution per order: 3.10 currency units per order (illustrative). Weekly contribution: 40,000 times 3.10 = **124,000** currency units (illustrative).

**Framework step 3: layout.** The North Star sits at the top with its weekly trend. The three input metrics sit in the middle row. The health metrics sit below, then the business metrics. Each tile is one number with a sparkline.

**Framework step 4: review cadence.**

| Cadence | What is reviewed |
|---|---|
| Daily | Order error rate, on-time delivery rate (operations) |
| Weekly | Activation, repeat order rate, North Star |
| Monthly | North Star trend, contribution per order |
| Quarterly | Re-check every threshold against the new baseline |

**Framework step 5: alert questions.** The alert rule design is in dashboard-design, Part 4. For this mode the agent answers three questions per alert.

- Error rate alert: threshold above 2.5%, which is 1.25 times the 2.0% baseline (illustrative). Owner: the operations lead. Channel: the team's chat. Response: the same working day. Runbook: the "Order errors" section of the team runbook, to be written before go-live. Priority: P1.
- Support contacts alert: threshold above 60 per 1,000 orders, about 1.15 times the baseline of 52 (illustrative). Owner: the support lead. Response: the same working day. Runbook: the "Support contact spike" section of the team runbook, to be written before go-live. Priority: P1.

**Framework step 6: tool categories.** Your product analytics tool for the funnel and repeat rate. Your query tool against the order table for weekly counts. Your monitoring tool for the daily error and on-time figures.

#### Step 3: Check the output against the shared rules

| Check | Result |
|---|---|
| Every metric has a definition | Yes. Numerator, denominator and window written for all seven measures. |
| Every default is labelled | Yes. Every baseline, target and threshold above is marked illustrative. |
| Every target has a baseline and a timeframe | Yes. Baselines are this week's figures. No timeframe was given, so the default from working rule 8 applies: the end of next quarter, listed under Gaps. |
| No vanity metric reports success | Yes. Registered users is rejected as the North Star. |
| Every metric owner named | Not in this mode. Owners are assigned in dashboard-design, Part 8. |

#### Step 4: Targets and alerts, all illustrative

Every target is due by the end of next quarter (default from working rule 8).

| Metric | Baseline | Target | Alert |
|---|---|---|---|
| North Star: weekly orders per 1,000 monthly active users | 100 | 105 (5% up, illustrative) | Below 95 (illustrative) |
| Activation | 75% | 80% (illustrative) | Below 70% (illustrative) |
| Repeat order rate | 30% | 33% (illustrative) | Below 27% (illustrative) |
| On-time delivery | 94% | 95% (illustrative) | Below 92% (illustrative) |
| Order error rate | 2.0% | At or below 2.0% | Above 2.5% (illustrative) |
| Support contacts per 1,000 orders | 52 | At or below 52 | Above 60 (illustrative) |
| Contribution per order | 3.10 | 3.30 (illustrative) | Below 2.90 (illustrative) |

The on-time alert sits 2 points below the 94% baseline. The North Star alert sits 5% below the baseline of 100, which is 95 (100 times 0.95). The North Star target sits 5% above it, which is 105 (100 times 1.05). All four figures are illustrative.

### 5. The filled output (metric-framework template)

```markdown
# Metric framework: grocery ordering app

**Mode:** metric-framework. **Decision this dashboard supports:** whether to invest in onboarding or in delivery reliability next quarter. **Reader and cadence:** product team, weekly.

## Layers

| Layer | Metric | Why it is in this layer |
|---|---|---|
| North Star | Weekly orders per 1,000 monthly active users (baseline 100, illustrative) | Shows how often the active base buys, which is value delivered and is a rate |
| Input metrics | Activation (75%, illustrative) | New households reach a first order quickly |
| Input metrics | Repeat order rate (30%, illustrative) | Households that bought once buy again |
| Input metrics | On-time delivery rate (94%, illustrative) | Reliability drives repeat orders |
| Health | Order error rate (2.0%, illustrative) | Wrong or missing items break trust |
| Health | Support contacts per 1,000 orders (52, illustrative) | Problems that reach support |
| Guardrail | Weekly orders, count (40,000, illustrative) | A rate can rise when inactive users leave |
| Business | Contribution per order (3.10, illustrative) and weekly contribution (124,000, illustrative) | Shows whether growth pays |

## Metric definitions

| Metric | Definition | Data Source | Visualisation | Baseline | Target | Alert Threshold |
|---|---|---|---|---|---|---|
| Weekly orders per 1,000 monthly active users | Orders in the week, divided by monthly active users, times 1,000 | Order table and active-user table | Number with weekly trend | 100 (this week, illustrative) | 105 by end of next quarter (illustrative) | Below 95 (illustrative) |
| Activation | First order within 7 days of sign-up, divided by sign-ups | Sign-up and order tables | Funnel | 75% (this week, illustrative) | 80% by end of next quarter (illustrative) | Below 70% (illustrative) |
| Repeat order rate | Second order within 14 days, divided by first-order households in a 4 week period that ended at least 14 days ago | Order table | Line | 30% (latest full cohort, illustrative) | 33% by end of next quarter (illustrative) | Below 27% (illustrative) |
| On-time delivery rate | Orders delivered in the window, divided by orders | Delivery events | Line | 94% (this week, illustrative) | 95% by end of next quarter (illustrative) | Below 92% (illustrative) |
| Order error rate | Orders with a missing or wrong item, divided by orders | Support tags on orders | Line | 2.0% (this week, illustrative) | At or below 2.0% by end of next quarter (illustrative) | Above 2.5% (illustrative) |
| Support contacts per 1,000 orders | Order-related contacts, divided by orders, times 1,000 | Support system | Line | 52 (this week, illustrative) | At or below 52 by end of next quarter (illustrative) | Above 60 (illustrative) |
| Contribution per order | Margin after direct costs, divided by orders | Finance table | Number | 3.10 (this week, illustrative) | 3.30 by end of next quarter (illustrative) | Below 2.90 (illustrative) |

## Review cadence

- Daily: order error rate, on-time delivery rate (operations).
- Weekly: activation, repeat order rate, weekly ordering households.
- Monthly: North Star trend, contribution per order.
- Quarterly: every threshold re-checked against the new baseline.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Relative alert example | drop more than 15% vs last week | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- Every baseline, target and threshold above is illustrative. The team must replace each with its own figure.
- No timeframe was given for the targets. Default used: the end of next quarter. Confirm it with the team.
- The 400,000 monthly active users, the 36,000 weekly ordering households and the 3.10 contribution per order are placeholders from this example. Replace them with finance and analytics figures.
- No owner is named for any metric yet. Owners are assigned when the dashboard moves to dashboard-design.
- The 14-day repeat window and the 4-week cohort are a first choice. Confirm them with the team before the first review.
- No data lag is recorded for any metric. Add the lag for each source before the first weekly review.
- The two runbook sections named in the alert questions do not exist yet. Write them before the alerts go live.
```

## Part B: dashboard-design (short second example)

### 1. The prompt

> Our daily orders alert fires on the first day of every week. Can you set a better rule for it?

### 2. Mode chosen

The request names an alert and a fixed threshold, and the metric is agreed (daily orders). The agent chooses **dashboard-design** and says so in one line.

### 3. Questions with short answers

| # | Question | Answer |
|---|---|---|
| 1 | What product or feature is this for? | The grocery ordering app. The alert watches daily orders. |
| 2 | Who reads the alert? | The operations lead, through the team's chat. |
| 3 | What is the current rule? | Absolute: alert if daily orders fall below 5,000 (illustrative). It fires at the start of every week. |

### 4. Method, step by step

**Step 1: check the threshold type.** The fixed floor fires on the first day of the week because that day is normally quieter than the rest of the week, so it falls below 5,000 even when nothing is wrong. A relative threshold compares like with like, the same weekday last week.

**Step 2: apply dashboard-design, Part 4.** Choose the relative threshold for a variable metric.

**Step 3: set the value.** Compare the first day of this week with the first day of last week.

- First day of last week: 4,600 orders (illustrative). The fixed floor fires, because 4,600 is below 5,000.
- First day of this week, normal: 4,400 orders. The fixed floor fires again. The relative rule does not: drop (4,600 minus 4,400) divided by 4,600 = 200 divided by 4,600 = **4.3%**. That is below 15%, so the rule stays quiet.
- First day of this week, real drop: 3,800 orders. Drop: (4,600 minus 3,800) divided by 4,600 = 800 divided by 4,600 = **17.4%**. That is above 15%, so the relative rule fires. That is a real drop, and the rule should catch it.
- Threshold: a drop of more than 15% versus the same weekday last week (illustrative).

Check on a normal Tuesday: 5,600 orders this week against 5,800 last week. Drop: 200 divided by 5,800 = **3.4%**. Below 15%, so the rule stays quiet.

**Step 4: set owner, priority and runbook.** Owner: the operations lead, a named person. Priority: P1, check the next business day. Runbook: check the payment success rate and the app status page, then the marketing calendar for a paused campaign.

### 5. The filled alert rule

| Metric | Threshold type | Threshold value | Owner | Priority | Runbook location |
|---|---|---|---|---|---|
| Daily orders | Relative | Drop of more than 15% versus the same weekday last week (illustrative) | Operations lead | P1 | Team runbook, section "Order drop" |

### 6. Gaps

- The 15% threshold is illustrative. Replace it with the team's own variance for each weekday after four weeks of data.
- The runbook section does not exist yet. Write it before the rule goes live.
- The rule uses last week's same weekday only. A holiday week will need a manual note.

## Try it yourself

Paste any of these prompts to run the skill.

1. **metric-framework:** "We are launching a savings feature in our banking app. What should we measure to know whether it works?"
2. **dashboard-design:** "Our leadership review has 30 metrics. We have agreed the list. Design a monthly dashboard for the CEO with owners and alert rules."
3. **dashboard-design:** "Our daily active users alert fires every weekend. Set a rule that fits how usage varies by day."
