# Fintech pack (optional)

Product design and analysis for financial services. This pack helps with fourteen jobs: designing credit, pay later, savings, investment and everyday account products, choosing and routing payment rails, pricing cross-border transfer corridors, staging identity verification, designing fraud controls and collections, using in-product behaviour as credit signals, designing spending insights, and reading the health of a loan book and of payment volume. Every skill asks at most five questions, each with a default, and ends with a design or review you can take to your team. You decide what ships.

**Read this first: thresholds are illustrative.** Every score cut-off, limit, fee, rate, alert line, default rate and target in these skills is an example to show the method. Set the real values with your own risk and compliance owners, using your own data. The skills never state a regulation. Each one names what to check and who to ask, and protects customers first in credit, fraud, scam and suitability decisions.

## Install

In Claude Code:

```
/plugin install pm-fintech@pm-superic-skills
```

For Copilot, ChatGPT and other tools, see `HARNESSES.md` at the repository root.

## Which skill do I need?

| If you need to... | Use |
|---|---|
| Launch or expand a credit line or instalment loan, or set limits and pricing | `credit-product-design` |
| Build pay later at checkout and check whether the book can break even | `buy-now-pay-later-design` |
| Design a goal-based savings product and its path to credit or investment | `savings-product-design` |
| Design an embedded investment product with recurring buys | `investment-product-design` |
| Specify an everyday account, its v1 scope, fees, limits and lifecycle rules | `account-product-design` |
| Choose the payment rails and design primary and fallback routing | `payment-rails` |
| Choose and price cross-border corridors | `money-transfer-corridors` |
| Design staged verification at sign-up and limits that rise with trust | `identity-verification-and-limits` |
| Design fraud controls, step-up checks, alerts and the dispute flow | `fraud-product-design` |
| Decide credit using in-product behaviour, alone or with bureau data | `behavioural-underwriting` |
| Design what happens when customers fall behind | `collections-strategy` |
| Design spending categories, alerts, budgets and nudges | `spending-insights-design` |
| Read the health of a loan or credit book and set alert lines | `lending-analytics` |
| Read why payment volume moved and what is left after failures and fraud | `payment-volume-analytics` |

Not sure? Run `/pm-fintech:start` and say what you are building or fixing. For generic work such as PRDs, launches or metrics, use the core plugins, for example `create-prd` (Build) or `unit-economics` (Analytics).

## Skills

### `credit-product-design`

**What it does.** Designs a revolving credit line, an instalment loan or a first credit product: a readiness check before lending, product order, a scorecard with bureau, income and behavioural layers, a rate built from cost of funds and expected loss, repayment collection and unit economics.
**Use it when** you are about to launch or expand lending, choosing which credit product comes first, setting limits or pricing, or checking whether a credit book pays.
**Give it.** The product and customer segment, active users and the share with 12 or more months of history, your cost of funds and the first-year expected loss the book can carry, whether your repayment rail can set up a recurring debit in the app, and a target date for the first external customer.
**You get.** A readiness score (unknown answers score 0 and go on the gaps list), the product order and a limit and rate sketch. A low readiness score gives a data plan or a micro-credit pilot, not a limit or a rate. Higher depths add a scorecard, rate build, collection rail choice and unit economics.
**Depth.** Quick check (readiness, product order, a one page sketch), Standard plan (adds scorecard, rate build, rail choice, unit economics), Full pack (adds repayment and collections design, pre-delinquency cadence and a 12 month roadmap). Default: Quick check.
**Example.** "We are an everyday money app with 90,000 active users, 40% with a year of history. Design a first credit line for them. Cost of funds is 9% and we can carry 7% first-year expected loss. Standard plan."
**Hands on to.** `behavioural-underwriting` (Fintech), `lending-analytics` (Fintech), `collections-strategy` (Fintech), `payback-analysis` (Planning), `unit-economics` (Analytics), `create-prd` (Build), `buy-now-pay-later-design` (Fintech).

### `buy-now-pay-later-design`

