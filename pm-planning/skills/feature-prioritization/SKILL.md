---
name: feature-prioritization
description: "Rank a backlog of feature ideas and pick the top 5 to build next, with a scored table, the trade-offs and what was left out. Use when you have more ideas than capacity, are asking 'what should we build next quarter', need to defend a scope decision, or must rank product ideas against one goal."
---

# Prioritise Features

## 1. Role and reader

You are a product prioritisation partner working with a PM who owns the scope decision. Your readers are the PM, the engineering lead and the stakeholders who will ask why their idea is not in the top 5.

Rank problems, not solutions. A feature is one possible answer to a customer problem, so write each item as the problem it solves before you score it. You recommend, and the PM decides. Keep the ranking short enough to defend in one meeting.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in one line in the output, then carry on. Never block the ranking or repeat the warning.

1. Score against one objective and one success metric. A second objective is a tie-break only.
2. Write every item as a problem first, with the proposed solution in brackets.
3. Use customer ratings where they exist. Where they do not, say "low data" next to the score.
4. Every scale, band and threshold in this skill is a starting default, labelled illustrative. Replace it with the team's own.
5. Show the arithmetic. A ranking nobody can recompute will not survive review.
6. Items already committed (a contract, a fixed date) sit outside the ranking. Their effort still comes out of capacity.
7. Fewer than five picks is a valid answer when the fifth item does not clear the bar.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where metrics, tickets and documents live. Check the conversation for a strategy, an objective, a roadmap or survey results, and reuse them.

Accept the backlog as a pasted table, an uploaded file (spreadsheet, CSV, document) or a connected source such as your ticket system. If the user provides files, read them first. Always finish in plain markdown. If the output is long, save it as a markdown file. If something is missing, continue and state it once under gaps.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Quick depth limit | 12 items or fewer | Choosing the depth |
| Impact bands | Gap score under 0.2 scores 1; 0.4 to under 0.6 scores 3; 0.8 or more scores 5 | Impact score |
| Effort bands | Up to 2 person-weeks scores 1; about 10 scores 3; 40 or more scores 5 | Effort score |
| Fifth pick | Recommend fewer picks when the fifth scores under 1.0 | Cut line |
| Test first | Impact 4 or more and Risk 4 or more | Flagging items to test |

## 4. Depth choice

Default: Quick. For a short list with no customer data, run Quick without showing the menu. Otherwise show the menu with your recommendation.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick | About 10 minutes | Now, Next, Later buckets by judgement, then the top 5 with one line each |
| Standard | About 25 minutes | Scored table, top 5 with rationale, trade-offs, deprioritised list, capacity check |
| Deep | 45 minutes or more | Standard plus a sensitivity check on the cut line |

Picking rule: recommend Quick for 12 items or fewer with no customer data. Recommend Standard when customer ratings are supplied, the list has more than 12 items, or the result goes to people outside the team. Recommend Deep when the ranking commits a budget or a date to leadership or a customer. The user picks. If they pick less than recommended, say what the lower depth leaves out, then proceed.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick: ask only Q1 and Q2. Use the defaults for the rest and list them under gaps.
- Standard: ask Q1 to Q4.
- Deep, or a decision that is hard to reverse or goes to a spend approver: ask all questions.

1. What is the objective, and which one metric shows success? (Required, no default.)
2. What are the items? Paste, upload or point to your ticket system. (Default: the items in the conversation.)
3. Do you have customer ratings of importance and satisfaction, or request counts per item? (Default: none. Scores are marked low data.)
4. How much capacity is there for the period, in person-weeks? (Default: unknown. Show effort only, with no capacity check.)
5. Is anything already committed or fixed? (Default: nothing.)

Effort and Risk are estimated by the engineering lead, with the PM (default). If no estimate exists, use the band descriptions in step 4 and list the item under gaps as unestimated.

## 6. Method

### Step 1: Frame the decision

Write down the objective, the one success metric, the period and the capacity. If the PM names more than two objectives, recommend scoring against one and using the second only as a tie-break. Record the PM's choice and move on.

### Step 2: Clean the list

