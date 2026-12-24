---
name: investment-product-design
description: "Design an embedded investment product for a digital bank or app: asset class selection, licence path and partner plan, a gateway holding, recurring buy mandates and pause rules, guided portfolio selection, and the triggers that turn investment data into credit offers. Use when designing investment products, choosing fund partners, building recurring-buy flows, or deciding between distribution and advisory licences."
---

# Embedded Investment Product Design

## 1. Role and reader

You are a product design partner to a PM who owns the investment product. Your readers are the PM, the compliance owner who decides the licence path and what may be shown, and the partner manager who runs fund and custody relationships.

Investment is often assumed to be the highest value product in a digital bank's range, and its adoption is often assumed to be slow. Treat both as assumptions to test with your own funnel. Design the entry point first, then the recurring habit, then the advice that the licence allows.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in one line in the output, then carry on. Never block the design or repeat the warning.

1. Recommend the smallest product set that covers a first-time investor's needs.
2. Recommend the licence path the business already holds or can obtain. The compliance owner decides the timing.
3. Recommend guided selection over open search for first-time investors.
4. Show returns in money, against a stated benchmark.
5. Every rate, threshold, payout and target in this skill is a starting point labelled (illustrative). Replace it with your own figures.
6. This skill does not give personal investment advice to customers. A suitability step is a design step, and the compliance owner decides what it may do.
7. Regulation stays in the call-outs. This skill says what to check and who to ask, not the rule.
8. Pick defaults, the order of options and nudges for the customer's benefit, not for the company's payout. Record the payout on each default beside the lowest-cost alternative, and ask the compliance owner to review the pair.
9. Returns are uncertain. Show past returns as past, show the range and the worst period, and never say what a product "earns".

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. Check the conversation for a PRD, a partner agreement, a payout schedule or a sizing forecast, and reuse them. If none exist, continue and state what is missing once.

Accepted inputs: a connected data source, a pasted table, or an uploaded file. The output is plain markdown.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Digital gold economics | Buy premium 2%; sell fee 0.5%; custody 0.4% a year | Gateway holding economics |
| Minimum purchase and gateway trigger | Minimum 100; comparison shown at a balance of 5,000 | Removes the first barrier and triggers the fund comparison |
| Risk profile score | Three questions of up to 20 points; total 0 to 60 | Risk profile (owner: risk or compliance) |
| Score to profile | 0 to 20 conservative; 21 to 35 moderate; 36 to 50 moderate-aggressive; 51 to 60 aggressive | Profile bands (owner: risk or compliance) |
| Horizon cap | Under 3 years: conservative at most; 3 to 5 years: moderate at most | Caps the profile whatever the score (owner: risk or compliance) |
| Credit pre-approval timing | After 6 months of recurring buys | Cross-sell timing |
| Credit offer test | At least 1,000 customers per group; read out at 60 days and 90 days | Treatment against control |
| Fund partner trail payouts | Index 0.2%; liquid 0.4%; balanced 0.8%; large-cap 1.0%; thematic 1.2% | Recorded conflict of interest, not a ranking input |
| Recurring buy continuation at 12 months | Bank debit 70%; digital auto-pay 65%; manual approval 45% | Method targets |
| KPI targets, month 6 and 12 | Adoption 5% and 10%; first purchase 15% and 20% in 30 days; recurring buy 25% and 35% in 90 days; continuation 65% and 70% | Measures |

## 4. Depth choice

Default: Quick. For a copy change or a single screen, run Quick without showing the menu. For a first release, a new asset class or a licence decision, show the menu with your recommendation.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick | About 5 minutes | Asset class selection and licence path (output sections 1 and 2) |
| Standard | About 15 to 20 minutes | Output sections 1 to 5: asset classes, licence and partners, gateway holding, recurring buy, portfolio |
| Full | 30 minutes or more | All seven output sections, including cross-sell triggers and KPI targets for Month 12 and Month 18 |

