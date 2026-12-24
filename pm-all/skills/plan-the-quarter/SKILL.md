---
name: plan-the-quarter
description: "Use when planning week is close and the PM needs goals, a team split and a quarter plan that fit together. Checks the north star metric, drafts objectives and key results, proposes a headcount split across teams and builds the quarter plan. Triggers: quarterly planning, set OKRs, plan next quarter, split headcount, planning week."
---

# Plan the quarter

## Purpose

Checks the north star metric still fits, drafts objectives and key results, compares teams to propose a headcount split, and builds the quarter plan.

## When to use

Planning week is close and the goals, the people and the plan have not been lined up.

Not for a headcount question alone: use `headcount-allocation` (Planning plugin), which needs the teams, the output measure, headcount and loaded cost. Not for a board or investor review: use `quarterly-planning` (Planning plugin) in Mode C.

## How to run it

Refer to every step by its skill name. Each step is a separate skill in the library: invoke it by name, or follow its SKILL.md. If a named step's skill is not installed, ask the PM to paste it or install it. In Claude Code the same chain is available as the command `/pm-all:plan-the-quarter`, which only points here.

## Questions

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data. In a chain, save once, after the last step.

Ask these in one batch, each with its default. Say "use defaults" to accept every default; a question marked no default still needs an answer.
1. Which team or area and which quarter? (no default)
2. What does the product do, who is the customer, how does the business earn money, what moment gives a customer value, and what do you track today, including the current north star, if any? (default for the north star: none, the skill checks candidates; no retention data, listed as a gap)
3. What are the company priorities this quarter, and which metrics does the team own, with baselines? (default: ask once during step 2; baselines unknown, listed as gaps)
4. Which teams are compared, what output counts for each, and what are headcount and loaded cost per person? (no default; output: the skill's row for your domain; with one team, drop step 3; cost unknown: step 3 is skipped, see its skip rule, and cost is a gap, ask your finance owner)
5. What did last quarter deliver, and what carries over? (default: placeholders, listed as gaps)
6. Who reads the plan, what must they decide and by when, and are there constraints or dependencies to flag, including a seasonal or deadline window that fixes a ship date? (default: your manager; none known, listed as gaps)

Then offer a run style:
- Step through: pause after each step so the PM can confirm, edit or stop.
- Straight through: run every step and pause only at decision points.
Default: Step through.

## Steps

1. `north-star-metric` (Analytics plugin). Depth: Standard.
   Takes: the product, customer, how the business earns money and the current metric. Hands on: the game type, candidates scored on seven criteria with the current metric among them, a data check, three to five input metrics with owners, and guardrails. PM decides keep or change.
2. `brainstorm-okrs` (Planning plugin). Depth: Quick.
   Takes: the chosen metric, the company priorities and the team metrics with baselines. Hands on: three alternative sets of key results, each marked as a commitment or a learning milestone, with a recommendation. PM picks one set.
3. `headcount-allocation` (Planning plugin). Depth: Allocation plan.
   Takes: the team list, headcount, loaded cost per person and the output measure (the chosen key results guide which fits). Hands on: output per cost for each team over historic and forecast quarters, a proposed split that ranks hires by the marginal output of the last hire, an alternative split and trade offs. PM decides the split and how teams map to objectives.
   Skip rule: if loaded cost per person is unknown, skip this step. Pass the current headcount split to step 4 unchanged, and list cost and the output per cost comparison as gaps.
4. `quarterly-planning` (Planning plugin). Mode: A (Team), or B if the PM owns several teams (this is the decision step).
   Takes: the chosen key results, the team split (or the current split, if step 3 was skipped), last quarter results, carry over work and any seasonal or deadline window. Hands on: KR checks, including whether each target sits on the correct side of its baseline, and date-fixed items checked against the capacity before any window. At Mode B, a quarter plan with strategic context, a last quarter scorecard, strategic bets, a capacity split in percent that sums to 100%, cross-functional commitments, decisions for leadership alignment, leading and lagging KPIs, a roll-up of each team's OKRs to the group objective with any uncovered KPI flagged (team KRs not set in step 2 are drafted from the bets for each team lead to confirm), and gaps. Mode A (one team) gives its own team plan. PM decides.

Decision points are marked PM decides. PM decides the metric, the final key results and the headcount split. Record the choice, its owner role and the date, then carry on.

## Output

One combined pack:
- A one paragraph summary at the top. The metric choice, the key results, the headcount split and the quarter plan.
- Each step's output as its own section.
- Decisions, each with owner role and date.
- Open gaps.
Export: offer to save in the document format the stack profile names.

## Stop rules

- Stop and ask if a step's output says the premise fails, for example: the north star check says the metric does not fit the product, or there are more objectives than the team can cover.
- Never invent data a later step needs. Mark it as a gap and ask.
- If a step's skill is not installed in this harness, ask the PM to install it or to paste its text or the inputs the step needs, then carry on with what the PM supplies.

## Worked example

See `examples/worked-example.md` for a short outline with consistent numbers.
