# Planning

What is worth doing, when, and with whom. This plugin helps with the jobs between an idea and a committed plan: sizing an opportunity, modelling payback and profit, ranking a backlog, deciding build, buy or partner, turning a feature roadmap into outcomes, setting OKRs, splitting headcount and planning the quarter. Each skill asks a few questions, shows its numbers and gives you a structured draft. You decide.

11 skills and 5 commands. The plugin works on its own. Where a step needs a skill from another plugin, the skill names it and tells you how to install it, or you can paste what you have.

## Install

In Claude Code, run `/plugin install pm-planning@pm-superic-skills`. If you have not yet added the pm-superic-skills marketplace, follow the install steps in the main README first. For other assistants and tools, see `HARNESSES.md`.

Not sure where to begin? Run `/pm-planning:start`, say what you are trying to do, and it picks the skill.

## Which skill do I need?

| If you need to... | Skill |
|---|---|
| Find out how big an opportunity or market is, or rank many ideas by rough value | `opportunity-sizing` |
| Know how long a customer, feature, market or team takes to earn back its cost | `payback-analysis` |
| See whether a product line makes money, with scenarios and break-even | `profit-and-loss-model` |
| Choose a scoring method for a list | `prioritization-frameworks` |
| Rank a feature backlog and pick the top five | `feature-prioritization` |
| Decide whether to build, buy or partner | `build-buy-partner` |
| Plan one market, segment or business unit | `market-roadmap` |
| Rewrite a feature roadmap as outcomes | `outcome-roadmap` |
| Draft OKRs for a team | `brainstorm-okrs` |
| Decide where the next hires go | `headcount-allocation` |
| Plan the quarter (team, VP or board level) | `quarterly-planning` |

## The skills

Every skill asks at most five questions, each with a default. Say "use defaults" and it carries on. Every skill ends with a "Gaps and unknowns" list and offers the next skill.

### `opportunity-sizing`
Sizes one opportunity, a market, or a long list of ideas, with sourced inputs, two methods reconciled and a sensitivity table.
- **Use when:** someone asks "how big is this", "is it worth building" or "which of these ideas matter most".
- **Give it:** whether you size one item or a list, the customer and where, the unit of value (revenue, cost saved or retained revenue), your data and public sources, the decision it feeds and by when.
- **You get:** a sizing note with inputs, an outside-in chain, an inside-out chain, a reconciliation, sensitivity, a recommendation and a hand-off to payback.
- **Depth:** Quick list (default, ranks 5 to 30 ideas), Deep size (one opportunity, both methods reconciled), Proxy allocation (you know a total but not your slice).
- **Example:** "Size a salary advance feature for employees of partner employers. We have 12 partner employers and about 30,000 eligible staff. I need the yearly range by year 3 for the planning cycle. Deep size."
- **Hands on to:** `payback-analysis`, `market-roadmap`, `market-entry` (Launch).

### `payback-analysis`
Works out how long a customer, feature, market or team takes to earn back what it cost, and what to do about it.
- **Use when:** you ask "does this pay back", "which customers never pay back" or "should we invest".
- **Give it:** what you are testing (customers, a feature, a market or a team), which costs count, which revenue counts (default contribution per customer per month), the data period (default 24 months), the payback target if finance has one.
- **You get:** cost and value definitions, the headline payback month with a range, payback by segment, and decisions for you.
- **Depth:** Quick estimate (default), Cohort analysis (curve by cohort, share that never pays back), Investment case (break-even month for a feature, market or team).
- **Example:** "Payback for our paid acquisition. Acquisition cost 18 per customer in your currency, contribution 2.5 a month, 24 months of cohort data attached. Cohort analysis."
- **Hands on to:** `recency-frequency-spend-segments` and `cohort-analysis` (Analytics), or feed the result into sizing or the roadmap.

