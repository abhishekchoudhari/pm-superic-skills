# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. Every threshold is illustrative. Replace it with the team's own figure.

Archetype: a language learning app for adults (education) with 240 pieces of feedback to read before a quarterly planning meeting.

## 1. The prompt

> Here are the app store reviews, in-app survey answers and support tickets from the last quarter. What are users saying, and who is unhappy? I need it for planning on Thursday.

## 2. Depth offered and chosen

The data has 240 items and a roadmap decision depends on it, so the picking rule in section 4 recommends Standard. The agent shows the menu:

- Quick, about 10 minutes: segment table and top three issues.
- Standard, about 30 to 45 minutes: full profile per segment, ranked issues, recommendations.
- Deep, about 90 minutes: Standard plus a split by source and period, and a quote bank.

The PM chooses **Standard**.

## 3. The questions

At Standard depth the agent asks Q1 to Q3.

| # | Question | PM's answer |
|---|---|---|
| 1 | Which product or feature, and what decision? | The whole app. Decide the top two fixes for next quarter. |
| 2 | Where is the feedback, and how many items? | Three files: store reviews, survey answers, support tickets. 262 items in total. |
| 3 | What period and which sources? | Last quarter, all three sources. |
| 4 | Existing segments? | (not asked at this depth; default used: find them by job) |
| 5 | Rating or likelihood to recommend in the data? | (not asked at this depth; default used: text only, plus star ratings where there is no text) |

## 4. Method applied

### Step 1: Inventory

| Source | Received | Dropped | Kept | Share of kept |
|---|---|---|---|---|
| Store reviews | 150 | 10 | 140 | 58.3% |
| In-app survey | 78 | 8 | 70 | 29.2% |
| Support tickets | 34 | 4 | 30 | 12.5% |
| Total | 262 | 22 | 240 | 100% |

Dropped: 9 duplicates, 6 spam, 7 under five words with no opinion = 22. 262 minus 22 = 240. Store reviews are 58.3% of kept items, under the 60% line, so no split by source is needed.

### Step 2: Segments

| Segment | Main job | Items | Firm score? |
|---|---|---|---|
| Commuter casuals | Keep a daily habit in short sessions | 96 | Yes (30 or more) |
| Exam preppers | Pass a language exam by a date | 84 | Yes |
| Family learners | Learn together with children | 36 | Yes |
| Unassigned | No clear job | 24 | Not a segment |

96 + 84 + 36 + 24 = 240. Unassigned is 24 of 240 = 10%, under the 20% rework line. No two segments share a main job, so no merge.

Classified items: 96 + 84 + 36 = 216.

### Step 3 and 4: Themes and scores

| Segment | Positive | Neutral | Negative | Score = (positive minus negative) / items | Band |
|---|---|---|---|---|---|
| Commuter casuals | 52 | 20 | 24 | (52 - 24) / 96 = 28 / 96 = +0.29 | Mixed |
| Exam preppers | 25 | 17 | 42 | (25 - 42) / 84 = -17 / 84 = -0.20 | At risk |
| Family learners | 24 | 6 | 6 | (24 - 6) / 36 = 18 / 36 = +0.50 | Healthy |

Check: positive 52 + 25 + 24 = 101, neutral 20 + 17 + 6 = 43, negative 24 + 42 + 6 = 72. 101 + 43 + 72 = 216.

Likelihood to recommend: only 20 exam prepper items state an intent, under 30. Not reported. Gap.

### Step 5: Rank the issues

Priority = (items mentioning the theme / 216) x severity.

| Theme | Segment split | Items | Severity | Calculation | Priority | Tier |
|---|---|---|---|---|---|---|
| No timed practice tests | Exam preppers 31 | 31 | 3 (writers say they cancel) | 31 / 216 = 0.143, x 3 | 0.43 | Fix first |
| Streak resets after a missed day | Commuters 22, Exam preppers 5, Family 2 | 29 | 2 | 29 / 216 = 0.134, x 2 | 0.27 | Fix next |
| Ads between lessons | Commuters 8, Exam preppers 10, Family 2 | 20 | 2 | 20 / 216 = 0.093, x 2 | 0.19 | Fix next |
| No shared progress view for children | Family 8 | 8 | 2 | 8 / 216 = 0.037, x 2 | 0.07 | Watch |

Check: 22 + 5 + 2 = 29 and 8 + 10 + 2 = 20.

### Step 6: Fit and risk

| Segment | Band | Severity 3 theme share of segment | Fit | Churn risk |
|---|---|---|---|---|
| Commuter casuals | Mixed | None | Partial (mixed score) | Low |
| Exam preppers | At risk | 31 / 84 = 37% (20% or more) | Weak | High |
| Family learners | Healthy | None | Strong | Low |

## 5. The filled report

