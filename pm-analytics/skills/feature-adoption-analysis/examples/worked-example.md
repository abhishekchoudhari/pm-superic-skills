# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The benchmarks and thresholds are illustrative. Replace them with the team's own figures.

Archetype: a personal budgeting app with 400,000 monthly active users launched recurring budget alerts 30 days ago.

## 1. The prompt

> Budget alerts launched a month ago and the team is unsure whether to keep investing in it. Is it working, and where should we act? Here is the 30-day event export.

## 2. Depth offered and chosen

The agent asks the questions in section 5 and recommends a depth from section 4. The request asks "is it working, and where to act", which is the Standard picking rule. The agent recommends Standard, about 30 minutes, covering Parts 1 to 7. The PM accepts. The decision is to keep, fix, scale or retire, and retire is not on the table yet, so Full is not needed.

Recorded in one line: depth Standard, chosen by the PM, owner the PM.

## 3. The five questions

| # | Question | PM's answer |
|---|---|---|
| 1 | Which feature, and which decision will this analysis inform? | Recurring budget alerts. Decision: keep and fix, or scale. |
| 2 | What are the event names for aware, activated, adopted and habitual? | The Part 3 names, mapped to the export. Adopted is 3+ uses in 30 days. Habitual is use in 3+ distinct weeks. |
| 3 | What analysis window and what MAU base? | Last 30 days, 400,000 monthly active users. |
| 4 | Is the feature core, non-core, default-on or opt-in? (not asked at this depth; default used) | Default used: non-core. The feature is opt-in and free, so the non-core row applies (Part 2). |
| 5 | Is there a launch date or a comparison group? (not asked at this depth; default used) | Default: none. The launch was 30 days ago, with no comparison group. |

Note: the answers to Q1 to Q3 come from the PM, as Standard asks Q1 to Q3. Q4 and Q5 are defaults, so the Part 7 retirement reading uses only the trend available.

## 4. Method, step by step

### Part 1: Dimensions

- Breadth: 54,000 users activated out of 400,000 MAU is 13.5%.
- Depth and frequency are in the export as 0.7 uses per activated user per week and 4% of sessions. Depth is measured across everyone who used the feature, and adopted users alone must use it at least three times in 30 days, so a value under 1 a week is expected. Frequency is 4% of sessions, so the feature is not on the main path.

### Part 2: Benchmark

The Part 2 benchmark for a non-core feature at 30 days is 5% to 15% (illustrative). At 13.5%, breadth is inside the range but short of the 20% that the skill calls strong.

### Part 3: Adoption funnel

| Stage | Users | Conversion from prior stage | Conversion from aware |
|---|---|---|---|
| Aware | 180,000 | - | 100% |
| Activated | 54,000 | 54,000 / 180,000 = 30% | 30% |
| Adopted | 22,000 | 22,000 / 54,000 = 41% | 22,000 / 180,000 = 12% |
| Habitual | 9,000 | 9,000 / 22,000 = 41% | 9,000 / 180,000 = 5% |

Check: 180,000 x 30% = 54,000. The exact rates are 22/54 = 40.7% and 9/22 = 40.9%, both shown as 41%. Applied to the counts, 54,000 x 40.7% = 22,000 and 22,000 x 40.9% = 9,000.

Window note (rule 8): the feature launched 30 days ago, so users who first used it late have had less than 30 days to become adopted or habitual. The adopted and habitual counts are a floor.

Reading the funnel: the largest absolute loss is aware to activated, 126,000 users (180,000 less 54,000). Only 30% of users who saw the entry point tried the feature.

### Part 4: Aha moment

Habitual conversion by first action, among the 54,000 activated users (illustrative):

| Action in the first session after first use | Share who became habitual |
|---|---|
| Created one alert | 14% |
| Created two or more alerts | 37% |
| Edited an alert threshold | 45% |
| Opened an alert notification (excluded: the feature sends the notification) | 52% |

The notification row is excluded under step 2. The feature itself sends that notification, so opening it follows from use and is not a cause of habit. The strongest remaining candidate is editing an alert threshold. The team has not yet checked it against D30 retention, because the export does not include retention for these users. That check, and a test that prompts a random group to edit a threshold (rule 9), go on the gaps list. Users who edit thresholds may simply be the keenest.

### Part 5: Diagnosis by stage

| Stage transition | Drop | Trigger in Part 5 (illustrative) | Triggered? |
|---|---|---|---|
| Aware to activated | 70% | More than 80% | No |
| Activated to adopted | 59% | More than 70% | No |
| Adopted to habitual | 59% | More than 60% | No |

Breadth is inside the benchmark range, and no stage crosses its trigger. The largest absolute loss is at the first stage, so the first fix is discoverability: the entry point and its wording. Adoption is weakest where users see the feature and do not try it.

