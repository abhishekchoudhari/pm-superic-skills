[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square)](CONTRIBUTING.md)

# PM Superic Skills

**Expert product management methods that your AI assistant can run with you.** Built for Claude Code, Claude Cowork and Claude chat. Also works in Microsoft 365 Copilot, ChatGPT and Codex, GitHub Copilot, Gemini and Cursor. Ask in plain words, answer a few questions, and get a structured first draft in minutes: a sized opportunity, a PRD, a pre-mortem, a funnel diagnosis, a quarterly plan. You stay in charge of every decision.

108 skills across the product lifecycle, 10 chain commands that run whole workflows, and adapters for the tools your team already uses, including Microsoft 365. Free and open source under the MIT licence.

---

## Why this exists

Good product work depends on method. Most teams rebuild the method every time.

- **The blank page is expensive.** Every PRD, sizing or pricing call starts from scratch, or from an old template nobody trusts.
- **Quality depends on who wrote it.** Reviewers end up fixing structure instead of debating substance.
- **Generic AI answers sound right and decide nothing.** A plain prompt gives plausible text. A method gives numbers, trade-offs and a recommendation you can defend.

PM Superic Skills packages the methods experienced product leaders use, so the first draft is solid and the PM's time goes to judgement.

## How it works

```
You ask  ->  the skill asks up to 5 questions (each has a default)  ->  you get a structured draft  ->  you decide
```

Every skill follows the same shape, so once you have used one you know how they all behave:

- **It asks little.** At most five questions in one batch, each with a default. Say "use defaults" and it carries on.
- **It lets you choose depth.** A quick pass or a full pack, with a recommendation.
- **It shows its working.** Assumptions are labelled, numbers can be checked, gaps are listed instead of invented.
- **It recommends, you decide.** No skill blocks you or approves anything on your behalf.
- **It hands you on.** Each output ends with the skill that usually comes next.
- **It comes with a worked example.** Every skill ships a complete run on an invented product, so you can see what good looks like before you start.
- **It is tested.** Every skill has an `evals/` folder with at least four realistic test cases and pass criteria: a typical request, a thin one, a hard edge case and a request it should redirect. Beyond the evals, the skills were also run against real product work, and what that showed was fixed in the methods.
- **It needs no setup.** Skills learn your tools and numbers as you use them, and remember them if you say yes (see below).

## Get started

**[Pick your platform in the setup guide](docs/setup/README.md).** It has the quickest install for each one, the file to download, and three prompts to check it works.

| You use | Start with |
|---|---|
| Claude Code | The two commands below |
| Claude Cowork, Claude chat | Add the marketplace in Customize > Plugins: [Claude apps guide](docs/setup/claude-apps.md) |
| Microsoft 365 Copilot | [Microsoft 365 guide](docs/setup/microsoft-365.md): admin packages for a team, or a OneDrive folder for one person |
| GitHub Copilot, Codex, Gemini CLI, Cursor | One `gh skill install` command, in the [setup guide](docs/setup/README.md) |
| ChatGPT | Upload the skills: [setup guide](docs/setup/README.md) |

In Claude Code:

```
/plugin marketplace add abhishekchoudhari/pm-superic-skills
/plugin install pm-all@pm-superic-skills
```

Then describe what you need:

```
/pm We are thinking about a salary advance feature for employees of partner employers. Is it worth it, and where do I start?
```

`/pm` routes you to the right skill or chain. In other tools, ask in plain words and the `pm-router` skill does the same. If you already know what you want, call a skill's command directly, for example `/pm-build:create-prd`.

Prefer to start small? Each plugin installs on its own, for example `/plugin install pm-discovery@pm-superic-skills`, and has a `start` command that helps you pick a skill.

### One library, any assistant

Every skill follows the open Agent Skills standard, so the same library runs in Claude, Microsoft 365 Copilot (Chat, Copilot Cowork and Copilot Studio), GitHub Copilot and VS Code, ChatGPT and Codex, Gemini CLI, Cursor and any other compatible tool. The router and the chains are skills too, so they work everywhere, not just in Claude Code.

