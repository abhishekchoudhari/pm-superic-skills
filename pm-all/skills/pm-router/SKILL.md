---
name: pm-router
description: "Use when the PM describes a product management situation in plain language and is not sure which skill to use, or asks where to start. Routes the request to the right skill or ready made chain across the whole PM skills library (Strategy, Planning, Discovery, Build, Launch, Analytics, Growth, Operations, and the optional Fintech pack). Triggers: not sure where to start, which skill should I use, help me with a PM problem, what should I run, a metric fell, I have an idea, feedback is piling up, launch date is set, planning week, interviews done, a competitor moved, price change, new market, weekly update, set up my PM skills, change my tools, what do you remember about my setup."
---

# PM router

## Purpose

Send a PM to the right skill fast. Anyone can start anywhere: there is no required order. Pick one skill or one ready made chain, say why in a line, and start it. The PM can switch.

## When to use

The PM describes a situation or a job and has not named a skill. If the PM already names a skill, start that skill instead of routing.

## How to run it

Refer to skills by name. Each skill is a separate folder with a SKILL.md: invoke it by name in your harness, or follow its SKILL.md. In Claude Code the same router is the command `/pm`, and each chain is `/pm-all:<chain-name>`; both only point to the skills listed here. If a named skill is not installed, ask the PM to install the plugin or to paste the skill text or the inputs, then carry on with what the PM supplies. In Claude Code the install line is `/plugin install <plugin>@pm-superic-skills` (or `/plugin install pm-all@pm-superic-skills` for all eight core plugins).

## Questions

1. Read the request. If it names a clear job, pick the skill and start it, or offer the matching chain (Steps, item 1). Do not ask a clarifying question.
2. If it does not, ask one question with these options: set direction (Strategy), decide what is worth doing (Planning), understand customers (Discovery), spec it (Build), ship it (Launch), measure it (Analytics), grow it (Growth), run the team (Operations).
3. If two single skills fit, recommend one in a line, say why, and start it. If a ready made chain fits, step 1 applies instead: offer it in one line with one single skill as the alternative, and wait for the PM to choose. That offer is not a clarifying question.
4. If the job is clear but no skill or chain in the tables covers it, say so in one line. Do not ask the plugin question, do not force a fit and do not invent a skill name. Offer one next step: help directly without a skill, or run `chain-builder` if skills cover part of the job. The PM decides.

## Steps

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

1. If the situation matches a ready made chain, offer the chain first and let the PM choose.

| The moment | Chain skill | Runs |
|---|---|---|
| A key metric fell | metric-dropped | growth-accounting (or customer-lifetime-value-growth steps 2 and 3 for a per-user value), funnel-analysis, cohort-analysis, retention-diagnostics, recommendation |
| An idea to spec | idea-to-prd | opportunity-sizing, assumption-mapping, create-prd, review-prd |
| Feedback is piling up | feedback-to-roadmap | customer-feedback-analysis, analyze-feature-requests, feature-prioritization, outcome-roadmap |
| A launch date is set | launch-ready | pre-mortem, release-management, market-launch-playbook, release-notes |
| Planning week | plan-the-quarter | north-star-metric, brainstorm-okrs, headcount-allocation, quarterly-planning |
| Interviews are done | research-to-opportunities | summarize-interview, user-research-synthesis, opportunity-solution-tree, assumption-mapping, brainstorm-experiments |
| Starting discovery, no interviews yet | research-to-opportunities (pre-research route) | opportunity-sizing, interview-script, assumption-mapping, then a discovery charter |
| A competitor acted | competitor-moved | competitor-intelligence-brief, competitive-moats, positioning-ideas, competitive-battlecard |
| A price or tier change | pricing-change | pricing-strategy, tier-design, payback-analysis, pre-mortem |
| A new market | enter-new-market | opportunity-sizing, market-segments, market-entry, build-buy-partner, gtm-strategy |
| The weekly update | weekly-update | product-metrics-dashboard, growth-accounting, executive-stakeholder-update |
| None of these fit | chain-builder | your own 2 to 6 skills in order |

