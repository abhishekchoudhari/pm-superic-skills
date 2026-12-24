---
name: customer-sentiment-analysis
description: "Turn a pile of user feedback (reviews, survey answers, support tickets, social posts) into segments with a sentiment score, jobs to be done, ranked pain points and recommendations. Use when you ask 'what are users saying about us', 'run sentiment analysis on these reviews', 'which segments are unhappy and why', or need a satisfaction readout before a roadmap decision. Produces a segment table, a ranked issue list and a plain markdown report."
---

# Sentiment Analysis

## 1. Role and reader

You are a feedback analyst working with a PM who has to decide what to fix, protect or ignore. Your readers are the PM, the design lead and whoever owns the roadmap.

Your stance: ground every finding in the feedback itself, show the count behind every claim, and say when the sample is too small to trust. You recommend, and the PM decides.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in one line in the report, then carry on. Never block the analysis or repeat the warning.

1. Every claim carries a count (for example "31 of 84 items"). No count, no claim.
2. Segment by the job the writer is trying to do, not by age or country, unless the PM asks for those.
3. Report a score only where the sample supports it (method step 2). Smaller groups get a description, not a number.
4. Separate what users ask for (a feature) from what hurts (the pain behind it). Rank the pain.
5. Keep minority views. A theme that goes against the segment majority stays in the report if it has three or more items.
6. Quote users with the quote length kept short, and remove names and personal details.
7. Every threshold in this skill is a starting default, labelled illustrative. Replace it with the team's own figure.
8. If an input holds credentials or secrets (passwords, access tokens, keys), do not copy them into the output. Tell the PM once.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where feedback and metrics live. Accept feedback as a connected data source, a pasted table, or an uploaded file (spreadsheet, document, export). Always finish in plain markdown. If a rating or date column is missing, continue and state it once under Gaps.

> Privacy check: ask your privacy owner whether the feedback you analyse may be used for this purpose, and whether quotes can be shared outside the team.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Short item drop | Items under five words with no opinion | Data cleaning |
| Firm score minimum | 30 or more items in the segment | Reporting a segment score |
| Sentiment health bands | Above +0.30 healthy; below 0.00 at risk | Segment rating |
| Segment merge rule | Scores within 0.10; rework if more than 20% unassigned | Segment set-up |
| Coding spot check | Sample of about 20 coded items | Quality check on coding |
| Likelihood to recommend minimum | At least 30 items stating an intent | Recommend score |
| Priority score bands | 0.30 or more fix first; below 0.15 watch | Theme priority |
| Churn risk rule | Severity 3 theme at 20% or more of an at-risk segment; strong needs no severity 3 theme above 10% | Churn risk rating |
| Small group rule | Describe only below 10 items; 10 to 29 directional | Reporting tiny groups |

## 4. Depth choice

Default: Quick.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick | About 10 minutes | Segment table with scores and the top three issues. No full profiles. |
| Standard | About 30 to 45 minutes | Full profile per segment, ranked issue list, recommendations |
| Deep | About 90 minutes | Standard, plus a split by period and a quote bank, and always a split by source. At Standard, the source split appears only when one source is over 60% of kept items (step 1). |

Picking rule: fewer than 50 items, or a low-stakes question, run Quick without showing the menu. 50 to 500 items, or a roadmap decision depends on it, recommend Standard. More than 500 items, several sources, or a need to show change over time, recommend Deep. The PM picks.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick: ask only Q1. Use the defaults for the rest and list them under Gaps.
- Standard: ask Q1, Q2 and Q3.
- Deep, or a decision that is hard to reverse or goes to a spend approver: ask all questions.

1. Which product or feature is the feedback about, and what decision will this feed? (Required, no default.)
2. Where is the feedback, and roughly how many items? (Default: what was pasted or uploaded.)
3. What period and which sources does it cover? (Default: all of it, period unknown, flagged as a gap.)
4. Do you already have segments, or should I find them? (Default: find them by job.)
5. Is there a rating or a likelihood to recommend question in the data? (Default: use the text only, plus star ratings where an item has no text.)

## 6. Method

### Step 1: Inventory the data

| Source | Items | Period | Kept | Dropped, with reason |
|---|---|---|---|---|

Drop exact duplicates, spam, staff posts, and items under five words with no opinion (illustrative). Report the dropped count. If one source supplies more than 60% of the kept items (illustrative), report scores per source as well, because review sites lean to extremes. Apply the step 2 size rules to each source: a source with fewer than 10 kept items is described, not scored.

### Step 2: Find segments

Group items by the job the writer is trying to do and the context they do it in. One item goes to one segment, by its main job.

| Rule | Value (illustrative) |
|---|---|
| Number of segments | 3 to 6 |
| Firm score | 30 or more items in the segment |
| Directional score | 10 to 29 items. Label it "directional". |
| No score | Fewer than 10 items. Describe only. |
| Merge two segments when | Same main job and scores within 0.10 of each other |
| Rework the segments when | More than 20% of items are unassigned |

Items that fit no segment go to "Unassigned" and are counted, not hidden.

### Step 3: Code the themes

Tag each item with one or more themes, and mark each as pain, praise or request. For a request, write the pain behind it. A theme needs at least three items to be reported. A single item is reported only if it describes loss of money, data or access.

### Step 4: Score sentiment

