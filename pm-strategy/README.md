# Strategy

Where you play and how you win. This plugin helps with the jobs that set direction: writing a vision and a one page strategy, modelling the business, setting price and tiers, reading competitors and the wider market, choosing who to serve, and finding where growth comes from next. Each skill asks a few questions, shows its working and gives you a structured draft. You decide.

18 skills and 11 commands. The plugin works on its own. Where a step needs a skill from another plugin, the skill names it and tells you how to install it, or you can paste what you have.

## Install

In Claude Code, run `/plugin install pm-strategy@pm-superic-skills`. If you have not yet added the pm-superic-skills marketplace, follow the install steps in the main README first. For other assistants and tools, see `HARNESSES.md`.

Not sure where to begin? Run `/pm-strategy:start`, say what you are trying to do, and it picks the skill.

## Which skill do I need?

| If you need to... | Skill |
|---|---|
| Write a vision the team can repeat | `product-vision` |
| Put the whole strategy on one page | `product-strategy` |
| Explain why customers should choose you | `value-proposition` |
| Show how the business makes money (canvas) | `business-model` |
| Choose how to earn revenue | `monetization-strategy` |
| Set or review a price | `pricing-strategy` |
| Design free and paid plans, gates and upgrades | `tier-design` |
| Profile one competitor with sources | `competitor-analysis` |
| Track competitor moves on a rhythm | `competitor-intelligence-brief` |
| Judge how defensible you are | `competitive-moats` |
| Judge whether a market is attractive | `industry-attractiveness` |
| Check outside forces before a bet | `external-trends-scan` |
| See where you stand, internally and externally | `swot-analysis` |
| Choose where the next growth comes from | `where-to-grow-next` |
| Decide which customers to target, or split your users | `market-segments` |
| Describe your best customers and who is not a fit | `ideal-customer-profile` |
| Design features where users create value for each other | `network-effects` |
| Find what the team already knows about a topic | `research-lookup` |

## The skills

Every skill asks at most five questions, each with a default. Say "use defaults" and it carries on. Every skill ends with a "Gaps and unknowns" list and offers the next skill.

### `product-vision`
Drafts three to five one sentence visions, tests each for inspiring, achievable and emotional, and picks one with a reason.
- **Use when:** the vision is stale, the team cannot repeat it, or you are preparing a kickoff or investor story.
- **Give it:** what the product is and who it is for, the problem you most want to end, up to three company values, how far ahead to look (default five years), any vision to replace.
- **You get:** options with scores, a recommended vision, tests, and at Full vision the proof points, values link and rollout notes.
- **Depth:** Quick draft (default), Full vision.
- **Example:** "Write a product vision for our neighbourhood laundry pickup service. It is for busy households, and we want to end the Sunday laundry chore. Look five years ahead."
- **Hands on to:** `product-strategy`, `value-proposition`.

### `product-strategy`
Builds a one page strategy on a nine part canvas: vision, first segment, cost position, value, trade-offs, metrics, growth, capabilities and defensibility, plus hypotheses and cheap experiments.
- **Use when:** you are asked "what is our strategy", preparing a review, or deciding between staying focused and adding a second product.
- **Give it:** the product, its users and what it does for them; the alternatives customers use; team and budget limits; what you know about retention and your main metric.
- **You get:** the canvas, a coherence check, ranked hypotheses with experiments, and the decisions that are yours to make.
- **Depth:** Quick canvas (default), Full strategy (scored segments and evidence).
- **Example:** "Build a product strategy for our tutoring app. About 8,000 weekly learners, retention flat for two quarters, team of six, no new budget. Use Full strategy."
- **Hands on to:** `value-proposition`, `north-star-metric` (Analytics), `outcome-roadmap` (Planning), `prioritize-assumptions` (Discovery).

### `value-proposition`
Writes a value proposition for one segment on six parts (Who, Why, What before, How, What after, Alternatives), then a one or two sentence statement.
- **Use when:** you are asked "why would anyone choose us", or messaging needs a source of truth.
- **Give it:** what the product does, the segment and its problem, what they use today (including nothing), your evidence, the price they compare against.
- **You get:** the six parts with assumptions marked; at Full proposition an outcome gap table, a comparison against alternatives, a positioning line and a test plan.
- **Depth:** Quick draft (default), Full proposition.
- **Example:** "Value proposition for freelancers who invoice from a phone. They use spreadsheets today. I have eight interview notes to paste."
- **Hands on to:** `value-prop-statements` and `positioning-ideas` (Launch), `product-strategy`.

