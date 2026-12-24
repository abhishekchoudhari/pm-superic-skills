# Set up in Gemini CLI

Gemini CLI loads Agent Skills from your workspace and your home folder, and from installed extensions. Since 18 June 2026 the unpaid tier and Google One users have moved to Antigravity CLI; this guide covers Gemini CLI for paid and work accounts.

## Prerequisites

- Gemini CLI installed and signed in.
- Git, if you install from the repository.

## Where skills load from

| Tier (lowest to highest) | Path |
|---|---|
| Extension skills | inside installed extensions |
| User | `~/.gemini/skills/` or `~/.agents/skills/` |
| Workspace (shared through the repo) | `.gemini/skills/` or `.agents/skills/` |

If two skills share a name, the higher tier wins; inside one tier `.agents/skills/` beats `.gemini/skills/`.

## Install

### Route 1: copy folders (fastest for many skills)

1. Download the release and open `dist/skills/`.
2. Copy the skill folders you want into `~/.gemini/skills/` (personal) or `.agents/skills/` in the repository (team).
3. In a session, run `/skills reload`, then `/skills list`.

### Route 2: install one skill from the repository

```
gemini skills install https://github.com/abhishekchoudhari/pm-superic-skills.git --path pm-build/skills/create-prd
```

Add `--scope workspace` to install for the project. `--consent` skips the security prompt; leave it off the first time so you see what you approve.

### Route 3: link a local folder

```
/skills link ./pm-superic-skills/pm-build/skills/create-prd --scope user
```

## First prompt to try

```
Use the create-prd skill to write a short PRD for a sort option on saved addresses. Use defaults.
```

Gemini calls `activate_skill` and asks you to confirm. It shows the skill's name, purpose and the folder it will read. Approve to continue.

## Chains and the router

Each skill in a chain asks for its own activation consent. Expect four or five prompts in a chain such as `metric-dropped`. Each prompt names the folder the skill will read, so you can check it before you approve.

## What it remembers

No setup is needed. Skills learn your tools and numbers as you use them ([how it works](../../STACKS.md#how-it-remembers)). The config is `pm-skills-config.md` in the repository root. If the tool does not find it, add one line to `GEMINI.md`: `PM skills config: pm-skills-config.md`.


## Connectors and exports

- Adapters work through MCP servers configured in Gemini CLI; otherwise paste or upload.
- Exports use the shell: pandoc or python-docx.
- The scheduled tracker runs in Power Automate or Apps Script; the Google Workspace adapter covers Apps Script.

## Troubleshooting

| Symptom | Fix |
|---|---|
| Skill not listed | Run `/skills list all`; check the folder name matches `name`; run `/skills reload` |
| Skill disabled | `/skills enable <name>` (user scope by default) |
| Wrong copy loads | A workspace copy overrides a user copy with the same name |
| Too many prompts | Install fewer skills, or approve the consent once per session |

## Limits

- No numeric limits published. Only names and descriptions load at start; the full `SKILL.md` loads on activation.
- Descriptions over 1,024 characters break the Agent Skills standard; all skills here are under 700.

## Sources

- [Gemini CLI: Agent Skills](https://geminicli.com/docs/cli/skills/)
- [Gemini CLI: Managing Agent Skills](https://geminicli.com/docs/cli/using-agent-skills/)
- [Agent Skills specification](https://agentskills.io/specification.md)