### Part 6: Segments

| Segment | MAU | Activated | Breadth |
|---|---|---|---|
| Established users (more than six months) | 300,000 | 45,000 | 15% |
| New users (six months or less) | 100,000 | 9,000 | 9% |
| Total | 400,000 | 54,000 | 13.5% |

Check: 45,000 + 9,000 = 54,000. 300,000 + 100,000 = 400,000. Established breadth is 15 / 9 = 1.7 times new-user breadth, which is not the 2x blueprint the skill looks for. The finding is a gap with new users, not a 2x segment.

### Part 7: Retirement signals

| Signal | Threshold | Reading | Weight | Flagged |
|---|---|---|---|---|
| Breadth after 90 days | Below 5% of MAU | Not yet measurable (30 days only) | High | No data |
| Breadth trend | Declining for three or more months | Not yet measurable | High | No data |
| Correlation with retention | No correlation with D30 | Not measured | High | No data |
| Maintenance cost | Ongoing maintenance, no roadmap | Team reports low maintenance | Medium | No |
| Complaints | Support or likelihood to recommend comments about it | Two support tickets in 30 days | Medium | No |
| Competitive parity | Exists only to match a competitor | Not the reason for the feature | Low | No |

Zero High-weight signals are flagged, so the Part 7 label is Low. Three high-weight signals cannot be read yet. Recommend re-reading this table at 90 days.

## 5. Filled output

```
## Feature Adoption Analysis: Recurring budget alerts

**Analysis window:** last 30 days
**MAU base:** 400,000

### Adoption dimensions
- Breadth: 13.5% of MAU (benchmark: 5% to 15% for a non-core feature at 30 days, illustrative)
- Depth: 0.7 uses per activated user per week
- Frequency: 4% of active sessions include this feature

### Adoption funnel

| Stage | Users | Conversion from prior | Conversion from Aware |
|---|---|---|---|
| Aware | 180,000 | - | 100% |
| Activated | 54,000 | 30% | 30% |
| Adopted | 22,000 | 41% | 12% |
| Habitual | 9,000 | 41% | 5% |

### Aha moment hypothesis
Editing an alert threshold in the first session, with 45% of activated users becoming habitual (illustrative). Creating one alert gives 14%. A hypothesis only: validate against D30 retention and test a prompt against a control group before building on it.

### Adoption by segment
- Established users: breadth 15%.
- New users: breadth 9%.
- Gap of 1.7 times. No 2x segment. Not a blueprint yet.

### Diagnosis
The largest absolute loss is aware to activated: 126,000 users, with 30% conversion. No stage crosses its Part 5 trigger. Discoverability is the bottleneck.

### Improvement roadmap

Full only, not run. Part 8 (the tactics playbook) is outside Standard depth. The diagnosis above points to the discoverability stage, which is where a Full run would start.

### Feature retirement risk
Low. No high-weight signal is flagged, so the label is Low. Breadth after 90 days, trend and retention correlation are not yet measurable.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Default analysis window | last 30 days | Placeholder ⚠ |
| Adoption for a non-core feature | 5-15% breadth at 30 days | Placeholder ⚠ |
| Funnel drop flags | aware to activated >80%; activated to adopted >70%; adopted to habitual >60% | Placeholder ⚠ |
| Lead segment | 2x average adoption | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

### Gaps and unknowns
- The Part 2 benchmark is illustrative. Replace it with the team's own baseline.
- The Aha action (editing a threshold) is not checked against D30 retention, and no prompt test has run.
- Adopted and habitual counts are a floor, because late first-users had under 30 days. Re-read at 60 and 90 days.
- No 90-day data, so the retirement signals cannot be fully read.
- No launch comparison group, so any later lift from a fix could not be separated from trend.
- Standard depth chosen, so the SQL pattern (Part 9) was not run.
- Q4 and Q5 used defaults (not asked at Standard depth).
```

## 6. Gaps list (summary)

- Benchmark and thresholds are illustrative.
- Aha moment not yet validated against retention.
- Retirement signals need 90 days of data.
- No launch comparison group, so any later lift from a fix could not be separated from trend.

## Try it yourself

Paste any of these prompts to run the skill.

1. **Quick check:** "We launched dark mode for the mobile app 3 weeks ago. Only 6% of MAU have used it. Is it working?"
2. **Standard:** "Our export shop feature has been live 60 days. Here are the aware, activated, adopted and habitual counts by plan tier. Where should we act first?"
3. **Full:** "We are deciding whether to retire a legacy reporting feature. Here are 90 days of usage, retention by user group and support tickets. Give us the retirement signals and the survey list."