### `business-model`
Builds one of three canvases for a product or business.
- **Use when:** you need to show how the business makes money, test a new idea fast, or plan a new product that needs strategy and a model together.
- **Give it:** the product in one sentence, the first customer segment, the competitive context, whether it is established or new, and the decision the canvas supports.
- **You get:** the canvas, an economics check, a coherence check, and hypotheses with experiments.
- **Modes (no depth levels):** `business-model-canvas` (established business or investor material), `lean-canvas` (quick test of a new idea), `startup-canvas` (new product, default if unclear).
- **Example:** "Lean canvas for a marketplace that connects retired electricians with homeowners who need small repairs."
- **Hands on to:** `value-proposition`, `pricing-strategy`, `monetization-strategy`, `product-strategy`.

### `monetization-strategy`
Brainstorms three to five ways to earn revenue, each with audience fit, unit economics, risks and a test.
- **Use when:** you are choosing how to make money or which revenue stream to test first.
- **Give it:** the product or feature and its users, the target customer and what they pay for similar things today, what matters most now (revenue, growth or profit), any live revenue, pricing promises that limit options.
- **You get:** a ranked shortlist and testing roadmap; at Full the revenue baseline, revenue sequence with start signals and a who-pays map.
- **Depth:** Quick (default), Standard, Full.
- **Example:** "Monetisation options for a budgeting feature used by 40,000 free users. No revenue yet. Growth matters more than revenue this year."
- **Hands on to:** `pricing-strategy`, `tier-design`, `payback-analysis` and `opportunity-sizing` (Planning).

### `pricing-strategy`
Sets or reviews a price: model, value metric, floor and ceiling, competitor band, willingness to pay, an opening price and a price test.
- **Use when:** you ask "what should we charge", "is our price right" or "should we go freemium", or you are preparing a price change.
- **Give it:** what you are pricing and for whom, what customers do today instead and what it costs them, current prices, conversion, usage or survey data, competitors to compare, markets.
- **You get:** a recommendation with a floor and ceiling, the model and metric, an opening price, a test plan sized from the break-even drop, assumptions and risks; at Full pack revenue scenarios and a rollout outline. The willingness-to-pay step can use a four-question survey or a choice-based conjoint. For a price or packaging change it adds a "Regulatory claims touched" list, marking each statement in your existing fair value or product governance assessment as still true, no longer true or unknown, for your risk or compliance owner to confirm. The test plan adds two customer-outcome guards: the share paying without using a paid feature, and complaints and refunds within 30 days of a trial converting. Repackaging keeps existing tiers by default.
- **Depth:** Quick check (default), Standard design, Full pack.
- **Example:** "Pricing for a new team plan of our scheduling app. Current single plan is 8 a month in your currency, 5% convert from free, three competitors at 6, 10 and 14. Standard design."
- **Hands on to:** `tier-design`, `unit-economics` (Analytics), `monetization-strategy`, `ab-test-analysis` (Discovery), `release-management` (Launch).

### `tier-design`
Designs free and paid tiers: what goes in each, prices, gates, upgrade path, trial, migration of existing users and a test.
- **Use when:** you are adding a paid tier, changing a limit, or deciding what a free user gets.
- **Give it:** the product and the paying user, what free users hit today, active and paying counts, any current price or limit users will move from, a target date.
- **You get:** tier table, feature gates, bundle economics, upgrade path, churn and cancellation notes, migration plan; at Full pack a cohort dashboard spec, a migration notice draft and a holdout test. When repackaging, existing tiers stay by default and each gets one role. It reads each tier's own trial-to-paid and third-month retention before merging or cutting one. Personalised trials carry extra rules, such as explainable eligibility and a fixed-length holdout. Metrics include two customer-outcome measures (paying without using, and complaints and refunds after a trial converts), and a "Regulatory claims touched" list like the one in `pricing-strategy`.
- **Depth:** Quick check, Standard design, Full pack. A change that touches existing payers or cuts a free allowance suggests Full pack.
- **Example:** "Design tiers for our photo storage app. 120,000 free users, 6,000 paying. We want to move the sharing feature from free to paid."
- **Hands on to:** `release-management`, `release-notes` and `pre-mortem` (Launch), `test-scenarios` (Build).

