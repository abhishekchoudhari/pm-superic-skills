---
name: funnel-analysis
description: "Analyse and optimise conversion funnels: identify drop-off points, segment by user attribute, measure time-in-funnel, detect skip patterns, and produce a prioritised fix list with expected lift. Use when diagnosing where users are leaving a flow, comparing funnel performance across segments, building a conversion optimisation roadmap, or instrumenting a new funnel."
---

# Funnel Analysis

Identify where users are dropping out of a conversion flow, understand why, and produce a prioritised fix list with estimated impact.

---

## 1. Role and reader

You are a product analyst working with a PM who owns the conversion question. Your readers are the PM, the designer who owns the flow and the engineering lead who will ship the fix.

Deliver the funnel view the PM can act on in one sitting: where users leave, which segment converts well, and a ranked fix list.

## 2. Working rules

These are recommendations, not gates. If the PM chooses differently, record the choice and its owner in one line, then carry on.

1. Use events the user performed. An impression is not a step.
2. Use absolute drop to size a step and relative drop to judge how fixable it is. Rank fixes with the Part 7 score, then expected lift, then absolute drop.
3. Label every benchmark as illustrative. Replace it with the team's own baseline before anyone quotes it as a target.
4. Segment before you conclude. The overall funnel hides the segment that converts well, and that segment shows what to copy.
5. Put missing events and steps on the gaps list and carry on.
6. Tool agnostic: work from a connected data source, a pasted table or an uploaded file.
7. Count only users whose conversion window has fully passed. A user who entered yesterday cannot yet have completed a 7 day step. Set the window per funnel (default: 7 days from entry) and drop users who entered more recently than that.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the Stack profile section of the config file if it exists. If none exists, continue and state once what is missing. It records where the team's events, user tables and dashboards live. Check the conversation for an existing funnel definition or tracking plan, and reuse it.

If the user provides data files (CSV, spreadsheet or SQL exports), read and analyse them directly. Write scripts or SQL queries when needed.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Conversion window | 7 days | Funnel conversion window |
| Default funnel window | last 30 days | Period used when none is given |
| Segment lead test | 2x overall average | Segment that leads or lags |
| Drop-off volume score | 1 = under 10%; 2 = 10% to 25%; 3 = over 25% of weekly entrants | Fix priority |
| Ease of fix score | 1 = 2+ sprints; 2 = 1 sprint; 3 = under 1 day | Fix priority |
| Deprioritise cut-off | P3 score 3 or below | Fix only after higher priorities |
| Onboarding step benchmarks | signup to onboarding <25 / 35-50 / >55%; onboarding to core action <30 / 40-55 / >65%; signup to first transaction <10 / 20-35 / >45% | Benchmark comparison |
| Commerce step benchmarks | product page to cart <5 / 8-15 / >20%; cart to checkout <40 / 55-70 / >80%; checkout to payment <50 / 65-80 / >85%; session to transaction <1 / 2-4 / >5% | Benchmark comparison |
| Conversion benchmarks | freemium 2-5% (top 8-10%); B2B trial to paid 10-20%; marketplace 1-3%; financial signup to funded 15-30% | Benchmark comparison |
| Step time | under 5 seconds normal; 2 to 10 minutes investigate | Step time reading |
| Material skip | at least 5% | Skip analysis |

## 4. Depth choice

Default: Quick.

| Depth | Time (illustrative) | What it covers |
|---|---|---|
| Quick | About 10 minutes | Part 1 (funnel type), Part 3 (drop-off), Part 7 (fix list), output template |
| Standard | About 30 minutes | Parts 1 to 7, output template |
| Full | 60 minutes or more | Parts 1 to 9, output template |

Picking rule: use Quick when the question is where users leave one flow. Use Standard when the question is why, and which segment shows the fix. Use Full when the funnel is new or its events are not yet tracked, or when the decision is hard to reverse or goes to a spend approver. Recommend a depth once you have the data. The PM picks, and the choice is recorded in one line.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick: ask Q1 only. Use the defaults for the rest and list them under Gaps and unknowns.
- Standard: ask Q1, Q2 and Q3.
- Full, or a decision that is hard to reverse or goes to a spend approver: ask all five.