**What it does.** Designs a pay later product at checkout: business model and merchant fee, merchant acquisition, affordability and first-purchase limits, instalment plans, late fee and collection rules, per-transaction unit economics and the path to a credit relationship.
**Use it when** you are building a pay later or instalment checkout, setting a merchant fee, asking whether a pay later book can break even, or planning the move into a credit line.
**Give it.** The merchant category, average order value and business model, active users and how many made three or more repayments, the merchant fee and the default rate the book can carry, whether you can see outstanding instalments elsewhere (with consent), and the date of the first live merchant.
**You get.** The business model, a merchant fee check, first-purchase limits and a one page unit margin. Higher depths add merchant economics, underwriting rules, the instalment plan and the conversion path.
**Depth.** Quick check (business model, fee check, first limits, unit margin), Standard plan (adds merchant economics, underwriting rules, instalment plan, conversion path), Full pack (adds the delinquency timeline, dispute workflow, merchant onboarding and a 12 month roadmap). Default: Quick check.
**Example.** "We want pay later at online furniture merchants. Average order is 400 in your currency. Merchant fee 5% and a 6% default rate (both illustrative). Can the book break even? Standard plan."
**Hands on to.** `credit-product-design` (Fintech), `unit-economics` (Analytics), `payback-analysis` (Planning), `collections-strategy` (Fintech), `partner-distribution` (Growth), `create-prd` (Build), `release-management` (Launch).

### `savings-product-design`

**What it does.** Designs a goal-based savings product as a behavioural and data engine: goal templates, auto-save triggers, interest tiers, habit loops and conversion to credit or investment.
**Use it when** you are designing savings pots, auto-save, savings rewards, or the savings data that feeds credit decisions.
**Give it.** What the product is for, the target segment and size, the metric to improve and its baseline, whether the main job is "reach a named goal" or "grow my money", and the margin floor finance sets for interest paid.
**You get.** The product philosophy decision, an auto-save default and an interest display rule, then goals, interest, habit loop and conversion at higher depth. With no margin floor set, bonuses are not recommended. For a tax-advantaged wrapper, or an account where the holder and the beneficiary differ (such as an account for a child), a wrapper and beneficiary account module covers eligibility, allowance tracking, transfer in and control at the age of majority, each sent to your compliance owner as a question.
**Depth.** Quick (philosophy, auto-save default, interest display), Standard (goals, auto-save, interest, habit loop, conversion), Full (all sections plus month 6 and month 12 targets and a margin check on every rate tier). Default: Quick. A change to interest paid or auto-save defaults suggests Standard, and a design going to a rate committee suggests Full.
**Example.** "Design goal-based savings for customers with a current account. Main job is saving for a named goal. Finance has not set a margin floor. Standard."
**Hands on to.** `pricing-strategy` (Strategy), `unit-economics` (Analytics), `ab-test-analysis` (Discovery), `create-prd` (Build), `release-management` (Launch), `behavioural-underwriting` (Fintech), `credit-product-design` (Fintech).

### `investment-product-design`

**What it does.** Designs an embedded investment product for a digital bank or app: asset class selection, licence path and partner plan, a gateway holding, recurring buy mandates and pause rules, guided portfolio selection, and the triggers that turn investment data into credit offers.
**Use it when** you are designing investment products, choosing fund partners, building recurring-buy flows, or deciding between distribution and advisory licence paths.
**Give it.** What the product is for, the target segment, which licence path is open (distribution only, advisory or both), the asset classes for the first release, and the recurring-payment method your rails support.
**You get.** Asset class selection and licence path first, then the gateway holding, recurring buy design and portfolio, and at Full the cross-sell triggers and month 12 and month 18 targets.
**Depth.** Quick (asset classes and licence path), Standard (sections 1 to 5: asset classes, licence and partners, gateway holding, recurring buy, portfolio), Full (all seven sections). Default: Quick. A first regulated product suggests Standard, and a design going to a compliance or product committee suggests Full.
**Example.** "Design a first investment product for current account customers. We can distribute but not advise. Recurring buys through a bank debit mandate. Standard."
**Hands on to.** `credit-product-design` (Fintech), `unit-economics` (Analytics), `activation-playbook` (Growth), `test-scenarios` (Build), `release-management` (Launch), `ab-test-analysis` (Discovery).
**Check with your compliance owner** on licensing and suitability. The skill does not state those rules.