### `profit-and-loss-model`
Builds a profit and loss model for one product or line: revenue, variable and fixed costs, contribution margin, operating profit, scenarios, sensitivity and break-even.
- **Use when:** you are preparing a business case, asking whether a line makes money, or testing a change in price, volume or cost.
- **Give it:** the line and period, revenue sources with volume and price, costs that rise per unit, the fixed cost base, the range for low and high cases (default volume 20% below and above base).
- **You get:** a P&L, scenarios, a ranked sensitivity, break-even and a decision with an owner.
- **Depth:** Quick model (one scenario), Standard model (low, base, high), Full model (multi year plus unit economics).
- **Example:** "P&L for our premium plan for next year. 3,000 subscribers at 9 a month, support and payment costs per user, a team of four. Standard model."
- **Hands on to:** `pricing-strategy` (Strategy), `payback-analysis`, `business-model` (Strategy), `executive-stakeholder-update` (Operations).

### `prioritization-frameworks`
Picks the scoring method that fits your list and applies it, with formulas, input scales, a tie-break and a cut line.
- **Use when:** you ask "which framework should we use" or need a defensible rank for problems, ideas, requirements or tasks.
- **Give it:** what you rank and how many items, what data you have (survey scores, usage counts, estimates or opinion only), the goal or constraint, who must agree, the unit of effort.
- **You get:** the recommended framework and why, a scoring table, ranks, ties and flags, a cut line and recorded overrides. For a preference-share survey with no ratings, it uses the share as Impact instead of forcing a gap score, and picks the set with the most unduplicated reach if the survey gives reach for combinations.
- **Depth:** Quick (framework and blank table), Standard (scored and ranked), Full (plus sensitivity and a second framework as a cross-check).
- **Example:** "I have 18 onboarding fixes. I have counts of support contacts for each and rough effort in person-weeks. Which framework fits? Standard."
- **Hands on to:** `outcome-roadmap`, `feature-prioritization`, `opportunity-sizing`, `quarterly-planning`.

### `feature-prioritization`
Ranks a backlog against one goal and picks the top five, with a scored table, trade-offs and what was left out.
- **Use when:** you have more ideas than capacity, or need to defend a scope decision.
- **Give it:** the objective and its one metric, the items, customer ratings or request counts if you have them, capacity in person-weeks, anything already committed.
- **You get:** a scored table, top picks with rationale, trade-offs, a not-now list, and at Standard and Deep a capacity check. A preference-share survey route turns shares into Impact scores. An item that needs a licence, permission or regulated partner the company lacks always scores 5 on Risk, is marked Test first and names the compliance owner.
- **Depth:** Quick (default, Now, Next, Later by judgement), Standard, Deep (adds a sensitivity check on the cut line).
- **Example:** "Rank these 25 backlog items against the goal of raising week-four retention by 3 points. Capacity is 30 person-weeks. Two items are committed to a partner. Deep."
- **Hands on to:** `prioritize-assumptions` (Discovery), `outcome-roadmap`, `create-prd` (Build).

### `build-buy-partner`
Decides whether to build a capability, buy it or partner, and sets triggers for revisiting the choice.
- **Use when:** you ask "should we build or buy", compare vendors with an in-house team, or want to enter a market faster through a partner.
- **Give it:** the capability and its job, whether it makes customers choose you, how soon it is needed, current skills, any vendors or partners in view.
- **You get:** a differentiation test, a recommended route with the top risks, and at Full comparison a scored comparison, three year cost, exit cost and review triggers.
- **Depth:** Quick call, Full comparison, Vendor or partner shortlist (scores options you name).
- **Example:** "Build, buy or partner for identity verification. We need it in two quarters and have no in-house team. Two vendors are in view. Full comparison."
- **Hands on to:** `payback-analysis`, `opportunity-sizing`, `outcome-roadmap`, `market-entry` (Launch).