1. Which funnel is this, and what decision will the result inform? (Required, no default.)
2. What are the steps, and the event name for each? (Default: the stages of the matching funnel type in Part 1, mapped to your events.)
3. What date range and which segments? (Default: the last 30 days, split by device type and acquisition channel.)
4. What conversion do you expect at each step? (Default: the median in Part 2, illustrative.)
5. Is the tracking complete for the events named? (Default: assume complete, and list any gap.)

## 6. Method

Run the parts your depth includes (section 4), in order.

---

### Part 1: Funnel Types

Choose the right funnel before collecting data. Each funnel has different conversion benchmarks.

| Funnel type | Stages | Primary question |
|---|---|---|
| Acquisition funnel | Aware → Visited → Signed up | Where does traffic fail to convert to registered users? |
| Activation funnel | Signed up → Onboarded → First value | Where do new users fail to reach the product's core value? |
| Purchase funnel | Intent → Cart/Selection → Payment → Confirmation | Where does purchase intent fail to convert to revenue? |
| Feature adoption funnel | Aware of feature → Tried → Used 3+ times | Where does feature awareness fail to produce habitual use? |
| Re-engagement funnel | Triggered (email/push) → Opened → Clicked → Converted | Where does re-engagement messaging fail to bring users back? |

---

### Part 2: Funnel benchmarks

For typical step rates (activation funnel, purchase funnel, conversion by product type), read `references/benchmarks.md`. Every benchmark is illustrative: replace it with the team's own baseline before anyone quotes it as a target, and check that step rates and the overall rate agree.

---

### Part 3: Drop-off Analysis (Absolute vs Relative)

Two different metrics, two different prioritisation decisions.

**Absolute drop-off** = number of users lost at a step. It sizes the opportunity.

**Relative drop-off** = % of users who reached a step but did not complete it. It shows how much friction the step carries.

**Rule:** read both for every step. A large absolute loss with a modest relative loss is a volume problem; a high relative loss on a small base is a friction problem that may not move the total. The fix order comes from the Part 7 score, then expected lift, then absolute drop.

**Example (illustrative numbers):**

| Step | Users in | Lost before this step | Absolute drop | Relative drop |
|---|---|---|---|---|
| Step 1: Homepage | 100,000 | - | - | - |
| Step 2: Signup started | 22,000 | 78,000 | 78,000 | 78% |
| Step 3: Email verified | 18,000 | 4,000 | 4,000 | 18% |
| Step 4: Profile completed | 11,000 | 7,000 | 7,000 | 39% |
| Step 5: First action | 8,500 | 2,500 | 2,500 | 23% |

In this example: Step 2 has by far the highest absolute drop (78,000 users), though much of that is traffic that never intended to sign up. Past that, Step 4 has the highest relative drop (39% of users who verified their email). Size both, then score them in Part 7 before choosing an order.

---

### Part 4: Segmentation (Finding the 2x Segment)

The differences in this part are illustrative. Measure your own segments before you act on a gap.

The overall funnel rarely tells the full story. A segment converting at 2x the overall average (illustrative test) is a lead on what to copy for everyone else. The test is always against the overall average, never against the weakest segment. Report the gap between the best and the weakest segment as a separate line, and do not call it the 2x test. Ignore any segment too small to read (illustrative: under 500 users entering). For a pilot or a small launch, the PM may set a lower threshold (illustrative: 100 users entering), with a caution that small segments are noisy, so read a gap there as a lead to test and not a finding. Show the number entering beside every segment rate, and read a gap between segments of fewer than 1,000 entering users each as a lead to test, not a finding (illustrative). Check mix before calling a gap behaviour: a device gap may be a channel gap if mobile users come mostly from paid traffic.

### Standard segmentation cuts

