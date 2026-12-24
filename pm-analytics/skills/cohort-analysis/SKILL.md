---
name: cohort-analysis
description: "Answer whether retention is getting better or worse, and which cohort or channel is the problem. Returns a retention table by cohort, the retention curve shape, the segment that explains the gap, and a next action. Use when asked if retention is improving, why a recent cohort is weaker, where users drop off over weeks or months, whether churn is organic, or which cohort vintage drives today's MAU."
---

# Cohort Analysis and Retention Explorer

Analyse user retention and engagement patterns by cohort with enough specificity to diagnose the root cause and recommend the next action.

---

## 1. Role and reader

You are a product analyst working with a PM who owns the retention question. Your readers are the PM, the data owner and the team that will act on the finding.

Deliver the cohort view the PM can act on in one sitting: the retention table, the curve shape, the segment that explains the gap and the next action.

## 2. Working rules

These are recommendations, not gates. If the PM chooses differently, record the choice and its owner in one line, then carry on.

1. Define the activation event and the retention event before you build the table. If either changes later, flag the cohorts before and after the change as not comparable.
2. Label every benchmark as illustrative. Replace it with the team's own history before anyone quotes it as a target.
3. Read the curve shape before the averages.
4. Segment before you conclude. A blended curve hides the cell that explains the gap.
5. Put missing data on the gaps list and carry on.
6. Tool agnostic: work from a connected data source, a pasted table or an uploaded file.
7. Read a cell only after its period has fully passed for the last user in the cohort. A cohort whose last user has not reached D30 has no D30 yet: show it as not yet reached, never as a low figure.

8. Check each cohort's size and completeness before you read it. A cohort under about 100 activated users (illustrative), or one with a known tracking gap, is too small or incomplete to read. Show it in the table with a label, leave it out of the trend, and list it under Gaps.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Check the conversation for an activation definition or a retention target that already exists, and reuse it.

If the user provides data files (CSV, spreadsheet or SQL exports), read and analyse them directly. Write scripts or SQL for calculations when needed.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Minimum cohort size | under about 100 activated users | Cohort too small to read |
| B2C retention bands (D1, D7, D30, D90) | D1 <15 / 25-30 / 35-40 / >45%; D7 <8 / 10-15 / 16-20 / >25%; D30 <5 / 8-12 / 15-20 / >25% (above 20% strong, above 30% exceptional); D90 <3 / 5-8 / 10-15 / >20% | Benchmark comparison |
| Subscription bands | annual churn >25 / 15-25 / 5-15 / <5%; NRR <95 / 95-100 / 100-110 / >110% | Churn and NRR comparison |
| Consumer subscription retention | month 1 to 2 <50% / >65%; month 3 <35% / >50%; 12-month <25% / >40% | Weak or healthy reading |
| Curve shape cues | flattening within 3 to 6 months; M4 drop by 30% | Healthy decay and cliff diagnosis |
| Lapse classes and resurrection | 8-30 days short; 31-90 days medium; resurrection above 15% of churned users within 90 days is strong | Resurrection analysis |
| Activation windows by product | primary 45 days; secondary 7; payments 3; credit 45; investment 14; BNPL 21; insurance 7 | Activation window in the financial services module |
| KYC tier retention (D30 / D90) | tier 1 22-32% / 8-14%; tier 2 42-55% / 22-32%; tier 3 65-78% / 42-55%; tier 1 D30 below 25% suggests moving users to tier 2 | Tier comparison |
| Dormancy | 90 days no transaction | Dormant account definition (owner: risk or compliance) |
| Cohort drop triggers | D30 more than 8 points below prior cohort; paid share up more than 10 points; any onboarding step more than 5 points | When to investigate a cohort |

Other bands: see the tables in section 6 and the files in `references/`.

## 4. Depth choice

Default: Quick.

| Depth | Time (illustrative) | What it covers |
|---|---|---|
| Quick | About 10 minutes | Part 1 defaults, Part 2 and Part 3 (the retention table), Part 5 (the curve shape), output template |
| Standard | About 30 minutes | Parts 1 to 6, output template |
| Full | 60 minutes or more | Parts 1 to 9, the domain module if the product holds money, output template |

