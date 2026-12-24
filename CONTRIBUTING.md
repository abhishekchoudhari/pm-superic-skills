# Contributing

Thanks for helping. This library is for product managers, so the rules below keep every skill plain, useful and safe to share. Small fixes can go straight to a pull request. For a new skill, command or larger change, open an issue first so we can agree the approach.

## Pull request basics

- Keep each pull request to one change.
- Follow the patterns already here: skills hold the method, commands run a workflow.
- Every skill needs frontmatter with `name` and `description`. The `name` must match the folder name.
- Every command needs `description` and `argument-hint`.
- Run both checks before you submit: `python3 validate_plugins.py` and `python3 tools/package.py`
- Maintainers check every pull request for names, dashes and product names outside adapters before merging.

## Skill anatomy

Every `SKILL.md` has these 12 sections, in this order, with numbered headings:

1. Role and reader
2. Working rules
3. Setup
4. Depth choice
5. Questions
6. Method
7. Output template
8. Self check
9. Anti-patterns
10. Domain modules
11. What this skill does not do
12. Next steps

The release management skill is the model to copy for structure and tone.

## Worked example

Every skill ships `examples/worked-example.md`. Router and chain skills in pm-all ship a shorter outline.

- It says near the top that the product, the people and every number are invented.
- It shows the prompt, the depth chosen, the questions and answers, the method step by step, the filled output and a gaps list.
- The arithmetic must be correct. Check every sum twice.
- It usually ends with a "Try it yourself" block of prompts a reader can paste.

## Style rules

- **No company or people names** in a skill, command or example. Credits go in `ACKNOWLEDGEMENTS.md` only.
- **No em dashes or en dashes.** Use a colon, a comma, brackets or a full stop. Write ranges with "to".
- **No tool or product names** outside an `adapters/` folder. The one exception is `pm-router/references/setup.md`, which lists common mixes. Say "your data source" or "your document tool".
- **No assistant names in skills.** Say "the assistant you are using". The one exception is a sentence in `pm-all` that starts "In Claude Code" and describes an optional shortcut. The validator checks this.
- **Regulation only as a call-out.** Where it matters, write: "Regulation check: ask your compliance owner whether ... This skill does not state the rule."
- **Label benchmarks and defaults** "(illustrative)" and tell the reader to replace them with their own figure.
- **Plain words and short sentences.** Use tables for comparisons.

## Numbers standard

Any skill that judges, flags, scores or recommends with a number follows three parts. First, list those numbers in a "Numbers this skill uses" table at the end of section 3 (Number, Placeholder, Used for). Second, end the section 7 output template with a "Numbers used" table (Number, Value, Source) where Source is "Yours" or "Placeholder" with a warning mark, and show it in the worked example too. Third, add a pass criterion for this to the thin-input eval case. Market and regulatory numbers carry an owner from risk or compliance, and a skill never presents a placeholder as the team's rule.

## Setup and memory standard

Skills work with no setup, then remember. The `> Config:`, `> Tools:`, `> Numbers:` and `> Export:` lines are identical in every skill that has them, and `validate_plugins.py` holds the exact text and checks it. To change a line, change it there and in every skill.

- Never ask about tools, setup or numbers before starting the work.
- Save only what the PM used or said, after the first yes.
- A skill that needs more than a line of saved settings keeps its layout in `references/config-section.md`.

## Recommend, never block

Skills recommend and the PM decides. If the PM chooses differently, the skill records the choice and its owner in one line and carries on. Avoid gate wording such as "must not proceed", "blocks", "cannot start until" or "required before".

## Pointing to other skills

- A skill that needs another skill names it with its plugin, for example `release-management` (Launch plugin), and says what to do without it, such as "or paste the data".
- Commands may point to skills in other plugins. Name the plugin when you do.

## License

By contributing, you agree that your contributions will be licensed under the [MIT License](LICENSE).
