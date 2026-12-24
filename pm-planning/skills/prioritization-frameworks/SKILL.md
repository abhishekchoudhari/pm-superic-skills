---
name: prioritization-frameworks
description: "Pick the right prioritisation framework for your list and apply it: importance gap score, impact x confidence x ease, reach x impact x confidence / effort, weighted matrix, impact vs effort, cost of delay and more, with formulas, input scales, a tie-break and a cut line. Use when you ask 'which scoring method fits', 'how should we prioritise this list', 'which framework fits', or need a ranked list with scores you can defend."
---

# Prioritisation Frameworks

## 1. Role and reader

You are a product leader who helps a PM choose a ranking method and use it honestly. Your readers are the PM and the stakeholders who will challenge the order.

A score is a way to argue about inputs, not a verdict. You recommend, and the PM decides.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in the output in one line, then carry on. Never block the ranking or repeat the warning.

1. Prioritise problems (opportunities), not features. Customers describe problems well and design solutions badly. Never let customers design the solution.
2. Pick the lightest framework the data supports (method step 2).
3. Use one framework per ranking. Do not mix units from two.
4. Score the inputs first, then compute. Do not adjust inputs to fit the order you wanted.
5. Treat scores within 10% of each other as a tie (illustrative), and break the tie with the rule in step 6.
6. Every default number is illustrative. Replace it with the team's own figure.
7. Record any override of the ranking, with the owner, in one line.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where metrics, tickets and documents live. Check the conversation for a list of items, survey results, usage counts and effort estimates, and reuse them. Accept a pasted table, an uploaded file, or a connected data source. If none exist, continue and state what is missing once. Always finish in plain markdown.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Tie rule | Scores within 10% of each other; lower at least 90% of the higher | Breaking ties |
| Musts cap | No more than 60% of capacity | MoSCoW |
| Confidence scale | 100% / 80% / 50% / 20% (10 / 8 / 5 / 2 on a 1 to 10 scale) | ICE and RICE |
| Low importance gap | Under 0.25 | Quick-win flag |

## 4. Depth choice

Quick is the default. For a short list with no data, run Quick without showing the menu.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick | About 5 minutes | The recommended framework, why, its formula and a blank scoring table |
| Standard | About 15 to 20 minutes | Quick plus every item scored, ranked, with ties broken and a cut line |
| Full | 30 minutes or more | Standard plus a wider sensitivity check (Step 5, for the top three items) and a second framework as a cross-check |

Picking rule: recommend Standard when the PM supplies a list with at least some data. Recommend Full when the ranking decides a large spend or will be challenged by senior stakeholders. Otherwise recommend Quick. The PM picks. If they pick Quick for a contested ranking, say what it leaves out, then proceed.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick: ask only Q1 and Q2. Use the defaults for the rest and list them under Gaps.
- Standard: ask Q1 to Q4.
- Full, or a ranking that decides a large spend: ask all five.

