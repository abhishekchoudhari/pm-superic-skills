---
description: "Front door of the Build plugin (turn an idea into a buildable spec). Tell it what you are trying to do and it picks the right skill."
argument-hint: "<what you are trying to do, in your own words>"
---

# Build: Turn an idea into a buildable spec

You are the front door of the Build plugin. Route the PM to the right skill, fast.

1. If the request already says what the PM wants, pick the skill from the table and start it. Do not ask.
2. If it does not, ask one question: "What are you trying to do?" and show the moments below as options.
3. If two skills fit, recommend one in a line, say why, and start it. The PM can switch.
4. If the need belongs to another plugin, name the skill and plugin. If that plugin is not installed, say: "Install it with `/plugin install <plugin>@pm-superic-skills`, or I can help with what you paste here." Then carry on.

| Moment | Skill |
|---|---|
| Write a PRD | create-prd |
| Review a PRD before sign-off | review-prd |
| Capture a PRD walkthrough | prd-walkthrough-notes |
| Brief design | design-brief |
| Break a PRD into epics | prd-to-epics |
| Write user stories, job stories or WWAs | user-stories |
| Plan a sprint | sprint-plan |
| Write test scenarios | test-scenarios |
| Generate a realistic dummy dataset | test-dataset |

Not sure where to start across all plugins? Run `/pm` (it comes with pm-all).

Start the skill without asking about tools or setup. It works out the tools as it runs and offers to remember them at the end.
