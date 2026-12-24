# All core plugins

Installs the eight core plugins in one step: Strategy, Planning, Discovery, Build, Launch, Analytics, Growth and Operations. It adds a router skill (`pm-router`) and one skill per chain, so they run in any harness that loads Agent Skills. In Claude Code, the `/pm` router and the chain commands are thin shortcuts to those skills.

```
/plugin install pm-all@pm-superic-skills
```

## The /pm router

The router is the `pm-router` skill. Outside Claude Code, ask for it by name.

Not sure where to start? Describe your situation and `/pm` sends you to the right plugin and skill. If your situation matches a chain below, it offers the chain first and you choose.

```
/pm <your situation, in your own words>
```

## Chain commands

Each command below is a thin wrapper. The steps live in `skills/<chain-name>/SKILL.md`, so in other harnesses invoke the skill by its name (for example `metric-dropped`). If a step's skill is not installed, the chain asks you to install it or paste what it needs.

A chain runs several skills in order as one guided run. It asks one batch of at most six questions, each with a default, starts each step from the previous output where it can, names the depth or mode each skill uses, pauses where you decide, and ends with one combined pack of the steps, the decisions with owner and date, and the open gaps. You choose Step through (pause after each step) or Straight through (pause only at decision points). The pack can be saved in the document format your stack profile names.

| Command | The moment | Steps |
|---|---|---|
| `/pm-all:metric-dropped` | A key metric fell | First step by metric type: growth-accounting for a user count, customer-lifetime-value-growth steps 2 and 3 for a per-user value > funnel-analysis > cohort-analysis > retention-diagnostics > recommendation |
| `/pm-all:idea-to-prd` | You have an idea to spec | opportunity-sizing (quick list depth, or skipped, for a change to a live screen with a known baseline) > assumption-mapping > create-prd > review-prd |
| `/pm-all:feedback-to-roadmap` | Feedback is piling up | customer-feedback-analysis > analyze-feature-requests (both skipped when the only input is a structured survey) > feature-prioritization > outcome-roadmap |
| `/pm-all:launch-ready` | A launch date is set | pre-mortem > release-management > market-launch-playbook > release-notes |
| `/pm-all:plan-the-quarter` | Planning week | north-star-metric > brainstorm-okrs > headcount-allocation (skipped if loaded cost per person is unknown) > quarterly-planning |
| `/pm-all:research-to-opportunities` | Interviews are done | summarize-interview > user-research-synthesis > opportunity-solution-tree > assumption-mapping > brainstorm-experiments |
| `/pm-all:research-to-opportunities` (pre-research) | Starting discovery, no interviews yet | opportunity-sizing > interview-script > assumption-mapping > discovery charter |
| `/pm-all:competitor-moved` | A competitor made a move | competitor-intelligence-brief > competitive-moats > positioning-ideas > competitive-battlecard |
| `/pm-all:pricing-change` | A price or tier change is on the table | pricing-strategy > tier-design > payback-analysis (a revenue migration table instead, if existing subscribers move between tiers) > pre-mortem |
| `/pm-all:enter-new-market` | A new market is being weighed | opportunity-sizing > market-segments > market-entry > build-buy-partner > gtm-strategy |
| `/pm-all:weekly-update` | End of the week | product-metrics-dashboard > growth-accounting (only when the headline metric is an active-user count) > executive-stakeholder-update |

Each skill in a chain follows the numbers standard. Steps start with labelled placeholders and the chain offers to remember your own values at the end. Each step's output ends with a "Numbers used" table that marks placeholders with a warning mark.

`metric-dropped` adds two checks of its own: a look-back over one full cohort window before the drop, and causes outside product control listed beside product causes. Called alone, `retention-diagnostics` applies the look-back and `customer-lifetime-value-growth` the outside-driver check; the other steps apply neither.

## Build your own

List the skills in order, or describe the job and approve the proposed chain:

```
/pm-all:chain opportunity-sizing > assumption-mapping > create-prd
/pm-all:chain I need to decide whether to cut the free plan
```

The command checks every skill exists, warns when a step needs input the previous step does not produce, and recommends splitting a chain of more than six steps. A skill from the optional Fintech plugin can be named, and you are asked to install it first. It shows the chain and waits for your approval before it runs. At the end it offers to save the chain as a reusable command for your team. You decide.

pm-all depends on all eight core plugins, so disabling one also turns off pm-all, `/pm` and the chains. To run only some plugins, uninstall pm-all and install the plugins you want by name.
