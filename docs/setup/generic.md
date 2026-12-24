# Set up in any Agent Skills tool

Every skill in this library follows the open Agent Skills format: a folder named after the skill, with a `SKILL.md` that starts with `name` and `description` front matter. Any tool that reads that format can run these skills.

## Prerequisites

- A tool that supports Agent Skills. Check its docs for the folder it reads skills from.
- The release, or a clone of the repository.

## What is in a skill folder

```
create-prd/
  SKILL.md               name, description, then the 12 sections
  examples/              a worked example
  references/            detail loaded only when needed
  adapters/              tool steps per stack (microsoft-365.md and others)
```

`project-management-tracker` also carries `office-scripts/` (an Excel script) and `adapters/apps-script/` (a Google Apps Script file). They are templates for the PM to install, not scripts the agent runs.

## Install

### Route 1: skills CLI

```
npx skills add abhishekchoudhari/pm-superic-skills
npx skills add abhishekchoudhari/pm-superic-skills --skill create-prd -a <agent>
```

Project install by default; add `-g` for all projects. `npx skills list` shows what is installed.

### Route 2: GitHub CLI

```
gh skill install abhishekchoudhari/pm-superic-skills --all --agent <agent> --scope user
```

`gh skill` finds skills by the `skills/*/SKILL.md` pattern, including the nested `pm-*/skills/` folders in this repository. Several agents share `.agents/skills/` at project scope.

### Route 3: copy folders

Copy folders from `dist/skills/` into your tool's skill folder. If your tool reads `.agents/skills/`, that path also works for Codex, Gemini CLI, Cursor and GitHub Copilot.

### Route 4: paste

With no skill support at all, open a `SKILL.md` and paste it at the start of a chat, followed by your request. The skill still asks its questions and produces the same output.

## Which skills to install

| Need | Install |
|---|---|
| Try the library | `pm-router` and five skills from the plugin you use most |
| Run chains | the chain skill plus every skill it names (listed under its Steps heading) |
| Everything | all of `dist/skills/` (120 skills). Check your tool's limit on the skill list first |

## First prompt to try

```
Use the pm-router skill. We are planning next quarter for a three person payments team. Where do I start?
```

## What it remembers

No setup is needed. Skills learn your tools and numbers as you use them ([how it works](../../STACKS.md#how-it-remembers)). The config is `pm-skills-config.md` in your project folder. If your tool does not find it, name the file in its instructions, or paste its lines at the start of a chat.


## Exports and adapters

- With a shell: pandoc or python-docx make Word, Excel and PowerPoint files. Without one: markdown in chat.
- Adapters load only when the stack names them and the tool has a matching connector. A missing tool changes where output goes; it never stops a skill.

## Troubleshooting

| Symptom | Fix |
|---|---|
| Skill not found | Folder name must equal `name`; check the tool's skill folder |
| Skill never triggers | Name it in your prompt, or use the tool's explicit syntax |
| Front matter rejected | Strict validators accept only `name`, `description`, `license`, `compatibility`, `metadata`, `allowed-tools`. Move other keys under `metadata` |
| Context runs out | Install fewer skills; long skills such as `review-prd` load about 12,000 tokens when used |

## Limits in the standard

- `name`: 1 to 64 lowercase letters, numbers and single hyphens, equal to the folder name.
- `description`: 1 to 1,024 characters.
- Recommended: `SKILL.md` under 500 lines and under about 5,000 tokens, with detail in `references/`.

## Sources

- [Agent Skills specification](https://agentskills.io/specification.md)
- [Skills CLI (npx skills)](https://raw.githubusercontent.com/vercel-labs/skills/HEAD/README.md)
- [Vercel: installing skills](https://vercel.com/docs/agent-resources/skills)
- [GitHub CLI: gh skill install](https://cli.github.com/manual/gh_skill_install)
