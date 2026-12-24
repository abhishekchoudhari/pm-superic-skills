# Microsoft 365 end to end: a company on Microsoft 365 and Copilot

This guide is for a product team whose work runs entirely on Microsoft 365 and Copilot. It covers which Copilot surface to use, what the tenant admin sets up, a pilot plan, and where outputs land. Harness detail is in [copilot-chat.md](copilot-chat.md), [copilot-cowork.md](copilot-cowork.md) and [copilot-studio.md](copilot-studio.md).

## 1. Choose a route

| Route | Who installs | Skills | Good for | Watch out for |
|---|---|---|---|---|
| Copilot Chat personal skills | Each user | One upload per skill | Trying 3 to 5 skills | Needs Microsoft Copilot (Premium); not available with Information Barriers; chains need every step's skill |
| Cowork OneDrive skills | Each user | Up to 50, from `dist/cowork-core/` | A pilot PM who wants files made in OneDrive | 50 skill cap per user; copies drift unless one owner updates them |
| Cowork plugin via admin | Tenant admin | All 120, from `dist/m365-apps/<plugin>.zip` | Team or company rollout | Admin upload and deployment; one package per plugin; blocked with Information Barriers |
| Copilot Studio agents | Maker or admin | A few per agent | A shared "Spec agent" or "Metrics agent" in Teams | Agent Builder: 8 skills per agent and a 20,000 character cap on instructions |

Recommendation: pilot with Cowork OneDrive skills (no admin package work), then move the team to the Cowork plugin route. Add Copilot Studio agents only for jobs many people outside product run, such as a release notes agent.

## 2. Admin checklist

Work through these with your Microsoft 365 admin and your risk or compliance owner.

**Licences and access**
- [ ] Microsoft 365 Copilot licence for each pilot user (Cowork and plugins need it). Copilot Chat skills need Microsoft Copilot (Premium).
- [ ] Cowork access: turn on usage-based billing, then **Copilot > Cost Management > Configuration > + Add spending policy**, scope it to the pilot group, select **Cowork**, set a credit limit. Access follows the spending policy; the old agent-based control no longer applies.
- [ ] Models: **Copilot > Settings** controls which model families are on, scoped by group. Cowork uses Anthropic models as a subprocessor for most work.

**Plugin and skill policies**
- [ ] **Agents > Settings > Agent and plugin access**: allow the publisher category "your organization".
- [ ] Upload the packages: **Agents > Tools > Registry > Upload**, one zip per plugin from `dist/m365-apps/<plugin>.zip` (10 packages), then scope to the pilot group.
- [ ] Availability per plugin: **Agents > Tools > Plugins >** plugin **> Users** (All users, No users, Specific users and groups). Controls apply to the whole package; one skill inside a package cannot be blocked on its own.
- [ ] Tell users that deployed plugins arrive turned off; each user turns them on under **Cowork > Sources & Skills > Plugins**.
- [ ] Sharing: users can share skills and plugins with named people without approval; organisation-wide publishing waits for admin approval. There is no single setting that turns off plugin sharing.
- [ ] Audit: plugin and skill use appears under "Copilot activities" in Microsoft Purview audit logs.
- [ ] Roles: AI Administrator or Global Administrator for uploads and tenant consent; use the least privileged role.

**Information Barriers caveat**
- [ ] If the tenant uses Microsoft Purview Information Barriers: skills are not supported in Copilot Chat, plugin uploads are blocked, and users cannot add skills to agents they build. Use Cowork OneDrive skills where allowed, or admin-built agents, and check current status with Microsoft.

**Connectors**
- [ ] The PM plugins carry no connectors. Skills use the Microsoft 365 content Copilot can already reach for each user (mail, Teams, files, calendar), with that user's permissions.
- [ ] Any external tool (a database, a ticket system outside Microsoft 365) needs an MCP connector: approve it under **Agents > Tools > Requests (preview)**, then grant Microsoft Entra consent. Each user signs in on first use.
- [ ] Power BI and SQL data: skills write T-SQL or ask for an export when no data connector exists.

**Tracker scheduler (`project-management-tracker`)**
- [ ] Choose a scheduler. Option 1: a Cowork scheduled task (**Automations > Scheduled**), which runs as the user and asks before it sends mail or posts. Option 2: the Power Automate flow plus Office Script in the skill's Microsoft 365 adapter, section 7, which runs without Cowork.
- [ ] For Power Automate: confirm Office Scripts are on for the flow owner, and whether the Run script action and any other action is premium on your plan. Premium connectors need a Power Automate Premium user licence or a Process licence on the flow.
- [ ] Keep one named owner per flow. The tracker workbook must sit in SharePoint or OneDrive, not on a local disk.

**Data handling**
- [ ] Cowork works only with files and mail the user can already open, and processes them in a temporary, isolated environment inside the Microsoft 365 service boundary, removed when the task ends.
- [ ] Sensitivity labels are shown and honoured. Cowork cannot read encrypted files without EXTRACT and VIEW rights.
- [ ] EU users stay within the EU Data Boundary unless the organisation allows flex routing.
- [ ] Personal Chat skill uploads are stored in tenant-scoped SharePoint Embedded containers.
- [ ] Microsoft does not validate custom skills. Review the library (it is open source) before upload, as you would any instructions given to Copilot.
- [ ] Skill and tool calls count towards Cowork usage. Watch the "Copilot Cowork usage" report.