### `competitor-analysis`
A sourced profile of one competitor, with a source grade and confidence rating on every claim, and paste-in blocks for a PRD.
- **Use when:** a PRD, roadmap choice, benchmark or investor brief needs facts about a competitor.
- **Give it:** the competitor and its main URL, why it matters and the decision it informs, geography, which lenses matter most, what you already know.
- **You get:** a cited profile (snapshot, features, rails and integrations, partnerships, revenue model and more), a PM readout and PRD questions.
- **Depth:** Quick (default), Standard, Forensic. You can upgrade one section only, for example Quick overall with Forensic on revenue model.
- **Example:** "Profile our closest rival in neighbourhood grocery delivery for a PRD on subscriptions. Standard depth, focus on revenue model and partnerships."
- **Hands on to:** `competitive-battlecard` (Launch), `create-prd` (Build).

### `competitor-intelligence-brief`
A dated, recurring brief on competitor moves: product, pricing, go to market, hiring and funding, with implications.
- **Use when:** you want a weekly or monthly competitive update, or a quick read after a trigger event. For a one-off profile use `competitor-analysis`.
- **Give it:** two to five competitors, your product context, cadence (weekly, monthly or ad hoc), which signals matter, who reads it.
- **You get:** the moves by area, strategic implications, a watch list and gaps.
- **Depth (format):** Quick scan (default), Team chat summary (about 200 words), Slide outline, Full brief.
- **Example:** "Monthly brief on our three payments competitors for the leadership meeting. Pricing and launches matter most. Slide outline."
- **Hands on to:** `competitive-battlecard` and `positioning-ideas` (Launch), `executive-stakeholder-update` (Operations), `pricing-strategy`.

### `competitive-moats`
Scores the moats you have, picks which to build, spots decay, and links the roadmap to moat building.
- **Use when:** you are asked how defensible the product is or whether a competitor can copy it.
- **Give it:** the product area, the three competitors that take most users, the moat you think is strongest and your evidence, the planning horizon (default 12 months), the growth measure that matters.
- **You get:** a scorecard, competitor scores, chosen moats, decay signals and roadmap alignment.
- **Depth:** Quick scan, Standard plan, Full pack.
- **Example:** "How defensible is our invoicing product? Our edge is bank integrations. Three rivals take most of our deals. 12 month horizon, Standard plan."
- **Hands on to:** `industry-attractiveness`, `swot-analysis`, `product-vision`, `pricing-strategy`.

### `industry-attractiveness`
A Five Forces read (rivalry, supplier power, buyer power, substitutes, new entrants) with a rated table, an industry call and a response per force.
- **Use when:** you are weighing a market for entry, defence or investment.
- **Give it:** the market (customer problem plus region), main rivals, key suppliers and alternatives, who buys and how easily they switch, known substitutes and entrants.
- **You get:** rated forces with evidence, the call (attractive, moderate or unattractive) and responses.
- **Depth:** Quick read (default), Standard analysis, Full review.
- **Example:** "Is the market for small business payroll in one region attractive? Five rivals, two payment suppliers we depend on."
- **Hands on to:** `external-trends-scan`, `swot-analysis`, `competitor-analysis`, `competitive-moats`.

### `external-trends-scan`
A PESTLE scan (political, economic, social, technological, legal, environmental) with ranked factors, each with an action, owner and metric. The legal group carries a call-out to check with your own risk or compliance owner.
- **Use when:** before a market entry, a strategy or a major bet.
- **Give it:** the decision and market, regions in scope, shifts you have already seen, the factor groups that matter most, the time horizon (default three years).
- **You get:** ranked factors scored on impact and likelihood, with an Act, Monitor or Note action each.
- **Depth:** Quick scan (default), Standard analysis, Full review.
- **Example:** "PESTLE scan for launching a savings product in a new country. Three year horizon. Social and legal factors matter most."
- **Hands on to:** `industry-attractiveness`, `swot-analysis`, `research-lookup`, `product-strategy`.