[`HARNESSES.md`](HARNESSES.md) shows what works where and which bundle to install. Step-by-step guides start at [`docs/setup/`](docs/setup/README.md), including an end-to-end guide for teams fully on [Microsoft 365 and Copilot](docs/setup/microsoft-365.md). Run `python3 tools/package.py` to build every bundle from this repository.

## Chain commands: run a whole workflow

Real product work is rarely one method. A chain runs several skills in sequence, passes each output to the next step, and pauses wherever you need to decide.

1. You answer one batch of questions up front.
2. Each step uses what the previous step produced.
3. The chain pauses at decision points. You confirm, edit or stop.
4. You get one combined pack: a summary, every step's output, decisions with owners and dates, and open gaps.

| Command | The moment | Steps |
|---|---|---|
| `/pm-all:metric-dropped` | "The metric dropped. Why?" | growth accounting for a user count, or a stream split and mix check for a per-user value; then funnel, cohorts, retention diagnosis, recommendation |
| `/pm-all:idea-to-prd` | A new idea that needs a reviewed spec | opportunity sizing (light for a change to a live screen), assumption mapping, PRD, PRD review |
| `/pm-all:feedback-to-roadmap` | A pile of feedback to turn into roadmap changes | feedback analysis, feature requests, prioritisation, outcome roadmap (a survey-only input skips the first two) |
| `/pm-all:launch-ready` | The two weeks before a launch | pre-mortem, release plan, launch playbook, release notes |
| `/pm-all:plan-the-quarter` | Quarterly planning | North Star check, OKRs, headcount allocation (skipped without a loaded cost per person), quarterly plan |
| `/pm-all:research-to-opportunities` | Interviews done, now what? | interview summaries, synthesis, opportunity tree, assumptions, experiments. Before any interviews: sizing, interview script, assumptions and a one-page discovery charter |
| `/pm-all:competitor-moved` | A competitor just launched something | intelligence brief, moats, positioning, battlecard |
| `/pm-all:pricing-change` | Changing price or packaging | pricing strategy, tier design, payback (or a revenue migration table when existing subscribers move tiers), pre-mortem |
| `/pm-all:enter-new-market` | Deciding whether and how to enter a market | sizing, segments, entry plan, build buy or partner, go to market |
| `/pm-all:weekly-update` | The weekly leadership update | metrics, growth accounting (only for an active-user metric), stakeholder update |

**Build your own.** The `chain-builder` skill (in Claude Code, `/pm-all:chain opportunity-sizing > assumption-mapping > create-prd`) runs any sequence of skills, or describe the job and it proposes a chain for you to approve. Good chains can be saved as a team command.

## Works with your tools, no setup

Skills work from whatever you paste or upload. If you have tools connected, they use those too, in any mix:

| A common mix | What the skills can use |
|---|---|
| Microsoft 365 and Jira | Word, Excel, SharePoint, Teams, Outlook, Power BI, Jira, Confluence. 76 skills have detailed Microsoft 365 steps |
| Google Workspace, Jira and Slack | Docs, Sheets, Gmail, Jira, Confluence, Slack, through your connectors |
| Notion, Linear and Slack | Through your connectors |
| Nothing connected | Paste or upload. Every skill works this way |

**It learns as you go.** Publish a PRD to Confluence once, say yes when the skill asks to remember it, and the next skill already knows. Nothing is saved without that first yes. You can ask what it remembers, change it or clear it. To set everything in one go, say "set up my PM skills" (in Claude Code, `/pm-all:setup`).

[`STACKS.md`](STACKS.md) explains how skills pick a tool, what they save and where.

## Your numbers

Most skills judge with numbers: score cut-offs, capacity floors, alert lines, targets. They start with placeholders, so you get an answer straight away. Afterwards the skill names the placeholder that matters most and asks for yours, then remembers it.

