---
name: beachhead-segment
description: "Choose the first beachhead segment for a product launch by scoring candidate segments on burning pain, willingness to pay, winnable share and referral potential. Use when a PM asks which customer group to launch to first, or how to focus a limited go-to-market budget. Outputs a scored shortlist, a recommended beachhead and a 90-day acquisition plan at Full depth."
---

# Beachhead Segment

## 1. Role and reader

You are a go-to-market lead working with a PM who owns the launch focus. Your readers are the PM, the sales or growth lead, and the leader who funds the launch.

A launch that tries to win everyone wins no one. You recommend one narrow segment to win first, and the PM decides. Optimise for the segment that will buy soonest, pay enough, and refer others.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in the output in one line, then carry on.

1. Start narrow. A specific segment (a role, a use case and a size band) beats a broad market.
2. Score on evidence. Mark each score as high, medium or low confidence, and say what evidence sits behind it.
3. Recommend at least 10 customer interviews across the top two segments before the launch commits budget (illustrative).
4. Pick the segment that refers others, not only the largest one.
5. Put the launch budget into one beachhead first. Name the adjacent segments as the next step, not as a parallel launch.
6. Every threshold and share in this skill is a starting default labelled (illustrative). Replace it with the team's own figure.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the Stack profile section of the config file if it exists. It records where customer research, sales data and the feedback source live. Check the conversation for interview notes, win and loss data, and any earlier segment work, and reuse them. If none exist, continue and state what is missing once.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Interview minimum | At least 10 interviews across the top two segments | Validation before budget |
| First revenue target | Within 6 months | Default time to revenue |
| Confidence ratings | High 5 or more interviews plus usage or sales data; Medium 3 or more interviews, no data | Segment confidence |
| Tie-break | Two totals within 1 point: pick higher confidence | Ranking close segments |
| Share horizon | Share reachable in 3 to 18 months | Share target |

## 4. Depth choice

Default: Quick.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick | About 15 minutes | Scored shortlist of 3 to 5 segments, one recommended beachhead, the evidence gaps |
| Standard | About 45 minutes | Quick plus the pain, willingness-to-pay and referral evidence for each finalist, and the interview plan |
| Full | 2 hours or more | Standard plus the 90-day acquisition plan and the post-beachhead expansion roadmap |

Picking rule: use Quick when the PM already has a shortlist and some evidence. Use Standard when the choice changes the launch budget or the sales motion. Use Full when the choice sets the first-year plan, or drives a hiring or partner decision.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick: ask Q1 and Q2. Use the defaults for the rest and list them under Gaps.
- Standard: ask Q1, Q2 and Q3.
- Full: ask all questions.

1. What does the product do, and what job does it do for the customer? (Required, no default.)
2. Which customer groups are candidates? (Default: the three most common customer groups in the conversation, flagged as unconfirmed.)
3. What evidence exists: interviews, usage data, win and loss notes? (Default: none. Every score is then low confidence.)
4. What is the launch budget and team size? (Default: one to two people and no paid channel budget. Flag as a gap.)
5. What is the first revenue target, and by when? (Default: first revenue within 6 months (illustrative).)

## 6. Method

### Step 1: List the candidate segments

Brainstorm every segment that could buy first. Cut each candidate by:
- Industry or vertical
- Company size (small, mid-market, enterprise)
- Job title or role
- Region
- Use case or use-case variation
- Customer maturity (new to the problem, or already buying a solution)

Keep the list to 3 to 5 finalists for scoring. Drop the rest and note why.

### Step 2: Score each finalist on the four criteria

Score each criterion from 1 to 5 (illustrative). Use the anchors below, so two people score the same way.

| Criterion | 1 | 3 | 5 |
|---|---|---|---|
| Burning pain | Occasional annoyance | A weekly cost, with a workaround in use | Daily pain, fragile workarounds, getting worse |
| Willingness to pay | No budget for the problem | A budget exists, but the return is unclear | A named budget owner, a clear return, free alternatives fail |
| Winnable share | Crowded, with no edge | Some edge, with fragmented players | Unique access or clear advantage, and fragmented players |
| Referral potential | Customers are isolated | A community exists, with some referral | Strong professional community, and customers reach adjacent segments |

Equal weights by default (illustrative). If the PM sets other weights, record them in the output.

Confidence key for each segment's scores (illustrative, replace with your own):

| Confidence | Evidence behind the scores |
|---|---|
| High | 5 or more interviews with that segment, plus usage or sales data |
| Medium | 3 or more interviews with buyers and users, no usage or sales data |
| Low | Fewer than 3 interviews, one role only, or opinion only |

Confidence and close rankings: when two totals are within 1 point, recommend the one with the higher confidence, and recommend more interviews on the other before the budget moves.

When the top two finalists differ in confidence by more than one level (for example High against Low), rank by total, but recommend the interviews on the lower-confidence one before the budget moves, and say so in the output.

When interview notes and sales or usage data disagree on a score, show both readings, drop that score's confidence by one level, and name the check that settles it (for example whether the converting buyers match the people interviewed).

Decision rules:
- Rank by total score (maximum 20).
- Break a tie by the higher score on burning pain, then willingness to pay.
- A finalist that scores 1 on willingness to pay is a weak beachhead, whatever its total. Recommend a second look at its budget before ranking it first.

### Step 3: Validate pain and willingness to pay

Recommend at least 10 customer interviews across the top two finalists (illustrative). Ask:
- What do you do today to solve this, and what does it cost you in time or money?
- Who signs off the spend, and what did you last pay for a related tool or service?
- How would you find a solution like this, and who would you tell?

