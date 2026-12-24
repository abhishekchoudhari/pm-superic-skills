# Discovery

Understand customers and test ideas before you build. This plugin helps with the jobs of continuous discovery: preparing and summarising interviews, synthesising research, analysing feedback and feature requests, building personas and journey maps, mapping opportunities, surfacing and ranking risky assumptions, brainstorming ideas, designing cheap experiments and reading A/B tests. Each skill asks a few questions, shows its working and gives you a structured draft. You decide.

14 skills and 10 commands. The plugin works on its own. Where a step needs a skill from another plugin, the skill names it and tells you how to install it, or you can paste what you have.

## Install

In Claude Code, run `/plugin install pm-discovery@pm-superic-skills`. If you have not yet added the pm-superic-skills marketplace, follow the install steps in the main README first. For other assistants and tools, see `HARNESSES.md`.

Not sure where to begin? Run `/pm-discovery:start`, say what you are trying to do, and it picks the skill.

## Which skill do I need?

| If you need to... | Skill |
|---|---|
| Prepare questions for customer interviews | `interview-script` |
| Turn one interview into a one page summary | `summarize-interview` |
| Combine many interviews, surveys or tickets into themes | `user-research-synthesis` |
| Find the root causes in tickets, comments and chat feedback | `customer-feedback-analysis` |
| Make sense of reviews and survey answers by segment and sentiment | `customer-sentiment-analysis` |
| Sort a pile of feature requests into themes and a top three | `analyze-feature-requests` |
| Build personas from research | `user-personas` |
| Map the journey for one persona and find the leak | `customer-journey-map` |
| Start from a metric and find what to build | `opportunity-solution-tree` |
| Generate feature ideas | `brainstorm-ideas` |
| Find what could kill an idea | `assumption-mapping` |
| Decide which assumptions to test first | `prioritize-assumptions` |
| Design cheap tests for an assumption | `brainstorm-experiments` |
| Decide whether to ship, extend or stop after an A/B test | `ab-test-analysis` |

## The skills

Every skill asks at most five questions, each with a default. Say "use defaults" and it carries on. Every skill ends with a "Gaps and unknowns" list and offers the next skill.

### `interview-script`
Turns a decision into learning goals and a timed interview script with past-behaviour questions, probes and a note template.
- **Use when:** you are about to talk to users and want to learn from what they did, not what they say they would do.
- **Give it:** the decision the interviews inform, who you need to hear from and whether you can reach them (default five people who did the activity in the last 30 days), slot length (default 30 minutes), up to three assumptions to test, who leads and who takes notes.
- **You get:** learning goals, a timed script, a notes template per participant; at Full a screener, participant mix, round plan and a stop rule for how many people to talk to.
- **Depth:** Quick (default), Standard (adds a check of every question, a signal table and a pilot step), Full.
- **Example:** "Interview script to decide whether to build a shared household budget view. Five people who split bills with a partner in the last month, 30 minutes each. Standard."
- **Hands on to:** `summarize-interview`, `user-research-synthesis`, `opportunity-solution-tree`.

### `summarize-interview`
Turns a transcript or notes into a one page summary: jobs to be done, what works, what hurts, importance and satisfaction ratings, key quotes, insights and actions.
- **Use when:** you have just finished a discovery interview.
- **Give it:** the transcript or notes, the topic or decision, the script or assumption list to check against, whether the participant may be named (default ID and role only).
- **You get:** a filled summary and gaps; at Standard a quality check, an assumption check and numbers ready for opportunity scoring.
- **Depth:** Quick (default), Standard, Full (two to five transcripts with a tally table).
- **Example:** "Summarise this interview transcript against my script. It was about how people choose a savings goal. Standard."
- **Hands on to:** `opportunity-solution-tree`, `user-research-synthesis` (once you have five or more), `interview-script`.

### `user-research-synthesis`
Synthesises interviews, surveys, usability tests, verbatims or tickets into themes, segment patterns and recommendations.
- **Use when:** you have finished a round of research and must make sense of it for a decision.
- **Give it:** what you researched, the sources, the number of participants or data points (counted, not estimated), who the participants are, the decision it informs.
- **You get:** themes with frequency, intensity and confidence, segment patterns, what works and fails, recommendations, decision readiness. For a closed-ended survey it runs five checks first, including answers per group, rounds whose options changed, and stated versus observed behaviour. Where one party buys and another uses, it keeps buyer and end user themes apart.
- **Depth (format):** Executive summary (default), PRD input, Slide outline, Full synthesis report. Match the format to the next step you name.
- **Example:** "Synthesise these nine interviews and two survey exports into a PRD input. The decision is whether to rebuild the onboarding flow."
- **Hands on to:** `create-prd` (Build), `feature-prioritization` (Planning), `interview-script`, `executive-stakeholder-update` (Operations).