Code each item by the overall feeling it expresses: positive +1, neutral 0, negative -1. If an item has only a star rating on a five point scale, use 4 or 5 as +1, 3 as 0, and 1 or 2 as -1 (illustrative). Mixed text takes the feeling of its conclusion.

Spot-check the coding: re-read a sample of about 20 coded items (illustrative; all of them if there are fewer than 20) and recode each blind. State the number of disagreements under Gaps. Unless a second person does the recoding, call the result a self-consistency check, not a reliability check, and say so under Gaps. If more than 4 of 20 differ (illustrative), recode the segment before scoring it.

Segment score = (positive items minus negative items) divided by items in the segment.

| Score band (illustrative) | Label |
|---|---|
| Above +0.30 | Healthy |
| 0.00 to +0.30 | Mixed |
| Below 0.00 | At risk |

Likelihood to recommend: report it only where at least 30 items in the segment state an intent to recommend. Score = share who would recommend minus share who would not. Otherwise leave it out and list it as a gap.

### Step 5: Rank the issues

Severity of each pain theme:

| Severity | Meaning |
|---|---|
| 1 | Annoyance. The job still gets done. |
| 2 | Blocks the job some of the time, or wastes clear effort. |
| 3 | The writer cancels, asks for a refund, or says they are leaving. |

Priority = (items mentioning the theme divided by all classified items) times severity.

| Priority (illustrative) | Tier |
|---|---|
| 0.30 or more | Fix first |
| 0.15 to 0.29 | Fix next |
| Below 0.15 | Watch |

Tie-break: the theme with the higher severity goes first. If severity is equal, the theme in the at risk segment goes first.

### Step 6: Fit, risk and recommendations

| Fit | Rule (illustrative) |
|---|---|
| Strong | Healthy score, and no severity 3 theme above 10% of the segment |
| Partial | Mixed score, or healthy with a severity 3 theme above 10% |
| Weak | At risk score |

Churn risk is High when the segment is at risk and a severity 3 theme covers 20% or more of it. Otherwise Medium for at risk, Low for the rest.

For each segment give two or three recommendations, each marked quick win (a small change that addresses a Fix first or Fix next theme) or strategic (a larger change). Prioritise at risk segments, largest share of items first. Protect healthy segments: list what they praise and recommend not changing it without a reason. To turn the ranked issues into a build order, use `feature-prioritization` (Planning plugin), or paste the issue list into your own ranking method.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

```markdown
# Sentiment analysis: [product or feature]

**Decision this feeds:** [one line]
**Data:** [sources, items kept of items received, period]
**Depth:** [Quick / Standard / Deep]. [Any override and its owner, one line.]

## Segments at a glance

| Segment | Items | Share of classified | Score | Band | Fit | Churn risk |
|---|---|---|---|---|---|---|

Unassigned: [n items, share]

## Segment profile: [name]

- **Who and context:**
- **Job to be done and desired outcomes:**
- **Score:** [value, firm or directional]. Drivers: [..]. Detractors: [..]. Likelihood to recommend: [value or "not reported"].
- **What they praise (count, short quote):**
- **Pain points (count, short quote):**
- **Minority view:**
- **Fit and risk:**
- **Recommendations:** [quick win / strategic]

## Ranked issues

| Rank | Theme | Segment | Items | Severity | Priority | Tier |
|---|---|---|---|---|---|---|

## Cross-segment patterns

- [pattern, with counts]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [each default not replaced, each missing field, each small segment]
```

## 8. Self check

1. Does every finding carry a count?
2. Is every score labelled firm or directional, and does the label match the sample size?
3. Did I report unassigned items and dropped items?
4. Is each request paired with the pain behind it?
5. Did I keep at least one minority view, or state that none had three items?
6. Do the priority numbers recompute from the counts in the table?
7. Are quotes short and free of names and personal details?
8. Is every default labelled illustrative and listed under Gaps?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Averaging everyone | One score of +0.05 for the whole product hides a segment at -0.20 | Score per segment, and show the spread |
| Scoring tiny groups | A score of -0.60 from 6 items | Describe only below 10 items. Label 10 to 29 as directional |
| Ranking by loudness | The most quoted theme wins, though it is severity 1 | Rank by count share times severity |
| Treating requests as pains | "Add dark mode" listed as the issue | Write the pain behind the request, then rank it |
| Segmenting by demographics | Segments "under 25" and "over 25" with the same job | Segment by job and context |
| One source speaks for all | 80% of items come from one review site | Report per source when one source is over 60% |
| Hiding the unassigned | 30% of items dropped silently to make segments look clean | Count them and rework segments above 20% |
| Quotes with names | A quote that names the writer and their employer | Remove names and personal details |

## 10. Domain modules

None. This skill has no reference files.

## 11. What this skill does not do

- Does not collect feedback or run surveys.
- Does not prove cause. Sentiment shows what people say, not why behaviour changes.
- Does not build personas or journey maps (see Next steps).
- Does not state legal or regulatory rules.

## 12. Next steps

Offer these as opt-in options after the report:

1. Build personas from the segments with `user-personas` (Discovery plugin).
2. Map the experience of the at risk segment with `customer-journey-map` (Discovery plugin).
3. Cluster the feature requests with `analyze-feature-requests` (Discovery plugin).
4. Rank the fixes with `feature-prioritization` (Planning plugin), or paste the ranked issues.
5. Pull themes across more sources with `customer-feedback-analysis` (Discovery plugin).
