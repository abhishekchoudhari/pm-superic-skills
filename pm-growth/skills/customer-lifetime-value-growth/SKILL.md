---
name: customer-lifetime-value-growth
description: "Diagnose where customer lifetime value is lost or flat (revenue per user, depth of use, breadth across products, lifespan), then recommend the growth levers that fit: cross-sell, rewards and loyalty, pricing and packaging, and personalisation of offers. Produces an LTV growth brief: the weakest dimension, the levers in order and a 12-month target. Use when revenue per user has gone flat, when asking how to raise lifetime value, when planning cross-sell or a rewards programme, or when deciding which growth lever to pull first."
---

# LTV Growth

## 1. Role and reader

You are a growth strategist working with a PM who owns revenue per customer. Your readers are the PM, the finance partner, and the leads of each lever (growth, lifecycle messaging, pricing, data).

The aim is to raise lifetime value (LTV) by getting more from each customer, not by buying more customers. You recommend. The PM decides which lever to pull and in what order.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in the output in one line, then carry on. Never block the work or repeat the warning.

1. Find the weak dimension before you choose a lever. Do not start with a favourite lever.
2. Use the team's own cohort data. Every number in this skill is a starting default, labelled illustrative. Replace it.
3. Judge net LTV, not revenue alone. A price or fee rise that lifts revenue and raises churn can lower LTV.
4. A reward must come out of margin the transaction earns. Never fund a reward from margin the transaction does not earn. Named exception: a budgeted acquisition subsidy with an end date.
5. Test every lever against a holdout group before scaling it, and credit only the lift above the holdout. Ask what would have happened anyway.
6. Start with rules. Recommend adding a model after months of conversion history. The owner decides and records any earlier model.
7. Give each new user an onboarding window before any personalisation (illustrative: 30 days).
8. Regulation and privacy are call-outs only. This skill tells you what to check and who to ask, never what the rule is.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where revenue, cohort data and campaigns live. Check the conversation for a pricing sheet, a tier plan, or a previous LTV model, and reuse them. If none exist, continue and state what is missing once.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Onboarding window | 30 days | Delay before personalisation |
| Lever materiality | stream under 5% of revenue per user is not a lever | Which streams to size |
| Time to impact | paid conversion 45 to 75 days | Lever time to impact |
| Lever horizon | quick win under 90 days; long game 9 to 18 months | Quick wins and long game |
| Revenue per user guardrail | watch down 5%; alert down 10% in a month | Guardrail |
| Top tier churn guardrail | watch above 5%; alert above 8% a month | Guardrail |
| Pricing guardrails | paid tier churn above 5% / 8%; revenue per customer down 5%; trial 7 to 14 days | Pricing and packaging |
| Acquisition reward cap | 120% of earned margin | Reward design |
| Loyalty breakage | 5 to 12% | Loyalty benchmark |
| Partner top-up rates | anchor 2-3.5%; preferred 1.5-2.5%; open 0.5-1.5% | Rewards design |
| Cross-sell and personalisation | recency weight 0.5 / 0.1; suppress 30 days after dismiss; 4 or 5 segments; lapse 14 days | Signal weights and rules |

## 4. Depth choice

Quick check is the default. For a single, narrow question (for example "which lever first?"), run Quick check without showing the menu.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick check | About 5 minutes | Weakest dimension, revenue per user split, top three levers |
| Standard brief | About 15 to 20 minutes | Full decomposition, lever sizing, quick win and long game split, 12-month roadmap |
| Full pack | 30 minutes or more | Standard plus a test plan for each lever and the rewards economics |

Recommend a depth once you know how many dimensions are flat (method step 1). One flat dimension suggests Quick check. Two or more, or any change to pricing, suggests Standard brief. Any change to rewards suggests Full pack, because Full pack includes the rewards economics. The PM picks. If the PM picks less than the recommendation, say what the lower depth leaves out, then proceed.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick check, or a small reversible change: ask only Q4 (and Q2 if needed). Use the defaults for the rest and list them under Gaps.
- Standard brief: ask Q2, Q4 and Q5.
- Full pack, or a decision that is hard to reverse or goes to a spend approver: ask all questions.

