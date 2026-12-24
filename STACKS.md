# Stacks: how the library works with your tools

Skills never need a tool or any setup. They work from pasted text, a table or an uploaded file, and they finish in markdown. If you have tools connected, a skill can also read from them and save to them.

## How a skill picks a tool

1. **What you say.** "Put the PRD in Confluence" always wins.
2. **What it remembers.** The `## Stack profile` section of your config file, if you have one.
3. **What is connected.** If one connected tool does the job, it uses that. If two fit, it asks which.
4. **Nothing connected.** It works from what you paste or upload.

Your config never connects anything. You connect tools once in your assistant, and skills use what is there. Creating, changing or sending something in a tool always waits for your yes.

## How it remembers

You use a skill as normal. After the output, if you used a new tool or gave your own number, the skill asks once: "Can I remember your setup?" After that it saves new things as they come up and says so in one line.

- It saves only what you used or said: no guesses, passwords, keys or customer data.
- A connected tool is not saved as your choice until you use it.
- It learns while a skill is running, not in the background.
- Say "we moved to Linear" to change it, "what do you remember?" to see it, or "forget my setup" to clear it.

Prefer to do it in one go? Say **"set up my PM skills"** (in Claude Code, `/pm-all:setup`). It checks what is connected and offers a starting mix:

| Mix | Docs | Tickets | Chat | Files and sheets |
|---|---|---|---|---|
| Microsoft 365 and Jira | Word in SharePoint, or Confluence | Jira | Teams | Microsoft 365 |
| Google Workspace, Jira and Slack | Google Docs, or Confluence | Jira | Slack | Google Workspace |
| Notion, Linear and Slack | Notion | Linear | Slack | Notion or Google Workspace |
| Your own | Any | Any | Any | Any |

## Where the config lives

The file is `pm-skills-config.md`. [`config-template.md`](config-template.md) shows the layout if you want to write it yourself.

| Where you run the skills | Where it is kept |
|---|---|
| Claude Code | The folder you work in. Move it to your home folder to use it in every project |
| Claude Cowork | The folder attached to your Cowork project |
| Claude chat | Paste the lines the skill gives you into a Project's instructions |
| GitHub Copilot, VS Code, Codex, Gemini CLI, Cursor | The folder you work in, or your home folder if the tool can read it |
| Copilot Cowork | `/Documents/Cowork/pm-skills-config.md` in OneDrive, named in your custom instructions |
| Copilot Studio or Agent Builder | The agent's instructions |
| Copilot Chat, ChatGPT | A Project's instructions where there is one, or paste the lines at the start of a chat |

If you share the folder, the file is shared too. In a public repository, add `pm-skills-config.md` to `.gitignore`.

A single line also works, with any mix: `Stack: Google Workspace, Jira, Slack`.

## Adapters

Some skills have an `adapters/` folder with detailed steps for one toolset. The skill loads the file that covers the tool it is using: `atlassian.md` for Jira and Confluence, `microsoft-365.md`, `google-workspace.md`, or `other.md`. Notion, Linear, Slack and most other tools have no file here. Skills use them through your connector, without tool-specific steps.

## Capability to product

| Capability | Microsoft 365 | Google Workspace | Atlassian | Other common tools |
|---|---|---|---|---|
| Document tool | Word, Loop, SharePoint, OneDrive | Docs, Drive | Confluence | Notion, wiki tools |
| Spreadsheet tool | Excel | Sheets | none | Airtable |
| Slides | PowerPoint | Slides | none | Keynote |
| Ticket system | Planner, Azure Boards | none | Jira | Linear, GitHub issues |
| Data source (metrics and events) | Power BI, SQL Server, Azure SQL, Fabric, Synapse | BigQuery, Looker Studio, Sheets | none | Snowflake, Redshift, Postgres, Amplitude, Mixpanel |
| Message source (team chat or mail) | Outlook, Teams | Gmail, Chat | none | Slack |
| Chat tool | Teams | Chat | none | Slack |
| Meeting notes location | Loop, OneNote, Word in SharePoint | Docs in Drive | Confluence | Notion |
| Calendar | Outlook calendar | Calendar | none | none |
| Design source | none (PowerPoint or Whiteboard for sketches) | none | none | Figma |
| Customer feedback source | Forms, Excel, Teams, shared mailbox | Forms, Sheets | Jira Service Management | Survey tools, app store exports |
| Research library | SharePoint library, OneDrive folder | Drive folder | Confluence space | Notion, Dovetail |