### `market-roadmap`
Builds a roadmap for one market, segment or business unit, from who it serves to the right to win, cut to the top five and kept alive.
- **Use when:** you plan a new country, a segment or a unit, or many requests compete and you need one firm cut.
- **Give it:** the market, segment or unit, its stage (entering, growing or established), evidence you hold, the horizon (year, quarter or month), the alternatives customers use today.
- **You get:** seven parts (who, research, desired experience, must-have capabilities, experience and performance improvements, right to win), a top five, Next and Later lists, a month one plan and risks.
- **Depth:** One-page roadmap (about 15 minutes), Full roadmap, Portfolio view (several markets side by side).
- **Example:** "Market roadmap for students in our second country. We are entering. I have a survey and support contact counts. Year horizon, quarter in detail. Full roadmap."
- **Hands on to:** `opportunity-sizing`, `headcount-allocation`, `quarterly-planning`, `create-prd` (Build).

### `outcome-roadmap`
Turns a roadmap of features into outcomes: who gets what change, the metric, baseline and target, dependencies and flexible quarters.
- **Use when:** your roadmap is a feature list, or leadership asks "what will this achieve".
- **Give it:** the current roadmap with quarters, company objectives, who reads it, which metrics have baselines, any fixed dates or obligations.
- **You get:** each item rewritten as an outcome and marked keep, merge, park or later; at Standard a metric, baseline and target per outcome, riskiest assumption and quarter windows.
- **Depth:** Quick, Standard.
- **Example:** "Rewrite this 12 item roadmap as outcomes for the leadership team. Two dates are fixed by a partner contract. Standard."
- **Hands on to:** `prioritization-frameworks`, `quarterly-planning`, `brainstorm-okrs`, `opportunity-sizing`, `executive-stakeholder-update` (Operations).

### `brainstorm-okrs`
Drafts three alternative sets of team OKRs for the quarter, each tagged commitment or learning milestone.
- **Use when:** you set quarterly goals, align to company objectives, or turn a vague goal into measurable key results.
- **Give it:** the team and quarter, company objectives, the metrics the team owns with baselines, what the team shipped before and how far metrics moved, any north star.
- **You get:** three sets (objective plus three key results), a recommendation, and at Standard a rationale, a health metric, alignment to company objectives and check-in dates. For several teams, it runs once per team and checks that no two recommended sets pull on the same metric in opposite directions.
- **Depth:** Quick, Standard.
- **Example:** "OKRs for our three person payments team next quarter. Company goal is lower failed payments. Baseline failure rate is 4.1%, best past quarter we cut it by 0.6 points. Standard."
- **Hands on to:** `outcome-roadmap`, `quarterly-planning`, `north-star-metric` (Analytics), `opportunity-sizing`.

### `headcount-allocation`
Compares each team's output against its cost and the output each added hire is forecast to add, to decide where headcount goes.
- **Use when:** you plan headcount, compare teams or markets for investment, or ask "where should the next hires go".
- **Give it:** the teams, the output measure that fits the business, whether outputs differ in build and maintain effort, the period (default last four and next four quarters), headcount and loaded cost per team.
- **You get:** definitions, a ratio by team and quarter, readings and blind spots, a proposed split and an alternative split.
- **Depth:** Quick check (default), Allocation plan, Investment case (break-even and payback for adding one team).
- **Example:** "Compare our four squads for the next planning round. I will paste headcount, loaded cost and shipped output for the last four quarters. Allocation plan."
- **Hands on to:** `payback-analysis`, `market-roadmap`, `quarterly-planning`.

### `quarterly-planning`
Produces a quarterly plan at the right level.
- **Use when:** you are asked for the quarterly plan, the QBR or quarterly goals.
- **Give it:** the mode, last quarter against plan, company priorities, constraints and dependencies, who reads it and what they must decide.
- **You get:** Mode A (team): last quarter snapshot, OKRs, P0, P1 and P2 tiers, risks, decisions. Mode B (VP or CPO): context, scorecard, bets, capacity split, commitments, decisions, KPIs and a roll-up of team OKRs to the group objective. Mode C (QBR): narrative, board scorecard, deep dives, asks, risk register, commitments. The plan checks that each key result target sits on the correct side of its baseline, and, if demand is seasonal or tied to a deadline, marks date-fixed items and checks the P0 work against the capacity available before the window opens.
- **Modes:** A Team (default), B VP or CPO, C QBR. Use B if you own a P&L or several teams.
- **Example:** "Quarterly plan for my payments team, Mode A. Last quarter we hit two of three key results. Two items carry over. Here are the company priorities."
- **Hands on to:** `pre-mortem` (Launch), `executive-stakeholder-update` (Operations), `create-prd` (Build), `brainstorm-okrs`, `team-meeting-rhythm` (Operations).