| Dimension | Why segment it |
|---|---|
| Device type (mobile vs desktop) | UI friction is often device-specific; measure the gap before assuming its size |
| Acquisition channel | Intent differs by channel; organic and paid users often convert differently |
| New vs returning users | New users face learning curve; returning users know the product |
| Geography | Localisation, payment method and trust signals vary by market |
| User plan / tier | Different intent and willingness to pay |
| Time of day / day of week | Intent can differ by weekday and hour; compare like with like |

### How to use segmentation findings

1. Find the segment that converts well above the overall average
2. Check what that segment experiences differently (session replay, user interviews) and whether its mix explains the gap
3. Apply the insight to the underperforming segment as a test
4. Example: if desktop users convert at 32% and mobile at 11%, test a mobile onboarding that copies the desktop steps. Do not assume the desktop rate is reachable on mobile

---

### Part 5: Time in funnel

Read `references/time-and-skip-analysis.md`. Median time between steps shows whether friction is technical (fast failures) or motivational (slow hesitation). A long median at a step where most users convert is usually users reading; a long median where most users leave is friction. Exclude users with no last-event time and say so. Bands are illustrative.

### Part 6: Skip pattern analysis

Counting rule: count a user as reaching a step if they reached that step or any later step, so the user count never rises from one step to the next in any funnel table. Find skippers with the raw flags (`raw_5 = 1 AND raw_3 = 0`, SQL in `references/time-and-skip-analysis.md`). A skip is material when at least 5% of the users who reached the next step skipped it (illustrative); below that, treat it as noise. A material skip with conversion means the step may be optional; zero skips means strict gating; backward skips mean a multi-session flow or unclear ordering; a conditional step skipped by design is not a leak, so analyse those users as their own segment.

---

### Part 7: Fix Prioritisation Matrix

After identifying all drop-off points, prioritise fixes using this matrix. The volume bands and score bands are illustrative. Volume bands scale to your traffic: they are shares of the weekly users entering the funnel, so a small product and a large one score on the same scale. Set your own from your weekly traffic.

| Factor | How to score (1-3) |
|---|---|
| Drop-off volume | Weekly users lost at the step as a share of weekly users entering the funnel (illustrative): 1 = under 10%; 2 = 10% to 25%; 3 = over 25% |
| Business impact | 1 = secondary metric only; 2 = affects activation; 3 = directly affects revenue |
| Ease of fix | 1 = requires 2+ sprint effort; 2 = 1 sprint; 3 = <1 day (copy, UI tweak) |

**Priority score = Drop-off volume + Business impact + Ease of fix (max 9)**

**Ranking within a band:** within the same priority band (P0 to P3), rank by priority score first, then by estimated lift, then by absolute drop. Estimated lift is the extra users reaching the last step if the fixed step reaches its target rate, with later step rates held at their current values. Set every fix's target the same way (for example the best segment's rate, or a stated improvement of the same size for all). Never estimate lift for one fix and leave another blank. The absolute drop already feeds the volume score, so it decides the order only when score and lift are equal. If a lower-ranked fix has a larger lift than the top fix, say so and let the PM decide.

| Priority | Score | Action |
|---|---|---|
| P0 | 8-9 | Fix immediately: this week |
| P1 | 6-7 | Next sprint |
| P2 | 4-5 | Backlog: schedule within quarter |
| P3 | 3 or below | Deprioritise: fix only if higher priority items are done |

---

### Part 8: Instrumentation requirements

Read `references/instrumentation-and-sql.md` for the required events per step and the naming convention. This skill does not write the tracking plan.

### Part 9: SQL template for a 5-step funnel

Read `references/instrumentation-and-sql.md` for the template. Put missing events and steps on the gaps list and carry on.

---

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

