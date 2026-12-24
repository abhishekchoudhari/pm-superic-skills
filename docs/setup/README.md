# Setup: start here

The skills are plain instruction files in the open Agent Skills format. They do not depend on one assistant or one AI model. Pick your platform, install, and run a short check. There is nothing to configure: skills learn your tools as you use them.

## 1. Pick your platform

| You use | Quickest way in | All 120 skills? | Full guide |
|---|---|---|---|
| **Claude Code** | `/plugin marketplace add abhishekchoudhari/pm-superic-skills`, then `/plugin install pm-all@pm-superic-skills` | Yes, with `pm-fintech` added | [Claude Code](claude-code.md) |
| **Claude Cowork and Claude chat** | **Customize > Plugins > Add marketplace** | Yes | [Claude apps](claude-apps.md) |
| **Microsoft 365 Copilot, whole team** | Your admin uploads the `m365-<plugin>.zip` packages, and each user turns the plugins on | Yes | [Microsoft 365](microsoft-365.md) |
| **Microsoft 365 Copilot Cowork, just you** | Copy the folders in `copilot-cowork.zip` to OneDrive `/Documents/Cowork/skills/` | 50, with 8 full chains | [Copilot Cowork](copilot-cowork.md) |
| **Microsoft 365 Copilot Chat, just you** | Upload single skills from `single-skills-microsoft.zip` | A few at a time | [Copilot Chat](copilot-chat.md) |
| **Copilot Studio agent** | Add a few skills to one agent | A few per agent | [Copilot Studio](copilot-studio.md) |
| **GitHub Copilot, VS Code** | `gh skill install abhishekchoudhari/pm-superic-skills --all --agent github-copilot --scope user` | Yes | [GitHub Copilot](github-copilot.md) |
| **Codex** | `gh skill install abhishekchoudhari/pm-superic-skills <skill> --agent codex --scope user` | Install what you use: Codex shortens long skill lists | [ChatGPT and Codex](chatgpt-codex.md) |
| **ChatGPT workspace** | Upload skills from `single-skills-foldered.zip` | A few at a time, or plugins through your admin | [ChatGPT and Codex](chatgpt-codex.md) |
| **Gemini CLI** | `gh skill install abhishekchoudhari/pm-superic-skills --all --agent gemini-cli --scope user` | Yes | [Gemini CLI](gemini-cli.md) |
| **Cursor** | `gh skill install abhishekchoudhari/pm-superic-skills --all --agent cursor --scope user` | Yes | [Cursor](cursor.md) |
| **Something else** | Copy the folders in `all-skills.zip` to the tool's skills folder | Yes | [Any Agent Skills tool](generic.md) |

`gh skill` is part of the [GitHub CLI](https://cli.github.com/manual/gh_skill_install) and is in preview, so its options may change. Without it, use `all-skills.zip`.

"GitHub Copilot" and "Microsoft 365 Copilot" are different products with different installs. Coding in an editor means GitHub Copilot. Word, Teams and Outlook mean Microsoft 365 Copilot.

## 2. Get the right file

Skip this if your row above is a command. Otherwise download from the repository's **Releases** page. The full guides use the folder names in the last column, which you get by running `python3 tools/package.py` in a clone.

| Release file | Holds | Folder in `dist/` |
|---|---|---|
| `m365-<plugin>.zip` (10 files) | One Microsoft 365 app package per plugin. Upload as it is | `m365-apps/` |
| `copilot-cowork.zip` | 50 skill folders for Copilot Cowork | `cowork-core/` |
| `single-skills-microsoft.zip` | One zip per skill for Copilot Chat, Copilot Studio and Agent Builder | `skills-zips/` |
| `single-skills-foldered.zip` | One zip per skill for ChatGPT and the Claude apps | `skills-zips-foldered/` |
| `all-skills.zip` | All 120 skill folders, for any other tool | `skills/` |
| `<plugin>.zip` (10 files) | One plugin per file for the Claude apps | `plugins/` |

Unzip the `copilot-cowork`, `single-skills` and `all-skills` files once. Upload what is inside, not the outer zip.

## 3. Start using it

No setup is needed. Paste your input, or name a tool you have connected. After the output, the skill offers to remember the tools and numbers you used, so the next skill does not ask.

To do it in one go, say **"set up my PM skills"** and pick a mix, such as Microsoft 365 and Jira, or Google Workspace, Jira and Slack. [`STACKS.md`](../../STACKS.md#how-it-remembers) explains what is saved and where.

"Claude Cowork" and "Microsoft 365 Copilot Cowork" are different products with different installs.

## 4. Check that it works

Run these three prompts in a new chat. They are the same on every platform.

| # | Prompt | You should see |
|---|---|---|
| 1 | `Which PM skill should I use to write a spec for a small change?` | It names `create-prd` |
| 2 | `Use the create-prd skill. Write a short PRD for a sort option on saved addresses. Use defaults.` | A structured PRD that ends with a "Numbers used" table |
| 3 | `Use the idea-to-prd skill for a sort option on saved addresses. Use defaults.` | It works through sizing, assumptions, the PRD and a review, and pauses for your decision |

To check the memory, follow prompt 2 with `We keep PRDs in our wiki. Remember that.` It should save `Docs`, or show you the line to keep.

Prompt 1 needs `pm-router`. Prompt 3 needs `idea-to-prd`, `opportunity-sizing`, `assumption-mapping`, `create-prd` and `review-prd`. If you installed only a few skills, run prompt 2 with one you have.

| If this happens | Do this |
|---|---|
| A generic answer with no "Numbers used" table | The skill did not load. Name it in the prompt or pick it from the skills menu, then start a new chat |
| A chain asks you to paste a step | That step's skill is not installed. Install it, or paste the input |
| Some skills are missing from the list | Your platform limits the list. Install only the plugins you use |
| It cannot create a Word or Excel file | Copy the markdown into your document. Headings and tables carry over |

## What changes between platforms

The method, questions, templates and decision rules are the same files everywhere. These parts differ:

- **How you call a skill.** Plain words work everywhere. Shortcuts such as `/pm` exist only in Claude Code.
- **Which tools it can reach.** This depends on the connectors your assistant has, not on the skill.
- **Depth of the answer.** Models differ. A smaller model may skip steps in a long chain. If so, run the chain's skills one at a time.
- **Files.** Some platforms create Word and Excel files. Others return markdown.

[`HARNESSES.md`](../../HARNESSES.md) lists the limits per platform. [`STACKS.md`](../../STACKS.md) covers the tool connections.