### `account-product-design`

**What it does.** Designs an everyday money account: scope for the first release, tiers, opening and verification flow, core features, fees and limits, recurring payment mandates, dormancy and closure rules, and launch metrics.
**Use it when** you are specifying a current or savings account, deciding what goes into v1, setting fees or limits, or writing lifecycle rules.
**Give it.** The account in one sentence, the customer and first-year volume, how the account earns, the features needed for v1 and which can wait, and the limits your account provider allows.
**You get.** Scope and tiers first, then flows, fees and limits, mandates, lifecycle rules and a metric table at higher depth. For an account that carries a benefits bundle or is sold through an employer or other partner, an optional benefits block lists each benefit's customer job, cost per active account, partner dependency and feasibility owner.
**Depth.** Quick check (steps 1 and 2 with fee and limit defaults), Standard spec (steps 1 to 6 and the metric table), Full pack (all eight steps with a protection and monitoring checklist and the launch criteria). Default: Quick check. A new account or tier suggests Standard, and a new money product or a change to identity, closure or dormancy rules suggests Full.
**Example.** "We want to charge a fee for paper statements on the everyday account. Should we add it, and what else changes in v1? Standard spec."
**Hands on to.** `create-prd` (Build), `activation-playbook` (Growth), `test-scenarios` (Build), `unit-economics` (Analytics), `pre-mortem` (Launch), `release-management` (Launch).

### `payment-rails`

**What it does.** Chooses and sequences the payment rails a money product uses: matches each use case to a rail by speed, cost, reach and reversibility, designs primary and fallback routing, models the cost of the rail mix and of failures, and tests whether direct access is worth the effort.
**Use it when** you are building a product that moves money, picking rails for a new market, designing fallback routing, or weighing direct access.
**Give it.** What money movement the product does, the typical and largest payment, who the parties are and how many markets, monthly volume per use case, and what the sponsor or partner charges and limits.
**You get.** A use case classification, a primary rail and routing with a fallback, then failure routing, reconciliation and the cost model at higher depth. Fees and volumes are illustrative until you replace them.
**Depth.** Quick check (steps 1 to 3), Standard plan (steps 1 to 5), Full pack (all eight steps, adding reversibility controls, the direct access test and a readiness checklist). Default: Quick check. A new market or rail suggests Full pack.
**Example.** "We send salary advances and collect repayments for individuals in one market. Typical payment 300, largest 2,000 in your currency. Pick rails and design a fallback. Standard plan."
**Hands on to.** `test-scenarios` (Build), `unit-economics` (Analytics), `payback-analysis` (Planning), `release-management` (Launch), `fraud-product-design` (Fintech).

### `money-transfer-corridors`

**What it does.** Chooses and prices cross-border transfer corridors: scores each corridor, maps the fund flow and cost per transfer, sets the fee and margin, picks payout partners and plans the first senders with a comparison hook.
**Use it when** you are deciding which corridor to launch first, setting a transfer fee, choosing a payout partner, or planning how to win senders.
**Give it.** The corridors and the decision, monthly sent volume in each corridor you can reach and the share you can win in year one (with sources), the target fee and the lowest margin finance accepts, any partner or licence decisions already made, and a target date for the first live transfer.
**You get.** Corridor scores and a launch sequence, then fund flow, cost per delivered transfer, fee and margin, payout partner choice and an acquisition hook.
**Depth.** Quick check (step 1: scores and launch order), Standard plan (steps 1 to 6 and 8 in summary), Full plan (steps 1 to 8, adding sender segments, the acquisition plan and a 12 month sequence). Default: Quick check.
**Example.** "Compare three corridors out of one market for a first launch. Target fee 0.75% with a 0.10% margin floor (both illustrative). Standard plan."
**Hands on to.** `pricing-strategy` (Strategy), `payback-analysis` (Planning), `market-entry` (Launch), `payment-rails` (Fintech), `identity-verification-and-limits` (Fintech), `referral-program` (Growth), `unit-economics` (Analytics).

