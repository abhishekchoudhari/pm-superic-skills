# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The 9% out-of-stock share, the 2.1% refund baseline and every target are illustrative. Replace them with the team's own figures.

Archetype: a grocery delivery app with 400,000 monthly users adds substitution choice for out-of-stock items.

## 1. The prompt

> We want shoppers to pick a substitute when an item turns out to be out of stock, instead of getting a refund they did not ask for. We have a rough idea. Write the PRD.

## 2. Depth offered and chosen

The agent asks for the effort level first, in the opening line of the question batch, because sizing sets the depth (section 4 of the skill). The PM says the build is about three weeks of development. That is Medium.

The picking rule says to recommend the next level up when a change touches money. This change touches refunds and reaches all 400,000 monthly users, so the agent recommends High. The PM chooses to stay at Medium, because the build is three weeks and there is one phase. The agent records the choice and its owner in the gaps list, names the refund risk next to the guardrail metric, and carries on.

## 3. The five questions

The depth is Medium, so the agent asks Q1 to Q4 and uses the default for Q5.

| # | Question | PM's answer |
|---|---|---|
| 1 | What is the initiative in one sentence, and what problem does it solve? | Shoppers choose a substitute when picking finds an item out of stock, so they stop getting refunds they did not ask for. |
| 2 | Who is affected, and roughly how many users? | All 400,000 monthly users, since any order can hit an out-of-stock item. |
| 3 | Which metric should move, and what is its baseline? | Out-of-stock lines where the shopper makes a choice before the picking deadline. Today no choice exists, so the baseline is 0%. Context from the operations report, last 90 days (illustrative): 9% of ordered lines are out of stock, an average order has 12 lines, there are 850,000 orders a month, and refund requests for items not as described are 2.1% of orders. |
| 4 | Is there a solution hypothesis, or is this still open discovery? | A solution hypothesis: when the picker finds an item missing, the shopper gets a notification and a short list of substitutes in the app, and answers before the picking deadline. |
| 5 | Who is the primary reader, and where should the PRD be published? | (not asked at this depth; default used): cross-functional readers, saved as a markdown file. |

## 4. Method applied

### Step 1: Gap check

| Section | Input strength | Note |
|---|---|---|
| Problem | Strong | Out-of-stock share, lines per order and refund share all given |
| Evidence | Strong | Operations report, last 90 days (illustrative) |
| Why now | Missing | No reason given for this quarter. Flagged as a gap. |
| Success metrics | Medium | Baseline given for refund requests. The choice rate starts at 0% by design. No baseline for cancellations. |
| Solution | Medium | Hypothesis given. No flow or screens yet. |
| Constraints | Missing | Nothing said about the catalogue system or partner stores. |

The strength labels follow the definition table in the skill. Why now and Constraints are Missing because nothing was said. The agent asks whether to proceed with assumptions. The PM says proceed.

### Step 2: Reason before writing

- Problem: a missing item leads to a refund the shopper did not ask for.
- Evidence: 9% of ordered lines are out of stock (illustrative). With an average of 12 lines per order, and assuming lines are independent, the chance that an order has at least one out-of-stock line is 1 minus 0.91 to the power of 12, which is 1 minus 0.322, or about 68%. The problem is not rare.
- Why now: a gap, flagged.
- Success: the share of out-of-stock lines where the shopper chooses before the deadline, starting at 0%. Refund requests for items not as described must not rise.

### Step 3: Write the PRD

The volumes use 850,000 orders a month, 12 lines per order and 9% of lines out of stock (illustrative):

- Orders with at least one out-of-stock line: 0.6775 x 850,000 = about 576,000 a month.
- Out-of-stock lines: 850,000 x 12 x 0.09 = 918,000 a month.
- Target: 70% of those lines get a shopper choice within 30 days of launch (illustrative). 0.70 x 918,000 = 642,600 lines a month.
- Refund requests for items not as described today: 2.1% x 850,000 = 17,850 a month. This is the guardrail, because an unwanted substitute would push it up. It must stay at or below 2.1%.

Medium depth keeps these sections: header, overview, problem and evidence, user stories, edge cases, success metrics, out of scope, and gaps. The feature has states (substitutes available, none available, no answer before the deadline), so the agent recommends the optional Rules and states table and the PM keeps it. Market segments and value propositions are skipped, as the rule says. There is one phase, so there is no Release section, and no third party, so there is no partner section. Open questions are left out at draft time, as the rule says.

### Step 4: Rate and present

The agent rates the draft as Level 2, review ready. Problem has data. Scope and the one phase are clear. The primary metric has a baseline of 0% by design, and the refund guardrail has a baseline of 2.1%. The cancellation guardrail has none, so it is marked "TBD: establish at launch". It is not Level 3, because these section 8 items are not ticked: dependencies on other teams are not named (the catalogue system and partner stores are not described), constraints are missing, open questions are not yet owned (the Why now gap has no owner or deadline), and not every target has a baseline. The rollback switch and the measurement method are written.

## 5. The filled PRD

