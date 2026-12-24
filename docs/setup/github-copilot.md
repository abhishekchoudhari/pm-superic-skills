# Set up in GitHub Copilot and VS Code

GitHub Copilot reads Agent Skills in VS Code agent mode, the Copilot CLI, the Copilot cloud agent, code review, JetBrains IDEs and Visual Studio. Skills live in folders in your repository or your home directory.

## Prerequisites

- A GitHub Copilot plan, and VS Code with Copilot Chat, or the Copilot CLI.
- For the CLI route: GitHub CLI with the `gh skill` command.
- Your organisation's Copilot policy allows the marketplace or folders you plan to use.

## Where skills load from

| Scope | Paths |
|---|---|
| Project (shared through the repo) | `.github/skills/`, `.claude/skills/`, `.agents/skills/` |
| Personal (all projects) | `~/.copilot/skills/`, `~/.agents/skills/` |

## Install: three routes

### Route 1: GitHub CLI

```
gh skill install abhishekchoudhari/pm-superic-skills --all --agent github-copilot --scope user
```

`gh skill` finds skills by the `skills/*/SKILL.md` pattern, including nested paths such as `pm-build/skills/create-prd`. Drop `--all` and name one skill to install it alone, for example `gh skill install abhishekchoudhari/pm-superic-skills create-prd`. Add `--pin <tag>` to stay on a release. Default scope is project.

### Route 2: Copilot CLI plugins

```
copilot plugin marketplace add abhishekchoudhari/pm-superic-skills
copilot plugin install pm-all@pm-superic-skills
```

The Copilot CLI accepts marketplaces hosted on GitHub. If it does not read this repository's `.claude-plugin/marketplace.json`, use route 1 or 3.

### Route 3: copy folders

Copy the folders from `dist/skills/` into `.github/skills/` (team) or `~/.copilot/skills/` (just you). Commit `.github/skills/` so the cloud agent and teammates get the same skills.

## First prompt to try

In VS Code chat (agent mode), type `/` and pick a skill, or:

```
/create-prd for a sort option on saved addresses. Use defaults.
```

Copilot also loads a skill on its own when your request matches its description.

## What it remembers

No setup is needed. Skills learn your tools and numbers as you use them ([how it works](../../STACKS.md#how-it-remembers)). The config is `pm-skills-config.md` in the repository root. If the tool does not find it, add one line to `.github/copilot-instructions.md`: `PM skills config: pm-skills-config.md in the repo root.` Do not commit it to a public repository.


## Connectors and exports

- Adapters work where you have an MCP server configured for the tool (for example a Microsoft 365 or Atlassian server). Otherwise skills fall back to paste or upload.
- Exports use the terminal: `pandoc file.md -o file.docx` if installed, else python-docx.
- The scheduled tracker runs outside Copilot (Power Automate or Apps Script); the skill writes the setup.

## Troubleshooting

| Symptom | Fix |
|---|---|
| Skill missing from the `/` menu | The `name` must match the folder name exactly; invalid names fail silently |
| Skill not picked up in the CLI or cloud agent | Check it is in `.github/skills/`, `.claude/skills/` or `.agents/skills/` and committed |
| Marketplace blocked | Your organisation policy restricts marketplace access; use route 3 |
| Too many skills crowd the context | Install only the plugins you need (copy only those folders) |

## Limits

- `name`: up to 64 lowercase letters, numbers and hyphens, equal to the folder name. `description`: up to 1,024 characters. All skills here comply.
- No published limit on the number of skills.
- Optional fields `argument-hint`, `user-invocable`, `disable-model-invocation` and `context: fork` work in VS Code; this library does not need them.

## Sources

- [GitHub Docs: About agent skills](https://docs.github.com/en/copilot/concepts/agents/about-agent-skills)
- [VS Code: Use Agent Skills](https://code.visualstudio.com/docs/agent-customization/agent-skills.md)
- [VS Code: Agent Skills reference](https://code.visualstudio.com/docs/agents/reference/agent-skills-reference.md)
- [GitHub CLI: gh skill install](https://cli.github.com/manual/gh_skill_install)
- [GitHub Docs: Finding and installing plugins for Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/plugins-finding-installing)