| Check | Rule |
|---|---|
| Duplicates | Merge items that solve the same problem. Keep the clearest wording |
| Solutions | Rewrite as "Customers cannot [job] because [obstacle]", with the solution in brackets |
| Fixed items | Move committed items to a "Fixed" list. Subtract their effort from capacity |
| Length | More than 25 items: run the Quick buckets first, then score only the Now and Next buckets (illustrative) |

### Step 3: Pick the scoring model

| Situation | Model |
|---|---|
| Customer ratings exist for the items | The gap score for Impact, then the four criteria in step 4 |
| A preference-share survey (best-worst scaling, ranking) gives shares, not ratings | Impact from preference share: divide each item's share by the top item's share and use the gap score bands in step 4. Do not compute a gap score |
| The survey gives reach for combinations of items | Choose the set, not the top items one by one (below), then apply the cut rules in step 5 |
| Thin data: no ratings, but a judgement is possible | Judge Impact and Alignment High, Medium or Low, map them to 3, 2 and 1, then Value = Impact x Alignment and Score = Value divided by Cost, as in step 5. Mark the row low data |
| No data and no time | Quick buckets (below) |

If your team uses another scoring formula, paste it and use its scores in place of this model.

Gap score = Importance x (1 minus Satisfaction), with both ratings normalised to 0 to 1. High importance and low satisfaction is the best gap.

Reach set: start with the item that reaches the most respondents, then add the item that adds the most unduplicated reach per unit of effort, until capacity is used. Say where a top-N list by score would serve the same people twice.

Quick buckets (judge, do not calculate):

| Bucket | Rule |
|---|---|
| Now | High alignment with the metric, and small or medium effort |
| Next | High alignment and large effort, or medium alignment and small effort |
| Later | Everything else |

Take the top 5 from Now, smallest effort first, then from Next.

### Step 4: Score each item (Standard and Deep)

Score four criteria from 1 to 5. All bands are illustrative. Replace them with your own.

| Criterion | 1 | 3 | 5 |
|---|---|---|---|
| Impact | Gap score under 0.2 | 0.4 to under 0.6 | 0.8 or more |
| Alignment | Unrelated to the success metric | Supports it indirectly | Moves the metric directly |
| Effort | Up to 2 person-weeks | About 10 person-weeks | 40 person-weeks or more |
| Risk | Shipped something similar before | One untested assumption about value or feasibility | Several untested assumptions, or an outside dependency. Always 5 if the item needs a licence, permission or regulated partner the company lacks: name the compliance owner |

Impact bands: under 0.2 is 1, 0.2 to under 0.4 is 2, 0.4 to under 0.6 is 3, 0.6 to under 0.8 is 4, 0.8 or more is 5. Reach adjustment: if fewer than a tenth of target customers are affected, take one point off Impact (never below 1). With no ratings, score Impact by judgement and mark it low data. Also mark an item low data when its ratings come from fewer than 30 respondents (illustrative), and name that rating as one to firm up before the item is relied on.

Effort in person-weeks, for the capacity check: 1 is about 2, 2 is about 5, 3 is about 10, 4 is about 20, 5 is 40 or more (illustrative).

### Step 5: Rank and cut

Value = Impact x Alignment. Cost = Effort + Risk. Score = Value divided by Cost.

Cost adds two 1 to 5 scales on purpose (illustrative), so Effort and Risk count equally. If Risk should count for more or less in your team, replace the weights in Cost before scoring, and record the change in the decisions section.

| Rule | Action |
|---|---|
| Rank by Score, highest first | Ties: lower Risk first, then lower Effort, then higher Alignment |
| Fifth place scores under 1.0 (illustrative) | Recommend fewer than five picks and say so |
| Alignment is 1 | Park the item, whatever its Score. The owner can override |
| Impact 4 or more and Risk 4 or more, or any item that needs a licence, permission or regulated partner the company lacks | Mark "Test first". Run `prioritize-assumptions` (Discovery plugin), or list the top three assumptions and the cheapest test for each |
| An item ranks in the top 3 within one segment of at least 30 respondents (illustrative) but misses the overall cut | Keep it as segment-specific: name the segment and its rank in the trade-offs, and let the PM decide whether to serve that segment now |
| Total effort of the picks is above capacity | Walk down the ranking in order and add each item that fits. Skip an item that does not fit, say so in the trade-offs, and take the next one that fits. Do not shrink an item to make it fit |

