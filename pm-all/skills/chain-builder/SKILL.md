---
name: chain-builder
description: "Use when none of the ready made chains fit and the PM wants to run their own sequence of 2 to 6 skills, or describes a job and wants a chain proposed. Checks each named skill exists, warns about gaps between steps, waits for approval, runs one batch of questions and one combined pack, then offers to save the chain for the team. Triggers: chain these skills, run these skills in order, build a workflow, custom chain."
---

# Chain builder

## Purpose

Runs a sequence of existing skills as one guided workflow. The PM either lists the skills in order or describes the job and gets a proposed chain to approve first. For example: `opportunity-sizing > assumption-mapping > create-prd`, or "I need to decide whether to cut the free plan".

## When to use

None of the ready made chains fit, or your team has its own sequence it repeats.

## How to run it

Refer to every step by its skill name. Each step is a separate skill in the library: invoke it by name, or follow its SKILL.md. If a named step's skill is not installed, ask the PM to paste it or install it. In Claude Code the same chain is available as the command `/pm-all:chain`, which only points here.

## Questions

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data. In a chain, save once, after the last step.

Merge the questions each chosen skill asks at its chosen depth into one batch of at most 6, each with a default. Keep every question that has no default. Where two skills ask the same thing, ask it once. Read the stack profile first and skip what it answers. Then offer a run style:
- Step through: pause after each step so the PM can confirm, edit or stop.
- Straight through: run every step and pause only at decision points.
Default: Step through.

## Build the chain

1. If skills were listed, split on ">" and keep that order. If a job was described, propose 2 to 6 skills.
2. If the listed skills are the same skills, in the same order, as a ready made chain, ignoring any recommendation step (metric-dropped, idea-to-prd, feedback-to-roadmap, launch-ready, plan-the-quarter, research-to-opportunities, competitor-moved, pricing-change, enter-new-market, weekly-update), name that chain and offer it first. The PM chooses; switch without argument. A chain needs at least 2 skills: if only one is listed, offer to run that skill on its own, or to add a second.
3. Check every named skill exists in the installed plugins. For a name that does not exist, say so, suggest the closest existing skill, and let the PM choose. If a skill sits in a plugin that is not part of pm-all (for example the Fintech plugin), say so and ask the PM to install it.
4. For each pair of neighbours, check that the previous step produces what the next step takes. If not, warn once in one line, say what the PM would need to supply, and carry on with the PM's choice.
5. If the chain has more than 6 steps, recommend splitting it into two runs. The PM decides.
6. Show the chain in order, listed or proposed, with one line on why each step is there. Wait for the PM to approve, reorder, swap or drop steps. Do not run before approval.

## Steps

Number the approved skills. For each step state the skill with its plugin "(<Label> plugin)", the depth or mode, what it takes from the previous step and what it hands on. Use the skill's own name for the depth, mode or format, as written in its Depth choice or Mode choice section, and choose each depth with that skill's own picking rule for this request: go deeper than the default when the rule says so (for example several transcripts together, 5 or more research inputs, a leadership reader, existing payers affected) and say why in a few words. Use the default only when the rule gives no reason to go deeper. Read what each skill takes and hands on from its own output template. Mark decision points "PM decides". Plugin labels: Strategy, Planning, Discovery, Build, Launch, Analytics, Growth, Operations, Fintech.

## Output

One combined pack:
- A one paragraph summary at the top.
- Each step's output as its own section.
- Decisions, each with owner role and date.
- Open gaps.
Export: offer to save in the document format the stack profile names.

## Stop rules

- Stop and ask if a step's output says the premise fails, for example sizing is too small or the problem is not confirmed.
- Never invent data a later step needs. Mark it as a gap and ask.
- If a step's skill is not installed in this harness, ask the PM to install it or to paste its text or the inputs the step needs, then carry on with what the PM supplies.

## Save as a team chain

After the pack, offer once: "Save this chain as a reusable skill for your team?" The PM decides. If yes:
1. Ask for the chain name and the folder the PM names (a skills folder, or a commands folder if the PM's harness uses slash commands). Accept a name only if it uses lowercase letters, digits and hyphens, is at most 64 characters, and does not match an existing skill or command in that folder or in the ready made chains. If it matches, ask for another name. Never overwrite a file without a clear yes to the overwrite.
2. Write the text in the same shape as the ready made chains. For a skill: a folder named after the chain with a SKILL.md (frontmatter with name matching the folder and a description that says what it does and when to use it, then Purpose, When to use, Questions, Steps, Output, Stop rules), under 70 lines. For a command: frontmatter with description and argument-hint, then the same sections. It holds the skill order, depths, generic questions and stop rules only, never this run's answers.
3. Show the full file text in the chat and ask whether to save it. Write the file only after a yes to that text, then say where it was written.

## Worked example

See `examples/worked-example.md` for a short outline with consistent numbers.
