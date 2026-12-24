# Set up in ChatGPT and OpenAI Codex

ChatGPT and Codex share one plugin directory. Standalone skills work in the ChatGPT desktop app, the Codex CLI and the IDE extension; skills bundled in plugins also work in ChatGPT on the web, desktop and mobile.

## Prerequisites

- **ChatGPT:** a Business, Enterprise, Healthcare or Edu workspace with skills turned on by an admin.
- **Codex:** the Codex CLI, IDE extension or app, signed in.

## Where Codex loads skills from

| Scope | Path |
|---|---|
| Repository | `.agents/skills/` in each folder from where you start up to the repo root |
| Personal | `~/.agents/skills/` |
| Admin | `/etc/codex/skills/` |

Older guides mention `~/.codex/skills/`; current docs name `~/.agents/skills/`.

## Install

### Codex: plugin marketplace

```
codex plugin marketplace add abhishekchoudhari/pm-superic-skills
```

Then install `pm-all` and the plugins you need from the plugin list. OpenAI accepts Claude-compatible manifests and the ChatGPT app reads `.claude-plugin/marketplace.json` as a legacy marketplace. If the add fails, use the folder route.

### Codex: folders

Copy the plugin's skill folders from `dist/skills/` into `.agents/skills/` (team, committed) or `~/.agents/skills/` (personal). Or run `npx skills add abhishekchoudhari/pm-superic-skills -a codex` from the project.

### ChatGPT workspace

1. Open **Plugins**, then the **Skills** tab, and upload a skill from your computer (one skill zip, `dist/skills-zips-foldered/<skill>.zip`), or add the PM plugins once your admin has published them.
2. To share, open the skill's menu (**...**), **Share**, then pick people or groups.
3. Workspace admins publish plugins to roles: **Plugins**, **Personal**, the menu, **Publish**.

## Keep the skill list small in Codex

Codex shows skills to the model in a list capped at 2% of the context window (8,000 characters if unknown); `skills.max_context_tokens` raises it to at most 10,000 tokens. Descriptions in this library add up to about 48,600 characters for all 120 skills, so Codex will shorten descriptions and may leave some skills out. Install only the plugins you use, for example `pm-all` plus `pm-build` and `pm-analytics`.

## First prompt to try

Codex CLI or IDE:

```
$create-prd Write a short PRD for a sort option on saved addresses. Use defaults.
```

`/skills` lists skills. In ChatGPT, type `@` to pick a skill, or just describe the job.

## What it remembers

No setup is needed. Skills learn your tools and numbers as you use them ([how it works](../../STACKS.md#how-it-remembers)).

- **Codex:** the config is `pm-skills-config.md` in the repository root. If Codex does not find it, add one line to `AGENTS.md`: `PM skills config: pm-skills-config.md`.
- **ChatGPT:** the skill gives you a few lines to paste into a Project's instructions.


## Connectors and exports

- Adapters work through ChatGPT apps (connectors) or MCP servers configured for Codex. Otherwise, paste or upload.
- Codex exports through the shell (pandoc or python-docx). ChatGPT can return files for download.
- The scheduled tracker runs in Power Automate or Apps Script.

## Troubleshooting

| Symptom | Fix |
|---|---|
| Skill missing from `$` list | Too many skills for the list budget; remove plugins you do not use |
| Skill marked "Needs Review" or "Blocked" in ChatGPT | Workspace scanning flagged it; ask your admin |
| "Not available in this session" | Check the workspace permissions for using and installing skills |
| Two skills with the same name | Codex does not merge them; remove the older copy |
| Plugin changes not visible in the ChatGPT desktop app | Restart the app |

## Limits

- `name` and `description` are required; describe when the skill should and should not trigger.
- ChatGPT admins (Enterprise and Edu) control five permissions: enable skills, uploading, sharing, publishing to the workspace, and installing.
- Uploaded skills are scanned; blocked skills cannot be used.

## Sources

- [Build skills (ChatGPT and Codex)](https://learn.chatgpt.com/docs/build-skills)
- [Skills in ChatGPT](https://help.openai.com/articles/20001066)
- [Package your plugin](https://developers.openai.com/plugins/build/plugins.md)
- [Skills CLI (npx skills)](https://raw.githubusercontent.com/vercel-labs/skills/HEAD/README.md)