### `customer-feedback-analysis`
A voice of customer report that clusters tickets, survey comments and chat feedback into problem clusters with root causes and monthly trends.
- **Use when:** you run a weekly or monthly feedback review, or ask why customers are unhappy.
- **Give it:** the focus (general or one product area), the time window (default three months), a survey export if any, whether this is an incremental update or a full rerun, extra outputs wanted.
- **You get:** a trend table, problem clusters in impact order, a period delta if a previous run exists, and an evidence appendix of quotes.
- **Depth:** Quick scan (default), Standard (all four layers), Full (adds an HTML report, CSV export and publishing).
- **Example:** "Run a feedback analysis on checkout for the last three months. Support ticket export and a survey are attached. Standard."
- **Hands on to:** `analyze-feature-requests`, `prioritize-assumptions`, `opportunity-solution-tree`.

### `customer-sentiment-analysis`
Turns reviews, survey answers, tickets or social posts into segments with a sentiment score, jobs, ranked pain points and recommendations.
- **Use when:** you ask what users are saying, which segments are unhappy and why.
- **Give it:** the product or feature and the decision, where the feedback is and roughly how many items, period and sources, existing segments or "find them", any rating or likelihood to recommend question.
- **You get:** a segment table with scores, a profile per segment, ranked issues and cross-segment patterns.
- **Depth:** Quick (default), Standard, Deep (adds a split by period, a quote bank and a split by source).
- **Example:** "Run sentiment analysis on these 600 app store reviews. Find the segments by job. Standard."
- **Hands on to:** `user-personas`, `customer-journey-map`, `analyze-feature-requests`, `feature-prioritization` (Planning).

### `analyze-feature-requests`
Turns a pile of requests into themes, a ranked top three and a cheap test for each.
- **Use when:** an inbox or spreadsheet of requests has grown, or you need to explain why a loud request is not next.
- **Give it:** the product goal and its metric, the requests, the number of accounts in the target segment, importance and satisfaction ratings if any, requests tied to a contract or a promise.
- **You get:** a theme table, top picks with alternatives, risky assumptions and cheap tests, a not-now list and committed items.
- **Depth:** Quick (default, under 40 requests), Standard (demand counts and scores), Deep (adds a segment cut and revenue view).
- **Example:** "Analyse these 220 feature requests against the goal of raising enterprise renewals. 140 accounts are in the target segment. Two requests are tied to renewals. Standard."
- **Hands on to:** `prioritize-assumptions`, `feature-prioritization` (Planning), `interview-script`, `opportunity-solution-tree`.

### `user-personas`
Builds research-backed personas, each with a main job, top pains and gains, one unexpected insight and a product fit check.
- **Use when:** you say "who are our users really" or need personas to guide a product decision.
- **Give it:** the product or area and the decision, the research and number of participants, whether buyer and user differ, what the team currently believes, how many personas (default three).
- **You get:** a coverage table and personas; pains with weak evidence are dropped and listed.
- **Depth:** Quick (default), Standard, Deep (evidence table per persona, comparison and research plan).
- **Example:** "Three personas for our language learning app from these 14 interviews and a survey. The decision is which learner group to design the next feature for. Standard."
- **Hands on to:** `customer-journey-map`, `customer-sentiment-analysis`, `opportunity-solution-tree`, `prioritize-assumptions`.

### `customer-journey-map`
Maps the journey for one persona from awareness to advocacy: touchpoints, emotions, pains, the aha moment, churn triggers and ranked improvements.
- **Use when:** you ask where users drop off, or want to fix onboarding.
- **Give it:** the product, persona and job, counts at each stage, interviews or tickets, the stage that worries you, the cohort size and period behind the funnel counts.
- **You get:** a journey table, funnel, critical moments and ranked improvements.
- **Depth:** Quick (default), Standard, Deep (every persona, current against target state, research plan).
- **Example:** "Journey map for the busy parent persona in our meal planning app. Stage counts for 5,000 sign-ups last month attached. Standard."
- **Hands on to:** `activation-playbook` and `retention-playbook` (Growth), `funnel-analysis` (Analytics), `feature-prioritization` (Planning).

