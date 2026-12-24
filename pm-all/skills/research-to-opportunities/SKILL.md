---
name: research-to-opportunities
description: "Use when the PM has finished customer interviews and needs to turn the notes into opportunities, the riskiest assumptions and the next experiments. Summarises each interview, synthesises patterns, builds an opportunity solution tree, flags critical assumptions and proposes experiments. Has a pre-research route for starting discovery on a new problem: sizing, an interview script, assumptions and a one-page discovery charter. Triggers: interviews are done, what did we learn, synthesise research, what should we test next, start discovery, discovery charter."
---

# Research to opportunities

## Purpose

Summarises each interview, finds patterns across them, builds an opportunity tree, flags the critical assumptions, and proposes experiments.

## When to use

You have done interviews and need a clear picture of what to work on next and how to test it.

Starting discovery with no interviews yet: use the pre-research route below, then come back with the notes. For interview questions alone, use `interview-script` (Discovery plugin). Not for one transcript: use `summarize-interview` (Discovery plugin) alone.

## How to run it

Refer to every step by its skill name. Each step is a separate skill in the library: invoke it by name, or follow its SKILL.md. If a named step's skill is not installed, ask the PM to paste it or install it. In Claude Code the same chain is available as the command `/pm-all:research-to-opportunities`, which only points here.

## Questions

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data. In a chain, save once, after the last step.

Ask these in one batch, each with its default. Say "use defaults" to accept every default; a question marked no default still needs an answer.
1. How many interviews, who were the participants (may names appear?), and where are the notes: paste, files or your research tool? (no default; default for the notes: paste; participant ID and role only)
2. What goal and decision did the research serve? (default: understand a problem space)
3. Which outcome should the opportunity tree aim at, with metric, baseline, target and date? (default: the outcome named in the goal; the rest listed as gaps)
4. Is this a live product or a new product idea? (default: live product)
5. How much time do you have, and may real users see a test on the live product? (default: two weeks, no live test)
6. Who joins the decision on what to test, and which of marketing, sales, finance and legal can support a test? (default: you and your designer; none confirmed)

If question 1 is answered "none yet", offer the pre-research route instead of the steps.

Then offer a run style:
- Step through: pause after each step so the PM can confirm, edit or stop.
- Straight through: run every step and pause only at decision points.
Default: Step through.

## Steps

1. `summarize-interview` (Discovery plugin). Depth: Standard per interview. Full (with a tally) only when 2 to 5 transcripts arrive together; with more than 5, run Standard per interview and let step 2 do the cross-interview tally.
   Takes: one set of notes at a time (and an assumption list or script if you have one). Hands on: a filled summary per interview with the jobs mentioned, importance and satisfaction ratings, numbers ready for opportunity scoring and, when an assumption list or script was supplied, an assumption check.
2. `user-research-synthesis` (Discovery plugin). Format: Full synthesis report.
   Takes: all the summaries, the goal and the decision. Hands on: themes with frequency, intensity and confidence, segment patterns, what works and what fails, recommendations and decision readiness.
3. `opportunity-solution-tree` (Discovery plugin). Depth: Quick (Standard for 5 or more interviews, illustrative).
   Takes: the themes and the outcome. Hands on: a checked outcome, opportunities ranked, and candidate solutions for the top ones. PM decides.
4. `assumption-mapping` (Discovery plugin). Mode: existing-product, or new-product if there is no live product.
   Takes: the chosen opportunity and its solutions. Hands on: assumptions by risk area with confidence, evidence, a Critical flag and a suggested test. It does not rank, so the Critical rows come first. PM decides.
5. `brainstorm-experiments` (Discovery plugin). Mode: existing-product, or new-product if there is no live product (this is the decision step).
   Takes: the Critical assumptions and whether real users may see a test. Hands on: experiment options, each with a metric and a success threshold. PM decides.

## Pre-research route

Use it when discovery on a problem is starting and no interviews have happened. It ends before step 1.

- P1. `opportunity-sizing` (Planning plugin). Depth: Quick list (Deep size if the result will fund a team).
  Takes: the problem and the segment. Hands on: customers affected and value at stake, with sources and gaps.
- P2. `interview-script` (Discovery plugin). Depth: Standard (Full for more than two segments).
  Takes: the goal, the decision and the segment. Hands on: learning goals, a timed script and the note template.
- P3. `assumption-mapping` (Discovery plugin). Mode: new-product, or existing-product for a live product.
  Takes: the problem and the idea so far. Hands on: Critical assumptions. Add any the script does not cover to the script. PM decides which go in.
- P4. Fill the one-page charter in `references/discovery-charter.md`: problem, sizing, why now, hypotheses, week plan and when each function joins. PM decides the week plan and the owner.

Then pause. The pack is the charter with the three outputs behind it. When the interviews are done, the PM returns with the notes and the run starts at step 1, using the charter's hypotheses as the assumption list.

Decision points are marked PM decides. PM decides which opportunity to pursue and which experiments to run. Record the choice, its owner role and the date, then carry on.

## Output

One combined pack:
- A one paragraph summary at the top. The summaries, the themes, the tree, the Critical assumptions and the experiment options.
- Each step's output as its own section.
- Decisions, each with owner role and date.
- Numbers used by each step: the Numbers used table from each called skill, carried through with its Source column (Yours or Placeholder). A Placeholder source means the team has not confirmed the value.
- Open gaps.
Export: offer to save in the document format the stack profile names.

## Stop rules

- Stop and ask if a step's output says the premise fails, for example: the interviews show no repeated pattern, or fewer than three people support the top opportunity.
- Never invent data a later step needs. Mark it as a gap and ask.
- If a step's skill is not installed in this harness, ask the PM to install it or to paste its text or the inputs the step needs, then carry on with what the PM supplies.

## Worked example

See `examples/worked-example.md` for a short outline with consistent numbers.