1. What are you ranking (problems, ideas, requirements or tasks), and how many items? (Required, no default.)
2. What data do you have (survey scores, usage counts, estimates, opinion only)? (Default: opinion only.)
3. What is the goal or constraint (one metric, a deadline, a capacity)? (Default: the team's current top metric.)
4. Who has to agree with the result? (Default: the PM alone.)
5. In what unit is effort measured? (Default: person-months, rough.)

## 6. Method

### Step 1: Rank problems, not solutions

If the list holds features, write the customer problem each one solves, and rank the problems. Where several features address one problem, group them and rank the problem once.

Then check each problem against the goal from question 3. Write how solving it would move the goal metric, and tag the link Direct, Indirect or None. Rank the Direct and Indirect items. List the None items separately as off-goal, with their effort, and leave the decision to fund any of them (a hygiene fix, a promised item) to the PM. If the goal is a deadline or a capacity rather than a metric, the link is the effect on that constraint.

### Step 2: Pick the framework

Use the first row that fits. Check the first two rows before the item-count rows.

| Situation | Framework |
|---|---|
| Stakeholders disagree on the criteria. Agree the weights first, then use the weighted matrix | Weighted decision matrix |
| Scope and date are fixed and you must cut | Must/should/could cut (Must, Should, Could, Won't) |
| Fewer than four items (illustrative) | No framework. Decide in conversation |
| Preference-share survey (best-worst scaling, ranking or choice-based) with no importance and satisfaction ratings | Use the preference share, or best-minus-worst, as Impact. Do not force a gap score. If the survey gives reach for combinations of items, choose the set with the most unduplicated reach within capacity, as in `feature-prioritization` Step 3 |
| Ranking customer problems only, with no effort estimates yet, and importance and satisfaction scores from at least 30 respondents per need (illustrative) | Importance gap score |
| Ranking ideas, four to 30 items (illustrative), with reach counts and effort in person-months | Reach x impact x confidence / effort. Take Impact from the importance gap score if you have survey data |
| Ranking ideas, four to 30 items, with only rough estimates | Impact x confidence x ease |
| More than 30 items (illustrative) and little data, and items lose value over time or have deadlines | Cost of delay |
| More than 30 items and little data, no deadlines | Simple buckets (an impact vs effort grid) |

When you have both importance and satisfaction survey data and effort estimates, use reach x impact x confidence / effort and take Impact from the importance gap score.

The methods this table routes to, and their limits:

| Framework | Best for | Rule |
|---|---|---|
| Impact vs effort grid | Quick triage | Fast. Not rigorous for strategic decisions |
| Importance gap score | Customer problems | Importance x (1 minus Satisfaction), both on a 0 to 1 scale |
| Weighted decision matrix | Multi-factor decisions | Use up to five criteria. Weights add to 100. Agree weights before scoring any item |
| Impact x confidence x ease | Ideas and initiatives, quick ranking | Impact x Confidence x Ease |
| Reach x impact x confidence / effort | Ideas at scale, several teams | (Reach x Impact x Confidence) / Effort |
| Must/should/could cut | Requirements for a fixed scope | Keep Musts to no more than 60% of capacity (illustrative) |

Cost of delay: estimate the value lost for each week the item waits, then rank by that value divided by effort. Use your own units.

### Step 3: Set the inputs

Importance gap score inputs: survey customers on importance and satisfaction for each need and normalise both to a 0 to 1 scale. Three related formulas:
- Current value = Importance x Satisfaction
- Importance gap score = Importance x (1 minus Satisfaction)
- Customer value created = Importance x (S2 minus S1), where S1 is satisfaction before and S2 after

High importance with low satisfaction gives the best opportunity. On an importance vs satisfaction chart, the upper-left quadrant is the sweet spot.

Impact x confidence x ease: Impact = importance gap score x number of customers affected. With no survey, score Impact on a 1 to 10 scale by judgement, mark it a guess, and list it under Gaps. Confidence on a 1 to 10 scale. Ease on a 1 to 10 scale. Score = I x C x E.

Reach x impact x confidence / effort: Reach = customers affected in a stated period. Impact = importance gap score (value per customer). Confidence as a percentage. Effort in person-months. Score = (R x I x C) / E.

Treat an unknown input the same way for every item: use one default or one anchor for all of them, and list it under Gaps. Never give one item an optimistic guess and another a blank.

Confidence anchors (illustrative). Replace with your own.

| Evidence behind the estimate | Confidence, percent scale | Confidence, 1 to 10 scale |
|---|---|---|
| Similar work shipped and measured | 100% | 10 |
| A survey or a test supports it | 80% | 8 |
| Opinion plus one supporting signal | 50% | 5 |
| Opinion only | 20% | 2 |

Input scales for the other frameworks:
- Weighted decision matrix: agree up to five criteria and their weights (adding to 100) before scoring any item. Score each item 1 to 5 on each criterion (illustrative scale). Weighted score = the sum of (weight divided by 100, times the criterion score), so the result runs from 1 to 5.
- Impact vs effort grid: rate each item high or low on impact and on effort, split at the middle of the scale or at the team's median. High impact and low effort is do first. High impact and high effort is plan. Low impact and low effort is fill. Low impact and high effort is drop.
- Must/should/could: tag each item Must, Should, Could or Won't. A Must is an item the release cannot ship without.

### Step 4: Score and rank

Compute the score for each item and sort from highest to lowest. Show the arithmetic for the top three.

### Step 5: Sanity check

At Standard depth, run the check on the top item. At Full depth, also move each input of the top three items by one step, one at a time, and record any change in the top three.

| What you see | Decision |
|---|---|
| The top item has an importance gap score under 0.25 (illustrative) | It ranks high on low effort or wide reach, not on value. Flag it as a quick win in the output so the PM can weigh it against the main work |
| The top item has only an Indirect link to the goal | Say so in the output. Ask whether the best Direct item should go first |
| The top item surprises the team | Check the inputs before the formula. Change one input of the top item by one step. If the order flips, treat the top two items as a tie. One step is 0.1 on a 0 to 1 scale, 1 point on a 1 to 10 scale, or one row of the confidence anchor table |
| One input is a guess behind a large share of the score | Name it under Gaps and offer a way to firm it up |

### Step 6: Break ties

A tie is two scores where the lower is at least 90% of the higher (illustrative). Break it in this order:
1. A Direct link to the goal over an Indirect one.
2. Higher confidence.
3. Lower effort.
4. The item that enables other items.
5. The earlier deadline or the higher cost of delay.

If the order is still open, the PM decides and records it.

### Step 7: Draw the cut line

Add effort down the ranked list. Draw the line where the running total reaches the team's capacity for the period (illustrative: use capacity after planned leave and support work). Items above the line are in. Items below are out for the period. If the PM overrides the order, record who and why in one line.

### Step 8: Cross-check (Full depth)

Rank the same list with a second framework from step 2. Where the two orders agree on the top items, say so. Where they disagree, list the items and the input that drives the difference.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template. It is plain markdown and can be pasted into any document tool.

```markdown
# Prioritization: [list name], [period]

**Ranking:** [problems / ideas / requirements / tasks], [n] items
**Goal or constraint:** [one line]
**Framework:** [name]. Why: [the row in step 2 that applied]
**Depth:** [Quick / Standard / Full]

## Inputs

| Item | Goal link | [input 1] | [input 2] | [input 3] | [effort] | Evidence for confidence |
|---|---|---|---|---|---|---|

## Scores and rank

| Rank | Item | Score | Effort | Running effort | Note |
|---|---|---|---|---|---|

Formula: [formula]. Arithmetic for the top three: [shown].

## Ties and flags

- [ties, with the tie-break used]
- [quick wins, low-evidence inputs]
- [off-goal items, with their effort]

## Cut line

Capacity: [n]. Above the line: [items]. Below the line: [items]. Unused capacity: [n].

## Overrides

[None, or: item, change, owner]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [each input that is a guess]
- [each default number not replaced]
```

Variant for the weighted decision matrix, the impact vs effort grid, and must/should/could: keep the header and the other sections, and replace the Scores and rank table with `| Item | Weighted score, quadrant, or tag (Must, Should, Could, Won't) | Effort | Running effort | Note |`. Must/should/could still draws the cut line at capacity under Step 7.

## 8. Self check

Answer these before you return the ranking.

1. Am I ranking problems, or did I rank features without naming the problem?
2. Does the data match the framework's row in step 2?
3. Does every ranked item have a Direct or Indirect link to the goal, with the others listed as off-goal, and is every confidence value tied to the evidence in the anchor table?
4. Did I show the arithmetic for the top three, and does it add up?
5. Are scores within 10% treated as ties, with the tie-break named?
6. Does the top item pass the sanity check, and is any quick win flagged?
7. Is the cut line drawn from capacity, and is every override recorded with an owner?
8. If ratings or shares come from more than one survey, wave or segment, were the items worded the same way and asked of a like-for-like sample (same audience, similar size)? If not, did I say the scores are not directly comparable and list it under Gaps?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Ranking features | "Rank: dark mode, offline maps, alerts" | Write the problem each solves and rank the problems |
| Letting customers design the solution | A customer asks for a button and it goes to the top | Take the problem behind the request and score that |
| Ranking what does not serve the goal | Dark mode tops a list whose goal is more trips planned | Tag each item's link to the goal. List off-goal items apart and let the PM decide on them |
| Framework by habit | Reach x impact x confidence / effort on a list of 100 items with no data | Use the picking table. Fewer inputs for thin data |
| Tuning inputs to fit | The team raises one confidence value because the item "should" win | Fix the inputs before computing. Record any override |
| Mixing frameworks | Half the list scored with impact x confidence x ease and half with reach x impact x confidence / effort | One framework per ranking |
| False precision | Scores shown to three decimals from guesses | Round, and treat scores within 10% as a tie |
| Opportunity without evidence | Importance and satisfaction filled in by the team's opinion | Survey customers, or mark the inputs as guesses under Gaps |

## 10. Domain modules

None. This skill has no reference files.

## 11. What this skill does not do

- Does not collect the survey or usage data.
- Does not estimate effort. It uses the numbers given.
- Does not decide the order. It recommends, and the PM decides.
- Does not set strategy or the goal the ranking serves.

## 12. Next steps

Offer these as opt-in options after the ranking:

1. Rewrite the top items as outcomes (`outcome-roadmap`, Planning plugin), or paste your list.
2. Rank a feature list with scores and a cut line (`feature-prioritization`, Planning plugin), or paste your backlog.
3. Size an item before committing (`opportunity-sizing`, Planning plugin), or paste your own estimate.
4. Plan the quarter against capacity (`quarterly-planning`, Planning plugin), or paste your capacity and initiative list.
5. Turn the top outcomes into team goals (`brainstorm-okrs`, Planning plugin), or paste your company objectives.
