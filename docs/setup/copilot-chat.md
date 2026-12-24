# Set up in Microsoft 365 Copilot Chat

Copilot Chat accepts Agent Skills in two ways: personal skills each user uploads, and skills that arrive inside a plugin an admin deploys. For a whole team, read [microsoft-365.md](microsoft-365.md) first.

## Prerequisites

- A Microsoft Copilot (Premium) licence. Skills are not available to Copilot Chat (Basic) users.
- Permission to open **Agents & Skills** in your tenant.
- Your tenant does not use Microsoft Purview Information Barriers. In tenants with Information Barriers, skills are not supported in Copilot Chat, personal or plugin.

## Install personal skills

Personal upload is one skill at a time, so use it for a few skills you use often.

1. Take `dist/skills-zips/<skill>.zip` for each skill you want. `SKILL.md` sits at the root of the zip with no enclosing folder, and Apps Script files are already left out. Only a tool that checks the folder name needs `dist/skills-zips-foldered/<skill>.zip`.
2. In Copilot Chat, open **Agents**, then **More agents**. Select the drop-down next to **Add**, then **Upload skill**.
3. Add the zip (or a bare `SKILL.md` if the skill has no other files) and select **Upload**.
4. Open **Agents & Skills** to check it is listed. Leave "Let Copilot use this skill automatically" on if you want Copilot to pick it from a normal conversation.

Good first set: `pm-router`, `create-prd`, `opportunity-sizing`, `meeting-notes` and `executive-stakeholder-update`, or whichever skills your team runs weekly.

## Install through a plugin (admin)

Skills in a Microsoft 365 app package (the `agentSkills` list in the manifest) reach users as a plugin. Use the per-plugin packages in `dist/m365-apps/<plugin>.zip` (10 packages, at most 20 skills each, for example `dist/m365-apps/pm-all.zip` for the router and chains) and follow the admin steps in [microsoft-365.md](microsoft-365.md). Microsoft notes that Chat and Cowork support must each be checked, so test the plugin in Chat after deployment.

## First prompt to try

Select the skill in **Agents & Skills**, or just ask:

```
Use the create-prd skill. Write a short PRD for a sort option on saved addresses. Use defaults.
```

## What it remembers

No setup is needed. Skills learn your tools and numbers as you use them ([how it works](../../STACKS.md#how-it-remembers)). Copilot Chat skills cannot keep a file, so the skill shows you the lines. Paste them at the start of a chat, or keep `pm-skills-config.md` in OneDrive and attach it.


## Connectors and exports

- Copilot works over the Microsoft 365 content you can already open. The `adapters/microsoft-365.md` files describe reads and writes by capability; where Chat cannot do a step, the skill falls back to paste or upload.
- Skill scripts run without network access, cannot install packages and cannot make signed-in calls. This library's skills do not depend on running scripts.
- Exports: the skill offers a Word document. If Chat cannot create the file in your tenant, copy the markdown into Word.
- Uploaded skill files are stored in tenant-scoped SharePoint Embedded containers; sensitivity labels are kept.

## Troubleshooting

| Symptom | Fix |
|---|---|
| No **Upload skill** option | Check you have the Premium licence and that your tenant has no Information Barriers |
| Upload rejected | `SKILL.md` must be at the zip root; remove any enclosing folder. Check the name is lowercase letters, numbers and hyphens |
| Upload rejected for the tracker skill | A zip you built yourself contains a `.gs` file (Apps Script), which is not on the accepted file list. Use `dist/skills-zips/project-management-tracker.zip`, which leaves it out |
| A skill never triggers | Select it explicitly in **Agents & Skills**; check automatic use is on |
| A chain stops at a step | The next skill is not installed. Upload it, or paste its output when asked |

## Limits

- `name`: 1 to 64 lowercase letters, numbers and hyphens. `description`: 1 to 1,024 characters. All skills here comply.
- Microsoft recommends `SKILL.md` under 20,000 characters. Every skill in this library is under that (the longest is about 19,900); `python3 tools/package.py` prints a size report.
- Accepted resource types include `.md`, `.json`, `.csv`, `.docx`, `.xlsx`, `.pptx`; scripts `.py`, `.js`, `.ts`, `.sh`. `.gs` is not listed.
- Microsoft does not publish a count limit for personal skills on this page.

## Sources

- [Build skills for Microsoft 365 Copilot Chat](https://learn.microsoft.com/plugins/build-copilot-chat-skills)
- [Create and edit skills with Copilot](https://support.microsoft.com/en-us/microsoft-365-copilot/create-edit-skills-copilot)
- [Administrator guide: plugins](https://learn.microsoft.com/plugins/administrator-guide)
