---
name: feedback-to-roadmap
description: "Use when the PM has a pile of customer feedback or feature requests and needs a ranked, outcome-based roadmap. Finds themes, groups requests behind the problems they hide, prioritises the options and shapes an outcome roadmap. Triggers: too much feedback, feature requests piling up, what goes on the roadmap, turn feedback into a roadmap, rank requests."
---

# Feedback to roadmap

## Purpose

Finds themes in customer feedback, groups feature requests behind the problems they hide, ranks the options, and shapes a roadmap around outcomes.

## When to use

You have feedback from several sources and need to decide what goes on the roadmap and why.

Not for a sentiment read on one source: use `customer-sentiment-analysis` (Discovery plugin). Not for a roadmap you already have and only need to reshape: use `outcome-roadmap` (Planning plugin), which needs the roadmap with quarters, the company objectives, baselines and any fixed dates.

## How to run it

Refer to every step by its skill name. Each step is a separate skill in the library: invoke it by name, or follow its SKILL.md. If a named step's skill is not installed, ask the PM to paste it or install it. In Claude Code the same chain is available as the command `/pm-all:feedback-to-roadmap`, which only points here.

## Questions

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data. In a chain, save once, after the last step.

Ask these in one batch, each with its default. Say "use defaults" to accept every default; a question marked no default still needs an answer.
1. Where is the feedback, about how much is there, and is there a survey export or importance and satisfaction ratings? (no default; none)
2. What period, customer groups and product area does it cover? (default: last 90 days (illustrative), all groups, general)
3. What outcome and metric matter most this period, and what are the company objectives in a line? (default: retention; objectives inferred and listed as gaps)
4. How many accounts are in the target segment, and is any request tied to a contract, renewal or promise? (default: unknown, demand shown as account counts only; none)
5. How much capacity is there, in person-weeks, and is anything already committed or fixed, such as a promised date? (default: unknown, effort shown with no capacity check; nothing committed)
6. Do you have a current roadmap to reshape, how many months should it cover, and who reads it? (default: no roadmap, the ranked picks become the list; 3 months; the team and leadership)

Then offer a run style:
- Step through: pause after each step so the PM can confirm, edit or stop.
- Straight through: run every step and pause only at decision points.
Default: Step through.

## Steps

1. `customer-feedback-analysis` (Discovery plugin). Depth: Standard.
   Takes: the raw feedback, the period and the product area. Hands on: problem clusters with counts per month, trend labels and an evidence appendix of quotes.
2. `analyze-feature-requests` (Discovery plugin). Depth: Standard.
   Takes: the clusters, the request list, the goal and metric, and the account count. Hands on: themes (problems) with requests, accounts and share of target accounts, a score, top picks and a not now list.
3. `feature-prioritization` (Planning plugin). Depth: Deep (this is the decision step).
   Takes: the themes as items, the objective and metric, capacity and what is committed. Hands on: a scored table, top picks with effort in person-weeks, trade offs (with the Deep sensitivity result on the cut line added as a line there) and what is left out. PM decides.
4. `outcome-roadmap` (Planning plugin). Depth: Standard.
   Takes: the current roadmap with quarters (or the top picks as the list), the company objectives, baselines and any fixed dates. Hands on: each item turned into an outcome and marked keep, merge, park or later, then outcomes by quarter with metric, baseline, target and guardrail. PM decides.

Skip rule: if the only input is a structured survey (preference shares, rankings, best-worst or reach-combination tables) with no tickets, verbatims or request list, skip steps 1 and 2. Pass the surveyed items straight to step 3 as items, with their preference shares or reach in place of share of target accounts, and say in the pack which steps were skipped and why.

Decision points are marked PM decides. PM decides the ranking and what stays off the roadmap, and names the sign off owner. Record the choice, its owner role and the date, then carry on.

## Output

One combined pack:
- A one paragraph summary at the top. The themes, the grouped problems, the ranking, the roadmap and what was left out.
- Each step's output as its own section.
- Decisions, each with owner role and date.
- Numbers used by each step: the Numbers used table from each called skill, carried through with its Source column (Yours or Placeholder). A Placeholder source means the team has not confirmed the value.
- Open gaps.
Export: offer to save in the document format the stack profile names.

## Stop rules

- Stop and ask if a step's output says the premise fails, for example: the feedback is too thin to show any theme, or the top problem is not linked to the chosen outcome.
- Never invent data a later step needs. Mark it as a gap and ask.
- If a step's skill is not installed in this harness, ask the PM to install it or to paste its text or the inputs the step needs, then carry on with what the PM supplies.

## Worked example

See `examples/worked-example.md` for a short outline with consistent numbers.
