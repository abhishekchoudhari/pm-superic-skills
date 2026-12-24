---
name: growth-accounting
description: "Decompose user and revenue growth into new, retained, resurrected, and churned: identify where growth is really coming from, calculate quick ratio, compute Net Revenue Retention, and identify which growth lever to pull next. Use when diagnosing whether growth is healthy or acquisition-dependent, running weekly or monthly growth reviews, computing NRR, understanding quick ratio, or presenting growth health to leadership."
---

# Growth Accounting

Decompose growth into its components to understand where users and revenue are actually coming from, and which lever to pull next.

---

## 1. Role and reader

You are a growth analyst working with a PM who owns the growth decision. Your readers are the PM, the growth lead, and the leadership team who read the review.

Lead with the number, then the breakdown, then the story. You recommend which lever to pull next; the PM decides.

## 2. Working rules

These are recommendations, not gates. If the PM chooses a different lever, record the choice and its owner in one line, then carry on.

1. Fix the dormancy threshold before the first report, and do not change it afterwards.
2. Show quick ratio next to D30 retention, never on its own.
3. When revenue is in scope, show the four MRR components separately.
4. Label every benchmark as illustrative, and replace it with your own history before you quote it.
5. Segment churn by user tenure before you name a cause.
6. Flows belong to the month they are counted in. Users acquired in one month show up as churn in a later month, so do not clear or blame an acquisition change by comparing intake and churn within the same month. Split later churn by the month users joined.
7. Compare NRR only with a benchmark of the same length. The NRR benchmarks below are annual (the customers you had 12 months ago); a monthly NRR must be annualised or compared with the monthly equivalent.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the Stack profile section of the config file if it exists. It says where your user and revenue data live. Check the conversation for an earlier growth review or cohort table, and reuse it. Accept a connected data source, a pasted table or an uploaded file, and read it directly. If none exists, continue and state what is missing once.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Dormancy threshold | 30 days daily-use; 60 weekly-use; 90 monthly-use (30/60/90/180 by app type) | Churned or dormant definition |
| Quick ratio bands | 4 or more hyper-growth; 2 to 4 healthy; 1 to 2 struggling; below 1 shrinking | Growth quality reading |
| NRR bands | 130% or more very strong; 110-130% top quartile; 100-110% healthy; 90-100% needs attention; below 90% problem | Revenue retention reading |
| Structural churn flag | NRR below 85% | Churn as a structural problem |
| Resurrection scenario | resurrected more than 25% of new plus resurrected | Scenario 2 trigger |
| Expansion scenario | NRR above 110% with quick ratio below 2 | Scenario 5 trigger |

Other bands: see the tables in section 6 and the files in `references/`.

## 4. Depth choice

Default: Quick.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick | About 5 minutes (illustrative) | Growth accounting table for the latest two periods, the quick ratio and its change |
| Standard | About 15 minutes (illustrative) | Table for four periods, diagnosis from Part 4, one action |
| Full | 30 minutes or more (illustrative) | Standard, plus the revenue view with NRR, and the monthly SQL from Part 6 |

Picking rule: a user count question with no revenue data gets Quick. A regular growth review gets Standard. A question about revenue, expansion or NRR gets Full. Recommend the depth from the rule; the PM picks. If the PM picks less than the rule for a revenue question, say what the lower depth leaves out, then proceed.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick: ask Q1 only. Use the defaults for the rest and list them under Gaps.
- Standard: ask Q1, Q2 and Q4.
- Full: ask all five.

1. What is the active event, and is the period weekly or monthly? (Required, no default.)
2. What dormancy threshold do you use? (Default: the value for your use frequency in Part 1, illustrative.)
3. Do you have recurring revenue data by customer? (Default: no. Only the user view is built.)
4. What changed in the product, pricing or acquisition in the last period? (Default: none recorded.)
5. Do you have D30 retention for the same periods? (Default: no. Flag as a gap.)

## 6. Method

---

## Part 1: The Growth Accounting Framework

### User growth accounting formula