### `swot-analysis`
An evidence-based SWOT, scored and cross-referenced, turned into three to five recommendations with owners and metrics.
- **Use when:** you need a one page view of where you stand before a roadmap, resourcing or expand-or-defend decision.
- **Give it:** the product or line and the decision it feeds, rivals to compare, your evidence, the horizon (default 12 months), who owns follow-up.
- **You get:** quadrants, cross-reference table, a stance, recommendations, and a "to verify" list for items backed only by opinion.
- **Depth:** Quick check (default), Standard analysis, Full pack.
- **Example:** "SWOT for our consumer lending app ahead of the budget round. Compare against two rivals. I have churn and survey data to paste."
- **Hands on to:** `competitor-analysis`, `external-trends-scan`, `product-strategy`, `prioritization-frameworks` (Planning).

### `where-to-grow-next`
Maps growth options across four quadrants (market penetration, market development, product development, diversification) and tests any new product category before it is funded.
- **Use when:** you are choosing where the next growth comes from.
- **Give it:** the product and market you grow from, current and target penetration, options already on the list, growth target and time frame (default 12 months), capabilities and budget.
- **You get:** a quadrant plan, a category check, priorities and metrics.
- **Depth:** Quick plan (default), Standard analysis, Full review.
- **Example:** "Where should growth come from next for our meal kit business? 6% penetration in two cities, target 10% in 12 months, current team only."
- **Hands on to:** `business-model`, `monetization-strategy`, `opportunity-sizing` and `build-buy-partner` (Planning).

### `market-segments`
Splits a market or your own user base into segments.
- **Use when:** you must decide who to target, or where to invest across existing users.
- **Give it:** the market, product or user base; any data (usage export, feedback, a table); segments you already suspect; the decision it informs.
- **You get:** `market-segments` mode gives three to five segments with size, jobs, pains, product fit and competition. `user-segments` mode gives at least three behavioural groups with an invest, maintain or de-prioritise call each.
- **Modes (no depth levels):** `market-segments` (default), `user-segments`. If the input is current users, use `user-segments`.
- **Example:** "Split our 50,000 active learners into behavioural segments. Usage export attached. We want to know where to invest."
- **Hands on to:** `product-metrics-dashboard` (Analytics) to track each segment, a research plan for hypotheses, `value-proposition`.

### `ideal-customer-profile`
Defines or refreshes the ideal customer profile from survey, interview, usage or sales data.
- **Use when:** you are asking who your best customers are, or analysing product-market fit survey data.
- **Give it:** product and market, the data you hold, which group forms the core (very disappointed to lose you, highest value or most engaged), the outcome that matters (default retention), who is clearly not a fit.
- **You get:** firmographics, behaviours, jobs, pains with evidence only, go to market implications, and at Standard and Full disqualifiers and a fit test for a first call.
- **Depth:** Quick (default), Standard, Full.
- **Example:** "ICP for our expense tool. Here is the summary of last month's product-market fit survey. Standard depth."
- **Hands on to:** `beachhead-segment` (Launch), `user-personas` (Discovery), `market-segments`.

### `network-effects`
Audits network features, designs new ones where users create value for each other, plans viral mechanics and judges lock-in.
- **Use when:** your questions are about invites, sharing, groups, switching costs, or a feature whose value depends on other users.
- **Give it:** features where users interact today, active users and typical group size, weekly use per feature, whether any feature works alone, what must improve this year.
- **You get:** a feature audit, one to five designs at three levels, a leave test, viral mechanics and lock-in metrics; at Full strategy a launch playbook and three year roadmap.
- **Depth:** Quick audit, Standard plan, Full strategy.
- **Example:** "Audit network effects in our shared shopping list app. Groups are usually three to five people. Retention is the priority."
- **Hands on to:** `value-proposition`, `product-vision`, `release-management` (Launch).

### `research-lookup`
Searches your team's research library for a topic and returns sourced findings.
- **Use when:** you are writing a PRD or asking "what do we already know about X" before commissioning new research.
- **Give it:** the topic or question, whether it is for a PRD, where the research lives (a connected library or pasted study text), how many studies to read (default top three), product areas to tag.
- **You get:** a study list with findings and quotes, or a PRD evidence block per study.
- **Depth (output):** Quick lookup (default), PRD evidence block.
- **Example:** "What do we already know about onboarding drop-off? Output as a PRD evidence block. Read the top three studies."
- **Hands on to:** `user-research-synthesis` (Discovery), `create-prd` (Build).