The metric-dropped chain adds two checks of its own: a look-back over one full cohort window before the drop, and causes outside product control listed beside product causes. Called alone, retention-diagnostics applies the look-back and customer-lifetime-value-growth the outside-driver check; growth-accounting, funnel-analysis and cohort-analysis apply neither.

2. Otherwise route to a single skill from the table below, or start it directly when it is obvious. For example, a request to pick or fix the North Star goes straight to `north-star-metric` (Analytics), and a request about where to add headcount goes to `headcount-allocation` (Planning).

| Plugin | For | Skills |
|---|---|---|
| Strategy | Where we play and how we win | product-vision, product-strategy, value-proposition, business-model, swot-analysis, external-trends-scan, industry-attractiveness, where-to-grow-next, pricing-strategy, tier-design, monetization-strategy, competitive-moats, network-effects, competitor-analysis, competitor-intelligence-brief, market-segments, ideal-customer-profile, research-lookup |
| Planning | What is worth doing, when, and with whom | opportunity-sizing, payback-analysis, profit-and-loss-model, build-buy-partner, prioritization-frameworks, feature-prioritization, outcome-roadmap, market-roadmap, brainstorm-okrs, quarterly-planning, headcount-allocation |
| Discovery | Understand customers and test ideas | customer-feedback-analysis, customer-sentiment-analysis, analyze-feature-requests, interview-script, summarize-interview, user-research-synthesis, user-personas, customer-journey-map, opportunity-solution-tree, brainstorm-ideas, assumption-mapping, prioritize-assumptions, brainstorm-experiments, ab-test-analysis |
| Build | Turn an idea into a buildable spec | create-prd, review-prd, prd-walkthrough-notes, design-brief, prd-to-epics, user-stories, sprint-plan, test-scenarios, test-dataset |
| Launch | Ship safely and take it to market | release-management, pre-mortem, release-notes, gtm-strategy, gtm-motions, beachhead-segment, market-entry, market-launch-playbook, waitlist-launch, positioning-ideas, value-prop-statements, marketing-ideas, product-name, competitive-battlecard |
| Analytics | Measure and explain what is happening | north-star-metric, product-metrics-dashboard, funnel-analysis, cohort-analysis, feature-adoption-analysis, growth-accounting, retention-diagnostics, recency-frequency-spend-segments, unit-economics, data-analysis, sql-queries |
| Growth | Grow the customers you already have | growth-loops, activation-playbook, retention-playbook, referral-program, partner-distribution, creator-strategy, customer-lifetime-value-growth |
| Operations | Run the team rhythm and communication | team-meeting-rhythm, executive-stakeholder-update, stakeholder-map, meeting-notes, sprint-retro, project-management-tracker, draft-nda, privacy-policy, review-resume, writing-review |
| Fintech (optional) | Product design for financial services | credit-product-design, buy-now-pay-later-design, savings-product-design, investment-product-design, account-product-design, payment-rails, collections-strategy, behavioural-underwriting, spending-insights-design, identity-verification-and-limits, fraud-product-design, lending-analytics, payment-volume-analytics, money-transfer-corridors |

3. Front door moments, by plugin. Use these to pick between neighbouring skills.

