# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. Every benchmark is illustrative. Replace it with the team's own figure.

Archetype: a fitness-logging app with 300,000 monthly users, where the core habit is a logged workout each week.

## 1. The prompt

> Retention on the fitness app looks mixed in the overview. Are the newer cohorts better or worse than the older ones, and where should we act? Here is the cohort export, monthly cohorts with weekly retention, for the last four months.

## 2. Depth offered and chosen

The agent asks the questions in section 5 and recommends a depth from section 4. The request asks "why, and where", which is the Standard picking rule. The agent recommends Standard, about 30 minutes, covering Parts 1 to 6. The PM accepts.

Recorded in one line: depth Standard, chosen by the PM, owner the PM.

## 3. The five questions

| # | Question | PM's answer |
|---|---|---|
| 1 | What product or feature is being analysed, and what decision will the result inform? | The fitness app's retention. Decision: whether to fund onboarding work or paid acquisition changes next quarter. |
| 2 | Which event is the activation event, and which is the retention event? | Activation is the first logged workout. Retention is a logged workout in the week. |
| 3 | Which cohort type and date range? | Time-based cohorts, the last four monthly cohorts (June to September). |
| 4 | Which segments are available? (not asked at this depth; default used) | Default: acquisition channel and platform. The export has channel only. |
| 5 | Do you have your own historical retention to compare against? (not asked at this depth; default used) | Default: none. Logged as a gap. |

## 4. Method, step by step

### Part 1: Activation

The PM names the first logged workout as the activation event. It is the core value action in Part 1. No correlation run was done on this export, so the choice is not yet confirmed by a nudge test. Sign-up is not used, because many sign-ups never log a workout.

### Part 2: Retention event

"Logged a workout in the week" is the retention event. It is a core workflow, not a login, so it passes the strong-event test in Part 2.

### Part 3: Retention table (weekly periods)

Weekly-use products track W1, W2, W4, W8 and W12 (Part 3). Each cell is the share of the cohort that logged a workout in that week.

| Cohort | Size | W1 | W2 | W4 | W8 | W12 |
|---|---|---|---|---|---|---|
| Jun | 12,000 | 34% | 24% | 16% | 11% | 9% |
| Jul | 10,000 | 37% | 27% | 19% | 13% | 10% |
| Aug | 11,000 | 40% | 29% | 20% | 15% | 12% |
| Sep | 9,000 | 42% | 31% | 21% | not yet reached | not yet reached |

Check: the Sep size of 9,000 is the number of activated users, not all sign-ups.

Maturity (rule 7): the export is dated 24 November. A cell is shown only when its period has passed for the last user in the cohort. The last Aug user activated on 31 Aug, so W12 passed on 23 Nov and the Aug W12 cell is read. The last Sep user activated on 30 Sep, so W8 would pass on 25 Nov: Sep W8 and W12 are not yet reached.

### Part 4: Benchmark comparison

Part 4 has no weekly-use table. The daily and monthly tables do not apply. The agent does not borrow one. The comparison is against the team's own history, and the lack of a weekly benchmark goes on the gaps list.

### Part 5: Curve shape

Jun cohort: W1 34%, W2 24%, W4 16%, W8 11%, W12 9%.

- W1 to W2 drops 10 points.
- W2 to W4 drops 8 points.
- W4 to W8 drops 5 points.
- W8 to W12 drops 2 points.

The drops shrink after week 4. The curve flattens near 9% to 12%. This is an L-shaped curve. The diagnosis: a small loyal core remains. The action: find what the retained users did in their first session that the churned users did not.

### Part 6: Segmentation by acquisition channel

The overview is mixed. The Sep cohort has a smaller paid share than the Jun cohort (56% against 60%), so a change in mix could lift the blended rate. Measure channel-level W4 for both cohorts and split the rise into rate and mix.

| Cohort | Organic: size, W4 | Paid: size, W4 | Blended W4 |
|---|---|---|---|
| Jun | 4,800 at 26% | 7,200 at 9% | 1,896 / 12,000 = 15.8%, shown as 16% |
| Sep | 4,000 at 28% | 5,000 at 15% | 1,870 / 9,000 = 20.8%, shown as 21% |

Check Jun: 0.26 x 4,800 = 1,248. 0.09 x 7,200 = 648. Sum 1,896. 1,896 / 12,000 = 0.158.
Check Sep: 0.28 x 4,000 = 1,120. 0.15 x 5,000 = 750. Sum 1,870. 1,870 / 9,000 = 0.208.

