# Set up in Claude Code

Claude Code is the reference harness for this library. The repository ships a plugin marketplace file (`.claude-plugin/marketplace.json`), so you install plugins by name and get updates from the repository.

## Prerequisites

- Claude Code installed and signed in (terminal, desktop app Code tab, or the VS Code extension).
- Access to GitHub, since the marketplace is a GitHub repository.

## Install

1. Add the marketplace once:

   ```
   /plugin marketplace add abhishekchoudhari/pm-superic-skills
   ```

2. Install the bundle. `pm-all` declares the eight core plugins as dependencies, so Claude Code installs them at the same scope:

   ```
   /plugin install pm-all@pm-superic-skills
   ```

3. Optional: add the Fintech pack.

   ```
   /plugin install pm-fintech@pm-superic-skills
   ```

4. Pick a scope when asked. User scope gives you the plugins in every project. Project scope writes `.claude/settings.json` so the whole repository team gets them enabled.
5. Type `/` and check that `/pm` and skills such as `/pm-build:create-prd` appear.

From your shell, without opening a session:

```
claude plugin install pm-all@pm-superic-skills
```

### Team and organisation rollout

- **Project scope.** Commit `.claude/settings.json`. Committing enables the plugin but does not download it: each teammate runs `claude plugin install pm-all@pm-superic-skills --scope project` once per clone.
- **Organisation.** An admin can pre-install or require plugins through managed settings, and can allowlist or block marketplaces. See the organisation page in the sources.
- **Accounts.** Plugins added to your claude.ai account also sync into Claude Code as `<name>@synced` at the next session start.

### Without the plugin system

Copy the folders from `dist/skills/` into `~/.claude/skills/` (personal) or `.claude/skills/` (one project). Skills then run as `/create-prd` without a plugin prefix. Chain and router commands are not included this way; the router and chain skills in `pm-all` still work.

## First prompt to try

```
/pm We are thinking about a sort option on saved addresses. Where do I start?
```

Or call a skill directly: `/pm-planning:opportunity-sizing`. You can also describe the job in plain words and Claude loads the matching skill from its description.

## What it remembers

No setup is needed. Skills learn your tools and numbers as you use them ([how it works](../../STACKS.md#how-it-remembers)). The first time there is something worth keeping, the skill asks, then writes `pm-skills-config.md` in the folder you are working in.

- **Use it everywhere:** move the file to your home folder.
- **Share it with your team:** keep it in the repository. If the repository is public, add it to `.gitignore` instead.
- **Set it up in one go:** run `/pm-all:setup`, or say "set up my PM skills".


## Connectors and exports

- Adapters use whatever MCP connectors your session has. Without them, skills fall back to paste or upload.
- Exports run in the local shell: `pandoc file.md -o file.docx` if pandoc is installed, otherwise python-docx. Files never overwrite; the date goes in the file name.
- The tracker's scheduled mode runs outside Claude Code (Power Automate or Apps Script). The skill writes the setup; you install the flow.

## Updates

Auto-update is off by default for third-party marketplaces. Turn it on in `/plugin`, Marketplaces tab, or update by hand:

```
claude plugin update pm-all@pm-superic-skills
```

Run `/reload-plugins` to apply in an open session.

## Troubleshooting

| Symptom | Fix |
|---|---|
| `/pm` not in the `/` menu | Run `/reload-plugins`, then open `/plugin`, Errors tab |
| "Enabled in project settings but not installed" | Run the `claude plugin install ... --scope project` line once in that clone |
| Private fork will not clone | Claude Code never prompts for git credentials; sign in with `gh auth login` or set up an SSH key first |
| Too much context used | Run `claude plugin details pm-all` to see the per-session token cost; disable plugins you do not use |
| A skill does not trigger | Call it by name with `/plugin:skill`, or name the skill in your prompt |

## Limits

- The skill listing truncates `description` plus `when_to_use` at 1,536 characters. The longest description in this library is 611 characters.
- The docs advise keeping `SKILL.md` under 500 lines. Every skill here is within that (the longest is 423 lines).
- `claude -p` and other non-interactive runs cannot use `/plugin`; install from the shell first.

## Sources

- [Claude Code: Skills](https://code.claude.com/docs/en/skills.md)
- [Claude Code: Install and manage plugins](https://code.claude.com/docs/en/discover-plugins.md)
- [Claude Code: Plugin marketplaces](https://code.claude.com/docs/en/plugin-marketplaces.md)
- [Plugin feature support across platforms](https://claude.com/docs/plugins/platform-support.md)
