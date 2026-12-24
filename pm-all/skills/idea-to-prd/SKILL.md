---
name: idea-to-prd
description: "Use when the PM has a product idea or request and wants to know if it is worth building, then wants a reviewed PRD. Sizes the opportunity, maps and flags the critical assumptions, drafts the PRD with those assumptions as risks, and reviews it. Triggers: I have an idea, is this worth building, turn this into a PRD, spec this feature, size and spec an idea."
---

# Idea to prd

## Purpose

Sizes the opportunity, maps the assumptions that must hold and flags the critical ones, drafts the PRD, and reviews it.
The PRD carries the critical assumptions with it as risks.

## When to use

You have an idea or request and need a PRD that is backed by evidence and already stress-tested.

Not for a PRD that already exists: run `review-prd` (Build plugin) alone. Not for a new market or country: use the `enter-new-market` chain, then come back here for one feature.

## How to run it

Refer to every step by its skill name. Each step is a separate skill in the library: invoke it by name, or follow its SKILL.md. If a named step's skill is not installed, ask the PM to paste it or install it. In Claude Code the same chain is available as the command `/pm-all:idea-to-prd`, which only points here.

## Questions

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data. In a chain, save once, after the last step.

Ask these in one batch, each with its default. Say "use defaults" to accept every default; a question marked no default still needs an answer.
1. What is the idea, who is it for, and is it a live product or a new one? (no default)
2. What do you already know about the problem: data, feedback, a request, and which of marketing, sales, finance and legal can support it? (default: nothing yet; none confirmed)
3. What objective does it serve, which metric should move with its baseline, and what decision will the sizing feed, by when? (default: none stated, listed as gaps; next planning cycle)
4. Which market or customer group do you size? (default: the group named in the idea)
5. How big is the build: days, weeks or a quarter, and roughly what does a person-week cost? (default: weeks; cost unknown, so the size is compared with the build in person-weeks and the cost is a gap)
6. Who reads the review, and do you want a score (Mode A) or a sponsor challenge (Mode B)? (default: you and engineering, Mode A; B if real money is at stake)

Then offer a run style:
- Step through: pause after each step so the PM can confirm, edit or stop.
- Straight through: run every step and pause only at decision points.
Default: Step through.

## Steps

1. `opportunity-sizing` (Planning plugin). Depth: Deep size (Proxy allocation if you only know a total). For a change to an existing live screen or flow (not a new feature) whose traffic and metric baseline are known, recommend Quick list depth, or skip sizing and carry the baseline and expected lift into step 3; the PM decides, and a skip is recorded as a decision.
   Takes: the idea, the customer group, the objective and what you know. Hands on: a sizing note with a yearly range by year 3, a confidence rating, the inputs, a sensitivity table and gaps. PM decides whether to go on.
2. `assumption-mapping` (Discovery plugin). Mode: existing-product for a live product, new-product for a new one.
   Takes: the idea, the product and segment, the objective and the sizing inputs. Hands on: assumptions by risk area, each with confidence, evidence, a Critical flag and a suggested test. It does not rank, so the Critical rows come first. PM decides which to test before building.
3. `create-prd` (Build plugin). Depth: Low, Medium or High to match the build size (days, weeks, a quarter).
   Takes: the idea, the sizing note, the Critical assumptions, the metric and baseline. Hands on: a first draft PRD. Pass the Critical assumptions in and add each one as a risk yourself (under Edge cases, risks and rollback at High, under Gaps and unknowns at Low and Medium). Open Questions are added only after a walkthrough.
4. `review-prd` (Build plugin). Mode A (score-based diagnostic), or Mode B (sponsor challenge) as chosen in question 6.
   Takes: the PRD draft. Hands on: Mode A gives a score out of 100, adversarial questions and priority fixes; Mode B gives findings with evidence that would settle each and a decision summary. PM decides.

Decision points are marked PM decides. PM decides whether to proceed after sizing and which assumptions to test before building. Record the choice, its owner role and the date, then carry on.

## Output

One combined pack:
- A one paragraph summary at the top. The idea, the size range, the Critical assumptions, the PRD and the review result.
- Each step's output as its own section.
- Decisions, each with owner role and date.
- Open gaps.
Export: offer to save the whole pack in the document format the stack profile names. The pack has no file name of its own, so name it from the idea and the date.

## Stop rules

- Stop and ask if a step's output says the premise fails, for example: sizing says the opportunity is too small to justify the build, or the problem is not confirmed by any evidence.
- Never invent data a later step needs. Mark it as a gap and ask.
- If a step's skill is not installed in this harness, ask the PM to install it or to paste its text or the inputs the step needs, then carry on with what the PM supplies.

## Worked example

See `examples/worked-example.md` for a short outline with consistent numbers.