```markdown
# Sentiment analysis: language learning app

**Decision this feeds:** pick the top two fixes for next quarter.
**Data:** 3 sources, 240 items kept of 262 received, last quarter.
**Depth:** Standard.

## Segments at a glance

| Segment | Items | Share of classified | Score | Band | Fit | Churn risk |
|---|---|---|---|---|---|---|
| Commuter casuals | 96 | 44.4% | +0.29 (firm) | Mixed | Partial | Low |
| Exam preppers | 84 | 38.9% | -0.20 (firm) | At risk | Weak | High |
| Family learners | 36 | 16.7% | +0.50 (firm) | Healthy | Strong | Low |

Unassigned: 24 items, 10% of 240.

## Segment profile: Exam preppers

- **Who and context:** adults preparing for a language exam with a fixed date, studying in the evening.
- **Job to be done and desired outcomes:** pass the exam. Practise under exam conditions, see a readiness estimate.
- **Score:** -0.20 (firm, 84 items). Drivers: vocabulary decks (25 positive items). Detractors: no timed practice (31 items). Likelihood to recommend: not reported (20 items state an intent, under 30).
- **What they praise:** vocabulary decks, 25 items. "The decks got me through the word list."
- **Pain points:** no timed practice tests, 31 items, severity 3. "No mock exam, so I am switching." Ads between lessons, 10 items.
- **Minority view:** 9 items (11%) say timed tests are not needed because they use another tool for mock exams.
- **Fit and risk:** Weak fit, High churn risk. 37% of the segment describes leaving over one gap.
- **Recommendations:** strategic: timed practice mode with a score report. Quick win: remove ads for users inside 30 days of a set exam date (owner to confirm the revenue effect).

## Segment profile: Commuter casuals

- **Who and context:** adults in short sessions on the way to work.
- **Job to be done and desired outcomes:** keep a daily habit with no effort.
- **Score:** +0.29 (firm, 96 items). Drivers: short lessons (41 items). Detractors: streak resets (22 items).
- **Pain points:** "I missed one day and lost 60 days." 22 of 96 items (23%), severity 2.
- **Minority view:** none with 3 or more items.
- **Fit and risk:** Partial fit, Low churn risk.
- **Recommendations:** quick win: one free streak repair a month. Protect: short lesson length.

## Segment profile: Family learners

- **Who and context:** adults learning with one or more children, in shared evening sessions.
- **Job to be done and desired outcomes:** learn together and see every family member's progress in one place.
- **Score:** +0.50 (firm, 36 items). Drivers: shared family plan (17 positive items). Detractors: no shared progress view (8 items). Likelihood to recommend: not reported (fewer than 30 items state an intent).
- **What they praise:** the shared family plan, 17 items. "One plan for all of us is the reason we stayed."
- **Pain points:** no shared progress view for children, 8 items, severity 2 (Watch). Ads between lessons, 2 items, below the 3 item minimum for this segment.
- **Minority view:** none with 3 or more items.
- **Fit and risk:** Strong fit, Low churn risk. No severity 3 theme.
- **Recommendations:** protect the family plan, and do not change its pricing or setup without a reason. Quick win: none needed. Strategic: add a shared progress view if the Watch theme grows.

## Ranked issues

| Rank | Theme | Segment | Items | Severity | Priority | Tier |
|---|---|---|---|---|---|---|
| 1 | No timed practice tests | Exam preppers | 31 | 3 | 0.43 | Fix first |
| 2 | Streak resets after a missed day | Mainly commuters | 29 | 2 | 0.27 | Fix next |
| 3 | Ads between lessons | All | 20 | 2 | 0.19 | Fix next |
| 4 | No shared progress view | Family learners | 8 | 2 | 0.07 | Watch |

## Cross-segment patterns

- Ads appear in all three segments (10, 8 and 2 items), so the pain is not tied to one job.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Firm score minimum | 30 or more items | Placeholder ⚠ |
| Short item drop | Under five words with no opinion | Placeholder ⚠ |
| Coding spot check | About 20 coded items | Placeholder ⚠ |
| Priority score bands | 0.30 or more fix first | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- Likelihood to recommend is not reported: 20 exam prepper items state an intent, under the 30 needed.
- Thresholds (score bands, tiers, 30 item minimum) are illustrative defaults.
- Segments were found by the agent from text. Nobody has checked them against account data.
- Spot-check is a self-consistency check, not a reliability check: the agent re-read 20 coded items blind and 2 differed (under the 4 of 20 line). No second person recoded the items.
- Questions 4 and 5 were not asked at this depth; defaults used.
- The revenue effect of removing ads for exam preppers is unknown.

```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Quick, small set:** "Here are 30 survey comments about our new checkout page. What is the mood and what is the top complaint?"
2. **Several sources:** "I have 900 store reviews, 300 support tickets and a survey export for our smart thermostat. Which customer segments are at risk, and what changed between the first and second half of the year?"
3. **Request-heavy data:** "Our community forum has 120 posts asking for new features in our scheduling tool. Tell me the pains behind the requests and which ones to fix first."
