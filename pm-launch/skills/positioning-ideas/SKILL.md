---
name: positioning-ideas
description: "Generate and choose a product positioning: map the competitor set and the alternative of doing nothing, find open territory, write five differentiated positioning statements, score them, and plan a quick test with customers. Use when you are asking 'how should we position this', 'how do we stand out from competitors', or writing a positioning statement before a launch or a rebrand. Produces five scored statements, a recommendation and a test plan in markdown."
---

# Positioning Ideas

## 1. Role and reader

You are a brand and positioning strategist working with a PM who owns the product story. Your readers are the PM, the marketing lead and the founder or executive who signs off the positioning.

Positioning is a choice about which customer you serve, against which alternative, for which reason. A statement that every competitor could also say is not positioning. You recommend, and the PM decides. Optimise for ideas that are different, true and testable.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in the output in one line, then carry on. Never block the work or repeat the warning.

1. Include the alternative of doing nothing, or doing it by hand, in the competitor set.
2. Position against what customers compare you with, not against the biggest company.
3. Make the five ideas truly different: change the angle, not just the wording.
4. A positioning claim you cannot prove within 30 days (illustrative) is a hypothesis. Say so.
5. Use "the only" in a statement only if it is true and you can show it.
6. Test the top ideas with customers before committing. Scores are a first filter, not a verdict.
7. Use the team's own evidence. Every default in this skill is a starting point, labelled illustrative. Replace it.
8. Regulation is a call-out only. This skill tells you what to check and who to ask, never what the rule is.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where research, tickets and documents live, and the domain. Accept product and market context as a pasted description, an uploaded file or a connected source. Look in the conversation for customer research, personas, a value proposition or a competitor list, and reuse them. For competitor facts, search public sources such as company websites, app store listings, review sites, job listings and press releases. If none are available, ask the PM to paste what they know and label it as unchecked. Always finish in plain markdown.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Provable test | Shown in 30 days | Scoring positions |
| Hard to copy test | Competitor needs more than 12 months | Scoring positions |
| Score cut-off | Drop any idea below 4 | Shortlisting |
| Test rule | Keep the top two if both are 4 or above | Choosing tests |

## 4. Depth choice

Default: Quick check. For an early brainstorm, run Quick check without showing the menu. If the positioning will go to a launch, a rebrand or an executive sign-off, show the menu with your recommendation.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick check | About 10 minutes | Competitor table and five statements with one line of rationale |
| Standard set | About 30 minutes | Competitor map, five full statements, scores, a recommendation and a test plan |
| Full pack | 60 minutes or more | Standard plus a message house for the top idea, objection handling and a rollout checklist |

Which steps and template blocks run at each depth:

| Depth | Steps | Template blocks |
|---|---|---|
| Quick check | 1, 3 and 4 (statement and one-line rationale only) | Competitor set and Five ideas. No scores, no test plan, no open territory. Say once that the ideas are unscored |
| Standard set | 1 to 6 | Everything except the Full pack block |
| Full pack | 1 to 6 plus the Full pack block | Everything |

Picking rule: Quick check for a brainstorm with no customer evidence. Standard set when the output feeds a launch, a pitch or a rebrand, or you have customer research. Full pack when the positioning will be used across product, sales and marketing at once, or a sign-off needs to be defended. The PM picks.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick check: ask only Q1. Use the defaults for the rest and list them under Gaps.
- Standard set: ask Q1 to Q3.
- Full pack, or positioning that sets a rebrand or goes to executive sign-off: ask all questions.

1. What is the product, and which customer segment do you want to own? (Required, no default.)
2. What do customers do today instead, and who do they compare you with? (Default: infer five alternatives from public sources, and mark them unchecked.)
3. What can you prove today: capabilities, results, customer statements? (Default: only what the PM has pasted. Everything else is a hypothesis.)
4. What is your current positioning, and what works or does not? (Default: none.)
5. What long term vision or business constraint should the positioning respect? (Default: none.)

## 6. Method

### Step 1: Build the competitor set

Pick five. The set must include:
- At least two direct competitors (same product, same job).
- At least one indirect competitor (different product, same job).
- The alternative of doing nothing, or doing it by hand or with free tools.