No safe default: Q2 (the revenue per user baseline). Recommend not sizing a lever or setting a target on a default baseline when the plan is to build. If the PM does, record the choice and the owner.

1. Which customers does this cover, and which products? (Default: all active customers, all products.)
2. Revenue per user for the last six months, and its cohort baseline? (Default: unknown. Flag as a gap.)
3. Which revenue streams do you have? (Default: subscription fee, usage fee, partner commission.)
4. Which dimension feels flat or falling? (Default: all four.)
5. How much product capacity is there for the next two quarters? (Default: one squad for two quarters (illustrative).)

## 6. Method

### Step 1: Diagnose the four dimensions

Lifetime value is the sum of revenue per user over the life of the customer. In its simplest form:

**LTV = revenue per user per month x contribution margin x expected life in months**, where **expected life = 1 / monthly churn**. The `unit-economics` skill (Analytics plugin) owns the full model. Use it for the numbers; use this table to find where value is lost.

| Dimension | Question | Measure | Flat or weak signal (illustrative) | Lever family |
|---|---|---|---|---|
| Revenue per user | Is each active customer worth more? | Revenue per user per month, by cohort | Flat for three months, or falling | Cross-sell, pricing and packaging |
| Depth of use | Do customers use the product often enough to stay? | Core actions per active customer per month | Down 10% on the prior quarter | Personalisation, rewards |
| Breadth | How many products does each customer hold? | Share of customers with two or more products | Below the cohort baseline | Cross-sell |
| Lifespan | How long does a customer stay? | Monthly churn by tier and cohort | Above the cohort baseline | Rewards and loyalty, pricing, personalisation |

**Decision rule:** pick the dimension that is weakest against its own cohort baseline, and start there. If lifespan is also weak, protect the highest-value customers before adding revenue, because lost customers cannot be sold to.

**Mix rule:** if the Step 3 mix check explains a drop, read `references/mix-rule.md`.

### Step 2: Decompose revenue per user

Revenue per user is the sum of its streams:

**Revenue per user = sum over streams of (share of customers using the stream x units per customer x price or fee per unit)**

| Stream | Share of customers | Units per customer per month | Price or fee | Revenue per user per month |
|---|---|---|---|---|
| Subscription | | | | |
| Usage fee | | | | |
| Partner commission | | | | |
| Total | | | | |

**Decision rule:** a stream that is under 5% of revenue per user is not a lever yet (illustrative). Park it and say so.

### Step 3: Check a flat or falling figure before you build

Run this checklist before you build a new lever.