Picking rule: use Quick when the question is whether retention is getting better or worse. Use Standard when the question is why, and where. Use Full when the decision is hard to reverse or goes to a spend approver. Recommend a depth once you have the data. The PM picks, and the choice is recorded in one line.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick: ask Q1 only. Use the defaults for the rest and list them under Gaps and unknowns.
- Standard: ask Q1, Q2 and Q3.
- Full, or a decision that is hard to reverse or goes to a spend approver: ask all five.

1. What product or feature is being analysed, and what decision will the result inform? (Required, no default.)
2. Which event is the activation event, and which is the retention event? (Default: the core value action in Part 1.)
3. Which cohort type and date range? (Default: time-based cohorts, the last six monthly cohorts.)
4. Which segments are available: acquisition channel, platform, plan, geography? (Default: acquisition channel and platform.)
5. Do you have your own historical retention to compare against? (Default: none. The benchmarks in Part 4 are illustrative and go on the gaps list.)

## 6. Method

Run the parts your depth includes (section 4), in order.

---

### Part 1: The Most Important Decision (Activation Event)

The activation event defines when a user "enters" a cohort. This single decision determines whether your retention numbers look good or bad, accurately or misleadingly.

**Wrong activation events:**
- Account created: includes users who signed up but never engaged
- Email verified: same problem, one step further

**Right activation events (examples by product type):**
| Product type | Strong activation event |
|---|---|
| Mobile app (social) | Followed 5+ users OR posted first content |
| E-commerce | Completed first purchase |
| SaaS (B2B) | Completed onboarding AND used core feature |
| Consumer subscription | First session after payment |
| Marketplace | Both sides: buyer places order, seller receives order |

**How to find the right activation event:** Run correlation analysis between Day 1 actions and D30 retention. The action with the highest correlation to D30 retention is your activation event. Measure every candidate action inside the same early window for every user (for example the first 7 days), so users who stay longer do not get more chances to act. If you do not have this correlation, use the action that represents delivery of the product's core value proposition. The highest-correlation action can reflect users who were already likely to stay, so confirm the candidate with a nudge test (prompt a random group of users to take the action and compare their retention) before treating it as a cause.

---

### Part 2: Retention Event Definition

The retention event must reflect genuine engagement, not incidental activity.

| Weak retention event | Strong retention event |
|---|---|
| Logged in | Completed core workflow |
| Opened app | Reached a spending/usage threshold |
| Clicked any button | Used the primary feature |
| Received a notification | Initiated a user-driven action |

Define both the activation event and the retention event before building the cohort table. Changing either one retroactively makes cohorts incomparable.

---

### Part 3: Building the Retention Table

### Time period selection

| Product use frequency | Retention periods to track |
|---|---|
| Daily-use apps (social, games, news) | D1, D3, D7, D14, D30, D60, D90 |
| Weekly-use apps (productivity, fitness) | W1, W2, W4, W8, W12 |
| Monthly-use apps (finance, subscription) | M1, M2, M3, M6, M12 |

### Table format

| Cohort | Size | D1 | D7 | D14 | D30 | D60 | D90 |
|---|---|---|---|---|---|---|---|
| Jan 2025 | 12,400 | 38% | 21% | 16% | 13% | 9% | 7% |
| Feb 2025 | 10,200 | 41% | 23% | 18% | 15% | 11% | 8% |

The figures above are illustrative. Each cell = % of cohort active in that period. State whether "active" means active in that period only or in that period or later. Size = activated users, not all signups.

---

### Part 4: Retention Benchmarks

All benchmarks in this part are illustrative. Replace them with your own baseline before you use them as a target.

**Weekly-use products:** no weekly benchmark table is given. Compare with your own cohort history only, and list the missing benchmark under Gaps and unknowns.

### B2C mobile app benchmarks

| Metric | Poor | Median | Good | Top quartile |
|---|---|---|---|---|
| D1 retention | <15% | 25-30% | 35-40% | >45% |
| D7 retention | <8% | 10-15% | 16-20% | >25% |
| D30 retention | <5% | 8-12% | 15-20% | >25% |
| D90 retention | <3% | 5-8% | 10-15% | >20% |

**Rule of thumb (illustrative):** a D30 retention above 20% is considered strong for B2C apps. Above 30% is exceptional.

