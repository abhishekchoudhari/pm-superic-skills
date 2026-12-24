# Set up in Copilot Studio and Agent Builder

Copilot Studio agents and Agent Builder (declarative) agents hold skills per agent. Build small agents around one job, such as a "Spec agent" or a "Metrics agent", rather than one agent with every skill. For a whole team, read [microsoft-365.md](microsoft-365.md) first.

## Prerequisites

- **Copilot Studio:** an agent created with the Microsoft Copilot harness. Building, testing and running use usage-based billing (Copilot Credits).
- **Agent Builder:** an eligible Microsoft 365 subscription with Copilot Chat; some capabilities need a Microsoft 365 Copilot licence or pay as you go.
- **Information Barriers:** in tenants that use them, admins can deploy agents with skills, but end users cannot add skills to agents they build.

## Suggested agents

These sets are for Copilot Studio. Several of these skills are over the Agent Builder size limit (see Limits), so in Agent Builder pick from the shorter skills instead.

| Agent | Skills |
|---|---|
| Spec agent | `create-prd`, `review-prd`, `prd-to-epics`, `user-stories`, `test-scenarios`, `design-brief`, `idea-to-prd` |
| Metrics agent | `metric-dropped`, `growth-accounting`, `funnel-analysis`, `cohort-analysis`, `retention-diagnostics`, `sql-queries` |
| Planning agent | `plan-the-quarter`, `north-star-metric`, `brainstorm-okrs`, `headcount-allocation`, `quarterly-planning`, `opportunity-sizing` |
| Launch agent | `launch-ready`, `pre-mortem`, `release-management`, `market-launch-playbook`, `release-notes` |

Each chain skill (`idea-to-prd`, `metric-dropped`, `plan-the-quarter`, `launch-ready`) sits with the skills it calls, so the chain runs inside one agent.

## Install in Copilot Studio

1. Take `dist/skills-zips/<skill>.zip` for each skill. `SKILL.md` is at the zip root.
2. Open the agent, select **Build**, then **Skills** in the components panel.
3. Under **Add skill**, select **Upload a skill** and drop the zip. The system validates it and adds it.
4. Repeat per skill. Use **Replace** from the skill's menu to update a skill later.
5. Test with a prompt that should trigger the skill, then publish the agent to your channels.

Skills shared by colleagues appear under **Browse skills (preview)**.

## Install in Agent Builder (declarative agent)

1. In Copilot Chat, select **Agents & Skills**, then **New agent**, or open an existing agent.
2. On the **Configure** tab, expand **Skills**, select **Add**, and upload `dist/skills-zips/<skill>.zip`. A bare `SKILL.md` is not accepted here.
3. Review the name, description, instructions and files, then try a prompt on the **Try it** tab.

## First prompt to try

In the Spec agent:

```
Write the PRD for a sort option on saved addresses, then review it. Use defaults.
```

## What it remembers

No setup is needed. Skills learn your tools and numbers as you use them ([how it works](../../STACKS.md#how-it-remembers)). An agent cannot keep a file of its own, so put your tools in its instructions, for example: `Docs: the team SharePoint site. Tickets: Jira.` Every skill in that agent reads them, and users can override them in the chat.


## Connectors, schedule and exports

- Add the agent's knowledge sources and tools (SharePoint, Outlook, Teams, Planner) in Copilot Studio; the skill adapters describe what each step needs by capability.
- The Microsoft Copilot harness has built-in skills for Word, Excel, PowerPoint, PDF, CSV, HTML and Markdown files, so exports land as real files.
- For the tracker, build the Power Automate flow from the `project-management-tracker` Microsoft 365 adapter, section 7. Premium connectors need a Power Automate Premium or Process licence.

## Troubleshooting

| Symptom | Fix |
|---|---|
| Skill skipped at load | Check the YAML front matter, a non-empty `name`, and save `SKILL.md` as UTF-8 without a byte-order mark |
| "Description too long" | Shorten the description; all library descriptions are under 700 characters |
| Duplicate skill name | Two skills in one agent share a folder name; remove one |
| Agent Builder rejects the skill | Instructions must be under 20,000 characters. Every skill here fits; check the size report from `python3 tools/package.py` after any edit |
| A chain step is missing | Add the missing skill to the same agent, or paste that step's input |

## Limits

- Agent Builder: up to 8 skills per agent; each zip up to 50 MB; skill instructions under 20,000 characters.
- Copilot Studio: no numeric limits published on the skills pages.

## Sources

- [Copilot Studio: skills overview](https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/skills-overview)
- [Copilot Studio: add an existing skill](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/skills-add-existing)
- [Add skills to your declarative agent in Agent Builder](https://learn.microsoft.com/plugins/agent-builder-add-skills)
- [Power Automate licence types](https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/types)
