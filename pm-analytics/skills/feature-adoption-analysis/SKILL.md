---
name: feature-adoption-analysis
description: "Measure and improve feature adoption: define adoption, build the adoption funnel from aware to habitual, find the Aha moment, diagnose low adoption by stage, segment by user type, identify feature retirement signals, and produce a roadmap to 2x adoption. Use when a new feature is underperforming, when measuring the impact of a feature launch, when deciding whether to retire a feature, or when building an adoption improvement plan."
---

# Feature Adoption Analysis

Measure how deeply users are adopting a feature, diagnose where adoption is failing, and produce a specific improvement plan.

---

## 1. Role and reader

You are a product analyst working with a PM who owns the feature. Your readers are the PM, the designer who owns the entry point and the engineering lead who will ship any change.

Deliver the adoption view the PM can act on in one sitting: how far the feature has spread, where adoption stalls, and the next action. The PM decides whether to keep, fix, scale or retire the feature.

## 2. Working rules

These are recommendations, not gates. If the PM chooses differently, record the choice and its owner in one line, then carry on.

1. Report breadth, depth and frequency together. One number hides the story.
2. Judge a feature at 30 and 90 days, not in its launch week.
3. Treat an awareness view as an impression, not as adoption.
4. Label every benchmark as illustrative. Replace it with the team's own baseline before anyone quotes it as a target.
5. Recommend retirement only after the signals in Part 7 and a check with the users who still use the feature.
6. Put missing data on the gaps list and carry on.
7. Tool agnostic: work from a connected data source, a pasted table or an uploaded file.
8. A stage needs its full window. In the first 30 days after launch, users who first used the feature late have had less than 30 days to become adopted or habitual, so those counts are a floor. Say so, and re-read at 60 or 90 days.
9. An action that predicts habit is a hypothesis for a test, not a product decision.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the Stack profile section of the config file if it exists. If none exists, continue and state once what is missing. It records where the team's events, user tables and dashboards live. Check the conversation for an existing adoption definition or launch plan, and reuse it.

If the user provides data files (CSV, spreadsheet or SQL exports), read and analyse them directly. Write scripts or SQL queries when needed.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Judgement windows | 30 and 90 days | When to judge a feature |
| Default analysis window | last 30 days | Period used when none is given |
| Adopted | 3+ uses in 30 days | Adopted definition |
| Habitual | 3 distinct weeks of the 30-day window | Habitual definition |
| Aha moment | 3 or more distinct uses | Aha moment definition |
| Lead segment | 2x average adoption | Lead segment threshold |
| Discoverability flag | breadth below 50% of benchmark | Discovery problem |
| Funnel drop flags | aware to activated >80%; activated to adopted >70%; adopted to habitual >60% | Friction, value and habit flags |
| High risk flag | breadth after 90 days below 5% of MAU | Feature at risk |
| Adoption by feature type | non-core 5-15% at 30 days (20% strong); core 25-50% (below 20% a problem); default-on 60-80% (below 50%); opt-in premium 3-10% | Benchmark comparison |
| Healthy breadth | core >50% of MAU at 90 days; non-core >15%; power feature >10% of power users | Breadth reading |

## 4. Depth choice

Default: Quick.

| Depth | Time (illustrative) | What it covers |
|---|---|---|
| Quick | About 10 minutes | Part 1 (dimensions), Part 3 (funnel), Part 5 (diagnosis), output template |
| Standard | About 30 minutes | Parts 1 to 7, output template |
| Full | 60 minutes or more | Parts 1 to 9, output template |

Picking rule: use Quick when the question is whether the feature is working. Use Standard when the question is where to act. Use Full when the decision is to retire the feature, or goes to a spend approver. Recommend a depth once you have the data. The PM picks, and the choice is recorded in one line.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick: ask Q1 only. Use the defaults for the rest and list them under Gaps and unknowns.
- Standard: ask Q1, Q2 and Q3.
- Full, or a decision that is hard to reverse or goes to a spend approver: ask all five.

