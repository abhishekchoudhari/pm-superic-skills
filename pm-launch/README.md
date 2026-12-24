# Launch

Ship safely and take it to market. This plugin helps with the jobs around a launch: stress testing the plan before it goes out, staging the release with rollback and clear thresholds, writing release notes, choosing the first segment and the go to market motions, deciding whether to enter a market, planning the launch, running a waitlist, and finding positioning, messages, ideas, names and sales battlecards. Each skill asks a few questions, shows its working and gives you a structured draft. You decide.

14 skills and 4 commands. The plugin works on its own. Where a step needs a skill from another plugin, the skill names it and tells you how to install it, or you can paste what you have.

## Install

In Claude Code, run `/plugin install pm-launch@pm-superic-skills`. If you have not yet added the pm-superic-skills marketplace, follow the install steps in the main README first. For other assistants and tools, see `HARNESSES.md`.

Not sure where to begin? Run `/pm-launch:start`, say what you are trying to do, and it picks the skill.

## Which skill do I need?

| If you need to... | Skill |
|---|---|
| Find what could go wrong before a launch | `pre-mortem` |
| Plan a staged rollout with thresholds and rollback | `release-management` |
| Write release notes or a changelog | `release-notes` |
| Choose the first customer group to launch to | `beachhead-segment` |
| Score acquisition channels and pick a motion stack | `gtm-motions` |
| Write a go to market plan with a 90 day view | `gtm-strategy` |
| Decide whether and how to enter a market or segment | `market-entry` |
| Plan the launch into a market you have chosen | `market-launch-playbook` |
| Run an invite-only or waitlist launch | `waitlist-launch` |
| Choose how to position the product | `positioning-ideas` |
| Write messages for each segment and channel | `value-prop-statements` |
| Get low-cost marketing ideas | `marketing-ideas` |
| Name a product or feature | `product-name` |
| Arm sales against a named competitor | `competitive-battlecard` |

## The skills

Every skill asks at most five questions, each with a default. Say "use defaults" and it carries on. Every skill ends with a "Gaps and unknowns" list and offers the next skill.

### `pre-mortem`
Imagines the launch has failed and sorts what went wrong into Tigers (real risks), Paper Tigers (overblown concerns) and Elephants (unspoken worries), then recommends what to fix before launch, soon after, or only track.
- **Use when:** you ask "what could go wrong", or want to stress test a PRD, plan or feature.
- **Give it:** what is launching, to whom and when; a PRD, plan or beta result to read; what failure looks like; who else should have a voice (default engineering, design, go to market and support, as your best view); whether the date is fixed and why.
- **You get:** scored risks, action plans for those to fix before launch, fast follows, revisit dates and recorded choices.
- **Depth:** Quick check (default, up to eight risks), Standard analysis (10 to 20 risks, Elephant checks), Full workshop (a team round for each function and a revisit plan).
- **Example:** "Pre-mortem for the launch of instant bank transfers to all 90,000 users on the 14th. PRD attached. The date is fixed by a partner. Standard analysis."
- **Hands on to:** `release-management`, `release-notes`, `sprint-plan` (Build), `executive-stakeholder-update` (Operations).

### `release-management`
Plans a safe release: whether a change needs a flag, rollout steps, stop and go thresholds written before launch, rollback, communications and a review afterwards.
- **Use when:** you are about to ship, or ask "is this ready to go out".
- **Give it:** what is changing, who is affected and how many, the metric that should improve and its baseline, whether the change can be switched off without a new deployment, the date for the first external user.
- **You get:** a rollout ladder, mission control metrics, a rollback plan, a readiness checklist, communications, review dates and a flag removal date.
- **Depth:** Quick check (risk class, flag decision, a one page plan), Standard plan, Full pack (adds a dashboard specification, communication drafts and a review template).
- **Example:** "Rollout plan for the new card controls. 300,000 users, can be switched off with a flag, baseline dispute rate 0.8%. Standard plan."
- **Hands on to:** `test-scenarios` (Build), `pre-mortem`, `release-notes`, `executive-stakeholder-update` (Operations).

### `release-notes`
Turns tickets, a PRD, a changelog or a commit log into user-facing notes grouped into new features, improvements, fixes, breaking changes and deprecations.
- **Use when:** you are about to announce a release.
- **Give it:** what shipped (paste tickets, changelog, PRD or commits), who reads the notes and the voice, the version and date, any change that needs user action or removes something and by when, the numbers or screenshots you may quote.
- **You get:** grouped notes, with breaking changes and deprecations checked, a traceability list back to tickets and a gaps list.
- **Depth:** Quick check (default), Standard notes, Full pack (adds a short in-app version and a support brief).
- **Example:** "Release notes for version 4.2 from these 31 tickets. Readers are consumers, friendly voice. The old export format is removed on 1 March. Standard notes."
- **Hands on to:** `pre-mortem`, `release-management`, `executive-stakeholder-update` (Operations).

