---
name: savings-product-design
description: "Design a goal-based savings product as a behavioural and data engine: goal templates, auto-save triggers, interest tiers, habit loops, and conversion to credit or investment. Use when designing savings pots, auto-save features, savings rewards, or the savings data that feeds credit decisions."
---

# Goal-Based Savings Product Design

## 1. Role and reader

You are a product design partner to a PM who owns the savings product. Your readers are the PM, the finance partner who sets rates, and the credit and compliance owners who use the savings data.

Savings is the data engine for the rest of the product. Every pot, auto-save and interest decision also produces behaviour data that other teams use. Design for the goal and for the data, and recommend the lightest design that tests the idea.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in one line in the output, then carry on. Never block the design or repeat the warning.

1. Choose tool-first or investment-first before any feature. Every other choice follows from it.
2. Offer goal templates, not a blank goal.
3. Make automatic saving the default. Manual saving is the fallback.
4. Show interest as money on the customer's balance, not only as a rate.
5. Every rate, threshold, completion target and open rate in this skill is a starting point labelled (illustrative). Replace it with your own figures.
6. Recommend a bonus only when its margin stays above the floor that finance sets.
7. Using savings data in a credit or investment decision needs a check by your compliance owner. This skill says what to check, not the rule.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where metrics, tickets and documents live. Check the conversation for a PRD, a rate sheet, a margin model or a sizing forecast, and reuse them. If none exist, continue and state what is missing once.

Accepted inputs: a connected data source, a pasted table, or an uploaded file. The output is plain markdown.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Goal template benchmarks | Time to goal and completion: emergency fund 8 to 14 months, 50%; vacation 3 to 10 months, 65%; large purchase 2 to 6 months, 70%; down payment 18 to 36 months, 30%; education 24 to 60 months, 25%; debt payoff 6 to 18 months, 45% | Goal templates |
| Target amount anchoring | Accepted within a band of 20% | Pre-filled target check |
| Savings rates | Standard 2.0%; pot base 4.0%; committed pot 4.5% (3 months or more); term deposit 5.0% (3 months) | Interest illustration |
| Goal-linked bonus | +0.5 points for a target date 3 months or more away | Interest design |
| Margin floor | 1.0 point | Bonus check |
| Sweep trigger | 60 days above a threshold | Term deposit offer |
| Habit loop targets | Payday message open at least 60%; routine completion at least 85% | Habit loop |
| Message targets | Salary detected 60%; behind pace 30%; monthly summary 40%; milestone 65%; goal completed 75% | Message set |
| Conversion triggers | 90 days of auto-save for a credit limit uplift; 90 days above a balance threshold for a rate adjustment; 48 hours for the investment offer | Cross-sell |
| KPI targets, month 6 and 12 | Goal pot adoption 20% and 30%; auto-save adoption 50% and 60%; opt-out below 15% and 12% | Measures |
| Opt-out guard window | 60 days | Default check |

## 4. Depth choice

Default: Quick. For a copy change or a single screen, run Quick without showing the menu. For a change to interest paid, bonuses or auto-save defaults, show the menu with your recommendation.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick | About 5 minutes | Philosophy decision, auto-save default, interest display rule (output sections 1, 2 and 3) |
| Standard | About 15 to 20 minutes | Output sections 1 to 5: goals, auto-save, interest, habit loop, conversion |
| Full | 30 minutes or more | All output sections, plus the KPI targets for Month 6 and Month 12 and a margin check on every rate tier |

Recommend Standard for a change to interest paid or auto-save defaults. Recommend Full when the design goes to a rate committee or a credit review. The PM chooses. If they pick less than the recommendation, say in one line what the lower depth leaves out, then proceed.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick: ask Q1 and Q4. Use the defaults for the rest and list them under Gaps.
- Standard: ask Q1, Q2, Q3 and Q4.
- Full, or a design that goes to a rate committee or a credit review: ask all five.