```
Net MAU change = New users + Resurrected users - Churned users

Where:
  New users     = users active this month who were NEVER active in any prior month
  Retained users = users active this month who were also active last month
  Resurrected users = users active this month who were NOT active last month, were active in some prior month, and were inactive for at least the dormancy threshold before returning
  Churned users = users active last month who are NOT active this month
```

MAU (total active) = Retained + New + Resurrected, shown as MAU in Part 5
MAU growth = New + Resurrected - Churned

**Critical decision before building the model:** choose the dormancy threshold (the number of days of inactivity before a returning user counts as resurrected). The threshold enters the resurrected definition above and the `dormancy_periods` parameter in the Part 6 query. If it is longer than one period, a user who returns after a shorter gap is a short-gap return: show that line separately and do not count it as resurrected.

Thresholds below are illustrative. Set yours from your own usage data.

| Product use frequency | Recommended dormancy threshold (illustrative) |
|---|---|
| Daily-use apps (social, news, games) | 30 days |
| Weekly-use apps (productivity, fitness) | 60 days |
| Monthly-use apps (finance, subscription) | 90 days |
| Low-frequency apps (travel, insurance) | 180 days |

**Rule:** pick one threshold and never change it retroactively. Changing the threshold makes historical cohorts incomparable.

---

## Part 2: Quick Ratio

The quick ratio measures whether a product is gaining or losing users on net, accounting for both acquisition and retention.

```
Quick ratio = (New users + Resurrected users) / Churned users
```

Band edges are illustrative. Replace them with your own history before you quote them. Each edge belongs to the higher band.

| Quick ratio | Band | Interpretation |
|---|---|---|
| 4 or more | Hyper-growth | Adding users much faster than losing them |
| 2 up to 4 | Healthy growth | Sustainable if maintained |
| 1 up to 2 | Struggling | Barely replacing churned users |
| Below 1 | Shrinking | Losing more users than gaining |

### Industry benchmarks (illustrative)

Replace these with your own history before you quote them.

| Stage / type | Typical quick ratio range |
|---|---|
| B2C app in growth phase (top quartile) | 3-5 |
| B2C app at scale (steady state) | 1.5-3 |
| Mature SaaS product | 1.5-2.5 |
| Product in decline | <1 |

**Caveat:** quick ratio can be gamed by inflating new user acquisition while retention collapses. Always review quick ratio alongside D30 retention. A high quick ratio + declining D30 retention = acquisition-dependent growth that will stall.

---

## Part 3: Revenue Growth Accounting (MRR Decomposition)

For subscription or recurring revenue products, decompose Monthly Recurring Revenue (MRR) the same way.

```
Net MRR change = New MRR + Expansion MRR - Contraction MRR - Churned MRR

Where:
  New MRR        = revenue from new subscribers or paying customers this month
  Expansion MRR  = revenue increase from existing customers (upsell, cross-sell, usage growth)
  Contraction MRR = revenue decrease from existing customers (downgrade, reduced usage)
  Churned MRR    = revenue lost from customers who cancelled
```

### Net Revenue Retention (NRR)

NRR measures whether your existing customer base is growing or shrinking in revenue, without counting new customers.

```
NRR = (Starting MRR + Expansion MRR - Contraction MRR - Churned MRR) / Starting MRR × 100%
```

Count expansion, contraction and churn only from customers who were in the starting MRR. Expansion from a customer who joined this month is part of New MRR.

**Example (in your currency):** Starting MRR = 1,000,000; Expansion = 120,000; Contraction = 30,000; Churn = 80,000
NRR = (1,000,000 + 120,000 - 30,000 - 80,000) / 1,000,000 = 101%

That example is a 12-month window. A monthly NRR is not comparable with the table below: 99% a month annualises to about 89% (0.99 to the power of 12). Either annualise it, or track the trailing 12-month figure.

**What NRR above 100% means:** even if you acquired zero new customers this month, revenue would still grow. This is the most powerful growth state for a subscription business.

### Annual NRR benchmarks (illustrative)