### `identity-verification-and-limits`

**What it does.** Designs staged identity verification: which capability unlocks at which level, which method to use, how to handle failed checks, and how limits and tenure gates rise with trust. It shows the friction cost of each check.
**Use it when** you are designing sign-up, identity checks, limits by level, or re-verification.
**Give it.** What a user can do on day one and what unlocks next, the checks your compliance owner requires for each capability, monthly sign-up starts and the share who finish verification, the methods you can offer, and the review time operations can commit to for a manual case.
**You get.** Verification levels, methods, triggers, failure paths and limit and tenure tables. Without compliance input, the skill drafts placeholder levels and lists them as gaps.
**Depth.** Quick check (level map, top failure path, one limit table), Standard design (levels, methods, triggers, failure paths, limits, measures), Full pack (adds the risk score and screening brief, re-verification design and a compliance question list). Default: Quick check.
**Example.** "Users can hold money on day one and send up to 500 a month. Design levels so limits rise with verified identity and tenure. Half of sign-ups stall at document upload. Standard design."
**Hands on to.** `activation-playbook` (Growth), `test-scenarios` (Build), `release-management` (Launch), `fraud-product-design` (Fintech), `pre-mortem` (Launch).

### `fraud-product-design`

**What it does.** Designs fraud prevention into a financial product: user controls, risk-scored friction, step-up checks, alerts and the dispute flow.
**Use it when** you are planning a fraud feature, tuning a risk score or step-up, deciding how much friction a transaction carries, or designing how a customer reports and resolves a disputed payment.
**Give it.** The fraud problem or change, which fraud types cost the most, current fraud loss and the share of legitimate transactions stopped, whether customers can act alone (freeze a card, set a limit), and who owns the score thresholds and the dispute process.
**You get.** A fraud type map, score tiers, step-up design, controls, alerts, the dispute flow and measures, with a recommended phase order. Unknown loss figures are gaps, not assumptions.
**Depth.** Quick check (fraud types in play, the first control or friction tier, one owner per decision), Standard design (the full method), Full roadmap (adds a baseline plan per measure, review queue sizing and an owner for each decision). Default: Quick check.
**Example.** "Scam losses on new payees are rising. Customers cannot freeze the card or set limits themselves. Design controls and step-up friction, Standard design. The risk lead owns thresholds."
**Hands on to.** `test-scenarios` (Build), `create-prd` (Build), `release-management` (Launch), `pre-mortem` (Launch), `identity-verification-and-limits` (Fintech), `ab-test-analysis` (Discovery), `product-metrics-dashboard` (Analytics).

### `behavioural-underwriting`

**What it does.** Designs a credit decision model that uses in-product behaviour and transaction signals, alone or alongside bureau data: signal selection, scoring from 0 to 100, weights, decision bands, validation, fairness checks, explainability and monitoring.
**Use it when** you are deciding credit without relying only on bureau data, or adding behavioural signals to an existing model.
**Give it.** The decision the score drives (approval, limit, price or a mix), the in-product and transaction data you can use and how far back it goes, how many accounts have a known outcome and the default rate among them, which protected characteristics you collect or test for fairness and what the legal owner approved, and whether a person reviews declines.
**You get.** A signal list with score bands and decision rules, then calculations, weights, a validation plan and a fairness and explainability plan. Full pack adds backtest design, a monitoring specification and a customer message set.
**Depth.** Quick check (signals, bands, decision rules on one page), Standard model design (signal table, weights, bands, validation, fairness, explainability), Full pack. Default: Quick check. A new score or product suggests Standard, and automatic approvals in a new segment, or changed limits for existing customers, suggest Full pack.
**Example.** "Design a behavioural score for approving limits on our new credit line. We have six months of in-product and repayment history for 20,000 users. A person reviews the manual review band. Standard model design."
**Hands on to.** `lending-analytics` (Fintech), `ab-test-analysis` (Discovery), `pre-mortem` (Launch), `create-prd` (Build), `fraud-product-design` (Fintech).
**Check with your legal and compliance owners** before using any signal that could be a proxy for a protected characteristic.