## Commands (Claude Code shortcuts)

| Command | What it runs |
|---|---|
| `/pm-planning:start` | Front door. Asks what you are trying to do and picks the skill. |
| `/pm-planning:plan-okrs` | `brainstorm-okrs`. |
| `/pm-planning:plan-outcome-roadmap` | `outcome-roadmap`. |
| `/pm-planning:run-quarterly-cycle` | `brainstorm-okrs`, then `outcome-roadmap`, then the stakeholder update from `executive-stakeholder-update` (Operations), in one pass. |
| `/pm-planning:run-quarterly-planning` | `quarterly-planning`. Your level (team, VP or board) sets the mode. |

## Chains that use these skills

Chains run several skills in order from one batch of questions and pause at decisions. They come with the `pm-all` plugin.

| Chain | Planning skills in it | Full sequence |
|---|---|---|
| `/pm-all:idea-to-prd` | `opportunity-sizing` | sizing (quick list depth, or skipped, for a change to a live screen with a known baseline), `assumption-mapping`, `create-prd`, `review-prd` |
| `/pm-all:feedback-to-roadmap` | `feature-prioritization`, `outcome-roadmap` | `customer-feedback-analysis`, `analyze-feature-requests` (both skipped for a survey-only input), prioritisation, outcome roadmap |
| `/pm-all:plan-the-quarter` | `brainstorm-okrs`, `headcount-allocation`, `quarterly-planning` | `north-star-metric`, OKRs, headcount (skipped if loaded cost per person is unknown), quarterly plan |
| `/pm-all:pricing-change` | `payback-analysis` | `pricing-strategy`, `tier-design`, payback (or a revenue migration table if existing subscribers move between tiers), `pre-mortem` |
| `/pm-all:enter-new-market` | `opportunity-sizing`, `build-buy-partner` | sizing, `market-segments`, `market-entry`, build buy partner, `gtm-strategy` |

To make your own sequence, run `/pm-all:chain` followed by skill names separated by `>`, for example `/pm-all:chain opportunity-sizing > payback-analysis > profit-and-loss-model`.

## Works with your stack

Skills never need a tool or any setup. They use the tools you name or have connected, and offer to remember them for next time. All 11 Planning skills have a Microsoft 365 adapter: `brainstorm-okrs`, `build-buy-partner`, `feature-prioritization`, `headcount-allocation`, `market-roadmap`, `opportunity-sizing`, `outcome-roadmap`, `payback-analysis`, `prioritization-frameworks`, `profit-and-loss-model` and `quarterly-planning`. Without an adapter, or without a connection, every skill works from paste or upload. See `STACKS.md` for setup and for how to add your own adapter.

## Tips

1. **Paste real context.** Pipeline numbers, a backlog export, headcount and loaded cost, last quarter's results. Skills label every figure as given, assumed or illustrative.
2. **Say "use defaults".** Each question has a default. When you are short of time, accept them and read the "Gaps and unknowns" list to see what was assumed.
3. **Pick depth by stakes.** The quick pass is for a first look or a reversible call. Go deeper when the result sets a budget, a headcount split or a commitment to others.
4. **Review the gaps.** Close the one or two gaps that would change the answer, then ask for a re-run. Treat unknown inputs the same for every option you compare.
5. **Ask what would have happened anyway.** For payback and sizing, check how much of the return you would have got without the work.
6. **Your numbers, when you have them.** Every skill starts with labelled placeholder numbers (score bands, capacity floors, cut lines), then offers to swap in and remember yours. Each output ends with a "Numbers used" table that marks placeholders with a warning mark.
7. **You decide.** Outputs are recommendations. Where you choose differently, the skill records your choice and carries on.