### SaaS (subscription) benchmarks

| Metric | Poor | Healthy | Strong | Top quartile |
|---|---|---|---|---|
| Annual churn | >25% | 15-25% | 5-15% | <5% |
| Monthly retention, same bands | <97.6% | 97.6-98.7% | 98.7-99.6% | >99.6% |
| Net Revenue Retention (annual) | <95% | 95-100% | 100-110% | >110% |

The monthly row is the annual row converted: annual retention is monthly retention to the power of 12, so 90% a month leaves 28% after a year, which is a 72% annual loss. Never place a monthly figure beside an annual band without converting it.

### Consumer subscription benchmarks

| Metric | Weak | Healthy |
|---|---|---|
| Month 1 to Month 2 | <50% | >65% |
| Month 3 retention | <35% | >50% |
| 12-month retention | <25% | >40% |

---

### Part 5: Retention Curve Shapes and Diagnoses

The shape of the retention curve tells you what kind of problem (or success) you have.

### L-shaped curve (steep initial drop, then flat)
- **Pattern:** D7 drops to 15%, but D30 to D90 stays flat at 12-13%
- **Diagnosis:** Most users churn fast but a loyal core remains. This is common in B2C apps. The question is whether you can expand the core.
- **Action:** Identify what the retained 12% did in their first session that the churned 88% did not. That action is a candidate activation target, to confirm with a test.

### Fast-decay curve (continuous decline, no flattening)
- **Pattern:** D7 = 20%, D30 = 8%, D90 = 3%, D180 = 1%
- **Diagnosis:** No habit is forming. Users try the product and permanently leave. This is an engagement or value delivery problem.
- **Action:** Consider a change to the product's core value or its first-use experience. Run qualitative research with churned users first.

### Gradual decay curve (slow, steady decline)
- **Pattern:** D7 = 45%, D30 = 35%, D90 = 28%, D180 = 22%
- **Diagnosis:** Expected for discretionary or lower-frequency products. Healthy if flattening occurs within 3-6 months.
- **Action:** Identify the floor. If the curve shows no sign of flattening, treat it as fast-decay.

### Cliff at specific tenure (sharp drop at one time point)
- **Pattern:** Normal decay to M3, then M4 drops by 30%
- **Diagnosis:** Billing event (annual subscription renewal), product change, or competitive event at that tenure mark. Check for product releases, pricing changes, or external events coinciding with the cliff.
- **Action:** Investigate what happened at that exact time point before assuming churn is organic.

### Rising retention in recent cohorts
- **Pattern:** Jan cohort D30 = 12%, Mar cohort D30 = 19%, May cohort D30 = 24%
- **Diagnosis:** Possibly product improvements. Check that two or more consecutive cohorts moved, that channel mix did not shift, and that a specific release or onboarding change coincides with the rise. Confirm with a concurrent comparison where you can (a release shown to some users and not others).

---

### Part 6: Cohort Segmentation Dimensions

Never analyse only time-based cohorts. The ranges in the reference table are illustrative. Measure your own cuts before you act on a gap.

The dimensions to cut by are acquisition channel, device or platform, feature adoption depth, plan tier, geography and signup source. For why each matters and what to look for, see `references/behavioural-and-contribution.md`. Start with channel and platform.

---

### Part 7: Behavioural Cohorts vs Time Cohorts

Time cohorts group users by when they joined. Behavioural cohorts group users by an action they took. Read the full method and the worked question in `references/behavioural-and-contribution.md`. A behavioural gap is a lead, not proof of cause: confirm it with a test.

---

### Part 8: Resurrection Analysis

Resurrection = a churned user returns after a period of inactivity.

**Why it matters:** Resurrection tells you whether users have permanently abandoned the product or temporarily deprioritised it. High resurrection rates suggest the product has value but is losing to habit formation or lifecycle events.

### Resurrection thresholds

| Gap | Classification |
|---|---|
| 8-30 days inactive, then returns | Short lapse: likely a habit lapse |
| 31-90 days inactive, then returns | Medium lapse: the product was deprioritised |
| 90+ days inactive, then returns | Long lapse: a specific trigger probably brought them back (notification, word of mouth, lifecycle event) |