### `collections-strategy`

**What it does.** Designs collections for a credit or instalment product: treatments for early, middle and late arrears, automated early-stage messages, reason-first contact, contact rules, hardship and settlement options, and cure and roll measures.
**Use it when** you are building or redesigning collections, lifting cure rates, or deciding how to treat customers who fall behind.
**Give it.** The product and stages in scope, portfolio size and accounts entering each stage monthly, today's cure rate per stage, the channels you can use, and the hardship and settlement options your compliance owner has approved.
**You get.** A stage map and treatment table, then early-stage cadence, a reason-to-solution map, draft hardship and settlement options for review and measures. Full pack adds an operations model, a contact and compliance checklist and a KPI dashboard spec.
**Depth.** Quick check (stage map, one page treatments), Standard strategy, Full pack. Default: Quick check. A new collections flow suggests Standard, and added headcount, a contact vendor or a new hardship programme suggests Full pack.
**Example.** "Redesign arrears treatment for our instalment loan. About 600 accounts a month reach the first stage. Cure at that stage is unknown. Customers contact by text and phone. Standard strategy."
**Hands on to.** `lending-analytics` (Fintech), `unit-economics` (Analytics), `retention-playbook` (Growth), `pre-mortem` (Launch), `executive-stakeholder-update` (Operations).
**Check with your compliance owner** on contact rules and hardship options. Draft options are for their review only.

### `spending-insights-design`

**What it does.** Designs spending insights: categories, trends, peer comparisons, unusual-charge alerts, budgets and nudges, with a weekly notification cap and a trust check.
**Use it when** you are deciding categories, insight triggers, budget alerts, peer comparison or how many notifications a user gets.
**Give it.** The screen and the decision a user should make after reading an insight, months of history and the share of transactions with a merchant category code, which of peer comparison, budgets and nudges ship in this release, who owns notification volume and the weekly cap, and whether insights can be switched off without a release.
**You get.** A category set, three insight triggers and a notification cap, then enrichment, unusual-charge rules, peer groups, budgets and measures. If you defer a step the depth includes, it is recorded with an owner and a release, and left unbuilt.
**Depth.** Quick check (categories, three triggers, cap), Standard design, Full pack (adds nudges and cross-sell rules, a measurement plan and a compliance question list). Default: Quick check. A new insight family suggests Standard, and a product nudge or peer data suggests Full pack.
**Example.** "Design spending insights for the home screen. We have three months of transactions and unknown category coverage. Budgets and categories only for this release, cap of two a week. Standard design."
**Hands on to.** `cohort-analysis` (Analytics), `ab-test-analysis` (Discovery), `create-prd` (Build), `fraud-product-design` (Fintech), `pre-mortem` (Launch).
**Check with your privacy owner** before any peer comparison ships.

### `lending-analytics`

**What it does.** Builds the health view for a lending portfolio: approval funnel, days-past-due buckets and flows, net credit margin, early warnings, collection efficiency and vintage analysis.
**Use it when** you are reviewing a loan or credit book, setting alert lines, diagnosing a weak cohort, or deciding a credit policy or collections change.
**Give it.** The product and period, the data you have (funnel counts, loan-level days past due, collections log), your targets and alert lines, cost of funds, servicing cost and loss assumption, and the cohort or segment you are worried about.
**You get.** Days-past-due health and the alerts that fire, then funnel, net credit margin, collections and the top concern cohort. Without cost inputs, net credit margin is listed as a gap.
**Depth.** Quick check (days-past-due health and alerts on one page), Standard review (funnel, days past due, net credit margin, collections, early warnings, top concern cohort), Full review (adds the diagnostic for every weak cohort, ranked margin levers and the dashboard layout). Default: Quick check. An alert firing suggests Standard, and a credit policy or funding decision suggests Full.
**Example.** "Review our personal loan book for last quarter. I have days-past-due buckets and disbursements by month. The latest cohort looks weak. Standard review."
**Hands on to.** `payback-analysis` (Planning), `cohort-analysis` (Analytics), `unit-economics` (Analytics), `collections-strategy` (Fintech), `behavioural-underwriting` (Fintech), `product-metrics-dashboard` (Analytics).

