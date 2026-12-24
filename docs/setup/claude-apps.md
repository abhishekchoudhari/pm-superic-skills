# Set up in the Claude apps (claude.ai and desktop)

In claude.ai and the Claude desktop app, plugins and skills live on your account. Anything you add there is also available in Cowork and syncs to Claude Code.

## Prerequisites

- A Claude plan with skills: Free, Pro, Max, Team or Enterprise.
- Code execution and file creation turned on. Individual plans: Settings, Capabilities. Team and Enterprise: an Owner turns on "Cloud code execution and file creation" and "Skills" in Organization settings, Plugins & skills, Policy tab.
- For a private fork: a connected GitHub account and the Claude GitHub App on that repository.

## Install: three routes

### Route 1: add the marketplace (recommended)

1. Open **Customize > Plugins** (claude.ai/customize/plugins).
2. Select **Add > Add marketplace** and enter `abhishekchoudhari/pm-superic-skills`.
3. On **Discover**, add `pm-all`, then each core plugin you want (`pm-strategy`, `pm-planning`, `pm-discovery`, `pm-build`, `pm-launch`, `pm-analytics`, `pm-growth`, `pm-operations`) and optionally `pm-fintech`. If the core plugins do not appear after adding `pm-all`, add them one by one.
4. For a marketplace you added from github.com, turn on **Sync automatically** to get updates.

### Route 2: upload plugin files

1. Get `dist/plugins/<plugin>.zip`: download it from the repository's Releases page, or build it yourself by running `python3 tools/package.py` in a clone.
2. In **Customize > Plugins**, select **Add > Upload plugin** and choose the zip. Repeat per plugin.

### Route 3: upload single skills

1. Use `dist/skills-zips-foldered/<skill>.zip`, which holds `<skill>/SKILL.md` so the folder name matches the skill name.
2. Go to **Customize > Skills**, select **+**, **Create skill**, **Upload a skill**. Older layouts use **Plugins > Add > Upload plugin**.

Use route 3 only for a handful of skills. Chains expect the other skills to be present.

### Team and Enterprise rollout

- An Owner can add the marketplace in organisation settings and set each plugin to **Not available**, **Available to install**, **Installed by default** or **Required**.
- Owners can also provision single skills to everyone (Organization settings, Plugins & skills, Add, Upload a skill). Provisioned skills are on by default; members can turn them off.
- Enterprise: bundle skills into a plugin and assign the plugin to a group to limit who sees it.
- Members can share skills peer to peer (view only) if the Owner leaves Skill sharing on. "User-created skills" can be turned off on the Policy tab.
- Enterprise security scanning of skills and plugins is on by default where available.

## First prompt to try

```
Which PM skill should I use? A competitor just launched a cheaper plan and our sales team is asking what to say.
```

Claude picks skills from their descriptions. To choose one yourself, type `/`, then `pm-build:create-prd` or part of the name. In chat, plugin commands such as `/pm` load as skills.

## What it remembers

No setup is needed. Skills learn your tools and numbers as you use them ([how it works](../../STACKS.md#how-it-remembers)).

- **Claude Cowork:** work in a project with a folder attached. The skill keeps `pm-skills-config.md` in that folder, so your next session can read it.
- **Claude chat:** the skill gives you a few lines to paste into a Project's instructions. Without a Project, paste them at the start of a chat, or skip this.
- **Set it up in one go:** say "set up my PM skills".


## Connectors and exports

- Adapters work through the connectors on your account (for example a Microsoft 365 or Google Workspace connector). A skill that needs a connector cannot reach it until the connector shows **Connected**.
- With code execution on, skills create Word, Excel and PowerPoint files you download or save through a connector.
- The tracker's scheduled mode runs in Power Automate or Apps Script, not in chat.

## Troubleshooting

| Symptom | Fix |
|---|---|
| Upload fails | Check the zip holds a `SKILL.md`, the folder name matches `name`, and the name has only lowercase letters, numbers and hyphens |
| Skill never triggers | Check it is toggled on in Customize > Skills; call it from the `/` menu |
| Private marketplace not found | Connect GitHub and install the Claude GitHub App on the repository |
| Skills missing in Claude Code | Sign in with your Claude account (not an API key) and run `/reload-plugins` |
| Cannot add plugins | Your Owner controls sources; ask them to make the marketplace available |

## Limits

- Up to 25 marketplaces you add yourself per organisation account.
- Each plugin: up to 5,000 files and 200 MB; 200 MB is also the largest upload.
- Chat ignores plugin agents and hooks; this library uses neither.

## Sources

- [Use skills in Claude](https://support.claude.com/en/articles/12512180-use-skills-in-claude.md)
- [Provision and manage skills for your organization](https://support.claude.com/articles/13119606-provision-and-manage-skills-for-your-organization)
- [Plugins on claude.ai and Cowork](https://claude.com/docs/plugins/overview.md)
- [Plugin feature support across platforms](https://claude.com/docs/plugins/platform-support.md)