## Commands (Claude Code shortcuts)

| Command | What it runs |
|---|---|
| `/pm-strategy:start` | Front door. Asks what you are trying to do and picks the skill. |
| `/pm-strategy:build-product-strategy` | `product-strategy`. |
| `/pm-strategy:define-value-proposition` | `value-proposition`. |
| `/pm-strategy:design-business-model` | `business-model` (`lean`, `full` or `startup`), `value-proposition` (`value-prop`), or all four with a comparison (`all`). |
| `/pm-strategy:design-pricing` | `pricing-strategy`. |
| `/pm-strategy:analyze-competitors` | `competitor-analysis` for one competitor or a category, with a research plan shown first at Standard and Forensic. |
| `/pm-strategy:analyze-competitive-position` | `competitor-analysis` for the top three competitors, then `customer-sentiment-analysis` (Discovery) on what users say, then `competitor-intelligence-brief` as ongoing monitoring. |
| `/pm-strategy:write-competitor-brief` | `competitor-intelligence-brief`. |
| `/pm-strategy:scan-market` | `swot-analysis`, `external-trends-scan`, `industry-attractiveness`, `where-to-grow-next`, then a joined view with converging signals and recommendations. |
| `/pm-strategy:plan-new-product` | `assumption-mapping` and `prioritize-assumptions` (Discovery), `business-model` in `lean-canvas` mode, `value-proposition`, then `beachhead-segment` (Launch). |
| `/pm-strategy:lookup-research` | `research-lookup`. |

## Chains that use these skills

Chains run several skills in order from one batch of questions and pause at decisions. They come with the `pm-all` plugin.

| Chain | Strategy skills in it | Full sequence |
|---|---|---|
| `/pm-all:competitor-moved` | `competitor-intelligence-brief`, `competitive-moats` | brief, moats, `positioning-ideas`, `competitive-battlecard` |
| `/pm-all:pricing-change` | `pricing-strategy`, `tier-design` | pricing, tiers, `payback-analysis` (or a revenue migration table if existing subscribers move between tiers), `pre-mortem` |
| `/pm-all:enter-new-market` | `market-segments` | `opportunity-sizing`, segments, `market-entry`, `build-buy-partner`, `gtm-strategy` |

To make your own sequence, run `/pm-all:chain` followed by skill names separated by `>`, for example `/pm-all:chain product-vision > product-strategy > value-proposition`.

## Works with your stack

Skills never need a tool or any setup. They use the tools you name or have connected, and offer to remember them for next time. These skills have adapters:

| Skill | Adapters |
|---|---|
| `competitor-analysis`, `competitor-intelligence-brief`, `ideal-customer-profile`, `market-segments`, `monetization-strategy`, `network-effects`, `pricing-strategy`, `tier-design` | Microsoft 365 |
| `research-lookup` | Microsoft 365, Google Workspace |

The other nine (`business-model`, `competitive-moats`, `external-trends-scan`, `industry-attractiveness`, `product-strategy`, `product-vision`, `swot-analysis`, `value-proposition`, `where-to-grow-next`) work from paste or upload and still export in your document format. See `STACKS.md` for setup and for how to add your own adapter.

## Tips

1. **Paste real context.** A table of prices, a survey summary or last quarter's churn beats a description. Skills label every figure as given, assumed or illustrative.
2. **Say "use defaults".** Each question has a default. When you are short of time, accept them and read the "Gaps and unknowns" list to see what was assumed.
3. **Pick depth by stakes.** Quick for a reversible, early look. Standard when the result feeds a plan or budget. Full when it is hard to reverse or goes to executives. The skill recommends one and you choose.
4. **Review the gaps.** Close the one or two gaps that would change the answer, then ask for a re-run.
5. **Check regulation with your own owner.** Where a skill raises a call-out on rules, ask your risk or compliance owner. Skills never state the rule.
6. **Your numbers, when you have them.** Every skill starts with labelled placeholder numbers, then offers to swap in and remember yours. Each output ends with a "Numbers used" table that marks placeholders with a warning mark.
7. **You decide.** Outputs are recommendations. Where you choose differently, the skill records your choice and carries on.