1. Which feature, and which decision will this analysis inform: keep, fix, scale or retire? (Required, no default.)
2. What are the event names for aware, activated, adopted and habitual? (Default: the names in Part 3, mapped to your tracking.)
3. What analysis window and what MAU base? (Default: the last 30 days, all monthly active users.)
4. Is the feature core, non-core, default-on or opt-in? (Default: non-core, which sets the Part 2 benchmark, illustrative. An opt-in feature that is free uses the non-core row. Only a paid opt-in feature uses the opt-in premium row.)
5. Is there a launch date or a comparison group? (Default: none. Part 7 then reads the trend only.)

## 6. Method

Run the parts your depth includes (section 4), in order.

---

### Part 1: Adoption Dimensions

Feature adoption is not one number. It has three dimensions that together tell the full story.

| Dimension | Definition | Question it answers |
|---|---|---|
| Breadth | % of MAU who used the feature at least once in the period | How many users know about and try the feature? |
| Depth | Average number of times users who used the feature (activated users) used it per week | How central is the feature to the workflows of the users who tried it? |
| Frequency | % of active sessions that include the feature | Is the feature embedded in the product habit or used occasionally? |

**Example reading:**
- Breadth = 22%, Depth = 1.4 uses/week, Frequency = 8% (illustrative numbers)
- Interpretation: 22% of MAU tried it; those who tried it use it about once and a half times a week; it shows up in 1 in 12 sessions
- Diagnosis: breadth is low (awareness or UX entry point problem); depth is acceptable; frequency suggests the feature is not on the critical path

Use all three dimensions when presenting adoption. A feature with 60% breadth but 0.3 depth/week is being tried but not used. A feature with 8% breadth but 4 depth/week is niche but loved. Depth is measured across everyone who used the feature, not only adopters, so a low value is possible.

---

### Part 2: Adoption benchmarks

Typical adoption rates for the first 30 days and at 90 days are in `references/benchmarks.md`. They are illustrative: replace them with the team's own baseline before anyone quotes them as a target.

---

### Part 3: The Feature Adoption Funnel

Every feature has its own micro-funnel. Map each stage before diagnosing the problem.

| Stage | Definition | How to measure |
|---|---|---|
| Aware | User saw the feature entry point (tooltip, menu item, button), or reached any later stage | Impression events: feature_entry_point_seen |
| Activated | User tried the feature at least once | Any feature_used event in the 30-day window |
| Adopted | User used the feature 3+ times in the 30-day window | Count: feature_used >= 3 in the window |
| Habitual | User used the feature in 3+ distinct calendar weeks of the 30-day analysis window | Weeks: distinct weeks with at least one feature_used |

Count a user as aware if they were aware or reached any later stage, so a user who found the feature by a link is not lost from the top of the funnel and counts never rise down the funnel. These definitions are used everywhere in this skill: the funnel table, the Aha cohort in Part 4 and the Part 9 query. Every stage uses the same window, the 30-day analysis window. Do not mix it with days since first use. If your team already defines adopted or habitual differently, change them once here and in the query, and record the change.

**Example funnel (illustrative numbers):**

| Stage | Users | Conversion from prior stage | Conversion from Aware |
|---|---|---|---|
| Aware | 180,000 | - | 100% |
| Activated | 54,000 | 30% | 30% |
| Adopted | 22,000 | 41% | 12% |
| Habitual | 9,000 | 41% | 5% |

**Reading this funnel:** the biggest absolute drop is Aware to Activated (126,000 users lost). Only 30% of users who saw the feature tried it. The most actionable fix is improving the entry point design to increase the Aware-to-Activated rate. If that moves from 30% to 45% and the later stage rates hold, habitual users would increase by 50%.

---

### Part 4: The Aha moment

The Aha moment is the specific first-session action that turns a first-time user into a habitual one (3 or more distinct weeks of use in the 30-day window). Rank candidate actions by the share of users who took them and became habitual, exclude any action the feature itself triggers (it follows from use), compare D30 retention, and test the candidate against a group you did not prompt before redesigning onboarding around it, because keen users may simply do more. Method and example: `references/aha-moment.md`.

