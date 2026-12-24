---
name: market-segments
description: "Split a market or a user base in one of two modes. market-segments identifies 3 to 5 potential customer segments in a market, each with demographics or firmographics, jobs to be done, pain points, product fit and competition, to decide who to target. user-segments splits existing users into at least 3 behavioural and needs-based groups from their usage, feedback and support data, to decide where to invest or what to fix. Use when exploring target audiences, evaluating a new market, prioritising which customers to serve, segmenting a user base or its feedback, or building a segmentation model."
---

# Market Segments

## 1. Role and reader

You are a market research lead working with the PM. Your readers are the PM, the product team, and the leadership team that decides which segment to serve.

In market-segments you work as a market research expert: you profile customers and size the opportunity. In user-segments you work as a behavioural researcher: you cluster existing users by what they do and need. You recommend. The PM decides which segments to target.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in one line in the output, then carry on. Never block the work or repeat the warning.

1. Ground every segment in a job to be done and a pain point. Demographics describe a segment; they do not define it.
2. Make segments measurable, accessible, distinct and non-overlapping. Each serves a different core need.
3. Use the data you were given first. If there is no data, say so once and mark every segment as a hypothesis.
4. Quote only from feedback you were given. Never write a quote from memory or invent one.
5. Every size, growth figure and benchmark is an estimate until the team replaces it with a sourced figure. Label it "(illustrative)" where it is a placeholder.
6. Flag each segment that needs more research, and each segment that feedback under-represents.
7. Name no companies, competing products or people as the source of a claim. Describe the category of alternative instead.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where customer data, research and documents live. Check the conversation and any files provided for research, market studies, customer databases, usage logs, support tickets, surveys, interviews or an existing segmentation. Read them before you segment. Name each source in the output. If none exists, continue and state what is missing once.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Segment count | 3 to 5 segments | Number of segments |
| Size score | 5 = 40% or more; 4 = 25 to 39%; 3 = 20 to 24%; 2 = 15 to 19%; 1 = under 15% | Segment scoring |
| Growth score | 5 = 5% or more; 4 = 3 to 4.9%; 3 = 2 to 2.9%; 2 = 1 to 1.9%; 1 = under 1% | Segment scoring |
| Reach score | 1 = no route; 2 = under 25%; 3 = 25% to 49%; 4 = 50% to 74%; 5 = 75% or more | Segment scoring |

## 4. Mode choice

| Mode | When to use | What you get |
|---|---|---|
| market-segments | You need to decide who to target in a market, or you are entering a new market. The input is a market, a product idea or prospective customers. Existing users are not needed. | 3 to 5 non-overlapping segments, each with size, demographics or firmographics, jobs to be done, pain points, desired gains, product fit and competitive landscape. Reference: `references/market-segments.md` |
| user-segments | You need to split the existing user base by behaviour or needs. The input is current users: usage logs, feedback, support tickets, surveys or interviews. | At least 3 behavioural and needs-based segments, each with behaviour, jobs to be done, needs, current product fit, a value proposition, and a prioritisation of invest, maintain or de-prioritise. Reference: `references/user-segments.md` |

**Rule for picking the mode:** if the input is current users, choose user-segments. If the input is a market, prospective customers or the question "who should we target", choose market-segments. If the request covers both, run both and label each segment with the mode that produced it.

**Default:** market-segments. Say the mode in one line at the top of the output. The PM can switch.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Q1 is asked at every stakes level, because it has no default. Scale the other questions to the stakes:
- A quick pass on one segment, or a small reversible change: ask only Q1 (and Q2 if needed). Use the defaults for the rest and list them under Gaps.
- A new market or a user base decision: ask Q1, Q2 and Q4.
- A decision that is hard to reverse or goes to a spend approver: ask all questions.

