# Set up in Cursor (now the Grok Build desktop app)

In December 2026 Cursor was renamed: the editor becomes the Grok Build desktop app, and its agents and sessions carry over. Cursor documentation links now redirect to the Grok Build docs. The steps below work in both the Cursor editor and Grok Build.

## Prerequisites

- Cursor 3.17 or later, or the Grok Build desktop app or terminal.
- Git, if you install from the repository.

## Where skills load from

| Scope | Paths |
|---|---|
| Project | `.cursor/skills/`, `.agents/skills/` (Grok Build terminal: `.grok/skills/`) |
| Personal | `~/.cursor/skills/`, `~/.agents/skills/` (Grok Build terminal: `~/.grok/skills/`) |
| Third party | `~/.claude/skills/`, `~/.codex/skills/` and Claude plugin folders, when "Include third-party Plugins, Skills, and other configs" is on |

## Install

### Route 1: reuse a Claude Code install

If you already installed the plugins in Claude Code, turn on **Settings > Rules, Skills, Subagents > Include third-party Plugins, Skills, and other configs**. Grok Build also reads Claude Code marketplaces and plugins without setup.

### Route 2: copy folders

1. Open `dist/skills/` from the release.
2. Copy the skill folders you want into `.cursor/skills/` (team, committed) or `~/.cursor/skills/` (personal).
3. Start a new agent chat and type `/` to check they are listed.

### Route 3: command line

```
npx skills add abhishekchoudhari/pm-superic-skills -a cursor
gh skill install abhishekchoudhari/pm-superic-skills --all --agent cursor
```

Both install into the project by default; add `-g` (npx) or `--scope user` (gh) for all projects.

## First prompt to try

In Agent chat:

```
/opportunity-sizing We want to add a paid export feature for business users. Is it worth it? Use defaults.
```

The agent also picks a skill when your request matches its description.

## What it remembers

No setup is needed. Skills learn your tools and numbers as you use them ([how it works](../../STACKS.md#how-it-remembers)). The config is `pm-skills-config.md` in the repository root. If the tool does not find it, add a project rule: `PM skills config: pm-skills-config.md in the repo root.`


## Connectors and exports

- Adapters work through MCP servers you add in settings; otherwise paste or upload.
- Exports use the terminal: pandoc or python-docx.
- The scheduled tracker runs in Power Automate or Apps Script.

## Troubleshooting

| Symptom | Fix |
|---|---|
| Duplicate skills in the list | You have the same skill in `.cursor/skills/` and `~/.claude/skills/`; keep one copy or turn off third-party configs |
| Context fills up at the start | Every skill's front matter loads at start. Install only the plugins you use |
| The CLI agent does not see plugin skills | Plugin skills load in the editor; for the CLI copy the folders into `.cursor/skills/` |
| Skill not found after an update | Restart the agent chat |

## Limits

- No numeric limits published. Front matter of every installed skill loads at the start of a chat, so 120 skills cost context.
- Follow the Agent Skills rules: folder name equals `name`, description up to 1,024 characters. All skills here comply.

## Sources

- [The New Stack: Cursor becomes Grok Build](https://thenewstack.io/spacex-cursor-grok-build/)
- [Grok Build: skills, plugins and marketplaces (archived copy)](https://techdevnotes.com/releases/xai-docs/20260627-001703Z-72eb2b735b78/content/pages/build/features/skills-plugins-marketplaces.md)
- [Cursor forum: skills auto-loaded from other agents](https://forum.cursor.com/t/excessive-token-usage-cursor-auto-loads-too-many-skills-from-claude-skills-at-conversation-start/160677)
- [Where agent skills are stored, checked November 2026](https://flaviocopes.com/ai-glossary/agent-skills/)
- [GitHub CLI: gh skill install](https://cli.github.com/manual/gh_skill_install)
- [Skills CLI (npx skills)](https://raw.githubusercontent.com/vercel-labs/skills/HEAD/README.md)