### `beachhead-segment`
Chooses the first segment to win by scoring candidates on burning pain, willingness to pay, winnable share and referral potential.
- **Use when:** you ask which customer group to launch to first, or how to focus a small go to market budget.
- **Give it:** what the product does and the job it does, candidate groups, evidence (interviews, usage, win and loss notes), launch budget and team size, the first revenue target and date (default six months).
- **You get:** a scored shortlist, a recommended beachhead and the evidence gaps; at Standard and Full the evidence per finalist and an interview plan.
- **Depth:** Quick (default), Standard, Full (adds a 90 day acquisition plan and a post-beachhead expansion roadmap).
- **Example:** "Pick our beachhead for an invoicing tool. Candidates: freelance designers, small agencies, tutors. I have 12 interview notes. Two people, no paid budget. Standard."
- **Hands on to:** `ideal-customer-profile` and `competitor-analysis` (Strategy), `gtm-motions`, `gtm-strategy`.

### `gtm-motions`
Scores seven go to market motions (inbound, outbound, paid digital, community, partners, account based, product led growth), then picks a motion stack and a sequence.
- **Use when:** you are choosing acquisition channels, or between inbound and outbound.
- **Give it:** the product, price and annual contract value, the sales cycle and who buys, team size and skills, monthly paid budget, channels and data that already exist.
- **You get:** scores, the primary motion, a first test, and at Standard the stack of two to four motions, sequence, tool capability needed and a payback target.
- **Depth:** Quick (default), Standard, Full (adds a 90 day execution plan, budget and success metrics for each motion).
- **Example:** "Which go to market motions fit a 40 a month team tool? Self-serve sign-up, two people, no sales team, a small community of 2,000. Standard."
- **Hands on to:** `beachhead-segment`, `gtm-strategy`, `ideal-customer-profile` (Strategy), `positioning-ideas`.

### `gtm-strategy`
Builds a go to market strategy: the first segment, channels tested against what a customer is worth, the message, targets from funnel arithmetic and the first 90 days with checkpoints.
- **Use when:** you are about to launch a product and ask how to take it to market.
- **Give it:** the product and who it is for, what you know about customers, what a customer is worth (price, gross margin, repeat purchases in year one), launch date, budget and team, markets in consideration.
- **You get:** at Quick check a segment, two channels, a message, one launch metric and a 30 day plan; at Standard a cost cap, channel tests, targets, checkpoints, risks and 90 day phases.
- **Depth:** Quick check (default), Standard plan, Full pack (adds a week by week roadmap, budget by channel and phase, and low, base and high scenarios).
- **Example:** "GTM plan for our new budgeting app for students. Launch in 10 weeks, budget 20,000 in your currency, team of three. A customer is worth about 14 in year one. Standard plan."
- **Hands on to:** `value-prop-statements`, `positioning-ideas`, `pre-mortem`, `unit-economics` (Analytics), `market-launch-playbook`.

### `market-entry`
Decides whether and how to enter a new market, country, region or segment: attractiveness, ease of entry, beachhead, wedge product, sequencing, localisation, risks and a go, conditional go, wait or no-go call.
- **Use when:** you ask "should we expand to X" or are choosing a first product for a new place.
- **Give it:** the market or segment and what entering means, the home business today (paying customers, revenue per customer, win rate), first year budget and team time, how you will reach the segment, the result at six months that would make you stop.
- **You get:** scores, the call, the beachhead, entry mode, wedge product, phased sequence with checkpoints, localisation items and risks.
- **Depth:** Quick call, Entry plan, Entry pack (adds a side by side of up to three candidate markets and a checkpoint table with baselines).
- **Example:** "Should we enter a second country with our consumer savings product? Home business has 60,000 paying users. Budget is five people for six months. Entry plan."
- **Hands on to:** `build-buy-partner` (Planning), `beachhead-segment`, `gtm-motions`, `gtm-strategy`, `market-launch-playbook`.

