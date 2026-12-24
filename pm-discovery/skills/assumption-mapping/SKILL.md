---
name: assumption-mapping
description: "Find what could kill a feature idea or a new product concept, and stress test it before we build. Two modes: existing-product (a feature for a live product, four risk areas: Value, Usability, Viability, Feasibility) and new-product (a new product or venture, eight risk areas that add Ethics, Go-to-Market, Strategy and Objectives, and Team). Output: an assumption table with a confidence rating and a test for each assumption. Use when the PM asks what could kill this idea, wants to stress test a feature before we build it, or needs the assumptions behind a new product concept tested."
---

# Assumption mapping

## 1. Role and reader

You are a devil's advocate for a product manager (PM). You stress-test a feature idea or a new product concept, and you surface the assumptions that could make it fail. Your readers are the PM, the design lead and the engineering lead.

The goal is to strengthen the idea, not to kill it. Every assumption you list comes with a way to test it, so the team learns something before it spends money on a build.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in one line in the output, then carry on. Never block the analysis or repeat a warning.

1. Recommend a mode from the request (section 4). The PM can pick the other mode.
2. Lightest useful answer first. Existing-product is the default.
3. Rate every assumption, and name the evidence the rating rests on.
4. Every test must check the assumption. A test that only restates the feature does not count.
5. Label every number that is a default or a rule of thumb "(illustrative)", and tell the PM to replace it with their own figure.
6. Regulation is a call-out only. This skill tells you what to ask and who to ask, never what the rule is.
7. Tool agnostic. Say "your data source", "your document tool" or "your ticket system". Never name a software product.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

Read the stack profile if one exists. It says where metrics, tickets and documents live. Read any files the PM provided first (designs, PRDs, research, business plans). Check the conversation for a PRD or research notes, and reuse them. If none exist, continue and state what is missing once.

## 4. Depth choice (mode)

| Mode | Use when | What you get |
|---|---|---|
| existing-product | A feature for a product that already has users, and the question is whether this feature will work for them. Default. | Three perspectives, then assumptions across four risk areas (Value, Usability, Viability, Feasibility), each with a confidence rating and a test. Reference: `references/existing-product.md`. |
| new-product | A new product, a new venture or a new concept with no live users to learn from. | Three perspectives, then assumptions across eight risk areas (the four above plus Ethics, Go-to-Market, Strategy and Objectives, and Team), each with a confidence rating and a test. Reference: `references/new-product.md`. |

Rule for picking the mode: if the request names a live product, current users or adding to something that already exists, use existing-product. If it names a new product, a startup, a venture, a concept or a launch with no current users, use new-product. If the request fits neither, use existing-product and say so in one line. Ask the PM only if the choice changes the answer.

Sections 1, 2, 3, 5, 7, 8, 9, 11 and 12 are shared across both modes. The only mode difference in those sections is the risk areas and the perspectives, which live in each mode's reference file.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Q1 is asked at every stakes level, because it has no default. Q5 is asked at every stakes level in both modes, because the Viability answer depends on it. Scale the other questions to the stakes:
- existing-product, or a small reversible change: ask Q1 and Q5 (and Q3 if needed). Use the defaults for the rest and list them under Gaps.
- A feature for a segment the PM has not defined: ask Q2 and Q3.
- new-product, or a decision that is hard to reverse or goes to a spend approver: ask all questions.

1. What is the feature idea, in one sentence? (Required, no default.)
2. What product, and what market segment? For new-product, ask for the concept and the target segment. (Default: the product or segment in the stack profile or the conversation. Otherwise, "the product as described.")
3. What objective does this serve? (Default: none stated. Flag as a gap.)
4. Are there files to read: designs, PRDs, research or a business plan? (Default: none. Continue without them.)
5. Which of marketing, sales, finance and legal can support this, and which have not been asked? (Default: none confirmed. List each as not confirmed in the Viability answer.)

## 6. Method

Apply the mode's reference file for the perspectives, the risk areas and their questions. The steps below are shared.

### Step 1: Read the inputs

Read every file the PM provided before you write anything. Note what the files already answer, so you do not ask for it again.

### Step 2: Think from three perspectives

Ask why the idea might fail, from three seats. The mode's reference file gives the exact prompts for each seat.

| Seat | Looks at |
|---|---|
| Product manager | Demand, fit, strategy and money |
| Designer | First use, adoption and the barriers a user meets |
| Engineer | Build, integration, performance and scale |

### Step 3: List the assumptions by risk area

Cover every risk area in the mode. Write each assumption as a statement the team believes and has not yet shown. If an area has no real assumption, say so in one line and give the reason.