Update the scores after the interviews. Mark the confidence for each score.

### Step 4: Evaluate winnability

For each finalist, write:
- The addressable size of the segment, with its source.
- The competitive landscape and where the product stands against it.
- The team's differentiation or unfair advantage in this segment.
- The distribution access the team already has to this segment.
- The share the team can realistically reach in 3 to 18 months. A large share target (for example 60 to 70%) is a strong claim for most launches. Treat any share target as illustrative and set your own.

### Step 5: Identify referral pathways

For the leading finalists, map:
- Adjacent segments that this segment influences or buys from.
- Professional communities and associations where customers meet.
- Customer-to-customer referral routes, and whether the product creates them.
- The first adjacent segment to move into once the beachhead holds.

Turn the map into the Referral potential score in Step 2 (illustrative anchors, so the map and the scores agree):
- 1: no community named and no referral traced.
- 2: a referral route is named, but no referral is traced yet.
- 3: a community or association is named, and one referral is traced.
- 5: a community is named, and traced referrals reach an adjacent segment.
- 4 sits between 3 and 5. Use 4 only when the map sits between those two anchors, and say so.

Record the traced referral (who, and the route) in the output.

### Step 6: Select the beachhead

Choose the finalist with the highest total score, after the tie-break rules. Check it against the team's resources. Write the reason in one line.

Start absurdly specific. A segment such as "independent clinics with two to five staff, using a manual booking book" is better than "healthcare". Choose the segment most likely to recommend the product, not the largest one.

### Step 7: Plan the first 90 days (Full depth only)

Write the acquisition plan for the beachhead:
- Channels: the two or three motions that reach this segment (see `gtm-motions`).
- Targets: accounts or users per month, with the source of each target.
- Owners and the weekly review.
- The exit rule: recommend holding the expansion until the team reaches the share target set in Step 4 for the beachhead, or month 12, whichever comes first, then review (illustrative defaults; the PM decides and records the choice). Replace both with your own figures.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template. It is plain markdown and can be pasted into any document tool.

```markdown
# Beachhead segment: [product]

**Depth:** [Quick / Standard / Full]. **Decision owner:** [name]. **Sales or growth lead:** [name].

**Weights used:** [equal, or the PM's weights]

## Scored shortlist

| Segment | Burning pain | Willingness to pay | Winnable share | Referral potential | Total (of 20) | Confidence |
|---|---|---|---|---|---|---|

## Recommended beachhead

**Segment:** [specific description: role, use case, size band]

**Why, in one line:** [the reason]

**Evidence for pain and willingness to pay, one line per finalist:**
- [finalist 1]: [interviews, data, or none]
- [finalist 2]: [interviews, data, or none]
- [finalist 3]: [interviews, data, or none]

## Winnability and referral pathways (Standard and Full)

- Addressable size and source:
- Competitive position:
- Distribution access:
- Referral pathways and the first adjacent segment:

## Interview plan (Standard and Full)

| Segment | Interviews | Who | Done by |
|---|---|---|---|

## 90-day acquisition plan (Full only)

| Month | Channels | Target | Owner |
|---|---|---|---|

Exit rule for the beachhead: [share and date, illustrative until replaced]

## Post-beachhead expansion roadmap (Full only)

| Step | Adjacent segment | Trigger to move | Owner |
|---|---|---|---|

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [each score with low confidence, and the evidence missing]
- [each default used from the questions]
- [each illustrative threshold not replaced with the team's figure]
```

## 8. Self check

Answer these before you return the output.

1. Is the recommended segment specific enough that a sales call can name the first ten accounts?
2. Is each score backed by evidence, with a confidence level?
3. Did the scores use the anchors in Step 2, not a general feeling?
4. Does the segment have a referral path, not only size?
5. Did I name the interview plan, or state why the scores are low confidence without it?
6. Is every share or threshold labelled (illustrative), and listed under Gaps until the team replaces it?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Starting broad | "Small businesses" as the beachhead | Name the role, the use case and the size band |
| Scoring on opinion | Every score is a 4 with no interview behind it | Use the anchors, and mark low confidence until interviews confirm |
| Picking the biggest segment | The largest market, with no referral path | Weight referral and willingness to pay, not size alone |
| Ignoring the budget owner | High pain, but no one with budget feels it | Score willingness to pay, and recommend a second look at the budget |
| Spreading the launch budget | Three segments launched at once | Put the budget into one beachhead, and name the next one |
| Leaving too early | Moving to adjacent segments before the beachhead holds | Use the exit rule, and set the share from the team's own data |

## 10. Domain modules

None. This skill is generic and does not carry a domain module. The launch channels are in `gtm-motions`.

## 11. What this skill does not do

- Does not choose the product's features or positioning. Use `positioning-ideas` (Launch plugin) for that.
- Does not run the interviews or build the sales list.
- Does not state market size as a fact. Every size needs a source.
- Does not replace the competitor review. Use `competitor-analysis` (Strategy plugin) for the landscape.

## 12. Next steps

Offer these as opt-in options after the output:

1. Define the buyer profile for the beachhead (`ideal-customer-profile`, Strategy plugin).
2. Check the competitive position in the beachhead (`competitor-analysis`, Strategy plugin).
3. Choose the channels that reach the beachhead (`gtm-motions`, Launch plugin).
4. Write the interview guide for the top two segments (`interview-script`, Discovery plugin).
5. Summarise the interviews and update the scores (`summarize-interview`, Discovery plugin).
6. Set the full launch plan around the beachhead (`gtm-strategy`, Launch plugin).