| NRR | Interpretation |
|---|---|
| 130% or more | Very strong: heavy expansion and minimal churn (typical of land-and-expand models) |
| 110% up to 130% | Top quartile SaaS |
| 100% up to 110% | Healthy: growing from within |
| 90% up to 100% | Needs attention: churn is offsetting expansion |
| Below 90% | Problem: contraction and churn exceed expansion; growth depends entirely on new customers |

**Consumer subscription benchmarks (illustrative, annual):**
- NRR above 100%: rare without a usage-based pricing component
- NRR 90% up to 100%: healthy
- NRR below 85%: high churn is a structural problem

---

## Part 4: Growth Accounting Diagnosis

Use the breakdown to identify which lever to pull. Every threshold in this part is illustrative: replace it with your own history before you quote it.

If the tenure split is missing (working rule 5), you can still name the closest scenario and lever, but label both "provisional" in the Diagnosis, say that the cause is a hypothesis until churn is cut by tenure, and list the tenure split under Gaps.

### Scenario 1: New users declining, quick ratio still at or above 1 (illustrative edge, Part 2)
- **Diagnosis:** channel efficiency problem, cost per acquisition (CPA) is rising, or top-of-funnel traffic is declining
- **Action:** audit acquisition channels by volume and conversion rate; identify which channel is declining; test new channels or creative

### Scenario 2: Resurrected users are unusually high (illustrative threshold: >25% of new + resurrected; replace with your own history)
- **Diagnosis:** the product may have value but the initial experience fails to create habits. Users leave and come back when triggered
- **Action:** this is probably a retention and onboarding problem, not a resurrection strategy. Test improvements to D7 to D30 retention so fewer users need resurrecting

### Scenario 3: Churned users are rising faster than new users
- **Diagnosis:** retention / lifecycle problem. The product is leaking faster than it fills. Quick ratio trending below 1.5 (illustrative threshold).
- **Action:** run `cohort-analysis` (Analytics plugin) to identify which vintage has the worst churn, and `recency-frequency-spend-segments` (Analytics plugin) to find which user type churns first; address the root cause (onboarding, feature gaps, pricing). Or paste your cohort table and segment counts.

### Scenario 4: Quick ratio is declining despite flat churn
- **Diagnosis:** acquisition is slowing; fewer new and resurrected users are entering the top of funnel
- **Action:** review acquisition channel health, paid media efficiency, and organic growth drivers

### Scenario 5: NRR above 110%, but quick ratio is below 2 (illustrative thresholds)
- **Diagnosis:** strong revenue expansion from existing customers, but new customer acquisition is weak; the business is healthy financially but dependent on a shrinking customer base long-term
- **Action:** invest in new customer acquisition without compromising the expansion motion; review onboarding for new users

---

### Scenario 6: New users and churned users both rising after an acquisition push
- **Diagnosis:** MAU may rise while the quick ratio stays flat or falls. Users acquired in the push show up as churn in later months (working rule 6), so the push cannot be judged until those months close.
- **Action:** split churn by the month users joined and by tenure, compare the pushed cohort's D30 with earlier cohorts, and wait until the cohort's D30 window has passed before judging the push. Judge the push against the cohorts that were not pushed (the concurrent comparison), not against the pre-push month alone.

---

## Part 5: Growth Accounting Output Table

The standard weekly or monthly growth accounting table.

| Period | New | Retained | Resurrected | Churned | Net MAU change | MAU | Quick ratio |
|---|---|---|---|---|---|---|---|
| Jan 2025 | 45,000 | 180,000 | 12,000 | 38,000 | +19,000 | 237,000 | 1.50 |
| Feb 2025 | 48,000 | 196,000 | 14,000 | 41,000 | +21,000 | 258,000 | 1.51 |
| Mar 2025 | 52,000 | 223,000 | 18,000 | 35,000 | +35,000 | 293,000 | 2.00 |

Retained is the prior month's MAU minus this month's churned. Check it on every row: Retained + New + Resurrected = MAU (plus short-gap returns, if your threshold is longer than one period), and MAU minus the prior MAU = Net MAU change.

**Revenue version:**