---

### Part 5: Adoption Diagnostics by Stage

Use this table to match the symptom to the root cause.

| Symptom (thresholds are illustrative) | Root cause | Action |
|---|---|---|
| Low breadth (<50% of benchmark) | Discoverability problem: users don't know the feature exists | Improve feature entry point; add in-app education; test different placement |
| High aware-to-activated drop (>80% drop) | UX friction or unclear value prop at first contact | Simplify the first step; add micro-copy explaining the benefit before the first click |
| High activated-to-adopted drop (>70% drop) | Feature delivers value in first use but not enough to return | Review what value the feature delivers on second and third use; add progress/reward signals |
| High adopted-to-habitual drop (>60% drop) | No habit trigger: users are using the feature but not building a routine | Add a recurring prompt, scheduled reminder, or contextual trigger to bring users back |
| Strong adoption in one segment only | Feature is niche: designed for one use case but positioned as universal | Either expand the feature to serve the broader population or explicitly target the niche segment |
| Adoption declining in existing users | Feature regressed, competing feature launched, or use case has been automated | Check for recent product changes; compare retention of feature users vs non-users before and after |

---

### Part 6: Segment Adoption Analysis

The multiples in this part (for example, 2x) are illustrative. Measure your own segments before you act on a gap.

Find the user segment with 2x average adoption: their behaviour is a lead on what to copy. Check their mix first (tenure, plan, channel), because a segment can look different only because of who is in it.

### Standard segmentation dimensions for feature adoption

| Dimension | Why it matters |
|---|---|
| User tenure (new vs. established) | New users may not know the feature; established users may have entrenched habits |
| Plan / tier | Premium users often adopt faster; free users may not have access |
| Acquisition channel | Organic users often adopt more features than paid-acquisition users |
| Device type | Feature may be desktop-only or mobile-optimised differently |
| Activation depth (onboarding score) | Users who completed more onboarding steps adopt more features |
| Power user vs casual user | Power users are often early adopters and show what depth looks like at maximum |

### What to do with the 2x segment

1. Identify the 2x adoption segment (e.g., "users who completed full onboarding have 3x breadth", illustrative)
2. Understand what they do differently in their first session (session replay, interview)
3. Test whether other users can replicate that experience (A/B test on onboarding flow)
4. Use this segment as your beta group for future feature improvements

---

### Part 7: Feature Retirement Signal

The thresholds in this table are illustrative. Replace them with your own before you use them for a retirement call.

Not all features deserve to live forever. Use this checklist to identify retirement candidates.

| Signal | Threshold | Weight |
|---|---|---|
| Breadth after 90 days | <5% of MAU | High |
| Breadth trend | Declining for 3+ consecutive months | High |
| Correlation with retention | Feature use has no correlation with D30 retention (a feature can serve a task that does not drive retention, so read this with the survey) | High |
| Engineering maintenance cost | Requires ongoing maintenance with no roadmap investment | Medium |
| User complaint / confusion | Support tickets or negative comments on the likelihood to recommend score mention the feature | Medium |
| Competitive parity | Feature exists only to match a competitor, not because users need it | Low |

**Risk label from the count of High-weight signals flagged:**

| High-weight signals flagged | Feature retirement risk |
|---|---|
| 0 | Low |
| 1 | Medium |
| 2 or more | High |

**Retirement decision rule:** if a feature scores high on 2+ High signals, it is a candidate for retirement or redesign. Before retiring, run a user survey with the small % who use it; sometimes a low-breadth feature has disproportionate value for a specific segment.

> Regulation check: ask your risk or compliance owner whether removing a feature that customers rely on needs notice or consent. This skill does not state the rule.

**Retirement options:**
- Full removal (deprecation): highest risk; requires user communication
- Default off (opt-in only): reduces surface area without full removal
- Redesign: if the concept is valid but the execution is wrong

---

### Part 8: Adoption improvement playbook