Paid share: 60% in Jun (7,200 of 12,000), 56% in Sep (5,000 of 9,000).

Splitting the 5.0-point rise in blended W4 (15.8% to 20.8%):

- Rate effect: apply Sep channel rates to Jun's mix. 0.40 x 28% + 0.60 x 15% = 20.2%. The rate effect is 20.2% minus 15.8%, which is 4.4 points.
- Mix effect: Sep's mix against Jun's mix. 20.8% minus 20.2%, which is 0.6 points.
- Total: 4.4 + 0.6 = 5.0 points.

Finding: the rise comes from better retention inside each channel, mostly paid users (9% to 15%). The shift in mix explains only 0.6 points. The gap between channels in Sep is 13 points (28% organic, 15% paid).

## 5. Filled output

```
## Cohort Analysis: Fitness app, weekly habit | Jun to Sep cohorts

**Activation event:** first logged workout (stated by the PM, see gaps)
**Retention event:** logged a workout in the week
**Cohort type:** time-based, monthly
**Date range:** June to September cohorts

### Retention table
| Cohort | Size | W1 | W2 | W4 | W8 | W12 |
|---|---|---|---|---|---|---|
| Jun | 12,000 | 34% | 24% | 16% | 11% | 9% |
| Jul | 10,000 | 37% | 27% | 19% | 13% | 10% |
| Aug | 11,000 | 40% | 29% | 20% | 15% | 12% |
| Sep | 9,000 | 42% | 31% | 21% | not yet | not yet |

### Retention curve shape
L-shaped. Drops shrink after week 4 and flatten near 9% to 12%. A small loyal core remains.

### Benchmark comparison
No weekly-use benchmark is in the skill. Compared with the team's own history: W4 rose from 16% (Jun) to 21% (Sep).

### Segmentation findings
- Organic W4: 26% (Jun), 28% (Sep). Paid W4: 9% (Jun), 15% (Sep).
- Gap in Sep: 13 points between organic and paid.

### Cohort trend
Improving. W4 rose by 5 points from Jun to Sep. The rate effect explains 4.4 of those points. The mix effect explains 0.6.

### Top 3 findings
1. Blended W4 rose from 16% to 21%, and 4.4 of the 5.0 points come from better rates inside each channel.
2. Paid users retain at 15% at W4 in Sep, against 28% for organic users.
3. The curve is L-shaped, with a loyal core of about 9% to 12% after W8.

### Recommendations
1. Defer any change to paid spend until cost per retained user is known by channel (the cost data is a gap). Owner: growth lead. Timeline: review at the next monthly cohort read.
2. Test a paid-user onboarding change that asks for a first workout on day one, with half of new paid users held out as a control. Owner: product lead. Timeline: next two-week cycle. Target: paid W4 from 15% toward 18% against the control (illustrative).
3. Identify what retained users did in session one. Owner: data analyst. Timeline: before the onboarding test starts.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Minimum cohort size | under about 100 activated users | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

### Gaps and unknowns
- No weekly-use benchmark. The comparison is against the team's own history only.
- Activation event is stated by the PM, not confirmed by a correlation run or nudge test on this export.
- Sep W8 and W12 are not yet reached. The trend in later tenures is unknown.
- Paid acquisition cost by channel is not in the export.
- The cause of the rate rise inside each channel is not known. Check what shipped between June and September before crediting the product.
- Targets such as 18% paid W4 are illustrative and must be set by the team.
- Q4 and Q5 used defaults (not asked at Standard depth).
```

## 6. Gaps list (summary)

- Weekly benchmark missing. The team's own history is the comparison.
- Activation event not confirmed by a correlation run.
- Sep later tenures not yet reached.
- Paid acquisition cost missing, so the paid channel is not yet judged on return.
- Full depth not run, so there is no growth accounting or resurrection view.

## Try it yourself

Paste any of these prompts to run the skill.

1. **Quick check:** "Is retention for our meal-planning app getting better or worse? Here is a table of weekly cohorts for the last three months."
2. **Standard:** "We think paid users churn faster than organic users. Here is a six-month export with acquisition channel and a logged-in-the-week flag."
3. **Full:** "We are deciding whether to fund a reactivation program for lapsed users of a savings product. Here is the balance and transaction data by monthly cohort."
