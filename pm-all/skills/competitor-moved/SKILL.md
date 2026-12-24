---
name: competitor-moved
description: "Use when a competitor has launched something, cut a price or changed its message and the PM needs to understand it, judge their own defences and arm the team. Writes a competitor brief, a moat check, five positioning ideas and a battlecard. Triggers: competitor launched, a rival cut prices, competitor changed positioning, we need a battlecard this week."
---

# Competitor moved

## Purpose

Briefs you on the move, tests how strong your defensive position is, offers five positioning ideas, and writes a battlecard for sales and support.

## When to use

A competitor launched, cut a price or changed its message, and you need a response plan the team can use this week.

Not for a one time sourced profile of one competitor: use `competitor-analysis` (Strategy plugin). Not when you already know the response and only need the card: use `competitive-battlecard` (Launch plugin), which needs the competitor, your product and segment, any deal data, who uses it and the usual contract.

## How to run it

Refer to every step by its skill name. Each step is a separate skill in the library: invoke it by name, or follow its SKILL.md. If a named step's skill is not installed, ask the PM to paste it or install it. In Claude Code the same chain is available as the command `/pm-all:competitor-moved`, which only points here.

## Questions

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data. In a chain, save once, after the last step.

Ask these in one batch, each with its default. Say "use defaults" to accept every default; a question marked no default still needs an answer.
1. Which competitor, what did it do, and where did you see it? (no default)
2. What is your product, and which of your customer groups is most exposed? (default: the product in the stack profile; the largest group)
3. What do you believe your edge is today, what can you prove, and which other competitors take your users or deals? (default: ask during step 2; only what you paste, the rest hypotheses; none)
4. Who needs the battlecard: sales, support or both? (default: both)
5. Do you have deal data, call notes or customer feedback, and what is the usual contract (seats, term, add-ons)? (default: none, patterns marked as hypotheses; one typical customer size)
6. Who reviews the claims in the battlecard? (default: you, then your legal or compliance owner)

Then offer a run style:
- Step through: pause after each step so the PM can confirm, edit or stop.
- Straight through: run every step and pause only at decision points.
Default: Step through.

## Steps

1. `competitor-intelligence-brief` (Strategy plugin). Depth: Quick scan.
   Takes: the competitor and the move. Hands on: period snapshot, product and pricing moves with fact kept apart from inference, a response (ignore, monitor, accelerate or reframe) on each product move, an impact on us for pricing, strategic implications and gaps.
2. `competitive-moats` (Strategy plugin). Depth: Quick scan.
   Takes: the brief, your product area, the competitors that take your deals and your stated edge. Hands on: a moat scorecard with score, evidence and trend, the strongest and weakest moat, and one defence move. PM decides.
3. `positioning-ideas` (Launch plugin). Depth: Standard set.
   Takes: the moat view, the exposed group, the competitor set and what you can prove. Hands on: a competitor map, five positioning ideas scored for distinct, valued and provable, a recommendation and a test plan. PM decides.
4. `competitive-battlecard` (Launch plugin). Depth: Standard card.
   Takes: the chosen positioning, the brief and the deal data. Hands on: a battlecard with a comparison, a price comparison for a typical customer, where we win and they win, objection answers, landmine questions and win and loss patterns. PM decides which claims go in.

Decision points are marked PM decides. PM decides which position to take and which claims go into the battlecard. Record the choice, its owner role and the date, then carry on.

## Output

One combined pack:
- A one paragraph summary at the top. The brief, the defense view, the positioning choice and the battlecard.
- Each step's output as its own section.
- Decisions, each with owner role and date.
- Open gaps.
Export: offer to save in the document format the stack profile names.

## Stop rules

- Stop and ask if a step's output says the premise fails, for example: the brief rests on rumor with no source, or the move does not touch any of your customer groups.
- Never invent data a later step needs. Mark it as a gap and ask.
- If a step's skill is not installed in this harness, ask the PM to install it or to paste its text or the inputs the step needs, then carry on with what the PM supplies.

## Worked example

See `examples/worked-example.md` for a short outline with consistent numbers.
