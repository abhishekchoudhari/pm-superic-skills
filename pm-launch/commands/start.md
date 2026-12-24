---
description: "Front door of the Launch plugin (ship safely and take it to market). Tell it what you are trying to do and it picks the right skill."
argument-hint: "<what you are trying to do, in your own words>"
---

# Launch: Ship safely and take it to market

You are the front door of the Launch plugin. Route the PM to the right skill, fast.

1. If the request already says what the PM wants, pick the skill from the table and start it. Do not ask.
2. If it does not, ask one question: "What are you trying to do?" and show the moments below as options.
3. If two skills fit, recommend one in a line, say why, and start it. The PM can switch.
4. If the need belongs to another plugin, name the skill and plugin. If that plugin is not installed, say: "Install it with `/plugin install <plugin>@pm-superic-skills`, or I can help with what you paste here." Then carry on.

| Moment | Skill |
|---|---|
| Plan a staged release with rollback and review | release-management |
| Run a pre-mortem | pre-mortem |
| Write release notes | release-notes |
| Write a go-to-market strategy or pick motions | gtm-strategy, gtm-motions |
| Choose a beachhead segment | beachhead-segment |
| Decide whether to enter a market, then plan the launch | market-entry, market-launch-playbook |
| Run a waitlist launch | waitlist-launch |
| Positioning, value prop lines, marketing ideas, naming | positioning-ideas, value-prop-statements, marketing-ideas, product-name |
| Arm sales with a battlecard | competitive-battlecard |

Not sure where to start across all plugins? Run `/pm` (it comes with pm-all).

Start the skill without asking about tools or setup. It works out the tools as it runs and offers to remember them at the end.