### `opportunity-solution-tree`
Starts from one outcome, maps the customer problems behind it, ranks them, generates at least three solutions for the top ones and designs cheap experiments.
- **Use when:** you ask "what should we build to move this metric" or find yourself jumping to solutions.
- **Give it:** the outcome with metric, baseline, target and date; the research you have; existing opportunities or ideas; who decides; weeks to the next decision (default four).
- **You get:** a checked outcome, ranked opportunities, solutions for the top ones, experiments with thresholds, a tree and update rules.
- **Depth:** Quick (default), Standard, Full (evidence table, tagged assumptions, decision log).
- **Example:** "Opportunity tree for raising week-four retention from 31% to 38% by the end of next quarter. I have nine interview summaries. Standard."
- **Hands on to:** `prioritize-assumptions`, `interview-script`, `outcome-roadmap` (Planning), `create-prd` (Build).

### `brainstorm-ideas`
Generates 15 feature ideas from PM, designer and engineer views, then ranks the best five.
- **Use when:** you need options for an opportunity, on a live product or a new concept.
- **Give it:** the product or concept and objective, the target segment, the desired outcome and baseline, research or personas to read.
- **You get:** all 15 ideas with scores, a top five and gaps.
- **Modes (no depth levels):** `existing-product` (default, ranked on alignment, impact, feasibility and differentiation) and `new-product` (weighted to core value and speed to validate).
- **Example:** "Brainstorm ideas to help new users reach their first completed session in a week. Live product, 20,000 weekly sign-ups. Existing-product mode."
- **Hands on to:** `assumption-mapping` (same mode), `brainstorm-experiments`, `prioritize-assumptions`, `opportunity-solution-tree`.

### `assumption-mapping`
Finds what could kill an idea, across risk areas, with a confidence rating, evidence and a suggested test for each assumption. It does not rank; the Critical rows come first.
- **Use when:** before you build, to stress test a feature or a new concept.
- **Give it:** the idea in one sentence, the product and segment, the objective, files to read (designs, PRDs, research), which of marketing, sales, finance and legal can support it.
- **You get:** three perspectives, assumptions by risk area, a viability answer and coverage.
- **Modes (no depth levels):** `existing-product` (default, four risk areas: Value, Usability, Viability, Feasibility) and `new-product` (eight areas, adding Ethics, Go-to-Market, Strategy and Objectives, and Team).
- **Example:** "Assumption map for adding a family sharing plan to our storage app. Live product, new segment. Existing-product mode. PRD attached."
- **Hands on to:** `prioritize-assumptions`, `brainstorm-experiments`, `opportunity-solution-tree`.

### `prioritize-assumptions`
Sorts assumptions into test now, proceed, defer or drop, and designs a cheap experiment for each one worth testing.
- **Use when:** you ask what to test first, before committing build effort.
- **Give it:** the idea or decision and its assumptions, evidence, the share of customers each affects and the loss if wrong, time and budget for tests (default four weeks, three tests at once), anything already committed.
- **You get:** a scored table, an impact by risk matrix, decisions and experiment briefs for every test-now assumption.
- **Depth:** Quick (default), Standard, Deep (sensitivity check and sample sizes).
- **Example:** "Prioritise these seven assumptions behind a referral reward. We have two weeks and no engineering time. Standard."
- **Hands on to:** `interview-script`, `ab-test-analysis`, `opportunity-solution-tree`, `feature-prioritization` (Planning), `create-prd` (Build).

### `brainstorm-experiments`
Designs low effort experiments that test assumptions before a full build, each with a metric and a success threshold.
- **Use when:** you have assumptions to test and want the cheapest evidence.
- **Give it:** the idea, the assumptions to test (it drafts three if you give none), live product or new, who is affected and what counts as a signal, whether real users may see a test (default no).
- **You get:** an experiment plan with a principles check.
- **Modes (no depth levels):** `existing-product` (default: prototypes, feature stubs, fake door tests, spikes, A/B tests, Wizard of Oz) and `new-product` (an XYZ hypothesis, then landing page, explainer video, email test, pre-order or concierge tests).
- **Example:** "Experiments for the assumption that parents will pay for a weekly meal plan. No product yet. New-product mode."
- **Hands on to:** `release-management` and `pre-mortem` (Launch).

### `ab-test-analysis`
Reads A/B test results: significance, practical significance, sample size check, segment check and a ship, extend or stop recommendation.
- **Use when:** a test has finished or is ready to call.
- **Give it:** what changed and what you expected, the primary metric and baseline, users per arm planned and the smallest lift you care about, guardrail metrics fixed before launch, whether anyone peeked at results early.
- **You get:** statistical results, a sample size check, a segment check and a decision.
- **Depth:** Quick readout (default, for a reversible decision on a finished test), Standard analysis (shipping to everyone, hard to reverse, or a guardrail moved), Full pre-test and analysis (adds sample size and minimum detectable effect before the test).
- **Example:** "Read this test. Variant B moved the checkout button. Control 12,400 users, 4.1% conversion. Variant 12,380 users, 4.6%. Guardrail is refund rate. Standard analysis."
- **Hands on to:** `prioritize-assumptions`, `sql-queries` (Analytics), `executive-stakeholder-update` (Operations).