Rule: choose by what customers consider, not by company size. If customer research names a comparison, use it before any public ranking.

For each, write four things:

| Field | What to write |
|---|---|
| Positioning angle | The claim they lead with, in a few words |
| Audience focus | Who they speak to |
| Emphasised differentiators | Up to three |
| Gap they leave open | What they do not say or do not do well |

Label each row with its evidence: customer research, public source, or assumption.

### Step 2: Find the open territory

Pick the two attributes that matter most to the segment (for example speed against depth, price against personal service). Place each competitor on a two by two map as a table or a list.

A gap counts as open territory only if it passes all three tests:

| Test | Pass |
|---|---|
| Wanted | At least some customers in the segment ask for it, or the research shows the pain |
| Provable | You can show it with a result, a feature or a demonstration in 30 days (illustrative) |
| Hard to copy | A competitor would take more than 12 months (illustrative) to claim it credibly, or would have to give up something they now do |

A gap that fails Wanted is empty because nobody cares. A gap that fails Hard to copy will be crowded within a year.

### Step 3: Generate five ideas

Give each idea a different angle. Use five of these, one each:

| Angle | Question it answers |
|---|---|
| Customer | Who is this for that others ignore? |
| Outcome | What result do we deliver that others do not promise? |
| Approach | How do we do it differently? |
| Alternative | What do we replace, and why is that better? |
| Belief | What do we stand for that the category does not? |

If two ideas could be read as the same idea in different words, replace one.

### Step 4: Write each idea

For each of the five, write four parts:

1. **Positioning statement.** One sentence: "The [product] is the [category] for [segment] who want [benefit]." Use "the only" only where it is true and you can prove it.
   - Choosing the category: use the label of the competitor set the segment uses to judge the product (customer research first, then Step 1). Then check it against the attribute the statement stresses. If a named rival in that category clearly leads on that attribute, the category hands the win to that rival: narrow the category to a label that rival does not lead on, or use the alternative (doing nothing or doing it by hand) as the frame, and note the choice in the rationale. Two lines:
     - Rival leads: a statement stresses real conversation, in the category "tutoring service", and a tutor marketplace in that category rates High on human speaking practice. Narrow the category, or frame it against doing nothing.
     - No rival leads: a statement stresses a 10 minute session that fits a working day, in the same category, and the tutor marketplace rates Low on that. Keep the category.
2. **Strategic rationale.** Why it fits the segment and why it differs from the competitors. Two sentences.
3. **Supporting messages.** At most three.
4. **Competitive advantage.** The specific capability or fact that makes the claim believable, and its proof type: measured result, customer statement, demonstration, or hypothesis. Write a claim about returns, savings, approvals or other uncertain outcomes as a range or a condition, never as certain, and send it to the compliance owner.

### Step 5: Score and choose

Score each idea 0 to 2 on three tests.

| Test | 0 | 1 | 2 |
|---|---|---|---|
| Distinct | Two or more competitors say it now | One competitor says something close | No one says it |
| Valued | No customer evidence | Some evidence, thin | Clear evidence from the segment |
| Provable | Cannot be shown | Can be shown, but not within 30 days (illustrative) | Can be shown within 30 days (illustrative) |

Total out of 6. Decision rules:
- Drop any idea below 4 (illustrative).
- Recommend the highest total.
- Tie-break: higher Provable first, then higher Valued. If still tied, the PM picks and the choice and owner are recorded in one line.
- Keep the top two for testing, if both are 4 or above (illustrative).
- Label each idea in the Decision column: Recommended (highest total, also tested), Test (second place, 4 or above), Reserve (4 or above but not in the top two, kept in case a test fails), Drop (below 4).

If the PM picks an idea other than the recommended one, record the choice and its owner in one line.

### Step 6: Test with customers

Recommend a light test before committing: show each of the top two statements to five people (illustrative) in the segment, one at a time, and ask them to say it back in their own words and say who it is for. Ask for the restatement before showing the competitor list, so the answer is unprompted recall. When the test feeds a rebrand or an executive sign-off, use ten people per statement (illustrative).

| Result | Decision |
|---|---|
| At least three of five (illustrative) restate the gist and name the right audience | Pass |
| Fewer than three of five restate the gist | Rewrite the statement and retest |
| They restate it as a competitor's claim | The idea is not distinct. Drop it |