## Which skills have adapters

76 of 108 skills read from or write to a tool and carry adapters. The rest work from what you paste or upload and need none; they still export in your document format.

| Skill | Plugin | Adapters |
|---|---|---|
| `cohort-analysis` | pm-analytics | microsoft-365 |
| `data-analysis` | pm-analytics | microsoft-365 |
| `feature-adoption-analysis` | pm-analytics | microsoft-365 |
| `funnel-analysis` | pm-analytics | microsoft-365 |
| `growth-accounting` | pm-analytics | microsoft-365, other |
| `north-star-metric` | pm-analytics | microsoft-365 |
| `product-metrics-dashboard` | pm-analytics | microsoft-365 |
| `recency-frequency-spend-segments` | pm-analytics | microsoft-365 |
| `retention-diagnostics` | pm-analytics | microsoft-365 |
| `sql-queries` | pm-analytics | microsoft-365, other |
| `unit-economics` | pm-analytics | microsoft-365 |
| `create-prd` | pm-build | atlassian, microsoft-365, other |
| `design-brief` | pm-build | atlassian, microsoft-365, other |
| `prd-to-epics` | pm-build | atlassian, microsoft-365, other |
| `prd-walkthrough-notes` | pm-build | atlassian, microsoft-365 |
| `review-prd` | pm-build | microsoft-365 |
| `sprint-plan` | pm-build | microsoft-365 |
| `test-dataset` | pm-build | microsoft-365 |
| `test-scenarios` | pm-build | microsoft-365 |
| `user-stories` | pm-build | microsoft-365 |
| `ab-test-analysis` | pm-discovery | microsoft-365 |
| `analyze-feature-requests` | pm-discovery | microsoft-365 |
| `customer-feedback-analysis` | pm-discovery | atlassian, microsoft-365, other |
| `customer-journey-map` | pm-discovery | microsoft-365 |
| `customer-sentiment-analysis` | pm-discovery | microsoft-365 |
| `opportunity-solution-tree` | pm-discovery | microsoft-365 |
| `prioritize-assumptions` | pm-discovery | microsoft-365 |
| `summarize-interview` | pm-discovery | microsoft-365 |
| `user-personas` | pm-discovery | microsoft-365 |
| `user-research-synthesis` | pm-discovery | microsoft-365 |
| `behavioural-underwriting` | pm-fintech | microsoft-365 |
| `collections-strategy` | pm-fintech | microsoft-365 |
| `credit-product-design` | pm-fintech | microsoft-365 |
| `fraud-product-design` | pm-fintech | microsoft-365 |
| `lending-analytics` | pm-fintech | microsoft-365 |
| `payment-volume-analytics` | pm-fintech | microsoft-365 |
| `spending-insights-design` | pm-fintech | microsoft-365 |
| `activation-playbook` | pm-growth | microsoft-365 |
| `customer-lifetime-value-growth` | pm-growth | microsoft-365 |
| `growth-loops` | pm-growth | microsoft-365 |
| `referral-program` | pm-growth | microsoft-365 |
| `retention-playbook` | pm-growth | microsoft-365 |
| `beachhead-segment` | pm-launch | microsoft-365 |
| `competitive-battlecard` | pm-launch | microsoft-365 |
| `gtm-motions` | pm-launch | microsoft-365 |
| `gtm-strategy` | pm-launch | microsoft-365 |
| `market-entry` | pm-launch | microsoft-365 |
| `market-launch-playbook` | pm-launch | microsoft-365 |
| `pre-mortem` | pm-launch | microsoft-365 |
| `release-management` | pm-launch | microsoft-365 |
| `release-notes` | pm-launch | microsoft-365 |
| `waitlist-launch` | pm-launch | microsoft-365 |
| `meeting-notes` | pm-operations | microsoft-365 |
| `project-management-tracker` | pm-operations | apps-script, google-workspace, microsoft-365 |
| `sprint-retro` | pm-operations | microsoft-365 |
| `stakeholder-map` | pm-operations | microsoft-365 |
| `brainstorm-okrs` | pm-planning | microsoft-365 |
| `build-buy-partner` | pm-planning | microsoft-365 |
| `feature-prioritization` | pm-planning | microsoft-365 |
| `headcount-allocation` | pm-planning | microsoft-365 |
| `market-roadmap` | pm-planning | microsoft-365 |
| `opportunity-sizing` | pm-planning | microsoft-365 |
| `outcome-roadmap` | pm-planning | microsoft-365 |
| `payback-analysis` | pm-planning | microsoft-365 |
| `prioritization-frameworks` | pm-planning | microsoft-365 |
| `profit-and-loss-model` | pm-planning | microsoft-365 |
| `quarterly-planning` | pm-planning | microsoft-365 |
| `competitor-analysis` | pm-strategy | microsoft-365 |
| `competitor-intelligence-brief` | pm-strategy | microsoft-365 |
| `ideal-customer-profile` | pm-strategy | microsoft-365 |
| `market-segments` | pm-strategy | microsoft-365 |
| `monetization-strategy` | pm-strategy | microsoft-365 |
| `network-effects` | pm-strategy | microsoft-365 |
| `pricing-strategy` | pm-strategy | microsoft-365 |
| `research-lookup` | pm-strategy | google-workspace, microsoft-365 |
| `tier-design` | pm-strategy | microsoft-365 |

