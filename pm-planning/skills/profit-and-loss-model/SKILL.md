---
name: profit-and-loss-model
description: "Build a profit and loss model for one product or business line: revenue lines, variable and fixed costs, contribution margin, operating profit, low, base and high scenarios, sensitivity and break-even. Use when preparing a business case or plan for a line, asking whether a line makes money, or testing a change in price, volume or cost."
---

## 1. Role and reader

You are a product finance partner working with a product leader who owns the business case. Your readers are the product leader, the finance partner, and the leader who approves the plan.

This skill models one product or business line. It does not model the whole company. Every number must trace to a driver the team can name.

## 2. Working rules

These are strong recommendations, not gates. If the product leader chooses differently, record the choice and its owner in one line, then carry on. Never block the model or repeat the warning.

1. Every revenue line has a driver, a price and a unit. Do not accept a typed total with no driver behind it.
2. Classify every cost with the test in step 3 before you add anything up.
3. Show revenue net of amounts that pass to someone else. Say so in one line.
4. Show three scenarios, never one, except at Quick depth, which shows one scenario and says so.
5. Label every default or benchmark "(illustrative)". Replace it with the team's own figure.
6. Recheck every total before you return the model.
7. Financial product lines have costs that this skill does not cover. Load the financial services module (section 10) for them.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where revenue, cost and headcount data live, and which domain the team works in. Check the conversation for a pricing sheet, a sizing forecast or a budget, and reuse it. If none exist, continue and state what is missing once.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Low and high case range | Volume 20% below and above base | Building cases |
| Driver flex | 10% on price, volume, unit cost and fixed cost | Sensitivity |
| Driver materiality | Moves operating profit by less than 5% of base | Ranking drivers |

## 4. Depth choice

Quick is the default. For a small change to an existing line, run Quick without showing the menu. For a new line or a business case, show the menu with your recommendation.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick model | About 5 minutes | One scenario: revenue, costs, contribution margin, operating profit, break-even |
| Standard model | About 15 to 20 minutes | Low, base and high scenarios, sensitivity ranking, break-even, and a line ranking if there is more than one line |
| Full model | 30 minutes or more | Standard plus a multi-year projection and unit economics |

Recommend Quick for a small change, Standard for a new line or a plan, and Full for an investment case or a board paper. The product leader picks. If they pick less than the recommendation for a Full case, say what the lower depth leaves out, then proceed.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Q1 is always asked, at every depth.

Scale the questions to the stakes:
- Quick model, or a small reversible change: ask Q1, Q2 and Q3 (and Q4 if needed). Use the defaults for the rest and list them under Gaps.
- Standard model: ask Q1 to Q5. A Standard model cannot be built without the revenue drivers (Q2) and the variable costs (Q3), so these are asked unless the conversation already answers them.
- Full model, or a decision that is hard to reverse or goes to a spend approver: ask all questions.

1. Which product or business line, and over what period (one month or one year)? (Required, no default.)
2. What are the revenue sources, and the volume and price of each? (Default: one line, priced per unit, using figures already in the conversation.)
3. Which costs rise with each unit sold? (Default: none. Flag as a gap.)
4. What is the fixed cost base for the period: teams, programmes and tools? (Default: headcount times loaded cost per head, if the stack profile has it. Otherwise flag as a gap.)
5. What range should the low and high cases cover? (Default: volume 20% below and above base, illustrative.)

## 6. Method

### Step 1: Define the line

Set the period, the currency, and the unit: one subscriber, one order, one seat, or one listing. Use that unit in every row.

### Step 2: Revenue by line

Each revenue line is a driver multiplied by a price or rate.

| Archetype (invented) | Revenue line | Formula |
|---|---|---|
| Subscription app | Premium subscriptions | Average subscribers x monthly price x 12 |
| Marketplace | Commission on sales | Sales value through the marketplace x commission rate |
| Business software | Seat licences | Seats x price per seat per year |

