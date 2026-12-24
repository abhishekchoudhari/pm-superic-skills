# Growth

Grow the customers you already have and bring in more like them. This plugin helps with seven jobs: finding a growth loop that fits your product, getting new users to their first moment of value, keeping them, designing a referral programme, growing through partners, growing through creators, and raising the value of each customer over time. Every skill asks at most five questions, each with a default, and ends with a plan, the numbers behind it and a test to run first. You decide what to build.

## Install

In Claude Code:

```
/plugin install pm-growth@pm-superic-skills
```

For Copilot, ChatGPT and other tools, see `HARNESSES.md` at the repository root.

## Which skill do I need?

| If you need to... | Use |
|---|---|
| Find a growth loop that fits, work out its loop math and plan the first 90 days | `growth-loops` |
| Get new users to their first value, fix onboarding leaks, choose what to test first | `activation-playbook` |
| Keep users, reduce churn, design a save flow or bring people back | `retention-playbook` |
| Decide whether referral fits and design the reward, the ask and the abuse controls | `referral-program` |
| Acquire customers through partners who already hold the relationship | `partner-distribution` |
| Acquire customers through creators and influencers | `creator-strategy` |
| Lift revenue per customer through cross-sell, rewards, pricing levers or personalisation | `customer-lifetime-value-growth` |

Growth has stalled and you want a whole plan? Run `/pm-growth:build-growth-strategy`. Not sure? Run `/pm-growth:start`.

## Skills

### `growth-loops`

**What it does.** Scores the five loop types (viral, usage, collaboration, user-generated content, referral) for fit, picks one, works out the loop math and sets a 30, 60 and 90 day plan.
**Use it when** you ask how to grow without paid ads, whether referrals will work, or what your viral coefficient is.
**Give it.** What the product does and the core action, what a receiver sees and gets when a customer shares, your current numbers (share who invite, invites per inviter, invite to signup, signup to activation, paying share, days per cycle), your paid acquisition cost and reward budget, and whether the product moves money or holds sensitive data.
**You get.** Fit scores for the five loops, the chosen loop with k and cycle time, mechanics, guardrails and a 90 day plan. Unknown numbers are shown as illustrative and listed under gaps.
**Depth.** Quick check (fit scores, the pick, a rough coefficient), Standard (adds mechanics, guardrails and the 30, 60 and 90 day plan), Full (adds incentive design, quality and fraud controls, the metric set and a second loop). Default: Quick check.
**Example.** "We run a shared shopping list app. Users add lists, and partners can join by link. Which growth loop fits and what is k? About 12% of users invite, 1.8 invites each, 35% of invitees sign up, 60% activate. Standard depth."
**Hands on to.** `referral-program` (Growth), `activation-playbook` (Growth), `retention-playbook` (Growth), `customer-lifetime-value-growth` (Growth), `north-star-metric` (Analytics).

### `activation-playbook`

**What it does.** Defines the activation milestone, maps the path to it, diagnoses the leak and proposes friction fixes, first-session and first-week nudges, measures and experiments.
**Use it when** you ask how new users reach value, why sign-ups do not stick, what to fix in onboarding, or what to test first.
**Give it.** What a new user comes to do, the steps from sign-up to first use, monthly new users and the share who return in week two, the step you suspect leaks most, and whether onboarding screens can change in one release.
**You get.** The milestone, a funnel map, the top leak, nudges and an experiment shortlist. Full plan adds an instrumentation spec, segment cuts and a six week backlog. If users state an intent at signup, it sets one milestone and path per intent. Steps run by outside providers are split by provider, with an owner for each failing one. A tracking check confirms every step is tracked on every platform and app version before rates are compared.
**Depth.** Quick map (milestone, funnel map, top leak, three nudges), Standard plan (adds the full path, friction diagnosis, first-session and first-week nudges, measures, experiments), Full plan. Default: Quick map. A new product or one with no activation metric gets Standard plan.
**Example.** "New users sign up, link a bank account and make a first transfer. Only 22% reach a first transfer in seven days. Where is the leak and what should we test first? Standard plan."
**Hands on to.** `retention-diagnostics` (Analytics) on the activated cohort, `funnel-analysis` (Analytics) on the step table, an experiment brief for the top leak, and the first-session copy.

### `retention-playbook`

