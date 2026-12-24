# Harnesses: where the skills run

Every skill in this library is a standard Agent Skills folder (`SKILL.md` with `name` and `description`), so it runs in any tool that reads that format. This page shows what works where, which bundle to use, and the limits that differ. New here? Start with the [setup guide](docs/setup/README.md).

## What works where

| Harness | Skills | Router and chains | Adapters | Scheduled tracker | Export |
|---|---|---|---|---|---|
| [Claude Code](docs/setup/claude-code.md) | Yes, plugins | Yes, plus `/pm` and chain commands | Yes, through MCP connectors | Setup written by the skill; runs in Power Automate or Apps Script | .docx, .xlsx, .pptx through the shell |
| [Claude Cowork and Claude chat](docs/setup/claude-apps.md) | Yes, plugins or uploads | Yes (commands load as skills) | Yes, through account connectors | Setup only; runs in Power Automate or Apps Script | Files through code execution |
| [Copilot Chat](docs/setup/copilot-chat.md) | Yes, personal uploads or plugin | Partial: every step's skill must be installed | Microsoft 365 content the user can open | Setup only; runs in Power Automate | Markdown; Word where Chat can create it |
| [Copilot Cowork](docs/setup/copilot-cowork.md) | Yes, 50 in OneDrive, or all through admin plugins | OneDrive set: 8 of 10 chains, each complete. Admin plugins: all 10 | Microsoft 365 content the user can open | Yes: Copilot Cowork scheduled tasks, or Power Automate | Word, Excel, PowerPoint in OneDrive and SharePoint |
| [Copilot Studio](docs/setup/copilot-studio.md) | Yes, per agent | Partial: put a chain and its steps in one agent | Agent tools and knowledge | Yes: Power Automate flows | Built-in Word, Excel, PowerPoint skills |
| [GitHub Copilot and VS Code](docs/setup/github-copilot.md) | Yes, folders, `gh skill` | Yes | Through MCP servers | Setup only | Through the terminal |
| [ChatGPT and Codex](docs/setup/chatgpt-codex.md) | Yes, folders, uploads or plugins | Yes; Codex lists only part of a large set | Through apps or MCP servers | Setup only | Shell in Codex; downloads in ChatGPT |
| [Gemini CLI](docs/setup/gemini-cli.md) | Yes, folders or install command | Yes, with a consent prompt per skill | Through MCP servers | Setup only | Through the shell |
| [Cursor (Grok Build)](docs/setup/cursor.md) | Yes, folders | Yes | Through MCP servers | Setup only | Through the terminal |
| [Any Agent Skills tool](docs/setup/generic.md) | Yes | Yes if all steps are installed | Where the tool has connectors | Setup only | Shell, or markdown in chat |

"Setup only" means the tracker skill writes the flow or script and the PM installs it in Power Automate or Apps Script. Paste mode works everywhere.

## Which bundle to use

| Bundle | Holds | Use it for |
|---|---|---|
| Repository marketplace (`.claude-plugin/marketplace.json`) | 10 plugins | Claude Code, Claude apps (Add marketplace), Copilot CLI, Codex, Grok Build |
| `dist/skills/` | All 120 skill folders, flat | GitHub Copilot, VS Code, Codex, Gemini CLI, Cursor, any tool; source for single skill zips |
| `dist/plugins/<plugin>.zip` | One Claude plugin per zip | Claude apps, **Upload plugin** |
| `dist/skills-zips/<skill>.zip` | One skill, `SKILL.md` at the zip root, Microsoft file set | Copilot Chat, Copilot Studio, Agent Builder, Copilot Cowork upload |
| `dist/skills-zips-foldered/<skill>.zip` | One skill, `<skill>/SKILL.md` inside, Microsoft file set | Claude apps single skill upload; tools that check the folder name |
| `dist/cowork-core/<skill>/` | 50 skills or fewer, listed in `tools/cowork-core.txt` | Copilot Cowork, OneDrive `/Documents/Cowork/skills/` |
| `dist/m365-apps/<plugin>/` and `dist/m365-apps/<plugin>.zip` | 10 Microsoft 365 app packages, one per plugin (20 skills at most each) | Copilot Cowork and Copilot Chat plugins deployed by an admin |

For one skill in Copilot Chat, Copilot Studio or Agent Builder, upload `dist/skills-zips/<skill>.zip` (`SKILL.md` at the zip root). Where a tool wants the folder name inside the zip, use `dist/skills-zips-foldered/<skill>.zip`. The Microsoft bundles (`skills-zips`, `skills-zips-foldered`, `cowork-core`, `m365-apps`) hold only `SKILL.md`, `references/`, `examples/`, `adapters/*.md` and `office-scripts/`; `dist/skills/` and `dist/plugins/` keep every file. `python3 tools/package.py` builds all of them and prints the size report.

`dist/release/` holds the same bundles as files with unique names, ready to attach to a GitHub release. The [setup guide](docs/setup/README.md) says which one each platform needs.

## Microsoft 365 companies

Start with [docs/setup/microsoft-365.md](docs/setup/microsoft-365.md): route choice, admin checklist, pilot plan and where exports land.

## Known limits and differences

| Topic | Detail |
|---|---|
| Skill count | Copilot Cowork: 50 custom skills per user. Agent Builder: 8 skills per agent. Microsoft 365 app package: 20 skills (one package per plugin; the largest has 18). Codex: the skill list is capped at 2% of context (at most 10,000 tokens); this library's 120 descriptions total about 48,600 characters |
| Description | 1,024 characters in the standard; Claude Code truncates at 1,536. Longest here: 686 |
| `SKILL.md` size | Standard and Claude Code advise under 500 lines; Microsoft advises under 20,000 characters for Chat and requires it in Agent Builder. Every skill here is within both limits (longest about 19,900 characters and 423 lines); `python3 tools/package.py` prints a size report |
| File types | Copilot Chat does not list `.gs`. The Microsoft bundles in `dist/` leave out `*.gs` and `evals/` already; the Apps Script adapter stays in `dist/skills/` and `dist/plugins/` |
| Zip layout | Copilot Chat and Copilot Studio want `SKILL.md` at the zip root (`dist/skills-zips/`). Claude apps check that the folder name matches the skill name (`dist/skills-zips-foldered/`) |
| Explicit call | Claude Code `/plugin:skill`; VS Code, Cursor, Claude chat `/skill`; Codex `$skill`; ChatGPT `@`; Copilot Chat select in Agents & Skills; Gemini asks consent |
| Commands | Only Claude Code runs `commands/`. Elsewhere use the `pm-router` and chain skills in `pm-all` |
| Plugin dependencies | `pm-all` installs the 8 core plugins in Claude Code. Elsewhere install each plugin you need |
| Information Barriers | Microsoft tenants with Information Barriers cannot use skills in Copilot Chat or upload plugins |

## What skills remember

The config is optional and fills in as you use the skills. [`STACKS.md`](STACKS.md#where-the-config-lives) lists where each platform keeps it. Tools that cannot keep a file show you the lines to paste.

## Sources

Each guide lists its own sources. The shared standard: [Agent Skills specification](https://agentskills.io/specification.md).