| Period | Starting MRR | New MRR | Expansion MRR | Contraction MRR | Churned MRR | Ending MRR | NRR |
|---|---|---|---|---|---|---|---|
| Jan 2025 | 500K | 42K | 28K | 8K | 22K | 540K | 99.6% |

This is a monthly NRR. 99.6% a month annualises to about 95% (0.996 to the power of 12, if the rate repeats), so compare it with the annual bands in Part 3 only after annualising.

---

## Part 6: SQL for growth accounting

The query is in `references/sql.md`.

## Part 7: Weekly leadership presentation template

The template is in `references/leadership-template.md`. Use it only when the PM asks for a leadership view.

---

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template for the review. It is plain markdown and can be pasted into any document tool.

```markdown
# Growth accounting: [product], [period]

**The number:** [active users this period], [+/- x%] vs prior period. Quick ratio [x.xx], [Hyper-growth / Healthy growth / Struggling / Shrinking] (illustrative bands, Part 2).

## Growth accounting table

| Period | New | Retained | Resurrected | Churned | Net MAU change | MAU | Quick ratio |
|---|---|---|---|---|---|---|---|

Dormancy threshold: [n] days, the same for every period shown.

## Diagnosis

- Primary driver of the change: [new / resurrected / churned / retained]
- Scenario matched (Part 4): [number and name]
- Evidence: [one number that explains it, with its period]
- D30 retention for the same periods: [values, or gap]

## Revenue view (if in scope)

| Period | Starting MRR | New | Expansion | Contraction | Churned | Ending MRR | NRR |
|---|---|---|---|---|---|---|---|

## Action

- Lever: [acquisition / retention / expansion / resurrection]
- Action in flight: [one specific action], owner [name]
- Leading indicator: [measure], check on [date]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [each benchmark used as illustrative and not replaced with your own history]
- [each missing input: dormancy threshold, revenue data, D30 retention, tenure split]
- [each default used from section 5]
```

## 8. Self check

Answer these before you return the review.

1. Is the dormancy threshold the same in every period shown?
2. Does Retained + New + Resurrected equal this period's MAU, and does Retained + Churned equal the prior period's MAU?
3. Is quick ratio shown next to D30 retention?
4. If revenue is shown, do the four MRR components reconcile to ending MRR?
5. Is every benchmark labelled illustrative and listed under Gaps?
6. Does the headline lead with the number?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Counting inactive accounts as MAU | A login with no other action counts as active, so MAU looks steady while real use falls. Inflates MAU, deflates quick ratio and DAU/MAU | Define active as "completed at least one meaningful action" |
| Changing dormancy threshold retroactively | The threshold moves from 30 to 60 days in March, so March looks better than February | Fix the threshold before the first public report |
| Reporting quick ratio without D30 retention | Quick ratio is 2.5 while D30 retention drops from 42% to 33%, and nobody sees it | Always show both |
| Reporting NRR without MRR breakdown | NRR is 99%, and nobody can tell whether churn or contraction drives it | Show the four MRR components separately |
| Treating all churn as equal | Day 1 to 7 churn and month 6 churn are reported as one number, with one fix | Segment churn by user tenure |

## 10. Domain modules

None. The SQL and the leadership template are in `references/`. For the revenue view, use Part 3.

## 11. What this skill does not do

- Does not set up event tracking or fix the data pipeline.
- Does not choose the growth lever. It recommends one; the PM decides.
- Does not forecast the next period.
- Does not state accounting rules for revenue.

> Regulation check: ask your finance owner how recurring revenue is recognised and reported before you publish an NRR figure outside the team. This skill does not state the rule.

## 12. Next steps

Offer these as opt-in options after the review:

1. See which vintage churns first with `cohort-analysis` (Analytics plugin), or paste your cohort table.
2. Find the cause if churn is the driver with `retention-diagnostics` (Analytics plugin), or paste the churn split by tenure.
3. Find which user type churns first with `recency-frequency-spend-segments` (Analytics plugin), or paste segment counts.
4. Build the monthly query for your warehouse with `sql-queries` (Analytics plugin), or use the SQL in Part 6.
5. Draft the stakeholder update with `executive-stakeholder-update` (Operations plugin), or paste the review into your own template.