**What it does.** Builds a retention plan with a play for each drop point and segment: habit loops, lifecycle messages, save flows, win-back, service recovery, metrics, holdouts and stop rules.
**Use it when** you ask how to keep users, reduce churn, bring people back, or design a cancel or recovery flow.
**Give it.** Where users drop off, the segment, the retention metric and its baseline, the core action and how often it should repeat, and whether a cancel flow exists and users can be messaged one by one.
**You get.** One or more plays with their metric and holdout, lifecycle messages and a win-back ladder. Full pack adds a recovery runbook, a message calendar and a review template.
**Depth.** Quick plan (one play on one page), Standard plan (plays for each drop point, lifecycle messages, win-back, experiment design), Full pack. Default: Quick plan. One drop point suggests Quick, two or three suggests Standard, and any plan covering recovery from failures suggests Full.
**Example.** "Subscribers who skip two deliveries in a row cancel within a month. Retention at month three is 41%. Design a save flow and win-back, Standard plan, with a holdout."
**Hands on to.** `retention-diagnostics` (Analytics) for the drop point, `recency-frequency-spend-segments` (Analytics), `release-management` (Launch) for rollout.

### `referral-program`

**What it does.** Decides whether referral fits, then designs the incentive, the moment to ask, the sharing flow, abuse guardrails, economics against other channels, metrics and tests.
**Use it when** you ask whether to add a referral programme, are designing invite rewards, or want to check that referrals pay back.
**Give it.** What the product does and what a user would tell a friend, the value moment, what an active user costs through paid and other channels, how much you can pay per referred active user, and any reward types that are off limits.
**You get.** A fit score, the incentive and qualifying event, economics against other channels and a test plan. Full pack adds a holdout design with its break-even and a metric definition sheet.
**Depth.** Quick check (fit score, one incentive, qualifying event, one economics line), Standard plan (all nine steps), Full pack. Default: Quick check for a small test. A reward budget larger than one month of paid acquisition spend suggests Standard.
**Example.** "Our savings app has a cost of 30 per active user on paid channels. Users who save in week one stay at 55%. Should we run a referral programme, and what should the reward be? Standard plan."
**Hands on to.** The manual pilot list (step 9), a holdout design, invite page copy, a metric definition sheet and a first readout date.

### `partner-distribution`

**What it does.** Plans customer acquisition through partners who already own the relationship: embedded offers, integrations, co-marketing, white label, and employer or platform channels. It scores partners, builds the business case, drafts deal terms and sets stop rules.
**Use it when** you are choosing partner types, scoring partners, designing the value exchange or setting partner success metrics.
**Give it.** The target users and the job the partner helps them do, the partners on your list and their user counts, what each partner gains, the target metric and its baseline, and what you can give up in a deal.
**You get.** A scored partner shortlist, a business case per top partner, deal terms, the integration journey, metrics and stop rules.
**Depth.** Quick check (partner type, one scored partner, a one page deal sketch), Standard plan (scored shortlist, business case, terms, journey, metrics, stop rules), Full pack (adds a quarterly scorecard and a co-marketing plan). Default: Quick check. One partner suggests Quick, two to four Standard, five or more or a white label deal Full.
**Example.** "We want to offer our budgeting tool inside three payroll providers. Each has 40,000 to 200,000 employers. Score them and draft deal terms. Standard plan."
**Hands on to.** `build-buy-partner` (Planning) if build or partner is still open, a one page partner brief, a quarterly partner scorecard, a co-marketing plan.
**Check with your legal owner** before any deal terms leave the team. The skill does not draft contracts.

### `creator-strategy`

**What it does.** Plans growth through creators for any product: channel fit, tier and audience choice, deal structure, attribution, cost per active user and rules for scaling.
**Use it when** you are deciding whether a creator channel fits, briefing creators, choosing between flat fee, per result, affiliate or ambassador deals, or comparing the channel with others.
**Give it.** The product and the offer, who buys it and who they follow, what counts as an active user and what one costs on your best channel today, the budget and test period, and whether creators can use the product before they post.
**You get.** A creator plan with channel fit, tiers, a deal structure, attribution method, cost per active user, a portfolio view and scale rules. Full pack adds a filled creator brief and a monthly review template.
**Depth.** Quick check (fit, tier, one deal structure, attribution), Standard plan (the full plan), Full pack. Default: Quick check for a capped test. A large budget, or a product where claims are regulated, suggests Full pack.
**Example.** "We sell a budgeting app. We have 20,000 in your currency for a six week creator test. An active user means a first budget created in seven days. Plan the test, Standard plan."
**Hands on to.** `activation-playbook` (Growth), `north-star-metric` (Analytics), a creator brief for one tier, and a first review after the first post.
**Check with your compliance owner** on disclosure and advertising rules for creator posts. The skill does not state them.