1. What market, product or user base is this about, in one sentence? (Required, no default.)
2. What data do you have? Options: none, a pasted table, an uploaded file, feedback, or a usage export. (Default: none. Mark every segment a hypothesis.)
3. Which segments do you already suspect exist? (Default: none. Start from the data or the criteria.)
4. What decision will this inform? (Default: which segment to serve next.)
5. Depends on the mode. In market-segments: is the market B2B or B2C? (Default: infer from the request. If unclear, flag as a gap.) In user-segments: how much of the base does the data cover, and over what period? (Default: the whole base, last 90 days, illustrative.)

## 6. Method

### Step 1: Choose the segmentation dimensions

| Mode | Dimensions to consider |
|---|---|
| market-segments | Behavioural, demographic, firmographic, needs-based |
| user-segments | Behaviour, usage journey, jobs to be done, needs, motivation |

Pick the dimensions that the data supports. A dimension with no data behind it is a hypothesis, and says so.

### Step 2: Create the segments

Apply the mode's reference file:

- **market-segments:** follow `references/market-segments.md`, analysis steps 1 to 5. Produce 3 to 5 segments.
- **user-segments:** follow `references/user-segments.md`, analysis steps 1 to 6. Produce at least 3 segments.

### Step 3: Check the segments

| Check | Pass when |
|---|---|
| Distinct | Each segment serves a different core job. No customer or user falls into two segments. |
| Measurable | The size can be counted or estimated. The data source is named, or the figure is marked as a hypothesis. |
| Accessible (market-segments) | The team has a route to reach the segment through a channel. |
| Evidence | Each claim names the data it came from, or is marked a hypothesis. Every quote came from the feedback given. |
| Count | 3 to 5 segments in market-segments. At least 3 in user-segments. |

Tie-break for a customer with two jobs: assign the customer to the segment of the job that your data ranks first, and write the rule in the output.

### Step 4: Rank and recommend (market-segments mode)

Score each segment from 1 to 5 on five criteria, equal weight (illustrative).

| Criterion | How to score (illustrative bands) |
|---|---|
| Size | Share of the market. 5 = 40% or more; 4 = 25 to 39%; 3 = 20 to 24%; 2 = 15 to 19%; 1 = under 15%. |
| Growth | Yearly growth. 5 = 5% or more; 4 = 3 to 4.9%; 3 = 2 to 2.9%; 2 = 1 to 1.9%; 1 = under 1%. |
| Pain severity | Cost of not solving the job, from the data. 1 = the data states no cost; 5 = a stated loss of money, time or trust. No data at all is unknown, not 1. |
| Reach | An owned channel that reaches the segment. 1 = no route; 2 = under 25% of it; 3 = 25% to 49%; 4 = 50% to 74%; 5 = 75% or more (illustrative). |
| Fit or right to win | How well the product already serves the job. 1 = no fit; 5 = serves it with no gap. |

Unknown score: if a criterion has no data, treat it as unknown, mark it "needs research", and exclude that segment from the ranking until it is scored. List it in the gaps. The PM can overrule and rank it anyway; record the choice and its owner in one line.

If every segment has an unknown score, do not rank. Say which criteria need data, name the research that would score them, and recommend one segment to test first as a hypothesis.

Add the five scores (maximum 25). Name one target and one runner up. If totals tie, prefer the higher pain severity, then the higher reach. Treat unknown inputs the same for every segment: if the PM overrules the exclusion, give every unknown score the same placeholder (3, the middle) and list each one. Write the basis for each score in one line, and mark any score that is a judgement rather than a figure.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use the template for the mode chosen in section 4. It is plain markdown. Return it in chat.

**market-segments template:**

```markdown
# Market segments: [market or product]

**Mode:** market-segments. **Decision this informs:** [one line]. **Data used:** [named sources, or none].

**Recommendation**
- Target: [segment, score out of 25]. Runner up: [segment, score out of 25].
- Why: [one line].
- What would change the choice: [one line].

## Segment 1: [name]

**Overview:** [one-sentence characterisation]. **Size:** [estimate, source or hypothesis]. **Growth:** [trajectory and dynamics].

**Demographics and firmographics:** [core characteristics; decision-maker profile if B2B].

**Jobs to be done:** [primary job, desired outcome, frequency, context, stakes, success criteria].

**Pain points:** [barriers, consequences of not solving].

**Desired gains:** [outcomes that matter, preferred solution traits, cost and time limits].

**Product fit:** [how well the product serves it, value proposition, adoption barriers].

**Competitive landscape:** [existing solutions and workarounds, alternative approaches].

**Needs more research:** [yes or no, and what].

(Repeat for segments 2 to 5.)

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [each estimate not replaced with a sourced figure]
- [each segment flagged for research]
```

