# Set up in Microsoft 365 Copilot Cowork

Cowork reads custom skills from your OneDrive and plugin skills from packages your admin deploys. It also creates Word, Excel and PowerPoint files in OneDrive and SharePoint, and can run prompts on a schedule. For a whole team, read [microsoft-365.md](microsoft-365.md) first.

## Prerequisites

- A Microsoft 365 Copilot licence and access to Cowork. Admins grant access through usage-based billing and a spending policy that selects Cowork.
- OneDrive for work.
- No Information Barriers in the tenant if you want plugins (see the admin guide).

## Route A: your own skills in OneDrive (up to 50)

Cowork allows up to 50 custom skills, so use the `dist/cowork-core/` bundle (50 skills or fewer). The list is in `tools/cowork-core.txt` and in [microsoft-365.md](microsoft-365.md). It holds 8 of the 10 chains, each with every step it needs. `competitor-moved` and `enter-new-market` need the admin route or a swap. The bundle leaves out Apps Script files and evals. Swap skills in or out to fit your team, keeping the total at 50 or fewer.

1. In OneDrive, open `Documents`. Create `Cowork`, then `skills` inside it if they do not exist. The folder is often not created for you.
2. Copy each skill folder from `dist/cowork-core/` into `/Documents/Cowork/skills/`, so you get `/Documents/Cowork/skills/create-prd/SKILL.md`. Keep the folder name equal to the skill `name`.
3. Start a new Cowork conversation. Cowork discovers custom skills at the start of each session.
4. Check the skills on the Plugins page: select the filter next to the search bar, then **Skills**.

Alternative: on the Plugins page select **Add > Upload** and add `dist/skills-zips/<skill>.zip` per skill (`SKILL.md` at the archive root). Cowork validates it and saves it to your OneDrive.

To share a skill: open its detail page, **Share**, pick specific people, **Publish**. Select **Share** again after edits so recipients get the update.

## Route B: the PM plugins from your admin

Your admin uploads the per-plugin packages from `dist/m365-apps/<plugin>.zip` (10 packages, since a package holds at most 20 skills; `pm-all` carries the router and chains) and deploys them to your group. Admin-deployed plugins arrive turned off: open **Cowork > Sources & Skills > Plugins** and turn each one on. This route carries all 120 skills without using your 50 custom slots.

## First prompt to try

```
I have weekly retention cohorts in the attached Excel file. Is retention getting better or worse? Save the result as a Word document in my OneDrive.
```

Or start with the router: "Which PM skill should I use for our quarterly planning?"

## What it remembers

No setup is needed. Skills learn your tools and numbers as you use them ([how it works](../../STACKS.md#how-it-remembers)). To keep it between sessions:

1. Save the lines the skill gives you as `/Documents/Cowork/pm-skills-config.md` (outside the `skills` folder).
2. Add this to your Cowork custom instructions: `My PM skills config is in /Documents/Cowork/pm-skills-config.md.` Type `/` in custom instructions to reference the file directly.


## Scheduled tracker

Cowork can run a prompt on a schedule ("every weekday at 8 AM, run project-management-tracker in sync mode on the tracker workbook"). Manage it under **Automations > Scheduled**. Each run acts as you, and by default asks before it sends mail, posts a message or changes a shared system. The Power Automate route in the tracker's Microsoft 365 adapter stays available for runs without Cowork.

## Troubleshooting

| Symptom | Fix |
|---|---|
| Skills do not appear | Start a new conversation; check the path is `/Documents/Cowork/skills/<name>/SKILL.md` |
| Validation fails | Missing `SKILL.md`, invalid YAML, a name that does not match the folder, or a name that is not lowercase with hyphens |
| A duplicate gets a number added | A skill with that name exists; remove the older copy |
| Over the 50 limit | Remove skills you do not use, or ask your admin for the plugin route |
| Cannot find skill files after creating in Cowork | Open the skill under Customize, Skills, then **Open in OneDrive** or **Download skill file** |

## Limits

- Up to 50 custom skills per user.
- Uploads: a `.md` up to 1 MB; an archive up to 10 MB compressed, 50 MB uncompressed, 100 files.
- Plugin packages: up to 20 skills each; up to 20 companion files per skill, 5 MB per file, 10 MB in total; no hidden files. Every plugin here fits (the largest has 18 skills).
- Microsoft advises a `SKILL.md` body under about 5,000 tokens. The longest skills here are just under 20,000 characters, roughly that size.
- Tool and skill calls count towards usage-based billing. Microsoft does not validate custom skills.
- Custom plugins do not run in Cowork on mobile.

## Sources

- [Customize Copilot Cowork](https://learn.microsoft.com/en-us/microsoft-365/copilot/cowork/cowork-customize)
- [Copilot Cowork common questions](https://learn.microsoft.com/en-ca/microsoft-365/copilot/cowork/cowork-faq)
- [Cowork plugin development](https://learn.microsoft.com/en-us/microsoft-365/copilot/cowork/cowork-plugin-development)
- [Copilot Camp: Cowork skills](https://microsoft.github.io/copilot-camp/pages/copilot-cowork/01-cowork-skills/)
- [Community thread: location of custom skills](https://techcommunity.microsoft.com/discussions/microsoft365copilot/location-of-custom-skills---cannot-find-them-in-onedrive/4521239)
- [Cowork admin governance](https://learn.microsoft.com/en-us/microsoft-365/copilot/cowork/cowork-admin-governance)