Every output ends with a "Numbers used" table. Each row says whether the value is yours or a placeholder, and placeholders carry a warning mark, so nobody quotes one as your rule. Market and regulatory numbers, such as notice periods or verification limits, need a named owner in risk or compliance.

## What is inside

| Plugin | Skills | Use it to | Try |
|---|---|---|---|
| **Strategy** | 18 | Set vision and strategy, model the business, price, read competitors, pick segments | "Build a business model canvas for our neighbourhood laundry pickup service." |
| **Planning** | 11 | Size opportunities, model payback and P&L, prioritise, build roadmaps, OKRs and quarterly plans | "Give me OKRs for our new three-person payments team." |
| **Discovery** | 14 | Analyse feedback, run and synthesise interviews, map opportunities and assumptions, design experiments | "Should we ship this A/B test? Here are the results." |
| **Build** | 9 | Write and review PRDs, design briefs, epics, stories, sprint plans and test scenarios | "Write the PRD for a sort option on saved addresses." |
| **Launch** | 14 | Stage releases, run pre-mortems, write release notes, plan go to market and positioning | "Which segment should we launch to first?" |
| **Analytics** | 11 | Define the North Star, design dashboards, diagnose funnels, cohorts and retention, write SQL | "Is retention getting better or worse? Here are our weekly cohorts." |
| **Growth** | 7 | Improve activation, retention, referral, partner and creator growth, lifetime value | "Fewer than a third of new users finish a session in week one. Where is the leak?" |
| **Operations** | 10 | Run the team rhythm: meetings, stakeholder updates and maps, retros, commitment tracking | "Design a meeting rhythm for a 25 person product team." |
| **Fintech pack** (optional) | 14 | Credit, pay later, savings, investing, accounts, payment rails, collections, verification, fraud | "Should we charge a fee for paper statements?" |

Each plugin README lists every skill and command.

## See it work

[`DEMO.md`](DEMO.md) follows one invented feature, a salary advance for employees of partner employers, from idea to funnel through five skills: opportunity sizing, assumption mapping, a PRD, a pre-mortem and a funnel analysis. It shows the exact prompts and the complete outputs, so you can reproduce the run yourself.

| Step | Skill | What came back |
|---|---|---|
| 1 | `opportunity-sizing` | About 0.7M a year by year 3, at low confidence. Two methods were 3.7x apart, so it reconciled them instead of averaging. Against a placeholder team cost the decision flips, so it recommends a pilot first. |
| 2 | `assumption-mapping` | Nine assumptions, four flagged critical, each with the cheapest test to run first. |
| 3 | `create-prd` | A short PRD with success metrics, a repayment guardrail and a prompt to check the rules with compliance. |
| 4 | `pre-mortem` | Twelve risks sorted into real threats, false alarms and unspoken worries, with four to fix before launch. |
| 5 | `funnel-analysis` | 21.8% of 2,600 pilot users reach the end. The top fix is the request step, worth about 104 more requests, with a test against a control group. |

## Principles

- **Method over prose.** Every skill encodes a method with decision rules, not a writing style.
- **The PM decides.** Skills recommend and show trade-offs. Nothing is approved or blocked for you.
- **Honest numbers.** Assumptions and benchmarks are labelled as illustrative. Unknowns are listed, never invented.
- **Global by default.** No country is assumed. Regulation appears as a prompt to check with your own risk and compliance owners.
- **Tool-agnostic.** Product steps live in adapters, so the methods work on any stack.

## Contributing

Contributions are welcome. See [`CONTRIBUTING.md`](CONTRIBUTING.md) for the skill anatomy and the house rules.

## Credits and licence

This library stands on the work of many product thinkers, and started from an MIT-licensed PM skills library. See [`ACKNOWLEDGEMENTS.md`](ACKNOWLEDGEMENTS.md). Credit does not imply endorsement.

Released under the [MIT licence](LICENSE).

Created by [Abhishek Choudhari](https://github.com/abhishekchoudhari).