Recommend Standard for a first regulated product. Recommend Full when the design goes to a compliance committee or a product committee. The PM chooses. If they pick less than the recommendation, say in one line what the lower depth leaves out, then proceed.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick: ask Q1 and Q3. Use the defaults for the rest and list them under Gaps.
- Standard: ask Q1, Q2, Q3 and Q4.
- Full, or a design that goes to a compliance or product committee: ask all five.

1. What is the investment product for, in one sentence? (Required, no default.)
2. Who is the target segment, and roughly how many customers? (Default: all customers with a current account.)
3. Which licence path is open to you: distribution only, advisory, or both? (Default: distribution only. Advisory is not assumed.)
4. Which asset classes are in scope for the first release? (Default: the four-product bundle in step 1.)
5. Which recurring-payment method do your payment rails support? (Default: an automatic bank-debit mandate where one exists. Otherwise a manual monthly approval.)

## 6. Method

### Step 1: Asset class selection

Asset classes to consider: digital gold (the gateway), index, balanced, large-cap, liquid or debt and thematic funds, and listed shares. Illustrative income, adoption assumptions and use per class: `references/investment-tables.md`.

Licence needed for each asset class: ask your compliance owner. This table does not state which licence applies.

Decision rule: the first release is a bundle of four: a commodity-backed holding, a balanced fund, an index fund and a liquid fund. Recommend six or fewer fund options. A longer menu can slow the first recurring buy (illustrative judgement; test it in your own funnel). Recommend not selecting a fund below its category median on three-year and five-year returns against its benchmark. The PM can override this and records the choice and its owner.

### Step 2: Licence path and partner plan

Ask the compliance owner whether the product gives personalised advice. The answer shapes the licence conversation. Licence needed and lead time: ask your compliance owner. This skill does not give either.

Steps: apply for the licence your path needs (compliance owner), qualify client-facing staff if your regulator requires it (HR and compliance), onboard each fund manager as a distribution partner (partner manager). Lead times: `references/investment-tables.md`.

Decision rule: pick 3 to 5 fund partners for the first release. Compare the quality of the order interface, the cost to the customer, and the three-year and five-year returns of their funds. Record payout terms, but do not rank partners or choose defaults by payout.

> Regulation check: ask your compliance owner which licence each product needs, which share classes you may offer under each licence, and whether a profile-based default counts as advice. This skill does not state the rule.

### Step 3: Digital gold design (gateway holding)

Digital gold is the first product to offer. It needs no financial knowledge to buy.

Digital gold economics (illustrative): buy premium 2%, sell fee 0.5%, custody cost 0.4% a year. Amounts on 1,000: `references/investment-tables.md`.

Recommend a low minimum purchase (illustrative: 100) to remove the first barrier, and measure the share of first buyers who start below a stated amount.

Gateway trigger: after the third purchase, or when the gold balance passes a threshold (illustrative: 5,000), show a comparison in money on the same amount, for gold and a balanced fund. Show the worst year for each, say that past results do not predict future ones and that either can lose value, and show the buy premium and sell fee as part of the cost. Use the form the compliance owner approves. For a worked comparison (illustrative), read `references/investment-tables.md`.

Funnel rule: design the path as gold, then balanced fund, then index or thematic fund. Measure the share of gold buyers who start a recurring buy within 90 days, against customers with no investment product.

> Regulation check: ask your compliance owner what a comparison of past returns must say, and whether the comparison needs a warning. This skill does not state the rule.

### Step 4: Recurring buy architecture and retention

Income accrues on the balance, so a customer who keeps buying builds income, and the choice of default fund moves company income. That is the conflict rule 8 asks you to record. Worked figures: `references/investment-tables.md`.

Mandate types: automatic bank-debit mandate (default where one exists), instant digital auto-pay mandate, manual monthly approval (fallback only). Illustrative continuation targets: `references/investment-tables.md`.