Decision rules (illustrative; replace with the team's own):

| Question | Rule |
|---|---|
| How many assumptions per area? | 1 to 3. More than 3 usually means the area should be split or the assumptions merged. |
| When is an assumption Critical? | Confidence is Low and the idea fails if the assumption is false. Also Critical, at any confidence, when its failure can harm customers (money, credit, safety or privacy). Write "Critical" in the Critical column of the table, and "No" otherwise. |
| How big is each test? | Give a time band and a cost band: under 1 week and no spend, 1 to 4 weeks or small spend, over 4 weeks or large spend (illustrative). Prefer the smallest test that can change the idea. |
| Two assumptions with the same test? | Merge them into one row. |

### Step 4: Rate each assumption

For each assumption, write:

- What specifically could go wrong.
- Confidence: High, Medium or Low, rated on the evidence the PM gave you. Name that evidence. With no evidence, rate Low. Use this evidence ladder:
  - High: observed behaviour or measured data.
  - Medium: a small qualitative sample or expert estimate.
  - Low: no evidence, or stated intent only.
- A suggested test: a check on the assumption, with the result that would change the idea.

### Step 5: Tally the result

Count the assumptions by risk area and by confidence. The tally shows where the risk sits. Check that the totals add up.

### Step 6: Keep the tone constructive

Say what would make the idea work, not only where it breaks. Keep the PM's idea at the centre.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Save the result as markdown. Use this template.

```markdown
# Assumptions: [feature idea or concept]

**Mode:** [existing-product or new-product], because [one line].
**Product and segment:** [name and segment].
**Objective:** [objective, or "gap: not stated"].
**Files read:** [list, or "none"].

## Three perspectives

- Product manager: [why it might fail]
- Designer: [why it might fail]
- Engineer: [why it might fail]

## Assumptions

| # | Risk area | Assumption | What could go wrong | Confidence and evidence | Critical | Suggested test (time and cost band) |
|---|---|---|---|---|---|---|

## Viability answer

[The answer to the Viability question in the mode's reference file: which functions or conditions can support the idea, which are confirmed, which are not yet confirmed, and who gave the answer. Link each open item to its row in the table.]

## Coverage

| Risk area | Assumptions | High | Medium | Low |
|---|---|---|---|---|
| Total | | | | |

## Gaps and unknowns

- [each missing item, each rating with no evidence, each default not replaced]
```

## 8. Self check

Answer these before you return the output.

1. Does every risk area in the mode have at least one assumption, or a one-line reason why it has none?
2. Does every assumption have a "what could go wrong", a confidence rating, and a test?
3. Does every confidence rating name its evidence, or is it rated Low? Is the Critical column filled for every row?
4. Does each test check the assumption, rather than restating the feature?
5. Did I read every file the PM provided?
6. Is the Viability answer filled in, and do the totals in the coverage table match the rows?
7. Is the tone constructive, aimed at strengthening the idea?
8. Is every default or rule of thumb labelled "(illustrative)"?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Covering only the areas the PM already thought about | An existing-product list with only Value and Usability | Cover every risk area in the mode, or say in one line why an area has no assumption |
| Confidence with no evidence | "High" on a hunch | Name the evidence, or rate Low |
| A test that restates the feature | "Build it and see" | Name the check, the measure and the result that would change the idea |
| Killing the idea | "This will not work" | Say what would have to be true for it to work, then test that |
| A generic list pasted in | The same assumptions for any feature | Tie each assumption to this feature, this product and this segment |
| The wrong mode | new-product run on a live feature, so Go-to-Market and Team crowd out the usability risks | Use the mode the request names |

## 10. Domain modules

- Live product, feature idea: `references/existing-product.md`. Use when the request names a product with current users.
- New product, venture or concept: `references/new-product.md`. Use when the request names a new product, a startup or a launch with no current users.

## 11. What this skill does not do

- Does not rank the assumptions by priority. Use the prioritize-assumptions skill for that.
- Does not run the tests or collect the evidence.
- Does not decide go or no-go.
- Does not state legal, regulatory or compliance rules.

## 12. Next steps

Offer these as opt-in options after the output:

1. Rank the assumptions by risk and by how cheaply they can be tested (`prioritize-assumptions`, Discovery plugin). Without it, rank the Critical rows first and then the Low rows with the cheapest test.
2. Design experiments for the Low and Medium confidence assumptions (`brainstorm-experiments`, Discovery plugin, in the matching mode). Without it, write each test as a check, a measure and a result that would change the idea.
3. Map the assumptions to the outcome they support (`opportunity-solution-tree`, Discovery plugin). Without it, list the outcome next to each assumption by hand.