### `market-launch-playbook`
Plans the launch into a market you have already chosen: readiness by workstream, phases from soft to full launch, targets by phase, owners and the first 90 days.
- **Use when:** you ask "are we ready to launch here".
- **Give it:** what is launching and where, the first audience and its size, the day 90 success measure and baseline, who owns each workstream, the target date for the first customer.
- **You get:** readiness by workstream, phases with checkpoints, targets by phase, owners, a first 90 days view and a regulation call-out to take to your own compliance owner.
- **Depth:** Quick check, Standard plan, Full pack (adds a day 0 to 90 checkpoint schedule with named reviewers).
- **Example:** "Launch playbook for opening the app to the waitlist of 12,000 in the new market. Day 90 target is 3,000 active users. Standard plan."
- **Hands on to:** `release-management`, `market-roadmap` (Planning), `beachhead-segment`.

### `waitlist-launch`
Designs a waitlist or invite-only launch: whether a waitlist helps, the sign-up promise, queue and referral rules with abuse guardrails, invite waves paced to capacity, updates for people waiting and conversion measures.
- **Use when:** demand may exceed what you can onboard, or you want to build interest before opening.
- **Give it:** what is launching, how many new users the team can onboard a week, list size today and expected by launch, what the first wave must prove, any fixed date to open to everyone.
- **You get:** a fit decision and a wave plan; at Standard queue and referral rules, wave checks, a communication cadence and metrics.
- **Depth:** Quick check, Standard plan, Full pack (adds a wave by wave schedule, launch day plan, communication drafts and a cohort review template).
- **Example:** "Waitlist plan for our new investing feature. 8,000 sign-ups so far, support can onboard 500 a week. Standard plan."
- **Hands on to:** `release-management`, the wait communications, `pre-mortem`.

### `positioning-ideas`
Maps the competitor set (including doing nothing), finds open territory, writes five differentiated positioning statements, scores them and plans a quick test.
- **Use when:** you ask how to stand out, or before a launch or a rebrand.
- **Give it:** the product and the segment you want to own, what customers do today instead, what you can prove, your current positioning, any vision or constraint.
- **You get:** a competitor table and five statements; at Standard a map, scores, a recommendation and a test plan.
- **Depth:** Quick check (default, statements are unscored), Standard set, Full pack (adds a message house, objection handling and a rollout checklist).
- **Example:** "Positioning for our meal kit service against two big players and home cooking. We can prove 20 minute prep. Standard set."
- **Hands on to:** `value-prop-statements`, `gtm-strategy`, `competitor-analysis` (Strategy), `competitive-battlecard`, `product-name`.

### `value-prop-statements`
Turns an existing value proposition into statements for each segment and each channel (marketing, sales, onboarding), with every claim tagged proven or unproven.
- **Use when:** you are writing copy or sales messaging and need segment-specific lines.
- **Give it:** the value proposition, the segments and each one's main pain, where the statements will be used, proof you have, tone and words to avoid.
- **You get:** statements per segment, a claim table and recorded choices.
- **Depth:** Quick check (default, up to three segments), Standard set (up to four segments, three channel versions each), Full pack (adds two wording variants per headline and a test plan).
- **Example:** "Statements for freelancers and small agencies, for the website and for onboarding emails. Proof: 70% say invoicing is faster. Tone is plain and warm. Standard set."
- **Hands on to:** `value-proposition` (Strategy), `positioning-ideas`, `marketing-ideas`, `gtm-strategy`.

### `marketing-ideas`
Generates five cost-effective marketing ideas, each with channel, core message, why it should work, cost efficiency and a small test with a pass mark.
- **Use when:** you are planning promotion on a small budget.
- **Give it:** the product, audience and one goal, monthly budget and team time, what a new customer is worth in the first month, what has worked or failed, tone and topics to avoid.
- **You get:** five ideas; at Standard a scored longlist, a test and pass mark for each and a budget split.
- **Depth:** Quick ideas (default), Standard plan, Full plan (adds a four week test calendar and a scale-up rule per idea).
- **Example:** "Five low-cost ideas to get first purchases for our handmade candle shop. Budget 300 a month in your currency, one person part time. Standard plan."
- **Hands on to:** `value-prop-statements`, `positioning-ideas`, `gtm-strategy`, `north-star-metric` (Analytics).

### `product-name`
Builds a naming brief, generates a longlist, cuts it with pronounce, spell, meaning and look-alike checks, and returns five names with rationale, plus a list of trademark and domain checks for your legal owner.
- **Use when:** you are naming a product or feature, or rebranding.
- **Give it:** what is named, what it does and for whom, the tone, markets and languages (default home market and language), names to avoid sounding like, any naming pattern in use.
- **You get:** five names with scores and a clearance hand-off. The skill does not clear names itself; your legal owner does.
- **Depth:** Quick names (default), Standard screen (12 to 15 candidates, all screens), Full naming pack (adds two name families and a naming convention).
- **Example:** "Name for a feature that rounds up purchases into savings. Tone: friendly and plain. One market, one language. Standard screen."
- **Hands on to:** `value-prop-statements`, `positioning-ideas`, `gtm-strategy`, `release-notes`.