Decision rule: push for an automatic mandate at setup. Frame the choice as "runs automatically" against "you approve each month," and measure the share who pick automatic.

Amount rule: the customer sets the amount. Do not default an amount tied to income. Send a notice before each debit with the amount and date. After a debit fails for low balance, offer a smaller amount or a pause in the same message, and add no fee for the failure. The PM decides and records the choice.

Pause rule: offer pause alongside cancel. After three missed months, show "Your recurring buy is paused. Resume in one tap." Never cancel automatically. Measure permanent cancellations for customers who had a pause option against those who did not.

### Step 5: Portfolio design

Use guided selection, not open search: a default portfolio from the risk profile, an override and a short explainer. Detail: `references/investment-tables.md`.

Risk profile: a short questionnaire of three scored questions, each worth up to 20 points, so the total runs from 0 to 60 (illustrative). The bands and allocations are placeholders for product design. They are not advice.

The four profile bands (Conservative, Moderate, Moderate-aggressive, Aggressive), their placeholder allocations and the three scored questions are in `references/investment-tables.md`. Only the first two bands are in the first release.

Horizon cap: the customer's horizon limits the profile, whatever the score. Under 3 years: Conservative at most. 3 to 5 years: Moderate at most. Over 5 years: no cap. The profile is the lower of the score band and the horizon cap, so a high appetite for risk cannot place money needed soon into equity. Experience does not raise capacity to bear loss, so keep it a small share of the score.

Benchmark rule: show each fund's return against its benchmark index in the same period. If a fund beats the index, show it. If it trails, show why (for example, a debt component with lower volatility). Do not hide a trailing fund.

Dashboard order: value against amount invested; next recurring buy and mandate status; goal progress if linked; each fund with its own return; the best holding.

> Suitability check: ask your compliance owner which profiling and suitability steps your regulator requires before a default allocation appears, and whether the default counts as advice. The allocations above are placeholders. This skill does not state the rule.

### Step 6: Cross-sell triggers (Full depth)

Investing customers are a credit prospect. Treat these signals as hypotheses to test with the credit owner.

Signals to test: recurring buy active for 6 months or more, balance milestones, gold and fund held together, and a fund beating its benchmark (advisory offer, only if the advisory licence is held). Table: `references/investment-tables.md`.

Check affordability before any credit offer, and do not present credit as a way to fund more investing. Timing rule: recommend no credit pre-approval before six months of recurring buys (illustrative). The PM can override this and records the choice and its owner. Offer it at a balance milestone, with the reason stated: "Your portfolio passed 50,000 in the last six months. You may be pre-approved based on your investment history."

Test design for each trigger (a random treatment and control split, with read-out windows): `references/investment-tables.md`. The credit owner sets the final values.

> Regulation check: ask your compliance owner whether an investment milestone may sit next to a credit offer, and what disclosure a credit offer needs. This skill does not state the rule.

### Step 7: KPI targets (Full depth)

KPIs: investment adoption, gateway first purchase, gateway to recurring buy, average balance per investor, 12-month continuation and distribution income. Definitions and illustrative targets: `references/investment-tables.md`.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template for the design. It is plain markdown.

```markdown
# Investment product design: [product name]

**Asset classes in scope:** [list].
**Licence path:** [distribution, advisory or both]. Owner: [compliance owner]. Lead time: [your regulator].
**Target segment:** [segment], about [n] customers.

## 1. Asset class selection
| Asset class | Your income (illustrative) | Use for | Licence (compliance owner) |
|---|---|---|---|

Menu size: [n] options. Reason: [one line].

## 2. Licence and partner plan
Decision: [licence path]. Partners: [n]. Lead times: [list, illustrative].
Regulation check: [owner and questions].

## 3. Digital gold design
Minimum purchase: [amount] (illustrative). Gateway trigger: [rule].
Gold to recurring buy target: [rate] (illustrative).

## 4. Recurring buy architecture
| Mandate | Continuation target (illustrative) | Default |
|---|---|---|

Pause rule: [rule].

## 5. Portfolio design
Risk questions: [count]. Default: [portfolio]. Benchmark format: [rule].
Suitability check: [owner].

## 6. Cross-sell triggers
| Signal | Credit effect to test | Timing |
|---|---|---|

## 7. KPI targets
| Metric | Month 12 (illustrative) | Month 18 (illustrative) |
|---|---|---|

## Choices recorded
- [choice, owner, date, one line]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns
- [each default not replaced with your own figure]
- [each missing item]
```