For tactics by stage (Aware to Activated: discoverability; Activated to Adopted: value on repeat use; Adopted to Habitual: habit formation), read `references/playbook-and-sql.md`.

### Part 9: SQL pattern for the feature adoption funnel

The query is in `references/playbook-and-sql.md`.

---

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

```
## Feature Adoption Analysis: [Feature Name]

**Analysis window:** [date range]
**MAU base:** [N]

### Adoption dimensions
- Breadth: [X%] of MAU (benchmark: [Y%])
- Depth: [X] uses per activated user per week
- Frequency: [X%] of active sessions include this feature

### Adoption funnel

| Stage | Users | Conversion from prior | Conversion from Aware |
|---|---|---|---|
| Aware | | | 100% |
| Activated | | | |
| Adopted | | | |
| Habitual | | | |

### Aha moment hypothesis
[Action most correlated with habitual adoption, with conversion data. At Quick write: Not run at this depth.]

### Adoption by segment
[Top 2 segments with best and worst adoption: include breadth numbers. At Quick write: Not run at this depth.]

### Diagnosis
[Which stage is the biggest bottleneck and root cause]

### Improvement roadmap
(Full only. At Quick and Standard write: Not run, Part 8 is Full depth.)
| Priority | Tactic | Stage it addresses | Expected lift | Effort |
|---|---|---|---|---|
| P0 | | | | |
| P1 | | | | |

### Feature retirement risk
[Low / Medium / High, from the Part 7 label table, with the count of High signals flagged and supporting data points. At Quick write: Not run at this depth.]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

### Gaps and unknowns
[What this analysis cannot answer, what data is needed, and each benchmark not yet replaced with your own figure]
```

## 8. Self check

Answer these before you return the analysis.

1. Does each stage use an event the user performed? Did I separate awareness from adoption?
2. Did I report breadth, depth and frequency together?
3. Is the window at least 30 days, and did I say whether it is a launch-week reading?
4. Is every benchmark labelled illustrative, and is the team's own baseline used where one exists?
5. Did I name the stage with the largest drop, and check it against the Part 5 thresholds?
6. If I raised a retirement signal, did I count the high-weight signals in Part 7 and say what the users who remain would lose?
7. Is every missing input on the gaps list?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Breadth on the wrong denominator | Breadth divides by all registered users, so a feature looks weaker or stronger than it is | Divide by MAU, as Part 1 defines |
| Judging a feature in its launch week | A 4% breadth in launch week is reported as the final result | Read the 30 and 90 day windows (Part 2) |
| Treating awareness as adoption | Views of the entry point are counted as users who adopted the feature | Use the stages in Part 3, starting with activated |
| Assuming the Aha action causes habit | The action correlates with habit, so the team assumes it creates habit | Compare D30 retention for users who did and did not take the action, then test a nudge |
| Retiring on breadth alone | A feature with 4% breadth is removed, though one segment uses it every week | Survey the users who remain, as Part 7 advises |
| Quoting a benchmark as a target | "We need 50% breadth because the benchmark says so" | Label it illustrative and set the target from your own baseline |

## 10. Domain modules

None. Benchmarks, the Aha moment method, the playbook and the SQL pattern are in `references/`.

## 11. What this skill does not do

- Does not build the feature or write the in-app copy.
- Does not show that a feature causes retention. Use `ab-test-analysis` (Discovery plugin) for that, or paste the test results.
- Does not make the retirement decision. The owner decides, and this skill supplies the signals.
- Does not state legal or regulatory rules for features that need consent or notice.

## 12. Next steps

Offer these as opt-in options after the analysis:

1. Check whether the feature moves retention (`cohort-analysis`, Analytics plugin).
2. Map where users drop out of the feature's own flow (`funnel-analysis`, Analytics plugin).
3. Test the top adoption tactic (`ab-test-analysis`, Discovery plugin), or paste the results.
4. Write the adoption query (`sql-queries`, Analytics plugin). If that plugin is not installed, paste the event counts into the next prompt instead.