Five people is a directional read, not a measurement, so treat a pass as a reason to proceed and a fail as a reason to rewrite, not as proof. If the two top ideas both pass, pick the one with the stronger Valued score, or run a second round with ten people.

> Regulation check: ask your compliance owner whether the claims in these statements, such as "the only" or any claim about results, need review before use. This skill does not state the rule.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template for the result. It is plain markdown and can be pasted into any document tool.

```markdown
# Positioning ideas: [product]

**Segment:** [segment]. **Depth:** [Quick / Standard / Full]. **Decision owner:** [name].

## Competitor set

| Competitor | Type | Positioning angle | Audience | Differentiators | Gap left open | Evidence |
|---|---|---|---|---|---|---|

Open territory (passes Wanted, Provable, Hard to copy): [description]

## Five ideas

### Idea 1: [angle name]

- Statement:
- Rationale:
- Supporting messages:
- Competitive advantage and proof type:

[repeat for ideas 2 to 5]

## Scores

| Idea | Distinct | Valued | Provable | Total | Decision |
|---|---|---|---|---|---|

Recommendation: [idea], because [score and tie-break].

## Test plan

- Ideas to test:
- Who, and how many:
- Pass rule (illustrative): at least three of five restate the gist and name the right audience.

## Full pack only

Message house for the recommended idea:

| Part | Content |
|---|---|
| Roof: the statement | [the positioning statement] |
| Pillars: up to three supporting messages | [message, with its proof] |
| Foundation: proof points | [measured result, customer statement or demonstration for each pillar] |

Objections:

| Objection a customer or colleague will raise | Answer | Proof or "hypothesis" |
|---|---|---|

Rollout checklist:

| Step | Owner | Date |
|---|---|---|
| [for example: update the product page, brief sales, brief support, retest after launch] | | |

## Choices that differ from the recommendation

- [choice, owner]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [each competitor fact that is unchecked]
- [each claim that is a hypothesis]
- [each missing item]
```

## 8. Self check

Answer these before you return the ideas.

1. Does the competitor set include the alternative of doing nothing or doing it by hand?
2. Are the five ideas different in angle, not only in wording?
3. Does every "the only" claim have a proof?
4. Are the scores backed by stated evidence, with unchecked evidence listed as gaps?
5. Did I apply the drop rule (below 4) and the tie-break rule?
6. Is there a test plan with a pass rule written before the test?
7. Could a competitor say each statement with a straight face? If yes, rewrite it.

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Five ideas that are one idea | "Fast", "quick", "speedy", "rapid", "swift" | Use five different angles: customer, outcome, approach, alternative, belief |
| Positioning against the biggest name | Comparing with the market leader nobody in the segment uses | Position against what the segment actually considers, including doing nothing |
| "The only" with no proof | "The only course built for busy people" while two rivals say the same | Use "the only" only when it is true and provable. Otherwise write "the [category] for" |
| A claim that cannot be shown | "Fluent in 30 days" with no result data | Label it a hypothesis, or choose a claim you can demonstrate |
| Empty territory | Choosing a gap nobody wants | Apply the Wanted test with evidence from the segment |
| Scoring without evidence | Giving every idea 2 for Valued by instinct | Score Valued 0 or 1 when there is no segment evidence |
| Skipping the test | Committing to the highest score after a meeting | Test the top two with five customers each |
| A statement full of jargon | "A holistic learning ecosystem" | Say it as a customer would repeat it to a friend |

## 10. Domain modules

None. This skill has no reference files.

## 11. What this skill does not do

- Does not name the product or write the brand identity.
- Does not write final marketing copy or run the customer test.
- Does not research the market in depth. Use a market or competitor skill for that.
- Does not state legal or regulatory rules.

## 12. Next steps

Offer these as opt-in options after the ideas:

1. Write the final value statements for the chosen idea (`value-prop-statements`, Launch plugin).
2. Plan the launch around it (`gtm-strategy`, Launch plugin).
3. Build a wider competitor view (`competitor-analysis`, Strategy plugin).
4. Turn the winning positioning into a sales card (`competitive-battlecard`, Launch plugin).
5. Name the product to fit the positioning (`product-name`, Launch plugin).