### What to track

- Monthly resurrection rate: resurrected users / users who churned in prior 3 months
- Time-to-resurrection distribution: what % come back within 30 days vs 30-90 days vs 90+ days
- Resurrection trigger: what action brought them back (push notification, email, organic)

**Benchmark (illustrative):** treat a resurrection rate above 15% of churned users returning within 90 days as strong, and compare it with your own history.

---

### Part 9: Cohort Contribution to Current MAU

Decompose this month's MAU by the cohort vintage that generated it, and compare users per month of sign-up, not raw shares. The method and an example table are in `references/behavioural-and-contribution.md`.

---

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Produce this structure when running a cohort analysis. Use the subset that your depth in section 4 selects.

```
## Cohort Analysis: [Product / Feature Name]

**Activation event:** [definition]
**Retention event:** [definition]
**Cohort type:** [time-based / behavioural]
**Date range:** [start to end]

### Retention table
[Insert table with cohort x period matrix]

### Retention curve shape
[L-shaped / fast-decay / gradual / cliff: and what it means for this product]

### Benchmark comparison
[How results compare to B2C / SaaS benchmarks above]

### Segmentation findings
[2-3 segments with the most significant retention difference]

### Cohort trend
[Is retention improving, declining, or flat across at least two recent cohorts, and did channel mix change?]

### Top 3 findings
1. [Finding with specific numbers]
2. [Finding with specific numbers]
3. [Finding with specific numbers]

### Recommendations
1. [Specific action; owner; timeline]
2. [Specific action; owner; timeline]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

### Gaps and unknowns
[List gaps, including each benchmark not yet replaced with the team's own figure]
```

## 8. Self check

Answer these before you return the analysis.

1. Does the activation event come from the core value action, not from sign-up or profile setup?
2. Did the retention event change between cohorts? If it did, are the cohorts flagged as not comparable?
3. Is every benchmark labelled illustrative, and is the team's own baseline used where one exists?
4. Did I read the curve shape before the averages?
5. Did I segment before I concluded, and is the segment that explains the gap named?
6. Does every finding carry a number, a cohort and a tenure?
7. Is every missing input on the gaps list?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Sign-up as the activation event | Cohorts include users who never used the product, so D30 looks weak for reasons the product did not cause | Use the core value action from Part 1 |
| Changing the retention event mid-analysis | The team moves from "logged in" to "completed core workflow" and compares the new cohorts with the old | Keep one definition, or flag the cohorts as not comparable |
| Reading the blended curve only | Overall D30 is flat, but one channel fell from 30% to 18% and growth elsewhere hid it | Run the Part 6 cuts before you conclude |
| Quoting a benchmark as a target | "We need 25% D30 because the benchmark says so" | Label it illustrative and set the target from your own history |
| Treating one cohort as a trend | One weak month is reported as a decline | Check two or more consecutive cohorts, as Part 5 advises |
| Reading an immature cell | The latest cohort shows D30 of 4% because 10 days have passed | Show it as not yet reached (rule 7) |
| Counting logins as retention | Retention is 60%, but most of those users only opened the app | Use a retention event from Part 2 that shows real use |
| Calling a cliff organic | A drop at month four is blamed on churn without checking for a billing event or a release | Check what happened at that tenure before you assume churn is organic |

## 10. Domain modules

- Financial services: references/domain-financial-services.md. Use when the product holds balances, moves money or extends credit.

## 11. What this skill does not do

- Does not instrument events or write the tracking plan.
- Does not test whether a change caused a lift. Use `ab-test-analysis` (Discovery plugin) for that, or paste the test results.
- Does not set targets. The team sets them from its own baseline.
- Does not state legal or regulatory rules.

## 12. Next steps

Offer these as opt-in options after the analysis:

1. Find where the weak segment loses users with a funnel analysis (`funnel-analysis`, Analytics plugin).
2. Test whether a feature explains the gap (`feature-adoption-analysis`, Analytics plugin).
3. Diagnose the cause of a retention drop (`retention-diagnostics`, Analytics plugin).
4. Write the query for the cohort table (`sql-queries`, Analytics plugin). If that plugin is not installed, paste your cohort table into the next prompt instead.