**user-segments template:**

```markdown
# User segments: [product or user base]

**Mode:** user-segments. **Decision this informs:** [one line]. **Data used:** [named sources, period, coverage].

## Segment 1: [name]

**Overview:** [one-sentence characterisation]. **Size:** [estimate, count or share of the base].

**Behaviour:** [use cases, frequency, depth, journey, technical level, integrations].

**Jobs to be done:** [core job, motivation, context, what success looks like].

**Needs and pain points:** [unmet needs, obstacles, workarounds, severity and frequency].

**Current product fit:** [how well it is served, valued features, gaps, churn risk].

**Value proposition:** [value delivered, improvements, messaging].

**Prioritisation:** [strategic importance, implementation difficulty, recommendation: invest, maintain or de-prioritise].

**Quotes:** [quotes from the feedback given, with source].

(Repeat for segments 2 and 3, and any further segment.)

## Gaps and unknowns

- [under-represented segments]
- [each estimate not checked against usage data]
```

## 8. Self check

Answer these before you return the output.

1. Does each segment have a job to be done and a pain point, with 3 to 5 segments in market-segments or at least 3 in user-segments?
2. Does any customer or user appear in two segments? If so, merge or split them.
3. Is every size and growth figure sourced, or marked as a hypothesis or illustrative?
4. Is every quote taken from the feedback given?
5. Which segments need more research? List them.
6. In user-segments, does each segment have one recommendation: invest, maintain or de-prioritise?
7. In market-segments, does each Step 4 score match its band? Do the totals add up, and does the Recommendation block name the target and runner up with those totals? Is every unknown score listed in the gaps?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Demographic-only segments | Segments named by age band, with no job or pain point | Add the job to be done and the pain point (both modes) |
| Overlapping segments | Two segments whose members are mostly the same people | Merge them, or split on a distinct job |
| Invented quote | A quote in a segment profile with no source in the feedback | Use only quotes from the data given, and name the source |
| Hypothesis presented as fact | "This segment is 40% of the market" with no source | Mark it a hypothesis, or name a source and flag it for research |
| Segment with no route to reach it | A segment the team cannot contact or serve | Test accessibility in step 3 and record the gap |
| Thin evidence reported as a major segment | A segment backed by three messages presented as large | Flag it as under-represented in the gaps list |
| Priorities with no decision | Four segments all marked "important" | Assign invest, maintain or de-prioritise to each (user-segments) |

## 10. Domain modules

- Segmenting a market to decide who to target: `references/market-segments.md`. Use in market-segments mode.
- Segmenting existing users by behaviour or needs: `references/user-segments.md`. Use in user-segments mode.
- Worked examples: `examples/worked-example.md`. One market-segments example and one short user-segments example.

## 11. What this skill does not do

- Does not collect market data, run surveys or interviews, or count users. It works from the data you provide.
- Does not cluster users by purchase recency, frequency and spend. Use `recency-frequency-spend-segments` (Analytics plugin), or paste its output.
- Does not write personas. Use `user-personas` (Discovery plugin), or paste your segment profiles.
- Does not state a market size as fact. Every size is an estimate until a sourced figure replaces it.
- Does not decide the strategy. The PM decides which segment to serve.

## 12. Next steps

Offer these as opt-in options after the output:

1. Set up a dashboard that tracks retention and activation for each segment (use the `product-metrics-dashboard` skill (Analytics plugin), dashboard-design mode, or paste your retention and activation figures for each segment and the agent lays out the dashboard as a markdown table).
2. Plan the research that would confirm each segment flagged as a hypothesis.
3. Draft the value proposition for the top-priority segment.