### `customer-lifetime-value-growth`

**What it does.** Diagnoses where lifetime value is lost or flat across revenue per user, depth of use, breadth across products and lifespan, then recommends the levers that fit: cross-sell, rewards and loyalty, pricing and packaging, personalisation.
**Use it when** revenue per user has gone flat, you want to raise lifetime value, or you are choosing which growth lever to pull first.
**Give it.** The customers and products in scope, revenue per user for the last six months and its cohort baseline, your revenue streams, the dimension that feels flat, and product capacity for the next two quarters.
**You get.** The weakest dimension, a revenue per user split, the levers in order and a 12 month target. Full pack adds a test plan for each lever and the rewards economics. A driver outside product control (market interest rates, seasonality, input prices, a partner's terms) is listed as a candidate cause with no product credit. Revenue that depends on customers not noticing a charge is flagged as a customer-outcome risk, not sized as upside.
**Depth.** Quick check (weakest dimension, split, top three levers), Standard brief (full decomposition, lever sizing, quick wins and long game, 12 month roadmap), Full pack. Default: Quick check. Two or more flat dimensions, or any pricing change, suggests Standard brief. Any rewards change suggests Full pack.
**Example.** "Revenue per user has been flat at 18 a month for three quarters. We have a subscription plus a usage fee. Which lever first? Standard brief."
**Hands on to.** `unit-economics` (Analytics), `recency-frequency-spend-segments` (Analytics), `tier-design` (Strategy), `pricing-strategy` (Strategy), `release-management` (Launch).

## Commands (Claude Code shortcuts)

| Command | What it runs |
|---|---|
| `/pm-growth:start` | Front door. Asks what you are trying to do and starts the right skill. |
| `/pm-growth:build-growth-strategy` | `growth-loops` to score the five loop types, then `gtm-motions` (Launch) to score seven go to market motions, and combines them into one plan with experiments, metrics and a 90 day view. Quick check by default. |

## Chains that use this plugin's skills

None of the ten ready-made chains in `pm-all` calls a Growth skill. You can still chain them yourself with `/pm-all:chain`, for example:

```
/pm-all:chain growth-loops > referral-program > activation-playbook
/pm-all:chain retention-diagnostics > retention-playbook
```

The second line starts in Analytics and hands the drop point to Growth. If a skill is in a plugin you have not installed, the chain tells you how to install it, or you can paste the input.

## Works with your stack

Five skills have a Microsoft 365 adapter: `activation-playbook`, `customer-lifetime-value-growth`, `growth-loops`, `referral-program` and `retention-playbook`. With it they can read funnel and revenue data from Excel, Power BI or SQL Server and save the plan as a Word document or slide outline. `partner-distribution` and `creator-strategy` have no adapters: they work from what you paste and still export in your document format. No setup is needed: skills learn your tools as you use them. See `STACKS.md` for the full list and how to add your own.

## Tips: getting good results

1. Answer the question that has no default. Each skill names it (for example your cost per active user, or your retention baseline). A plan built on a guessed baseline is flagged, and the owner of that choice is recorded.
2. Know your numbers before you pick a loop. Loop math uses share who invite, invites per inviter, signup rate, activation rate and cycle time. Under 0.1 for k is not yet a loop, and 0.1 to 0.3 is a small boost (illustrative).
3. Send a holdout with every play. Ask what would have happened anyway before crediting a nudge, a reward or a partner for growth.
4. Read results after the full window. A seven day activation rate is only read once the last user counted has had seven days.
5. Check mix before calling a change behaviour. A lift in one channel may be a shift in who arrives.
6. Start with a small, capped test. Quick check fits a test, and you can move to Standard or Full once the numbers justify spend.
7. Protect customers. Rewards, nudges and win-back messages should not push people into products or spend that does not suit them. Ask your compliance owner where money or personal data is involved.
8. Your numbers, when you have them. Every skill starts with labelled placeholder numbers, then offers to swap in and remember yours. Each output ends with a "Numbers used" table that marks placeholders with a warning mark.
9. Keep the next step. Each output names the skill that comes next, such as `retention-diagnostics` before a retention plan, and works from a paste if that plugin is missing.