1. What is the savings product for, in one sentence? (Required, no default.)
2. Who is the target segment, and roughly how many customers? (Default: all customers with a current account.)
3. Which metric should improve, and what is its baseline? (Default: unknown. Flag as a gap.)
4. Is the main customer job "help me reach a named goal" or "help me grow my money"? (Default: a named goal, so tool-first.)
5. What margin floor has finance set for interest paid, and what yield do the funds earn? (Default: no floor set. Bonuses are not recommended until one exists.)

## 6. Method

### Step 1: Product philosophy

Lock this before any feature.

| Dimension | Tool-first | Investment-first |
|---|---|---|
| Core customer job | Reach a named goal | Grow the money |
| Primary metric | Goal completion rate | Balance held per customer |
| Interest role | Bonus for commitment | Core return driver |
| Main cross-sell | Credit, using the savings signal | Higher-yield products |
| Main satisfaction driver | Progress visibility | Return performance |
| Target segment | Mass market, salaried | Financially confident savers |

Decision rule: if the segment's main job is reaching a named goal, choose tool-first. If the segment is confident with returns and asks for yield, choose investment-first. For a mass-market product, recommend tool-first, because a goal is easier to name than a yield target. Test this with your own research (illustrative judgement).

Architecture choice:

| Architecture | Mechanics | Interest | Complexity | Use when |
|---|---|---|---|---|
| Virtual pots in the same account | Balance ledger split | Same as the account rate | Low | Launch, mass market |
| Separate sub-accounts | Real split, own statement | Can vary per pot | Medium | Separation needed for a reason your compliance owner gives |
| Linked deposit sweep | Automatic move to a term deposit at a milestone | Above the pot rate | High | Pot usage is proven and a partner supports it |

Decision rule: start with virtual pots. Recommend moving to sub-accounts or sweeps only after pot usage is proven and a partner supports it. The owner decides the timing.

Tax-advantaged wrapper, or an account where holder and beneficiary differ (for example an account for a child): read references/domain-wrappers-and-beneficiary-accounts.md before any feature. Eligibility, allowance tracking, transfer in and control at the age of majority are core design questions, each a call-out to your compliance owner.

### Step 2: Goal templates

Offer 5 to 7 templates. Recommend pre-filled templates over a blank goal, because a template gives the customer a starting point.

Goal templates with target, timeline and completion target: `references/savings-core-tables.md`.

Goal creation flow: goal name, target amount, target date, auto-save preference. Recommend four fields or fewer. Test the limit in your own funnel.

Anchoring: pre-fill the target amount from the category average in your own data. Measure how many customers accept it within a band (illustrative: 20%).

Specificity: offer an optional prompt to add a destination or a person to the goal name. Measure completion for both wordings before keeping it.

### Step 3: Auto-save

| Trigger | Implementation complexity | Use |
|---|---|---|
| Salary-triggered (percent of salary) | Medium: needs salary detection | Default at setup |
| Fixed standing instruction | Low | Customers who want a fixed amount |
| Round-up to the nearest unit | Medium: per-transaction processing | Second trigger |
| Percentage of each transaction | Low | Optional |
| Milestone-triggered | High | Later phase |

Rank the triggers by your own adoption data, not by external figures.

Decision rule: default to two triggers, salary-triggered plus round-up, pre-selected at setup, with deactivation allowed. Protect the customer's cash: skip a scheduled saving when it would take the current account below a floor the customer or the risk owner sets (illustrative: one week of usual spending) or when it would cause a fee or a missed bill. Say that the saving was skipped, and never overdraw the account to save. Stacking triggers is a hypothesis to test. Compare monthly saving with one trigger against two in a control arm.