## Commands (Claude Code shortcuts)

| Command | What it runs |
|---|---|
| `/pm-discovery:start` | Front door. Asks what you are trying to do and picks the skill. |
| `/pm-discovery:run-interview` | `prep` runs `interview-script`. `summarise` runs `summarize-interview`. |
| `/pm-discovery:summarize-research` | `user-research-synthesis`. |
| `/pm-discovery:analyze-customer-feedback` | `customer-feedback-analysis`. |
| `/pm-discovery:analyze-feedback` | `customer-sentiment-analysis`. |
| `/pm-discovery:analyze-feature-requests` | `analyze-feature-requests`, with `feature-prioritization` (Planning) offered next. |
| `/pm-discovery:map-user-research` | `user-personas`, `market-segments` (Strategy) and `customer-journey-map`. |
| `/pm-discovery:generate-ideas` | `brainstorm-ideas` or `brainstorm-experiments`. Start with `ideas` or `experiments`, then `existing` or `new`. |
| `/pm-discovery:run-discovery` | `brainstorm-ideas`, `assumption-mapping`, `prioritize-assumptions`, `brainstorm-experiments`, as a discovery plan with a timeline. |
| `/pm-discovery:analyze-ab-test` | `ab-test-analysis`. |

## Chains that use these skills

Chains run several skills in order from one batch of questions and pause at decisions. They come with the `pm-all` plugin.

| Chain | Discovery skills in it | Full sequence |
|---|---|---|
| `/pm-all:research-to-opportunities` | `summarize-interview`, `user-research-synthesis`, `opportunity-solution-tree`, `assumption-mapping`, `brainstorm-experiments` | all five, in that order. A pre-research route, for when no interviews have happened, runs `opportunity-sizing`, `interview-script` and `assumption-mapping`, then fills a one-page discovery charter |
| `/pm-all:feedback-to-roadmap` | `customer-feedback-analysis`, `analyze-feature-requests` | feedback analysis, feature requests, `feature-prioritization`, `outcome-roadmap`. With only a structured survey, the first two steps are skipped |
| `/pm-all:idea-to-prd` | `assumption-mapping` | `opportunity-sizing` (quick list depth, or skipped, for a change to a live screen with a known baseline), assumption mapping, `create-prd`, `review-prd` |

To make your own sequence, run `/pm-all:chain` followed by skill names separated by `>`, for example `/pm-all:chain interview-script > summarize-interview > user-research-synthesis`.

## Works with your stack

Skills never need a tool or any setup. They use the tools you name or have connected, and offer to remember them for next time. These skills have adapters:

| Skill | Adapters |
|---|---|
| `customer-feedback-analysis` | Microsoft 365, Atlassian, other |
| `ab-test-analysis`, `analyze-feature-requests`, `customer-journey-map`, `customer-sentiment-analysis`, `opportunity-solution-tree`, `prioritize-assumptions`, `summarize-interview`, `user-personas`, `user-research-synthesis` | Microsoft 365 |

Four skills have no adapter and work from paste or upload: `assumption-mapping`, `brainstorm-experiments`, `brainstorm-ideas` and `interview-script`. They still export in your document format. See `STACKS.md` for setup and for how to add your own adapter.

## Tips

1. **Paste real context.** Transcripts, ticket exports, survey results and funnel counts beat a description. Skills label every figure as given, assumed or illustrative.
2. **Say "use defaults".** Each question has a default. When you are short of time, accept them and read the "Gaps and unknowns" list to see what was assumed.
3. **Count, do not estimate.** Give real participant and item counts so confidence ratings match the evidence.
4. **Read tests after the full window.** Read a metric only after the last user counted has been through its window, and judge impact against a concurrent control.
5. **Review the gaps.** Close the one or two gaps that would change the answer, then ask for a re-run.
6. **Keep secrets out.** If an input to `summarize-interview`, `user-research-synthesis`, `customer-feedback-analysis`, `customer-sentiment-analysis` or `analyze-feature-requests` holds credentials or secrets, the skill does not copy them into its output and tells you once.
7. **Your numbers, when you have them.** Every skill starts with labelled placeholder numbers, then offers to swap in and remember yours. Each output ends with a "Numbers used" table that marks placeholders with a warning mark.
8. **You decide.** Outputs are recommendations. Where you choose differently, the skill records your choice and carries on.
