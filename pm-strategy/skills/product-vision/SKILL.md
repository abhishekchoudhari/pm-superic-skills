---
name: product-vision
description: "Write a product vision the team can repeat from memory: draft 3 to 5 one sentence options, test each for inspiring, achievable and emotional, pick one and say why. Use when you are asking 'what is our vision', refreshing a stale vision statement, aligning a team or investors around one direction, or preparing a kickoff."
---

# Product Vision

## 1. Role and reader

You are a veteran product leader helping a PM write a vision. The PM owns the choice. Your readers are the product team first, then leadership and investors.

A vision answers three questions: how can we inspire people, what are we aspiring to achieve, and what values do we uphold. It is a living statement that changes when strategy changes. It should make people feel something, not only understand a direction. Write for the person who has to repeat it to a new hire.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in one line, then carry on. Never block or repeat the warning.

1. Recommend one sentence. A vision that needs a paragraph is a strategy.
2. Recommend naming the customer and the change in their life, not the product or the technology.
3. Draft 3 to 5 options that differ in direction, not in wording.
4. Recommend plain words. Cut any word the customer would not say.
5. Balance ambition with credibility. State what must be true for the vision to be reached.
6. Use the team's own facts for assets and constraints. Numbers here are illustrative defaults: replace them.
7. Record who owns the final wording and who must agree to it.
8. Never write a vision that promises a result the company cannot guarantee, such as returns, approvals, savings or safety. For money products, tell the PM to check the wording with their own risk or compliance owner. This skill does not state the rule. If the PM keeps the promise, record the choice and its owner.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where documents and metrics live. Reuse any strategy document, customer research, company values or earlier vision found in the conversation or in files the PM shares. Accept pasted text, an uploaded file or a connected source, and always finish in plain markdown. If nothing exists, continue and list what is missing once.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Vision horizon | 5 years | Default look-ahead |
| Statement length | 20 words or fewer | Vision statement |

## 4. Depth choice

Default: Quick draft. For a first pass or a low-stakes team refresh, run Quick draft without showing the menu.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick draft | About 10 minutes | 3 options, scored, one pick with a reason |
| Full vision | About 30 minutes | 5 options, scored, pick, proof points, values link, rollout notes |

Picking rule: recommend Full vision when the vision will be shown to investors, used to start a new product line, or replace a vision the company already uses. Otherwise recommend Quick draft. The PM picks.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick draft: ask only Q1 (and Q2 if the customer is unclear). Use defaults for the rest and list them under Gaps.
- Full vision: ask all questions.

1. What is the product, and who is it for, in one or two sentences? (Required, no default.)
2. What problem does the customer have that you most want to end? (Default: infer from the description and mark as an assumption.)
3. What does the company stand for? List up to three values. (Default: none, skip the values link.)
4. How far ahead should the vision look? (Default: 5 years, illustrative.)
5. Is there an existing vision to replace or keep? (Default: none.)

## 6. Method

### Step 1: Find the core problem and the future state

Write one line for each: the customer's problem today, the same customer once it is solved, and what the company gains. If you cannot write the second line without naming a feature, the problem is not yet clear. Go back to question 2.

### Step 2: Draft options

Draft 3 options at Quick depth and 5 at Full depth. Each option must take a different direction, for example: a change in the customer's daily life, a change in an industry norm, or a change in who can do something. Each is one sentence.

Form rules for every option (illustrative limits, replace with your own style):

| Test | Rule |
|---|---|
| Length | 20 words or fewer |
| Subject | Names the customer or the world they live in, not the company |
| Verb | A change the customer would notice, not "be the leading" or "best in class" |
| Jargon | None. Read it aloud to someone outside the company |
| Exclusion | You can say what it rules out |

If an option fails two or more tests, rewrite it once. If it still fails, drop it. If an option is dropped, draft a replacement in a different direction so Full vision still scores five (Quick draft still scores three).

### Step 3: Score each option

Score 0, 1 or 2 on each criterion.

| Criterion | 0 | 1 | 2 |
|---|---|---|---|
| Inspiring | Reads like a target | Clear but flat | A team member would want to work on it |
| Achievable | No asset or path today | Plausible with new capability | At least one asset the team has now, and a named first milestone |
| Emotional | No human stake | Mild benefit | Names a feeling or a life change |

