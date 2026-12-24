---
name: launch-ready
description: "Use when a launch date is set and the PM wants one checked plan: a pre-mortem on risks, a staged release plan, a go to market plan and customer release notes. Triggers: we launch on a date, launch readiness, are we ready to ship, plan the release and the notes, find launch risks."
---

# Launch ready

## Purpose

Looks for what could go wrong, plans the release steps, plans the go to market, and writes the release notes.
Later steps start from the risks and the release plan where the skill can use them.

## When to use

A feature or product is close to launch and you want one checked plan instead of four separate ones.

Not for release notes alone: use `release-notes` (Launch plugin) with the changelog. Not for a country or market you have not yet built for: use the `enter-new-market` chain.

## How to run it

Refer to every step by its skill name. Each step is a separate skill in the library: invoke it by name, or follow its SKILL.md. If a named step's skill is not installed, ask the PM to paste it or install it. In Claude Code the same chain is available as the command `/pm-all:launch-ready`, which only points here.

## Questions

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data. In a chain, save once, after the last step.

Ask these in one batch, each with its default. Say "use defaults" to accept every default; a question marked no default still needs an answer.
1. What is launching, in which market or segment, on what date, and where is the list of what shipped (tickets, changelog or PRD)? (no default)
2. Who is it for, roughly how many, and which channels reach them? (default: existing customers, in product and email)
3. What is the rollout approach (all at once or staged), and can the change be switched off without a new deployment? (default: staged; no)
4. Who owns each of engineering, design, go to market and support, is the date fixed and why, and what would failure look like? (default: roles only, to be named; not fixed; low adoption, missed revenue, damaged reputation)
5. What does success look like at day 90, and what is its baseline? (default: unknown, listed as a gap)
6. Who reads the release notes, in what voice, what is the version name and release date, and does any change need user action? (default: customers, friendly voice; placeholder version; inferred from the tickets and listed as gaps)

Then offer a run style:
- Step through: pause after each step so the PM can confirm, edit or stop.
- Straight through: run every step and pause only at decision points.
Default: Step through.

## Steps

1. `pre-mortem` (Launch plugin). Depth: by its picking rule: Quick check for a small reversible change, Standard analysis for a launch to all users or one that touches money or personal data, Full workshop when it is hard to reverse, has a fixed date tied to a commitment or involves several teams (this is the decision step).
   Takes: the launch description, date and any PRD or plan. Hands on: risks scored and sorted, with a mitigation, owner and date for those to fix before launch, plus a revisit plan, and unspoken worries at Standard or Full (the Quick check has none). PM decides.
2. `release-management` (Launch plugin). Depth: Standard plan (Quick check for a small reversible change).
   Takes: the risks, the rollout approach and who is affected. Hands on: a rollout ladder with go, pause and rollback triggers, a rollback plan, a readiness checklist and a communications timeline.
3. `market-launch-playbook` (Launch plugin). Depth: Standard plan. For a small reversible change with no market or segment to enter, recommend dropping this step; the PM decides.
   Takes: the release plan, the audience, the day 90 target and the owners. Hands on: a launch plan with readiness by workstream, phases and gates, targets by phase, owners and a 90 day view.
4. `release-notes` (Launch plugin). Depth: Standard notes.
   Takes: what shipped, the audience, the voice, and the release dates from the plan. Hands on: notes written for customers, with breaking changes and deprecations checked, a traceability list and a list of gaps.

Decision points are marked PM decides. PM decides which risks to accept, which to fix first, and whether the date holds. Record the choice, its owner role and the date, then carry on.

## Output

One combined pack:
- A one paragraph summary at the top. The risks and decisions, the release plan, the launch plan and the notes.
- Each step's output as its own section.
- Decisions, each with owner role and date.
- Open gaps.
Export: offer to save in the document format the stack profile names.

## Stop rules

- Stop and ask if a step's output says the premise fails, for example: the pre-mortem shows a risk with no owner and no mitigation that affects customers or money.
- Never invent data a later step needs. Mark it as a gap and ask.
- If a step's skill is not installed in this harness, ask the PM to install it or to paste its text or the inputs the step needs, then carry on with what the PM supplies.

## Worked example

See `examples/worked-example.md` for a short outline with consistent numbers.