| Moment | Skill |
|---|---|
| Set or sharpen a vision, write a strategy, define the value proposition | product-vision, product-strategy, value-proposition |
| Design or test the business model | business-model |
| Scan the market: strengths, forces, macro trends, growth options | swot-analysis, external-trends-scan, industry-attractiveness, where-to-grow-next |
| Set prices, packaging or paid tiers; decide how the product makes money | pricing-strategy, tier-design, monetization-strategy |
| Trial length or eligibility, including different trial lengths for different users | tier-design (step 7); size it with customer-lifetime-value-growth (lever 1, paid conversion) |
| Judge competitive moats or network effects | competitive-moats, network-effects |
| Analyse competitors or write an intelligence brief | competitor-analysis, competitor-intelligence-brief |
| Find segments or the ideal customer | market-segments, ideal-customer-profile |
| Find existing research before new work | research-lookup |
| Size an opportunity, a market or a long list of ideas | opportunity-sizing |
| Check whether an investment pays back; model a profit and loss | payback-analysis, profit-and-loss-model |
| Decide to build, buy or partner | build-buy-partner |
| Prioritise a backlog or pick a method | prioritization-frameworks, feature-prioritization |
| Build an outcome roadmap or a market roadmap | outcome-roadmap, market-roadmap |
| Set OKRs or plan a quarter | brainstorm-okrs, quarterly-planning |
| Decide where to add or hold headcount | headcount-allocation |
| Analyse feedback at scale | customer-feedback-analysis, customer-sentiment-analysis, analyze-feature-requests |
| Plan or run interviews, then synthesise | interview-script, summarize-interview, user-research-synthesis |
| Personas or a journey map | user-personas, customer-journey-map |
| Map opportunities to solutions, generate ideas | opportunity-solution-tree, brainstorm-ideas |
| Find the riskiest assumptions, design experiments, read an A/B test | assumption-mapping, prioritize-assumptions, brainstorm-experiments, ab-test-analysis |
| Write, review or walk through a PRD | create-prd, review-prd, prd-walkthrough-notes |
| Brief design, epics, stories, sprint plan | design-brief, prd-to-epics, user-stories, sprint-plan |
| Test scenarios or a dummy dataset | test-scenarios, test-dataset |
| Plan a staged release, run a pre-mortem, write release notes | release-management, pre-mortem, release-notes |
| Go to market, beachhead, market entry, launch playbook, waitlist | gtm-strategy, gtm-motions, beachhead-segment, market-entry, market-launch-playbook, waitlist-launch |
| Positioning, value prop lines, marketing ideas, naming | positioning-ideas, value-prop-statements, marketing-ideas, product-name |
| Arm sales with a battlecard | competitive-battlecard |
| Pick or replace a North Star | north-star-metric |
| Choose review metrics or design the dashboard | product-metrics-dashboard |
| Explain a drop: funnel, cohorts, adoption, growth accounting | funnel-analysis, cohort-analysis, feature-adoption-analysis, growth-accounting |
| Diagnose why retention fell | retention-diagnostics |
| Segment customers by value and behaviour | recency-frequency-spend-segments |
| Check unit economics, analyse a dataset, write SQL | unit-economics, data-analysis, sql-queries |
| Growth loops, activation, retention, referral, partners, creators, revenue per customer | growth-loops, activation-playbook, retention-playbook, referral-program, partner-distribution, creator-strategy, customer-lifetime-value-growth |
| Meetings, executive updates, stakeholders, notes, retros, vendor tracker | team-meeting-rhythm, executive-stakeholder-update, stakeholder-map, meeting-notes, sprint-retro, project-management-tracker |
| Utilities: NDA draft, privacy policy draft, resume review, grammar check | draft-nda, privacy-policy, review-resume, writing-review |

4. For financial services products (credit, savings, payments, investment, onboarding checks, fraud), mention the optional Fintech pack. In Claude Code: `/plugin install pm-fintech@pm-superic-skills`. Elsewhere, ask the PM to add the pm-fintech skills folder.
5. The ideal journey is guidance only: size the opportunity (Planning), understand customers (Discovery), set direction (Strategy), spec it (Build), ship it (Launch), measure it (Analytics), grow it (Growth). Operations runs alongside.
6. Do not ask about tools before starting a skill: the skill works them out as it runs. Only if the PM asks to set up, change, show or forget their tools or numbers, follow `references/setup.md` instead of routing.

## Output

A one or two line routing note: the skill or chain chosen, why it fits, and what it will ask next. Then the chosen skill starts. The router adds no deliverable of its own.

## Stop rules

- Pick one route. Do not run several skills at once.
- If the request is too thin to route, ask the single plugin question in step 2 of Questions, nothing more. If it is clear but no skill covers it, follow step 4 of Questions instead.
- If the chosen skill is not installed, ask the PM to install it or to paste the skill text or the inputs, then carry on.
- Recommend; the PM decides. Switch at once if the PM names a different skill.

## Worked example

See `examples/worked-example.md`.
