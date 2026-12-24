---
name: enter-new-market
description: "Use when the PM is weighing a new country, region or segment and needs a size, a first segment, a go or no go call, an entry route and a go to market plan. Triggers: should we enter this market, expand to a new country, new region, size a new market, entry plan for leadership."
---

# Enter new market

## Purpose

Sizes the market, picks the first segment, makes the go or no go call, recommends how to enter, and builds the go to market plan.

## When to use

Leadership has asked whether to enter a new market and you need a structured answer.

Not for choosing between several candidate markets: use `market-entry` (Launch plugin) at Entry pack or `where-to-grow-next` (Strategy plugin), then run this chain for the one you pick. Not for a launch in a market you already serve: use `gtm-strategy` (Launch plugin) alone.

## How to run it

Refer to every step by its skill name. Each step is a separate skill in the library: invoke it by name, or follow its SKILL.md. If a named step's skill is not installed, ask the PM to paste it or install it. In Claude Code the same chain is available as the command `/pm-all:enter-new-market`, which only points here.

## Questions

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data. In a chain, save once, after the last step.

Ask these in one batch, each with its default. Say "use defaults" to accept every default; a question marked no default still needs an answer.
1. Which market, what do you sell there, and what does entering mean (new country, region or segment)? (no default)
2. What do you know about customers there (B2B or B2C), and how will you reach them? (default: nothing yet, so every segment is a hypothesis; your current channels only)
3. What budget, team time and launch date can the first year use, and what result at six months would make you stop? (default: up to five people for six months (illustrative); 90 days from now; the first gate)
4. What does the home business look like: paying customers, average revenue per customer, gross margin, repeat purchases in the first year, win rate? (default: unknown, listed as gaps)
5. Who decides go or no go, and by when? (default: leadership, by role; next planning cycle)
6. Is any vendor or partner already in view, and how soon is entry needed? (default: none; within two quarters)

Then offer a run style:
- Step through: pause after each step so the PM can confirm, edit or stop.
- Straight through: run every step and pause only at decision points.
Default: Step through.

## Steps

1. `opportunity-sizing` (Planning plugin). Depth: Deep size.
   Takes: the market, the offer and the decision date. Hands on: a sizing note with a yearly range by year 3, confidence, inputs and a sensitivity table. PM decides.
2. `market-segments` (Strategy plugin). Mode: market-segments.
   Takes: the market, the size and what you know about customers. Hands on: three to five segments with a recommended target and runner up (scored out of 25), and what would change the choice. PM decides.
3. `market-entry` (Launch plugin). Depth: Entry plan (this is the decision step).
   Takes: the first segment, the home business, the budget and the reach. Hands on: a go, conditional go, wait or no-go call with a gate, attractiveness and ease scores, a beachhead check, the wedge product, phases with gates, localisation and the main risks. It hands the beachhead, wedge and gate date to the next step. PM decides.
4. `build-buy-partner` (Planning plugin). Depth: Quick call (Full comparison for multi year spend).
   Takes: the beachhead, the wedge and the gate date from step 3, and any vendor or partner in view. Hands on: a recommended route (build, buy or partner) with the top two risks. PM decides.
5. `gtm-strategy` (Launch plugin). Depth: Standard plan.
   Takes: the chosen route and segment, the customer value and the budget. Hands on: a go to market plan with channels, message, a cost cap, targets and checkpoints, 90 day phases and risks.

Decision points are marked PM decides. PM decides go or no go after sizing, the first segment, the call and the entry route. Record the choice, its owner role and the date, then carry on.

## Output

One combined pack:
- A one paragraph summary at the top. The size, the segments, the call, the entry route, the plan and the go or no go record.
- Each step's output as its own section.
- Decisions, each with owner role and date.
- Numbers used by each step: the Numbers used table from each called skill, carried through with its Source column (Yours or Placeholder). A Placeholder source means the team has not confirmed the value.
- Open gaps.
Export: offer to save in the document format the stack profile names.

## Stop rules

- Stop and ask if a step's output says the premise fails, for example: sizing says the market is too small, no segment shows a reachable group of customers, or `market-entry` returns a wait or no-go call (steps 4 and 5 then run only if the PM says so).
- Never invent data a later step needs. Mark it as a gap and ask.
- If a step's skill is not installed in this harness, ask the PM to install it or to paste its text or the inputs the step needs, then carry on with what the PM supplies.

## Worked example

See `examples/worked-example.md` for a short outline with consistent numbers.