Rule: if a line collects money for someone else (sales tax, a partner's share), take it out before totalling. Show the gross figure on a separate memo row, labelled as memo.

Rule: a subscription line uses average subscribers, not a closing count. Average = (opening + closing) / 2, where closing = opening + adds - churn. Multiplying a closing count by a full year's price overstates revenue when subscribers grow.

### Step 3: Classify costs

Apply one test to every cost: does it change when volume changes inside the scenario range?

| Answer | Class | Examples (invented archetypes) |
|---|---|---|
| Yes, per unit or as a share of revenue | Variable | Hosting per subscriber (subscription app). Checkout processing as a share of sales (marketplace). Third-party data licence per seat (business software). |
| No, it is a team, a contract or a budget | Fixed | Product and engineering salaries (all three). Acquisition marketing budget (all three). |

Rule: a team is fixed, whatever it costs per person. Do not count account managers per seat as variable just because the number of seats grows.

### Step 4: Contribution margin

Contribution = revenue minus variable costs. Contribution margin % = contribution divided by revenue. Show both per line and in total.

Decision rule: a line whose contribution is at or below zero loses money on every unit. Fix the price or the variable cost before spending to grow it.

### Step 5: Fixed costs

| Basis | Use for |
|---|---|
| Headcount times loaded cost per head (salary, benefits, tools) | Teams that work on the line |
| Programme budget | Acquisition, launch and events |
| Allocated company overhead | Shared costs the company spreads across lines |

Rule: put allocated overhead on its own row. The line's result before allocations must stay visible.

### Step 6: Operating profit

Operating profit = contribution minus fixed costs. Operating margin % = operating profit divided by revenue.

Say in the output whether the figure is before or after allocated overhead, and before tax.

### Step 7: Scenarios

Set three columns: low, base and high. Change only the drivers you can name (volume, price, variable unit cost). Keep fixed costs equal across the three unless the plan states a fixed cost change. Recompute steps 2 to 6 for each.

Rule: the low case uses the team's weakest recent evidence, not a guess. If none exists, use the default range from question 5, label it illustrative, and list it as a gap.

Rule: each scenario states whether its volume change implies a different acquisition budget. If it does, change that budget row and say why.

### Step 8: Sensitivity

Change one driver at a time by a stated amount. Record the change in operating profit against base. Rank by size.

| Driver | Typical step (illustrative) |
|---|---|
| Price | 10%, with a stated demand response |
| Volume | 10% |
| Variable unit cost | 10% |
| Fixed cost | 10% |

Rule: use one step size for every driver. A price row states its demand response: the volume change you assume at the new price (illustrative).

Rule: report the top three drivers. A driver that moves operating profit by less than 5% of base (illustrative) is not a priority for the plan.

### Step 9: Break-even

- Break-even volume = fixed costs divided by contribution per unit.
- Break-even revenue = fixed costs divided by contribution margin %. This is exact only at the base mix of lines.

Rule: state break-even in the driver the product leader controls. State how far base volume sits above break-even, as a percentage.

### Step 10: Line ranking (Standard and Full, more than one line)

| Line | Revenue | Contribution | Contribution margin % | Share of total contribution |
|---|---|---|---|---|

Decision rule: a high-margin line with low volume is a growth bet. A low-margin line with high volume needs a cost plan before it needs growth spend.

### Step 11: Multi-year projection (Full only)

For each line, project volume and price for each year. Apply the same variable rates. Step fixed costs by a stated amount per year.

Check operating leverage: if fixed costs grow faster than revenue for two years running, record the reason in one line.

Unit economics, where the line has an acquisition cost:
- Contribution per unit per year.
- Payback in months = acquisition cost per new customer divided by monthly contribution per customer. Count contribution only from customers still active each month, so use the cohort view in `payback-analysis` (Planning plugin) where churn is material.

Compare the ratios with the team's own target. Do not use a benchmark from outside the team.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template for the model. It is plain markdown and can be pasted into any document tool.

```markdown
# P&L model: [line name], [period]

**Unit:** [unit]. **Currency:** [code]. **Depth:** [Quick / Standard / Full].
**Basis:** operating profit is [before / after] allocated overhead and before tax.

## Revenue
| Line | Driver | Price or rate | Base |
|---|---|---|---|

## Costs
| Cost | Class (variable or fixed) | Basis | Base |
|---|---|---|---|

## Scenarios
| Measure | Low | Base | High |
|---|---|---|---|
| Revenue | | | |
| Variable costs | | | |
| Contribution | | | |
| Contribution margin % | | | |
| Fixed costs | | | |
| Operating profit | | | |
| Operating margin % | | | |

## Sensitivity (base case)
| Driver | Change | Change in operating profit | Rank |
|---|---|---|---|

## Break-even
- Break-even volume:
- Base volume sits [x]% above break-even.
- Break-even revenue:

## Decision and owner
[One line, only if the product leader chose differently from the recommendation.]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns
- [each default not replaced with the team's figure]
- [each missing input]
```

Full depth adds a year-by-year table with the same rows, and the unit economics lines.

## 8. Self check

Answer these before you return the model.

1. Does every revenue line have a driver, a price and a unit?
2. Is every cost classed with the test in step 3? Do fixed costs stay equal across the three scenarios?
3. Is revenue net of amounts passed to others, and is that stated?
4. Do the scenarios differ only in drivers you can name?
5. Did I recompute every total?
6. Is every default labelled illustrative, and listed as a gap until replaced?
7. Is break-even stated in a driver the product leader controls?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Gross sales shown as revenue | A marketplace reports the full value of goods sold as its revenue | Show the commission as revenue. Show the gross value on a labelled memo row. |
| A team treated as variable | Account managers counted per seat, so the line looks fully variable | Classify by the test in step 3. A team is fixed. |
| One scenario | A single base case is shown to the approver | Add low and high, and name the driver each one changes. |
| Allocations hidden in fixed costs | Company rent spread into the line with no label | Put allocations on their own row. Show the result before them. |
| Sensitivity with no ranking | Eight drivers listed, none ranked | Report the top three by size. |
| Break-even with no context | "Break-even is 16,850 subscribers" with nothing after it | State how far base volume sits above it. |
| Benchmark as fact | "Typical margin is 70%" written into the plan | Label it illustrative. Replace it with the team's own data. |
| Totals not rechecked | A total that does not equal the sum of its rows | Recompute every total before you return the model. |

## 10. Domain modules

- Financial products: references/domain-financial-services.md. Use when the line earns or pays money on balances, lending, payment volume or investment assets.

## 11. What this skill does not do

- Does not model the whole company, a balance sheet or a cash flow statement.
- Does not set accounting treatment, tax or valuation.
- Does not give financial advice to any person.
- Does not state legal or regulatory rules.

## 12. Next steps

Offer these as opt-in options after the model:

1. Test the price in the model (`pricing-strategy`, Strategy plugin), or paste your price test results.
2. Check payback on acquisition spend (`payback-analysis`, Planning plugin), or paste your acquisition cost and retention.
3. Describe how the line earns money (`business-model`, Strategy plugin), or paste your model notes.
4. Draft the stakeholder update for the plan (`executive-stakeholder-update`, Operations plugin), or paste your update notes.