### `payment-volume-analytics`

**What it does.** Reads payment volume: splits a change into its drivers, checks the payment mix and revenue yield, finds where failures and fraud take volume away, and sets the weekly checks.
**Use it when** you ask why volume moved, which payment method to grow, why success rates fell, or what volume is left after fraud.
**Give it.** The product, period and methods, whether figures are gross or net of reversals, attempt, success, fraud and chargeback figures, revenue earned per method, and any planned peak, fee change or limit change in the next eight weeks.
**You get.** A volume decomposition, mix and yield, and the weekly reading, then failure root causes and fraud-adjusted volume.
**Depth.** Quick check (steps 1, 2 and 6), Standard review (steps 1, 2, 4, 5 and 6), Full review (steps 1 to 7, adding category concentration and growth levers ranked by expected lift). Default: Quick check. A failure or fraud rise suggests Standard, and setting a volume goal suggests Full.
**Example.** "Card volume fell 9% month on month while transfers rose. Figures are gross. I have attempts and successes by method but no fraud data. Standard review."
**Hands on to.** `unit-economics` (Analytics), `funnel-analysis` (Analytics), `activation-playbook` (Growth), `fraud-product-design` (Fintech), `payment-rails` (Fintech).

## Commands (Claude Code shortcuts)

| Command | What it runs |
|---|---|
| `/pm-fintech:start` | Front door. Asks what you are building or fixing and starts the right skill. |

The pack has one command. Each skill is also called by name in plain words.

## Chains that use this plugin's skills

None of the ten ready-made chains in `pm-all` calls a Fintech skill. Build your own with `/pm-all:chain`. It asks you to install the pack first if it is missing. For example:

```
/pm-all:chain credit-product-design > behavioural-underwriting > collections-strategy
/pm-all:chain identity-verification-and-limits > fraud-product-design > pre-mortem
```

## Works with your stack

Seven skills have a Microsoft 365 adapter: `behavioural-underwriting`, `collections-strategy`, `credit-product-design`, `fraud-product-design`, `lending-analytics`, `payment-volume-analytics` and `spending-insights-design`. With it they can read from Excel, Power BI or SQL Server and save output as a Word document or slide outline. The other seven work from paste or upload and still export in your document format. No setup is needed: skills learn your tools as you use them. See `STACKS.md` for the full list and how to add your own. Keep customer-level and personal data inside your approved systems, and ask your privacy owner before you upload it.

## Tips: getting good results

1. Treat every threshold as a placeholder. Score cut-offs, limits, fees, rates, alert lines, default and cure rates, and targets are illustrative. Set the real ones with your risk and compliance owners and your own data, and record who set them. Each skill lists the placeholder numbers it uses in its Setup, offers to remember your own values, and ends its output with a "Numbers used" table that marks placeholders with a warning mark. Market and regulatory numbers need a named owner in risk or compliance.
2. Take the call-outs seriously. Each skill names what to check and who to ask. It never states a rule, so bring the answer from your compliance, legal or privacy owner.
3. Answer the question with no default. For example, your loss rate, your cure rate or your cost of funds. A design on a guessed baseline is flagged and the owner is recorded.
4. Judge a book only after its full window has passed. Read default and cure rates once the last account counted has reached the end of the window.
5. Compare against a control. Ask what would have happened anyway before crediting a limit change, a message or a friction change, and test with a holdout where you can.
6. Check mix before calling an average shift behaviour. A change in approval or loss rate may come from who applied.
7. Treat unknown inputs the same for every option, so a missing figure does not favour one design.
8. Protect the customer first. In credit, fraud, scam and suitability decisions, prefer the design that keeps the customer safe, and do not present uncertain returns or approvals as certain.
9. Start at Quick check and move up when a decision goes to a risk, capital, rate or product committee. The skills recommend Full at those points.