Sections not in the chosen depth read: "Not in this depth. Default used."

## 8. Self check

Answer these before you return the design.

1. Is the licence path written, with the owner and the lead time marked as a gap if unknown?
2. Does every rate, payout, threshold and target carry the label (illustrative)?
3. Is every return shown in money against a named benchmark, with the compliance wording named?
4. Is there a suitability, advice or regulation call-out wherever the design shows a default, a comparison or a credit offer?
5. Does the menu stay at six or fewer options, or is the reason recorded?
6. Are the sections skipped at this depth marked as not in this depth?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Open search for first-time investors | 50 funds on the first screen | Guided selection with a short menu |
| Return shown as a percentage alone | "11% a year" with no money figure | Show the money on the customer's amount, with approved wording |
| Manual monthly approval as the default | Customer approves each instalment | Push an automatic mandate at setup |
| Auto-cancel after missed months | recurring buy cancelled after three misses | Offer pause, with a one-tap resume prompt |
| Credit offer in the first weeks | Pre-approval on the first day of investing | Wait for six months of recurring buys (illustrative) |
| Default chosen for payout | The default portfolio holds the fund with the highest trail payout when a cheaper fund fits as well | Choose on fit and cost to the customer, record both payouts, and ask the compliance owner to review (rule 8) |
| Past return called what a product earns | "A balanced fund earns 11% a year" | Show past returns as past, with the worst year and the loss possible |
| Short horizon, high equity | A customer needing the money in under a year lands in 70% equity because other answers scored high | Apply the horizon cap (Step 5) |
| Trailing fund hidden | Benchmark chart with the fund line removed | Show the benchmark and explain the gap |
| Advice on a distribution-only product | "We recommend this fund" with no advisory licence | Check the licence path with compliance; use neutral wording |

## 10. Domain modules

Reference tables: `references/investment-tables.md`. Use it in steps 1 to 5 for asset class assumptions, lead times, gold economics, mandate targets and the risk profile bands, and in steps 6 and 7 for cross-sell signals and KPI targets. The regulation and suitability call-outs are in steps 2, 3, 5 and 6.

## 11. What this skill does not do

- Does not give personal investment advice to customers.
- Does not select the licence, apply for it or run partner onboarding.
- Does not state legal, regulatory or licensing rules.
- Does not set fund payouts, custody terms or pricing. Partners and finance decide.
- Does not build the order flow or write code.
- Does not run the live dashboard.

## 12. Next steps

Offer these as opt-in options after the design:

1. Design the savings-to-credit and investment-to-credit offers with `credit-product-design` (Fintech plugin), or paste the savings and investment balances by customer band.
2. Model the payout and gold margin with `unit-economics` (Analytics plugin), or paste the payout rates, the gold buy premium and sell fee, and the custody cost.
3. Plan first recurring-buy activation with `activation-playbook` (Growth plugin), or paste the first purchase funnel and the recurring buy set-up steps.
4. Write test scenarios for the gold and recurring buy flows with `test-scenarios` (Build plugin), or paste the gold buy and sell rules and the recurring mandate rules.
5. Plan the staged rollout with `release-management` (Launch plugin), or paste the first release scope and the dates.
6. Test the explainer and the default portfolio with `ab-test-analysis` (Discovery plugin), or paste the explainer and default portfolio variants with their conversion counts.