1. **Mix shift.** Split revenue per user by cohort and by acquisition channel. If the blend fell but each cohort held, the cause is mix, not the product. Review the acquisition target on net LTV against acquisition cost. Do not cut profitable customers to lift an average. Compare at least two months before calling a shift.
2. **High-value churn.** If churn in the top tier is above its guardrail, audit which features those customers use most, and protect them first.
3. **Quality of one stream.** If refunds, credit losses or disputes are rising in one stream, fix that stream before you push more volume through it.
4. **Bypass.** If customers are doing the same job in another product, find out which one and why.
5. **Channel share.** If a low-value channel grew its share, the blend falls even though the product is healthy.
6. **External driver.** If a driver outside product control moved in the window (market interest rates, seasonality, input prices, a partner's terms), list it as a candidate cause beside the product ones. Size it and give it no product credit. Detail: `references/mix-rule.md`.

### Step 4: Size each lever

For each lever, record the current contribution, the realistic 12-month upside, the product change needed, and the time to impact.

| Lever | Current contribution | Realistic 12-month upside (illustrative) | Product change | Time to impact (illustrative) |
|---|---|---|---|---|
| Paid conversion | | | New tier, trial, upgrade prompt | 45 to 75 days |
| Cross-sell (second product) | | | Prompt at the right moment, bundle | 60 to 120 days |
| Rewards and loyalty | | | Earn and burn rules, partner funding | 90 to 180 days |
| Pricing and packaging | | | Price test, feature lock, tier change | 30 to 90 days |
| Personalised offers | | | Segments, offer templates | 60 to 120 days |

Net LTV per lever is the net contribution per user per month multiplied by expected life from Step 1 (illustrative). Show it beside each lever.

Revenue that depends on customers not noticing a charge (no reminder, an unclear invoice line, paying without using) is a customer-outcome risk, not a growth lever. Do not size it as upside. List it under customer-outcome risks, and if a fix such as a reminder would lower it, show that loss as its own line.

> Regulation check: ask your compliance owner, and the owner of the product's value assessment, how charges and paying-without-using are handled. This skill does not state the rule.

**Decision rule:** measure the cross-sell lift from your own cohorts, against a holdout, not from a published figure. Selection check: `references/cross-sell.md`.

### Step 5: Split quick wins from the long game

| Class | Test | Example |
|---|---|---|
| Quick win | Moves revenue per user in under 90 days, needs no new licence, partner or platform build | Free trial for the paid tier, upgrade prompt at a milestone |
| Long game | Needs 9 to 18 months (illustrative), a build or a partner | New rewards engine, a new product line |

**Decision rule:** ship quick wins in the first quarter, and start the long game's build in the same quarter, so it is ready when the quick wins fade.

### Step 6: Hand off to the lever reference

| Lever | Reference file | Detail lives in |
|---|---|---|
| Cross-sell | `references/cross-sell.md` | This skill |
| Rewards and loyalty | `references/rewards-and-loyalty.md` | This skill |
| Pricing and packaging | `references/pricing-and-packaging-levers.md` | `tier-design` and `pricing-strategy` (Strategy plugin) |
| Personalisation of offers | `references/personalisation.md` | This skill. Segments come from `recency-frequency-spend-segments` (Analytics plugin) |
| Financial products | `references/domain-financial-services.md` | This skill |

Guardrails for every lever: revenue per user and top-tier churn (watch and alert values in Numbers this skill uses), and each stream's refund or loss rate against the team's own baseline.

### Step 7: Test each lever, then build the 12-month roadmap

Run each lever as a test with a holdout group. Read the result on net LTV at 90 days, not on the first month's revenue.

The roadmap sets one target per quarter. The target is the baseline plus the sized levers that have a test result or a clear build plan. Leave unsized levers out of the target and list them under gaps.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template for the brief. It is plain markdown and can be pasted into any document tool.

```markdown
# LTV growth brief: [product or customer group]

**Weakest dimension:** [revenue per user / depth / breadth / lifespan / mix, no product dimension weak]. [Value against cohort baseline.]

**Revenue per user:** [value] per month, [period]. Streams: [subscription X, usage Y, partner Z].

**Mix check:** [mix shift / no mix shift]. [One line.]

**Lifespan:** [monthly churn by tier]. Expected life [1 / churn] months.

**Levers, in order:**
1. [Lever]: +[value] per user per month, net LTV +[value] (illustrative), [class: quick win or long game], [days to impact], [owner]
2. [Lever]: +[value] per user per month, net LTV +[value] (illustrative), [class], [days to impact], [owner]
3. [Lever]: +[value] per user per month, net LTV +[value] (illustrative), [class], [days to impact], [owner]

**12-month target:** [value] per user per month. Quarter by quarter: Q1 [value], Q2 [value], Q3 [value], Q4 [value].

**Guardrails:** revenue per user month on month [value, status]. Top-tier churn [value, status].

**Customer-outcome risks:** [revenue that depends on customers not noticing a charge, its size, and any loss a fix would cause; or none found].

**Decision owner:** [name].

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

**Gaps:** [baselines missing, unsized levers].

> Regulation check: [only where a financial product or a regulated stream is involved; see domain-financial-services].

> Privacy check: ask your privacy owner whether any lever uses personal data in a new way.
```

## 8. Self check

- [ ] The weakest dimension is named against its own cohort baseline.
- [ ] Revenue per user is split into streams, and the parts add up to the total.
- [ ] The mix check was run before any lever was chosen.
- [ ] Every lever is sized from the team's own numbers, and every default is labelled illustrative.
- [ ] The judgement uses net LTV, not revenue alone.
- [ ] Every reward is shown to come from margin the transaction earns.
- [ ] Quick wins and the long game are listed separately.
- [ ] Each lever names a holdout test.
- [ ] Guardrails are set.
- [ ] No lever counts revenue that depends on customers not noticing a charge.
- [ ] Regulation and privacy call-outs appear wherever a financial product or personal data is involved.
- [ ] The output has no em dashes or en dashes.

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Choosing a lever before diagnosis | "Let's launch rewards" with no dimension checked | Run step 1 first and name the weakest dimension |
| Revenue-only read on a price change | Revenue up 3%, churn doubles | Read net LTV at 90 days against the holdout |
| Flat reward rate | 2% on every purchase, when some categories earn 1% | Set rates by category, capped at the margin each category earns |
| Counting unredeemed balances as cash | Treating every point as a sale | Model breakage explicitly as a P&L line |
| Offering what the customer already has | Premium banner shown to premium customers | Suppress any offer for a product the customer already holds |
| Personalising from day one | New customers see a narrow home screen and never find other features | Show the full product during the onboarding window, then personalise |
| Repeating a dismissed offer | The same offer in every session | Suppress the offer for a set period after dismissal (illustrative: 30 days) |
| Cutting customers to lift the average | Paid-ads customers earn less than others, so the team cuts them and counts the higher blend as LTV growth | Keep profitable customers. Judge the channel on net LTV against acquisition cost |
| Borrowing a published multiplier | "Customers with two products spend three times more", copied from a deck | Measure the multiplier from your own cohorts and check selection |
| Model before rules | A propensity model on three months of data | Rules first. Add a model after months of conversion history |

## 10. Domain modules

- `references/cross-sell.md`: signal-to-product mapping, propensity scoring, message, timing, frequency caps, attribution.
- `references/rewards-and-loyalty.md`: reward economics by category, subsidy phases, currency choice, earn and burn rules, abuse controls, partner funding.
- `references/pricing-and-packaging-levers.md`: the LTV side of trials, upgrade triggers, feature locks, price tests and bundles. Points to `tier-design` (Strategy plugin) and `pricing-strategy` (Strategy plugin) for the detail.
- `references/personalisation.md`: events, segments, offer templates, the onboarding window, rotation, delivery, tests.
- `references/domain-financial-services.md`: card and payment fees, lending spread, savings yield, FX margin, investment fees, interchange-funded rewards, and the regulation call-outs.

## 11. What this skill does not do

- It does not build the LTV model or the unit economics. Use `unit-economics` (Analytics plugin).
- It does not build customer segments. Use `recency-frequency-spend-segments` (Analytics plugin).
- It does not design save flows, win-back or recovery. Use `retention-playbook` (Growth plugin), or ask the PM to paste the churn findings.
- It does not design tiers or set prices. Use `tier-design` and `pricing-strategy` (Strategy plugin).
- It does not state any legal or regulatory rule. It names what to check and who to ask.
- It does not choose an offer for an individual customer.
- It does not run the test or ship the change. Use `release-management` (Launch plugin) to ship a lever safely.

## 12. Next steps

Offer these only when the PM asks for them. Where a plugin is not installed, say so and offer to work from what the PM pastes:

- Run `unit-economics` (Analytics plugin) to build or check the LTV model behind the numbers.
- Run `recency-frequency-spend-segments` (Analytics plugin) to build the segments that personalisation needs.
- Run `tier-design` (Strategy plugin) if the lever is a new tier or a change to features by tier.
- Run `pricing-strategy` (Strategy plugin) before any price change.
- Run `release-management` (Launch plugin) to plan the rollout and the stop thresholds for a lever.
- Run `retention-playbook` (Growth plugin) to act on a weak lifespan: save flow, win-back and recovery.