## How exports work

At the end of a skill, if you or your config name a document format, the skill offers once to save the markdown in it. The PM picks the format and the place.

| Stack | Document | Spreadsheet table | Slide outline | Where it goes |
|---|---|---|---|---|
| Microsoft 365 | Word (.docx) | Excel (.xlsx) | PowerPoint (.pptx) | SharePoint or OneDrive, or a Loop page |
| Google Workspace | Docs | Sheets | Slides | A Drive folder |
| Atlassian | Confluence page (markdown) | Jira items | none | A shared space, never a personal one |
| Other or none | Markdown file | CSV | Markdown outline | The workspace folder, or the chat |

Without a connector, in an environment with a shell:

1. Write the markdown to a file.
2. If `pandoc` is installed, run `pandoc file.md -o file.docx` (or `-o file.pptx` for a slide outline). Headings and tables are kept.
3. Otherwise use python-docx (script in each Microsoft 365 adapter, section 4), or python-pptx for slides.
4. With no shell, the skill gives the markdown in chat and says how to paste it into the document tool.

Never overwrite an existing file. Put the date in the file name.

## Running on Microsoft 365

What works depends on the connectors enabled in the assistant you are using. Nothing here stops a skill: the fallback is always paste or upload.

| Need | Through a Microsoft 365 connector | By paste or upload |
|---|---|---|
| Read documents, notes, mail, chat threads, calendar | Yes, where the connector is enabled and your account can open the item | Paste text or upload the file |
| Read spreadsheets and tables | Yes, for files in SharePoint or OneDrive | Upload .xlsx or .csv, or paste a table |
| Query data | Where a data connector exists; otherwise the skill writes T-SQL for you to run | Paste the result table |
| Read Power BI figures | Where a connector exists | Export to Excel or CSV and upload |
| Create or change tickets, send mail or chat | Only after your yes | Skill gives the text to copy |

How exports land: the skill builds a Word (.docx), Excel (.xlsx) or PowerPoint (.pptx) file, offers once to save it, and puts it in the SharePoint or OneDrive folder you pick, or in a Loop page. If no connector can write, the file is handed to you in the session and you move it yourself. Existing files are never overwritten; the date is in the file name.

Scheduled jobs: skills do not run on a timer by themselves. For a recurring job (a weekly digest, a tracker refresh), build a Power Automate flow with a schedule trigger. The flow collects the inputs, a PM runs the skill on the result, or the flow posts a prepared prompt to a Teams channel. Keep one named owner for each flow.

May need a tenant admin:

- Approval of the Microsoft 365 connector your assistant uses, if it is not Copilot.
- Premium connectors in Power Automate, which can carry a licence cost.
- Chat or Graph permissions to read Teams channels, mail or calendars (read scopes often need admin consent).
- Access to a shared SharePoint site, a data gateway or a database firewall rule.

If an admin step is slow, start in paste mode. Skills use the tools once they are connected.

## How to add a new adapter

1. Pick the skill and the stack. Read the skill's `SKILL.md` and list every step that reads from or writes to a tool.
2. Copy the closest existing adapter in `adapters/` as a start. The Microsoft 365 files are the most complete.
3. Write sections in this order: connection check, the tool steps (named by SKILL.md step), paste or upload fallback, save the output.
4. Describe each action by capability. Do not invent exact function names. Say what to read, which fields, and which caps.
5. Recommend, never gate. Reads need no confirmation. Creating, changing or sending waits for the PM's yes.
6. Product names belong only in `adapters/` and in this file. No company or people names, no dashes.
7. Add the adapter to the table above.
8. Test with the connector, then with paste mode.
