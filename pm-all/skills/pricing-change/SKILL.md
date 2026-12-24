---
name: pricing-change
description: "Use when the PM is considering a price rise, a new tier or a new package and wants it tested on paper before it ships. Reviews the pricing approach, designs the tiers, checks payback and runs a pre-mortem on the change. Triggers: raise prices, add a tier, change packaging, cut the free plan, will this pricing pay back."
---

# Pricing change

## Purpose

Reviews the pricing approach, designs the tiers, checks the payback, and runs a pre-mortem on the change.

## When to use

A price rise, a new tier or a new package is on the table and you need the numbers and the risks first.

Not for a first price of a new product with no plans: use `pricing-strategy` (Strategy plugin) alone. Not for a payback question alone: use `payback-analysis` (Planning plugin), which needs the cost per customer, the monthly contribution and how long customers stay.

## How to run it

Refer to every step by its skill name. Each step is a separate skill in the library: invoke it by name, or follow its SKILL.md. If a named step's skill is not installed, ask the PM to paste it or install it. In Claude Code the same chain is available as the command `/pm-all:pricing-change`, which only points here.

## Questions

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data. In a chain, save once, after the last step.

Ask these in one batch, each with its default. Say "use defaults" to accept every default; a question marked no default still needs an answer.
1. What is the change, why now, what product is it and who pays? (no default)
2. What are the current plans, prices, active users and paying customers, and what do free users hit today? (no default; a gap if unknown)
3. What is the cost to serve and the acquisition cost per customer, how long do paying customers stay (monthly churn), and which revenue counts? (default: the figures you can supply, the rest marked as gaps; no retention figure, so the payback check is a gap; contribution per customer per month)
4. What data do you have on conversion, usage or surveys, what do customers do today instead, and which competitors set the price band? (default: none, every figure an assumption; the two or three closest)
5. Which customer groups are most price sensitive, and what is the planned start date? (default: the smallest plan; not set)
6. Who reviews pricing? (default: you and your finance owner)

Then offer a run style:
- Step through: pause after each step so the PM can confirm, edit or stop.
- Straight through: run every step and pause only at decision points.
Default: Step through.

## Steps

1. `pricing-strategy` (Strategy plugin). Depth: Standard design (Full pack if existing payers are affected).
   Takes: the change, the current plans, the groups and the data. Hands on: a value check with ceiling and floor, a model and value metric, a competitor band, recommended pricing, willingness to pay, a test plan, assumptions and risks. PM decides.
2. `tier-design` (Strategy plugin). Depth: Standard design (Full pack if existing payers are affected or a free allowance is reduced) (this is the decision step).
   Takes: the approach, the current plans and the user counts. Hands on: tiers and prices, feature gates, an upgrade path, migration of existing users and a test plan. PM decides.
3. `payback-analysis` (Planning plugin). Depth: Quick estimate (Cohort analysis if you have customer level data).
   Takes: the chosen tiers and the cost figures. Hands on: a payback month from averages with a range and assumptions marked; Cohort analysis adds the share that never pays back and payback by segment.
   If existing subscribers move between tiers (a repackaging, or a price or feature change on a tier they hold), run a revenue migration table here instead of payback: users per current tier, expected moves between tiers, revenue before and after, and other revenue lines the moves cannibalise (add-ons, interest, commission). Start from the affected-user counts in `tier-design` step 9. Mark any expected move without data as a gap.
4. `pre-mortem` (Launch plugin). Depth: Quick check.
   Takes: the tiers, the payback or migration table, and the start date. Hands on: up to eight scored risks such as churn and support load, with action plans for those to fix before launch. PM decides.

Decision points are marked PM decides. PM decides the pricing approach, the tiers and which risks to accept. Record the choice, its owner role and the date, then carry on.

## Output

One combined pack:
- A one paragraph summary at the top. The pricing approach, the tier options, the payback or revenue migration view and the risks.
- Each step's output as its own section.
- Decisions, each with owner role and date.
- Open gaps.
Export: offer to save in the document format the stack profile names.

## Stop rules

- Stop and ask if a step's output says the premise fails, for example: payback is longer than the customer lifetime you can support with data, or the cost inputs are missing.
- Never invent data a later step needs. Mark it as a gap and ask.
- If a step's skill is not installed in this harness, ask the PM to install it or to paste its text or the inputs the step needs, then carry on with what the PM supplies.

## Worked example

See `examples/worked-example.md` for a short outline with consistent numbers.