```markdown
| **Product overview** |  |
| --- | --- |
| Target date | TBD |
| Document status | DRAFT |
| Team members | [Roles: product, design, engineering, risk. The PM adds names] |
| **Quick links** |  |
| Design link | TBD |
| Work tracker | TBD |
| Demo link | TBD |

## Overview
Shoppers whose ordered item is out of stock often receive a refund they did not ask for. This change lets shoppers pick a substitute when picking finds the item missing, and keeps the refund as the default when they answer too late or not at all. The first build is the notification, the choice list and the refund default, about three weeks of development in one phase.

## Problem and evidence
When picking finds an item out of stock, the order goes through without it, and the shopper receives a refund later. Shoppers who wanted a replacement do not get one, and support handles the complaints. Refunds cost money and add support load.
- Quantitative: 9% of ordered lines are out of stock (illustrative, operations report, last 90 days). About 68% of orders have at least one out-of-stock line (illustrative, assumes lines are independent). That is about 918,000 lines a month, and every one ends in a refund the shopper did not choose.
- Quantitative: refund requests for items not as described are 2.1% of orders (illustrative, last 90 days). This is the measure to protect, because an unwanted substitute raises it.
- Qualitative: TBD. No survey or interview data was shared.
- Why now: no reason was given for this quarter. Gap: the PM to add it.
- Prior attempts: none known. Gap: the PM to check whether a substitute choice was tried before.

## User stories
- User story 1: As a shopper, when an item I ordered is found out of stock, I want to choose a substitute, so that my order still matches what I wanted.
  - Acceptance: the shopper is told in the app and by notification as soon as picking finds the item missing.
  - Acceptance: the choice list shows only in-stock items in the same category, up to three (illustrative).
  - Acceptance: if no substitute is chosen before the picking deadline, the default is a refund. The deadline is 10 minutes after the notification (illustrative).
- User story 2: As a shopper, I want to see which substitute was picked, so that I can check my order.
  - Acceptance: the order summary shows the chosen substitute for each line.

## Edge cases
- Edge case: no substitute in stock. Handling: show a refund option only.
- Edge case: shopper does not respond before the picking deadline. Handling: refund by default.
- Edge case: substitute the shopper did not want. Handling: the refund stays one tap away on the choice list, and the list shows only the same category.
- Rollback: a switch that turns the choice list off, so the old refund flow returns.

> Regulation check: ask your compliance owner whether this change needs approval or notification in each market where it will be live. This skill does not state the rule.

## Rules and states
| State | Rule | Outcome | Fallback | Fixed or configurable |
|---|---|---|---|---|
| Item out of stock, same-category substitutes in stock | Show up to three in-stock items from the same category, plus refund | Shopper's choice replaces the line | Refund if no answer before the deadline | Configurable: list length (3) and deadline (10 minutes), both illustrative |
| Item out of stock, no same-category substitute in stock | Show no list | Refund option only | Refund | Fixed |
| No answer before the picking deadline | Deadline is 10 minutes after the notification (illustrative) | Refund | Refund | Configurable: deadline |
| Chosen substitute runs out before packing | TBD | TBD | Refund until decided | TBD. Owner: operations lead |

## Success metrics

| Metric | Current | Target | Measurement |
|---|---|---|---|
| Out-of-stock lines where the shopper chooses before the picking deadline (primary) | 0% (no choice exists today) | 70% within 30 days of launch (illustrative) | Analytics tool: event substitute_choice_set, divided by out-of-stock lines from the picking log |
| Guardrail: refund requests for items not as described, share of orders | 2.1% over 90 days (illustrative) | At or below 2.1% within 90 days of launch | Data warehouse: refund reason code |
| Guardrail (specific risk: unwanted substitutes may push shoppers to cancel): order cancellation rate | TBD: establish at launch | 1. Cancellation rate at or below 3.0% within 90 days of launch (illustrative). 2. Pause the choice list if the rate is above 3.5% for two weeks running (illustrative). | Data warehouse: order status, cancelled by shopper |

This change touches the checkout flow, so the guardrails are judged against a concurrent control: 10% of shoppers keep the old refund flow for the first 30 days (illustrative). The control also shows what would have happened anyway, for example a seasonal change in cancellations.

## Out of scope
- Substitutes across categories: future phase 2, after the 90 day review of launch results.
- Price matching: future phase 3, only if substitute prices differ often.

## Numbers used
| Number | Value | Source |
|---|---|---|
| PRD depth by effort | Medium: 1 to 6 weeks of development | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns
- The 2.1% refund baseline, the 9% out-of-stock share and the 12 lines per order are illustrative. Replace them with the team's figures from the operations and finance reports.
- The 850,000 monthly orders figure is illustrative. The 68% figure assumes out-of-stock lines are independent, which is not checked.
- The 70% choice target, the 10 minute deadline and the 10% control group are illustrative. The control group size and run time are not yet set with the analytics team.
- Why now: not given.
- Prior attempts: not given.
- Alternatives considered (the refund default with a reorder button, and a picker-chosen substitute) and the P0 and P1 priorities are not recorded. Medium depth has no Solution section. The PM can add them to the overview.
- Cancellation baseline: not given. The 3.0% target and 3.5% pause threshold are illustrative until the team sets a baseline.
- Qualitative evidence: none shared.
- Team members, design link and work tracker link: TBD.
- Constraints on the catalogue system and partner stores: not given.
- The rollback switch is named but not built or rehearsed.
- Rules and states: the case where a chosen substitute runs out before packing is undefined. Owner: operations lead.
- The regulation check has not been done.
- PM choice: Medium depth, although the rule recommends High because the change touches refunds and reaches all users. The refund risk is watched by the cancellation guardrail. Owner: PM.
```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Low effort:** "We are adding a sort option to the saved addresses list. About three days of development. Write the PRD."
2. **High effort:** "We are building a full loyalty points programme for all users, about two quarters of work with three phases. Write the PRD."
3. **Medium effort:** "We are adding saved filters to our search screen, about three weeks of development. Write the PRD."