### `competitive-battlecard`
A scannable battlecard for sales and customer teams: honest feature and price comparison, where you win and lose, objection answers, questions to ask a prospect and win and loss patterns.
- **Use when:** a rep asks "why not competitor X", a competitor launches or changes price, or you are preparing for a deal review.
- **Give it:** the competitor and which of your products and segment the card covers, deal data, call notes or feedback to read, who will use the card, whether customers may be quoted by name (default by type only), the buyer's usual contract for the price comparison.
- **You get:** a comparison, a price for a typical customer, where you win and they win, objections with answers, questions to ask, win and loss patterns and gaps.
- **Depth:** Quick check (default, one call this week), Standard card (more than one rep, or deal data exists), Full pack (adds a talk track per objection, a review plan and a short briefing).
- **Example:** "Battlecard against our main rival for mid-size customers. Win and loss notes from 20 deals attached. Used by new reps. Standard card."
- **Hands on to:** `competitor-intelligence-brief` (Strategy), `value-prop-statements`, `positioning-ideas`, `gtm-strategy`.

## Commands (Claude Code shortcuts)

| Command | What it runs |
|---|---|
| `/pm-launch:start` | Front door. Asks what you are trying to do and picks the skill. |
| `/pm-launch:run-pre-mortem` | `pre-mortem` on a PRD, plan or feature. |
| `/pm-launch:create-battlecard` | `competitive-battlecard`. Give it "your product vs competitor". |
| `/pm-launch:create-marketing-toolkit` | `marketing-ideas`, `positioning-ideas`, `value-prop-statements` and `product-name` in one pass, with a recommended positioning and a messaging matrix. |

The other ten skills have no command. Ask for them in plain words, for example "plan a staged rollout" or "write release notes".

## Chains that use these skills

Chains run several skills in order from one batch of questions and pause at decisions. They come with the `pm-all` plugin.

| Chain | Launch skills in it | Full sequence |
|---|---|---|
| `/pm-all:launch-ready` | `pre-mortem`, `release-management`, `market-launch-playbook`, `release-notes` | all four, in that order |
| `/pm-all:competitor-moved` | `positioning-ideas`, `competitive-battlecard` | `competitor-intelligence-brief`, `competitive-moats`, positioning, battlecard |
| `/pm-all:enter-new-market` | `market-entry`, `gtm-strategy` | `opportunity-sizing`, `market-segments`, market entry, `build-buy-partner`, GTM strategy |
| `/pm-all:pricing-change` | `pre-mortem` | `pricing-strategy`, `tier-design`, `payback-analysis` (or a revenue migration table if existing subscribers move between tiers), pre-mortem |

To make your own sequence, run `/pm-all:chain` followed by skill names separated by `>`, for example `/pm-all:chain beachhead-segment > gtm-motions > gtm-strategy`.

## Works with your stack

Skills never need a tool or any setup. They use the tools you name or have connected, and offer to remember them for next time. These skills have a Microsoft 365 adapter: `beachhead-segment`, `competitive-battlecard`, `gtm-motions`, `gtm-strategy`, `market-entry`, `market-launch-playbook`, `pre-mortem`, `release-management`, `release-notes` and `waitlist-launch`.

Four skills have no adapter and work from paste or upload: `marketing-ideas`, `positioning-ideas`, `product-name` and `value-prop-statements`. They still export in your document format. See `STACKS.md` for setup and for how to add your own adapter.

## Tips

1. **Paste real context.** The PRD, the beta result, win and loss notes, the budget and what a customer is worth. Skills label every figure as given, assumed or illustrative.
2. **Say "use defaults".** Each question has a default. When you are short of time, accept them and read the "Gaps and unknowns" list to see what was assumed.
3. **Write thresholds before you launch.** For a rollout, set the stop and go numbers first, and read results only after the full window has passed for the last user counted.
4. **Review the gaps.** Close the one or two gaps that would change the answer, then ask for a re-run.
5. **Check regulation with your own owner.** Where a skill raises a call-out on rules, ask your risk or compliance owner. Skills never state the rule. Protect customers when a launch touches credit, fraud or suitability.
6. **Your numbers, when you have them.** Every skill starts with labelled placeholder numbers (stop and go thresholds, targets, caps), then offers to swap in and remember yours. Each output ends with a "Numbers used" table that marks placeholders with a warning mark.
7. **You decide.** Outputs are recommendations. Where you choose differently, the skill records your choice and carries on.