## 3. Package notes for the admin

- A Microsoft 365 app package holds at most 20 skills, so `dist/m365-apps/` holds one package per plugin: `dist/m365-apps/<plugin>/` (folder, for a sideload) and `dist/m365-apps/<plugin>.zip` (for upload). That is 9 content plugins (largest: `pm-strategy`, 18 skills) plus `pm-all` (12 skills: router and chains). Deploy `pm-all` with the plugins it calls. `python3 tools/package.py` fails if any plugin passes 20 skills.
- Each package uses manifest version 1.28 with only the fields in Microsoft's Cowork plugin example, its own stable app id (kept in `tools/m365-app-ids.json`), a 192 by 192 colour icon and a 32 by 32 outline icon. Extra root fields fail upload.
- The Microsoft bundles hold only `SKILL.md`, `references/`, `examples/`, `adapters/*.md` and `office-scripts/`. Apps Script (`*.gs`) and evals are left out; the tracker's Power Automate and Office Script route is unaffected.
- Agent Builder rejects a `SKILL.md` over 20,000 characters. Every skill here is under that; the build prints a size report.
- Packages uploaded by the tenant skip Store validation, so test with a pilot group first.
- Revoking a plugin removes its skills at the next sync; conversations already running finish.

### What `dist/cowork-core/` holds

The personal bundle is the 50 skills in `tools/cowork-core.txt`. Edit that file to swap skills.

- Router and chains (10): `pm-router`, `chain-builder`, `idea-to-prd`, `metric-dropped`, `plan-the-quarter`, `feedback-to-roadmap`, `research-to-opportunities`, `launch-ready`, `pricing-change`, `weekly-update`
- Every step those chains run (29), so each chain in the bundle can run from start to finish
- Everyday skills (11): `product-strategy`, `competitor-analysis`, `gtm-strategy`, `interview-script`, `user-personas`, `ab-test-analysis`, `user-stories`, `prd-to-epics`, `meeting-notes`, `stakeholder-map`, `sprint-retro`

Two chains, `competitor-moved` and `enter-new-market`, do not fit within 50 skills alongside these. Use the admin route for them, or edit the list. `python3 tools/package.py` fails if a chain is listed without all its steps.

## 4. Pilot rollout plan

| Week | Step | Owner | Done when |
|---|---|---|---|
| 0 | Admin checklist above; pick 5 to 8 PMs and one product lead | Admin, product lead | Pilot group has Cowork and a credit limit |
| 0 | Each pilot PM copies `dist/cowork-core/` to `/Documents/Cowork/skills/` | Pilot PMs | Skills listed in Cowork |
| 1 | Run three real jobs each: one PRD, one metric question, one weekly update | Pilot PMs | 15 to 24 runs logged |
| 2 | Run one chain end to end (`idea-to-prd` or `metric-dropped`); try the tracker in paste mode | Pilot PMs | Chain pack saved in SharePoint |
| 3 | Review: time to first draft, reviewer edits, credits used, skills never used | Product lead | Short readout |
| 4 | Decide: move to the admin plugin route, adjust the 50 skill set, or stop | Product lead, admin | Decision recorded |

Keep a simple log per run: skill, minutes to first draft, minutes of edits, and whether the output was used. Read the results only after week 3, when every PM has had the same window.

## 5. How exports land in Word and SharePoint

1. Each skill ends with one export offer. If you use Microsoft 365, ask for a Word document; tables can go to Excel and outlines to PowerPoint.
2. Cowork builds the file with its built-in Word, Excel or PowerPoint skill and saves it to your OneDrive and SharePoint workspace. **Download All** gives a zip of several files.
3. Name the target: "save it to the Product team site, Specs library". Cowork can open and edit existing Word, Excel and PowerPoint files in place, and version history stays.
4. Skills never overwrite: the date goes in the file name. Cowork cannot delete files in OneDrive or SharePoint.
5. In Copilot Chat, if a file cannot be created, copy the markdown into Word; headings and tables carry over.
6. In Copilot Studio agents, the built-in Word, Excel and PowerPoint skills create the files; publish the agent to Teams so the team finds them in one place.

## Sources

- [Build skills for Microsoft 365 Copilot Chat](https://learn.microsoft.com/plugins/build-copilot-chat-skills)
- [Customize Copilot Cowork](https://learn.microsoft.com/en-us/microsoft-365/copilot/cowork/cowork-customize)
- [Copilot Cowork common questions](https://learn.microsoft.com/en-ca/microsoft-365/copilot/cowork/cowork-faq)
- [Cowork admin governance](https://learn.microsoft.com/en-us/microsoft-365/copilot/cowork/cowork-admin-governance)
- [Manage plugins for Copilot Cowork](https://learn.microsoft.com/en-us/microsoft-365/copilot/cowork/cowork-manage-plugins)
- [Manage plugins, skills, and MCP servers](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers)
- [Administrator guide: plugins](https://learn.microsoft.com/plugins/administrator-guide)
- [Cowork plugin development](https://learn.microsoft.com/en-us/microsoft-365/copilot/cowork/cowork-plugin-development)
- [Add skills to your declarative agent in Agent Builder](https://learn.microsoft.com/plugins/agent-builder-add-skills)
- [Copilot Studio: skills overview](https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/skills-overview)
- [Power Automate licence types](https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/types)