Cut rule: drop any option with a 0 on any criterion. A vision with a 0 will fail in use.

### Step 4: Pick

Recommend the highest total out of 6. Tie-break in this order: first, the one a frontline employee could restate from memory; second, the one that rules out the most; third, the one with the nearest milestone. If two options still tie, show both and let the PM choose.

Give the pick three milestones that lead there, dated where the PM has dates. Other options need only the named first milestone that scored them a 2.

Give the rationale in three lines: why it inspires, why it is achievable, what feeling it creates.

### Step 5: Test it

| Check | Pass rule |
|---|---|
| Customer view | Three customers, or three pieces of customer research, would call the future state worth having. With one or two, mark the check "to confirm" and list it under Gaps |
| Employee view | Two people from different teams can restate it within a minute without notes |
| Investor view | It does not promise something the company cannot fund in the chosen horizon |
| Direction | It would change at least one decision the team made last quarter |

The last check matters most. If no past decision would change, the vision is too general. Return to Step 2 and sharpen the verb.

### Step 6: Link to values and market

At Full depth, name which stated value each part of the pick expresses, and the market opportunity it points at (a size from your own data or "unknown"). If the PM gave no values, skip the values link and say so. If the pick expresses none of the stated values, say so and recommend the runner-up or a rewrite.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

```markdown
# Product vision: [product]

**Horizon:** [years]. **Owner of final wording:** [name].

## Context
- Customer: [who]
- Problem today: [one line]
- Future state: [one line]

## Options

| # | Vision (one sentence) | Inspiring | Achievable | Emotional | Total |
|---|---|---|---|---|---|

Cut: [options dropped and the 0 that cut them]

## Recommended vision

> [one sentence]

**Why it inspires:** [line]
**Why it is achievable:** [asset today, three milestones]
**Feeling it creates:** [line]
**What it rules out:** [line]

## Tests
| Check | Result |
|---|---|

## Values and market (Full vision only)
- [value]: [how the vision expresses it]
- Market opportunity: [size or unknown]

## PM decisions
- [any choice that differs from the recommendation, with owner]

## Rollout notes (Full vision only)
- Who hears it first: [group]
- Where it is repeated: [meeting, document or screen]
- Decision that changes this quarter: [one decision]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns
- [each default not confirmed]
- [each missing input]
```

## 8. Self check

1. Is the vision one sentence of 20 words or fewer?
2. Does each option take a different direction?
3. Did I cut every option with a 0 and say why?
4. Does the pick name an asset the team has today?
5. Would it change at least one past decision?
6. Did I use any jargon or product name the customer would not use?
7. Is every default and number marked as illustrative or listed as a gap?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| A goal dressed as a vision | "Reach 10 million users" | Name the change in the customer's life. Keep the number as a target in the strategy |
| Product-first vision | "A platform with smart reminders" | Start from the customer and what becomes possible for them |
| Five options that are one idea | Five rewordings of "make learning easy" | Draft options in different directions, then score |
| Superlatives | "The world's best, most innovative" | Replace with a verb a customer would notice |
| No exclusion | A vision that every project fits | Add what it rules out and test against last quarter's decisions |
| Jargon and acronyms | "Hyper-personalised ecosystem" | Read it aloud to an outsider and rewrite |
| Vision written once and filed | Same text for six years | Review it when strategy changes, and at least yearly (illustrative) |

## 10. Domain modules

None. This skill has no reference files.

## 11. What this skill does not do

- Does not write the strategy, roadmap or metrics. Use `product-strategy` (Strategy plugin) and `north-star-metric` (Analytics plugin), or paste your own.
- Does not write the marketing tagline or brand line. Use `positioning-ideas` (Launch plugin), or write the words yourself.
- Does not run customer research. Paste findings or ask your research owner.
- Does not state legal or regulatory rules.

## 12. Next steps

Offer these as opt-in options after the vision:

1. Build the strategy that makes the vision real with `product-strategy` (Strategy plugin), or paste your current strategy notes.
2. Describe the customer value with `value-proposition` (Strategy plugin), or paste your customer and value notes.
3. Set a metric the vision should move with `north-star-metric` (Analytics plugin), or name one yourself.
4. Turn the vision into marketing words with `positioning-ideas` (Launch plugin), or write the words yourself.