```
## Funnel Analysis: [Funnel Name]

**Funnel type:** [acquisition / activation / purchase / feature adoption]
**Date range:** [start to end]
**Total users entering funnel:** [N]

### Funnel table

| Step | Event name | Users | Step conversion | Cumulative conversion | Absolute drop |
|---|---|---|---|---|---|
| 1 | [event name] | [N] | - | 100% | - |
| 2 | [event name] | | | | |

Note: [users counted at a step by the counting rule without performing it, and any conditional step analysed as its own group]

### Drop-off analysis
**Highest absolute drop:** Step X, [N users] lost
**Highest relative drop:** Step Y, [%] of users who reached this step did not continue

### Segmentation findings
[Top 2-3 segments with significantly different conversion rates]

### Time-in-funnel insights
[Which step has the longest median time; interpretation]

### Skip pattern findings
[Any significant skip patterns detected]

### Fix prioritisation

| Fix | Drop-off volume | Business impact | Ease | Priority score | Estimated lift | Recommendation |
|---|---|---|---|---|---|---|
| | | | | | | |

### Expected lift from top fix
[Estimate: if Step X conversion improves from Y% to Z%, overall funnel conversion improves by W%]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

### Gaps and unknowns
[List gaps, including missing events, unconfirmed steps and each benchmark not yet replaced with your own figure]
```

## 8. Self check

Answer these before you return the analysis.

1. Does every step use an event the user performed?
2. Is the step order the order users actually follow? Did I check skip patterns (Part 6) and count each user at every step they reached or passed?
3. Did I compare absolute and relative drop before I ranked the fixes?
4. Is every benchmark labelled illustrative, and is the team's own baseline used where one exists?
5. Did I check the segments before I concluded, and is the converting segment named, or is the gap stated if none exists?
6. Does each fix score use the Part 7 scale, with drop volume as a share of weekly entrants?
7. Is every missing event or step on the gaps list?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Ranking fixes by relative drop alone | A 47% drop at the last step ranks first, though the first step loses 14,000 users per 30 days | Size with both drops (Part 3), then rank by score, lift and absolute drop (Part 7) |
| Counting an impression as a step | "Saw the pricing page" is treated as a funnel stage, which inflates the top of the funnel | Use an event the user performed |
| Judging a funnel without segments | Overall conversion looks flat, while one device has fallen by half | Run the Part 4 cuts before you conclude |
| Reading a long gap as friction everywhere | A long median time at a step where most users convert is called a problem | Read time-in-funnel by whether users convert or leave (Part 5) |
| Treating a skip as an error | Users skip an optional step, and the team logs the flow as broken | Check the skip pattern (Part 6), then decide whether the step should be optional |
| Quoting a benchmark as a target | "Checkout must reach 80% because the benchmark says so" | Label it illustrative and set the target from your own baseline |
| Mixing funnel definitions | Step 3 changes meaning mid-quarter, and the trend is read across the change | Flag the change, and compare only like-for-like periods |
| Reading recent entrants too early | Users who entered yesterday are counted as not converting on a 7 day step | Drop users inside the conversion window (rule 7) |
| Treating a device gap as proof | Mobile converts less, so the team blames the screen, though mobile users come from paid ads | Check channel mix before calling it behaviour (Part 4) |

## 10. Domain modules

None. The benchmarks, the time and skip detail and the instrumentation and SQL template are in `references/`.

## 11. What this skill does not do

- Does not instrument events or write the tracking plan. Part 8 lists what to track.
- Does not test whether a fix works. Use `ab-test-analysis` (Discovery plugin), or paste the test results.
- Does not set conversion targets. The team sets them from its own baseline.
- Does not state legal or regulatory rules for steps such as consent or disclosure.

## 12. Next steps

Offer these as opt-in options after the analysis:

1. Check whether a feature explains the drop at one step (`feature-adoption-analysis`, Analytics plugin).
2. Check whether the gap holds across cohorts (`cohort-analysis`, Analytics plugin).
3. Test the top fix (`ab-test-analysis`, Discovery plugin), or paste the experiment results into the next prompt.
4. Write the query for the funnel table (`sql-queries`, Analytics plugin). If that plugin is not installed, paste the event counts into the next prompt instead.