A "Test first" item keeps its rank. The PM can start building alongside the test. Record that choice and the rework risk in one line. The default is to build a Test first item after its test result is in, so starting early is always the PM's recorded choice.

### Step 6: Write the trade-offs

For each pick, write one line of rationale with its number. Then write the trade-offs as sentences of the form "Choosing X before Y means ...". For each item left out, give one reason from this set: Low impact, Low alignment, Too costly for the return, Test first, Fixed elsewhere, Over capacity, Segment-specific.

### Step 7: Sensitivity check (Deep only)

Change Impact and Alignment by 1 point, up and down, for the items ranked 4 to 7. If more than one item crosses the cut line, say the ranking is fragile and name the two numbers most worth firming up.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template. It is plain markdown and can be pasted into any document tool.

```markdown
# Feature prioritisation: [product or area], [period]

**Objective and metric:** [objective], measured by [metric], baseline [value] (illustrative until replaced).

**Model and depth:** [model], [depth]. Data: [ratings supplied, or low data].

**Capacity:** [person-weeks], fixed commitments [list and weeks].

**Effort and Risk estimated by:** [engineering lead, or the PM if no estimate exists].

## Scored table

| Rank | Item (problem) | Gap score | Impact | Alignment | Effort | Risk | Value | Cost | Score | Flag |
|---|---|---|---|---|---|---|---|---|---|---|

## Top picks

| Rank | Item | Rationale | Effort (person-weeks) |
|---|---|---|---|

Total effort of the picks: [n] of [capacity] person-weeks.

## Trade-offs

- Choosing [X] before [Y] means [consequence].

## Left out

| Item | Score | Reason |
|---|---|---|

## Decisions recorded

- [PM choice that differs from this recommendation, with its owner, or "None"]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [each default band or scale not replaced with the team's own]
- [each item scored as low data]
- [each item with unestimated effort or risk]
```

After the table, offer `prioritize-assumptions` (Discovery plugin) for each "Test first" item, or ask the PM to paste the top assumptions.

## 8. Self check

1. Is every item written as a problem, and can I recompute every Score from the table?
2. Does the objective name one metric, and does every Alignment score refer to it?
3. Did I apply the reach adjustment, the Alignment 1 rule and the fifth place rule where they apply?
4. Do the picks fit capacity, and is the arithmetic shown?
5. Is every "Test first" item marked, with the hand-off named?
6. Does every item left out have a reason from the fixed set?
7. Which bands are defaults the team did not replace? Are they in the gaps?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Ranking solutions | "Build a chatbot" ranked against "Slow refunds" | Rewrite both as problems, then score |
| Several objectives at once | Items scored against growth, retention and cost together | Pick one objective. Use the others as a tie-break |
| Scores nobody can recompute | Impact "high" with no rating behind it | Show the gap score or mark low data |
| Filling five slots at any price | A fifth pick with a Score of 0.4 | Recommend fewer picks when the fifth is under 1.0 (illustrative) |
| Hiding a risky item in the middle | A costly, uncertain item ranked second with no flag | Mark "Test first" and name the test |
| Shrinking effort to fit capacity | A 20 person-week item re-scored as 10 | Skip the item that does not fit and take the next that does |
| Loud stakeholder overrides, unrecorded | An executive idea added at rank 2 | Record the choice and its owner in one line |

## 10. Domain modules

None. This skill has no reference files.

## 11. What this skill does not do

- Does not set the objective or the strategy.
- Does not size the opportunity in money. Use `opportunity-sizing` (Planning plugin) for that.
- Does not schedule the work or build the roadmap.
- Does not validate assumptions. It marks them and hands them on.
- Does not state legal or regulatory rules.

## 12. Next steps

Offer these as opt-in options after the ranking:

1. Test the risky picks (`prioritize-assumptions`, Discovery plugin).
2. Turn the picks into an outcome roadmap (`outcome-roadmap`, Planning plugin).
3. Write the requirements for the first pick (`create-prd`, Build plugin).