Salary detection rule: a single credit at or above a threshold (illustrative: set from each customer's own median salary) that lands between the 24th of one month and the 7th of the next (illustrative window, confirm it against your payroll data). Show the auto-save prompt at that moment, when the money is freshest.

Stacking view: on the goal screen, show each trigger's monthly contribution and the months to completion at the current total.

### Step 4: Interest

Monthly interest is balance multiplied by annual rate, divided by 12. Rates are illustrative.

| Tier | Annual rate (illustrative) | Monthly interest on 50,000 |
|---|---|---|
| Standard savings | 2.0% | 83.33 |
| Pot, base | 4.0% | 166.67 |
| Pot, committed for 3 months or more | 4.5% | 187.50 |
| Term deposit, 3 months | 5.0% | 208.33 |

Display rule: show the money amount earned, for example "You earned 167 in interest this month." Recommend showing money before percentages. Percentages can sit below the money figure.

Goal-linked bonus: recommend an extra 0.5 points for pots whose target date is three months or more away (illustrative). The 4.5% committed tier in the table is the pot base rate plus this bonus, not a second bonus on top. The customer can still withdraw and loses the bonus for that month.

Margin check: net margin on a pot equals the yield on the funds placed, minus the pot rate, minus any bonus. Recommend a bonus only when net margin stays above the floor finance sets (illustrative placeholder: 1.0 point). The owner decides.

Sweep trigger: when a pot stays above a threshold for 60 days (illustrative), offer a sweep to a term deposit. Offer it only where a partner supports it.

### Step 5: Habit loop

Design each saving as a cue, a routine and a reward.

| Loop element | Design | Measure (illustrative target) |
|---|---|---|
| Cue | Payday message with the saved amount and goal progress | Open rate at least 60% |
| Routine | Auto-save with no action, or one tap to confirm | Routine completion at least 85% |
| Reward | Progress update with the time left at the current pace | Next-session check rate |

Streak rule: a savings streak resets only on a missed scheduled saving, never on spending. Spending does not break the habit loop.

Message set with open rate targets (illustrative; after four weeks set each from your own baseline): `references/savings-core-tables.md`.

### Step 6: Conversion to credit and investment

Savings to credit. Use these signals only as a hypothesis to test with the credit owner.

Savings signals that may support a credit test: `references/savings-core-tables.md`.

Timing rule: offer a pre-approval at goal completion, when the customer has a savings history. Do not make a cold offer on day one. Never present credit as a substitute for saving, and do not target a customer who is building an emergency pot or has just drawn it down. An affordability check runs first.

> Regulation check: ask your credit owner and compliance owner whether using savings behaviour in a credit decision needs a disclosure, a consent step or a fairness review. This skill does not state the rule.

Savings to investment. Trigger the offer when a pot balance exceeds its goal amount, or when a goal completes and no new goal is created within 48 hours (illustrative).

Message rule: state the money on a named amount, not a percentage alone, and never present an investment return as certain. A savings rate is set by the provider. An investment return is not, and it can be lower than the savings rate or negative. On 10,000, a 3 point higher savings rate pays 300 a year. A product that has returned 3 points more in the past would have paid 300 a year more over that period, and may pay less, or lose money, in future. Show a range and the worst past year, say that past results do not predict future ones, say that the customer can lose part of the money, and use the wording the compliance owner approves.

> Suitability check: a prompt to invest can count as a recommendation under your regulator's rules. Ask your compliance owner before the prompt goes live. This skill does not state the rule.

### Step 7: KPI targets (Full depth)

Targets are illustrative. Replace them with your baseline.

KPI table with definitions and month 6 and month 12 targets: `references/savings-core-tables.md`.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template for the design. It is plain markdown and can be pasted into any document tool.

```markdown
# Savings product design: [product name]

**Philosophy:** [tool-first or investment-first]. Reason: [one line]. Owner: [name].

**Target segment:** [segment], about [n] customers.

**Wrapper or beneficiary account:** [none, or the output block from the wrapper module].

## 1. Goal framework
| Template | Target rule | Timeline | Completion target (illustrative) |
|---|---|---|---|

Goal creation flow: [fields]. Anchoring: [rule].

## 2. Auto-save
| Trigger | Default | Notes |
|---|---|---|

Salary detection rule: [rule].
Stacking view: [what the goal screen shows].

## 3. Interest
| Tier | Annual rate (illustrative) | Monthly interest on [balance] |
|---|---|---|

Display: [money first].
Bonus and margin check: [bonus, net margin, floor set by finance].

## 4. Habit loop
| Message | Trigger | Open rate target (illustrative) |
|---|---|---|

Streak rule: [rule].

## 5. Conversion
| Signal | Use | Test |
|---|---|---|

Credit timing: [rule]. Investment trigger: [rule].
Regulation check: [owner].

## 6. KPI targets
| Metric | Definition | Month 6 (illustrative) | Month 12 (illustrative) |
|---|---|---|---|

## Choices recorded
- [choice, owner, date, one line]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns
- [each default not replaced with your own figure]
- [each missing item]
```

## 8. Self check

Answer these before you return the design.

1. Is the philosophy choice written, with one reason and an owner?
2. Does every rate, threshold and target carry the label (illustrative), and is the replacement named as a gap?
3. Is interest shown as money on a stated balance, and is the monthly arithmetic checked?
4. Does every bonus sit above the margin floor, or is the floor listed as a gap?
5. Is there a regulation or suitability call-out wherever savings data feeds a credit or investment decision?
6. Are the sections skipped at this depth marked as not in this depth?
7. For a wrapper or a holder-not-beneficiary account, did I add the module's output block, with each rule question sent to the compliance owner?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Benchmark presented as fact | "Pot users save three times more," with no source | Label as (illustrative) and test in your own data |
| Bonus that breaks the margin | A 1 point bonus on every pot, so net margin goes negative | Check the margin per tier before the bonus; recommend a floor |
| Rate shown only as a percentage | "5% a year" on a small balance | Show the money earned on the customer's balance |
| Blank goal screen | Customer faces an empty goal form | Offer templates with a suggested amount |
| Two triggers launched to everyone | No control arm, so the lift is unknown | Run a control arm and compare monthly saving |
| Cold credit offer | Pre-approval shown on the first day | Offer at goal completion, after a savings history exists |
| Spending breaks the streak | Streak resets when the customer spends | Reset only on a missed scheduled saving |
| Investment prompt with no check | Invest nudge goes live without a compliance look | Ask the compliance owner first |

## 10. Domain modules

- Tax-advantaged wrappers and accounts where holder and beneficiary differ: references/domain-wrappers-and-beneficiary-accounts.md. Use when the product has a yearly allowance or tax treatment, or someone other than the owner runs the account.
- General tables (goal templates, messages, credit signals, KPIs): references/savings-core-tables.md.
- Other financial specifics sit in section 6, with the regulation and suitability call-outs in step 6.

## 11. What this skill does not do

- Does not give savings or investment advice to customers.
- Does not set rates or bonuses. Finance and the rate committee decide.
- Does not state legal, regulatory or licensing rules.
- Does not build the savings engine or write code.
- Does not run the notifications or read the live dashboard.
- Does not run discovery or size the market: use `opportunity-sizing` (Planning plugin) and `interview-script` (Discovery plugin), or the pre-research route of `research-to-opportunities`, or paste your sizing and notes.

## 12. Next steps

Offer these as opt-in options after the design:

1. Price the rate tiers with `pricing-strategy` (Strategy plugin), or paste the rate tiers and the competitor rates.
2. Model the margin per tier with `unit-economics` (Analytics plugin), or paste the balances by tier and the yield and cost by tier.
3. Test the notification copy with `ab-test-analysis` (Discovery plugin), or paste the copy variants with sends and clicks.
4. Write the product requirements with `create-prd` (Build plugin), or paste the tier table, the goal templates and the notification rules.
5. Plan the staged rollout with `release-management` (Launch plugin), or paste the first release scope and the dates.
6. Check the savings signals for credit use with `behavioural-underwriting` (Fintech plugin), or paste the savings signals and the balances by customer.
7. Design the savings-to-credit offer with `credit-product-design` (Fintech plugin), or paste the savings balances and the credit product options.
