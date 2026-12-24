---
name: weekly-update
description: "Use at the end of the week when the PM wants metrics turned into a short update leaders can read in a minute. Defines the metrics and targets, explains what moved with growth accounting and drafts the update. Nothing is sent. Triggers: write my weekly update, exec update, metrics pulse, status update with numbers."
---

# Weekly update

## Purpose

Defines the metrics and their targets, explains what moved, and writes the update for your leaders.

## When to use

You send a regular update and want the numbers and the story to match.

Not for a board or investor update: use `executive-stakeholder-update` (Operations plugin) in MODE C. Not for choosing what to track: use `product-metrics-dashboard` (Analytics plugin) alone, which needs the product or feature, who reads it and any existing metrics.

## How to run it

Refer to every step by its skill name. Each step is a separate skill in the library: invoke it by name, or follow its SKILL.md. If a named step's skill is not installed, ask the PM to paste it or install it. In Claude Code the same chain is available as the command `/pm-all:weekly-update`, which only points here.

## Questions

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data. In a chain, save once, after the last step.

Ask these in one batch, each with its default. Say "use defaults" to accept every default; a question marked no default still needs an answer.
1. Which product area and which week? (no default)
2. Where are the metrics: connected source, pasted table or file? Paste this week's numbers and the last period's. (default: pasted table)
3. Which three to five metrics matter most, what is the active event and dormancy threshold, and are the targets agreed? (default: the north star and its inputs if you have them; if you have none, run `north-star-metric` (Analytics plugin) first or paste them; the skill's dormancy default)
4. What did you ship or decide this week, what is blocked or at risk, and what changed in product, pricing or acquisition? (default: none)
5. Who reads the update, in what channel, and how often? (default: your manager, by message, weekly)
6. Anything you want asked of the readers, and anything sensitive to address, such as a miss or a team change? (default: no ask; nothing sensitive)

Then offer a run style:
- Step through: pause after each step so the PM can confirm, edit or stop.
- Straight through: run every step and pause only at decision points.
Default: Step through.

## Steps

1. `product-metrics-dashboard` (Analytics plugin). Mode: metric-framework. If the metrics, definitions and targets are already agreed, skip this step and use them as the comparison; say so, and the PM decides. Run dashboard-design only if the PM asks for the dashboard to be built.
   Takes: the metrics the PM names, with the product and who reads the dashboard. Hands on: the four metric layers and a definition, baseline, target with its timeframe and alert threshold for each metric. The PM supplies this week's numbers; the update uses the targets as the comparison.
2. `growth-accounting` (Analytics plugin). Depth: Standard. Run this step only when the headline metric is an active-user count. Otherwise skip it, say so, and take the drivers from what changed this week (question 4).
   Takes: the PM's user data and the active user definition. Hands on: a growth accounting table for four periods, a diagnosis of what drove the change in the main metric, and one action.
3. `executive-stakeholder-update` (Operations plugin). Mode: MODE A (Quick check), or MODE B if the readers are leadership.
   Takes: this week's numbers with the targets, the drivers, what shipped and what is at risk. Hands on: a draft update. MODE A gives a TL;DR, what shipped, blockers and risks, metrics pulse and decisions needed. MODE B gives a headline, scorecard, strategic progress, misses and decisions needed. PM decides.

Decision points are marked PM decides. PM decides what to say and what to ask of the readers. Record the choice, its owner role and the date, then carry on.

## Output

One combined pack:
- A one paragraph summary at the top. The metric view, the drivers and the update, as a draft for you to review. Nothing is sent.
- Each step's output as its own section.
- Decisions, each with owner role and date.
- Open gaps.
Export: offer to save in the document format the stack profile names.

## Stop rules

- Stop and ask if a step's output says the premise fails, for example: the numbers do not reconcile between steps, or a headline metric has no baseline.
- Never invent data a later step needs. Mark it as a gap and ask.
- If a step's skill is not installed in this harness, ask the PM to install it or to paste its text or the inputs the step needs, then carry on with what the PM supplies.

## Worked example

See `examples/worked-example.md` for a short outline with consistent numbers.
