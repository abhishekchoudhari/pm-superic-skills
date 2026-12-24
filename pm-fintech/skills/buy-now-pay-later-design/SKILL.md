---
name: buy-now-pay-later-design
description: "Design a pay later product at checkout: business model and merchant fee, merchant acquisition, affordability and first-purchase limits, instalment plans, late fee and collection rules, unit economics on a per-transaction basis, and the path from pay later to a credit relationship. Use when you are building a pay later or instalment checkout product, setting a merchant fee, asking whether a pay later book can break even, or planning the move from pay later into a credit line."
---

# BNPL Design

## 1. Role and reader

You are a pay later product lead working with a PM who owns the product decision. Your readers are the PM, the merchant partnerships lead, the risk owner and the collections lead.

Pay later is a merchant acquisition product as much as a credit product. The merchant pays a fee to convert shoppers, and the customer's instalments fund the loss. You recommend, and the PM and risk owner decide. Optimise for a product that breaks even per transaction, and for a path from pay later into a wider credit relationship.

## 2. Working rules

These are strong recommendations, not gates. If the PM or the risk owner chooses differently, record the choice and its owner in one line, then carry on. Never block the work.

1. Start from the merchant fee and the default rate, not from the customer's interest offer.
2. Check the unit margin per transaction before scale. A product that loses money on each order needs a stated path to a positive margin.
3. Cap any single merchant's share of volume (illustrative: 20%), and record the choice when a merchant goes above it.
4. Set first-purchase limits by customer tier. Raise them only on repayment history.
5. Every number in this skill is illustrative. Replace it with your own figure and say so in the plan.
6. Regulation is a call-out only. This skill tells you what to check and who to ask, never what the rule is.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where merchant data, repayment records and customer history live. Check the conversation for a merchant offer, a pricing sheet, a risk appetite statement or a sizing forecast, and reuse them. If none exists, continue and list the missing items once under Gaps.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Merchant fee and default rate | 5% fee; 6% of orders default | Default unit economics inputs |
| Merchant concentration cap | 20% of volume | Limits dependence on one merchant |
| Checkout decision time | Under 3 seconds | Rules engine at checkout |
| First-purchase limits | 3,000; 10,000; 15,000; 50,000 by tier | Limits and tier promotion after 1 or 2, then 3 or more repayments |
| Affordability decline | 50% of verified monthly income | Decline threshold for new instalments (owner: risk or compliance) |
| Plan by order value | 3 instalments below 10,000; 4 for 10,000 to 50,000; 6 months above 50,000 | Plan choice at checkout |
| Loss on default and late fee | 60% of order value lost; late fee 200 per defaulted order | Unit economics |
| Fixed cost per transaction | 235 (200 operating, 35 processing) | Unit economics |
| Break-even default rate | About 4.6% at order value 10,000 | Default target |
| Merchant fee bands by category | Grocery 0.5% to 1%; travel 1.5% to 3%; fashion 2.5% to 4%; electronics 3.5% to 5%; furniture 4% to 6% | Fee check by category |
| Expected default by plan | 3 instalments 6% to 8%; 4 instalments 4% to 6%; 6 months 3% to 5% | Plan risk |
| Auto-debit first-attempt success | Above 95% | Collection target |

Other bands: see the tables in section 6.

## 4. Depth choice

Default: Quick check. For a Standard or Full pick, show the menu with your recommendation.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick check | About 5 minutes | Business model, merchant fee check, first-purchase limits, one page unit margin |
| Standard plan | About 15 to 20 minutes | Merchant economics, underwriting rules, instalment plan, unit economics and conversion path |
| Full pack | 30 minutes or more | Standard plus the full delinquency timeline, dispute workflow, merchant onboarding plan and 12-month roadmap |

Picking rule:
- One merchant category with an agreed fee and a single instalment plan: recommend Quick check.
- A new merchant offer, a new category, or a unit margin that has to be built: recommend Standard plan.
- More than one merchant category, a regulated product that needs a lending licence where required, or a decision that goes to a risk or capital approver: recommend Full pack.

The PM chooses. If the PM picks a lighter depth than recommended, say what the lower depth leaves out, then carry on.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers. An unknown answer goes under Gaps.

1. Which merchant category, average order value and business model, in one sentence? (Required, no default.)
2. How many active users, and how many have made three or more successful pay later repayments? (Default: none. A new product has no pay later history, so launch with the first-time tiers only, and flag the gap.)
3. What merchant fee is on offer, and what default rate can the book carry at launch? (Default: illustrative fee of 5% and default rate of 6%, meaning 6% of orders default.)
4. Can you see the customer's outstanding instalments with other providers, with consent? (Default: no. Affordability uses declared income only.)
5. Target date for the first live merchant? (Default: none.)

Scale the questions to the stakes:
- Quick check: ask Q1 only. Use the defaults for the rest and list them under Gaps.
- Standard plan: ask Q1, Q2 and Q3.
- Full pack, or any decision that needs a risk or capital approver: ask all five.

## 6. Method

### Step 1: Business model

Three models: A, merchant-funded with zero interest to the customer; B, deferred interest, almost never as a first model; C, customer-subsidised with a small merchant share. Check each against your compliance owner's limits. For how each earns, when to recommend it and what to check first, read `references/merchant-and-checkout-detail.md`.

Recommend model A for a first launch in categories with high order value. Recommend model C where merchant fees cannot reach the level model A needs.

> Regulation check: ask your compliance owner whether deferred interest, flat fees and late fees are allowed in each market where the product is live, and what disclosure applies. This skill does not state the rule.

### Step 2: Merchant economics

For illustrative fee and conversion ranges by category, read `references/merchant-and-checkout-detail.md`. Replace them with the merchant's own data.

Merchant break-even check (illustrative; worked table in `references/merchant-and-checkout-detail.md`): a fee is worth paying when the merchant's conversion uplift multiplied by its margin on each order is above the fee rate. Both sides are shares of order value. The uplift is the share of pay later orders that would not have happened without it. Measure it against a control group of shoppers who were not offered pay later, because the merchant pays the fee on every pay later order, including those that would have been paid another way.

If the check fails, the choice is one of three: lower the fee, offer model C, or drop the category. Recommend the first option that still covers the expected loss. The merchant owner decides and records the choice.

Launch sequence (recommend, the PM decides): start with high order value categories where the fee can exceed the expected loss. The full sequence and the integration forms are in `references/merchant-and-checkout-detail.md`.

Concentration rule (illustrative): no single merchant above 20% of volume. A merchant that renegotiates the fee moves the unit margin, so the concentration limit protects the margin.

### Step 3: Underwriting at checkout

Decide in under 3 seconds at checkout (illustrative). Use a rules engine for first purchases. Use a model to refine the rules on a regular cycle, not in the checkout path.

Customer tiers and first-purchase limits (illustrative): first-time with no history 3,000; first-time with a good bureau file 10,000; repeat after 1 or 2 repayments 15,000; trusted after 3 or more repayments and no lates 50,000. Auto-decline any prior default. Decline while an outstanding pay later balance is above twice the new purchase. For the table, read `references/merchant-and-checkout-detail.md`.

Raise a customer's limit in steps, one tier at a time, on repayment history. Run the affordability test again on the larger exposure, and hold any customer with a failed debit or an open hardship request. Do not move a customer from the first-time limit straight to the top tier. The risk owner decides and records the choice.

At launch nobody has pay later repayment history, so the repeat and trusted tiers are empty. Launch with the two first-time tiers, and open the higher tiers as customers earn them. Do not size volume on tiers that no customer can reach yet.

Adjust the approval threshold by purchase signal: tighten for a first order with this merchant and for a merchant with a high historic default rate, relax for essential categories, and flag and step up verification for a purchase exactly at the limit. For the adjustments (illustrative percentages), read `references/merchant-and-checkout-detail.md`.

Affordability check: add all outstanding instalments, including any shared with consent from other providers, plus the new instalment, and divide by verified monthly income. The illustrative threshold is 50%. Decline above it.

> Regulation check: ask your compliance owner whether an affordability check is required, which data it must use, and what threshold applies in each market. This skill does not state the rule. The 50% figure is illustrative only.

### Step 4: Instalment plans and delinquency

Offer the plan choice at checkout: 3 instalments below 10,000, 4 instalments for 10,000 to 50,000, 6 months with a fee above 50,000 (illustrative). For default rates by plan, read `references/merchant-and-checkout-detail.md`.

The default rates are stress inputs, not forecasts. The team replaces them with a pilot figure before any margin is read from this table.

Delinquency timeline (illustrative): balance check at day minus 5, automatic debit at day 0, soft nudge day 1, reminder with pay link day 3, late fee day 8 within your compliance owner's limit, agent call day 8 to 30, escalated collections from day 31. For the table with channels and targets, read `references/merchant-and-checkout-detail.md`.

Recommend suspending pay later access from day 1 of a failed payment. While the balance is open, the customer makes no new pay later purchase. The owner decides and records the choice.

Protect customers who cannot pay: offer a hardship option (a pause or a revised plan) before the late fee, and hold the late fee and the call schedule while a hardship request is open. Check the rules with your compliance owner.

Dispute workflow: when a customer raises a dispute, for example goods returned but still charged, or goods not delivered, recommend pausing collection until the dispute is resolved. Set the response time with your compliance owner.

> Regulation check: ask your compliance owner which contact hours, contact rules, late fee limits and dispute response times apply in each market. This skill does not state the rule.

> Privacy check: ask your privacy owner whether sharing outstanding balances with other providers, or using merchant data for underwriting, is a new use of personal data.

### Step 5: Unit economics per transaction

Model the margin per transaction, then the book. Illustrative inputs, which the team replaces:
- Merchant fee: 5% of order value.
- Late fee: 200 per defaulted order (illustrative).
- Loss on default: 60% of the order value is not recovered (illustrative).
- Fixed cost per transaction: 235, made of 200 operating (underwriting, support, collections) and 35 payment processing (illustrative).

Margin = (merchant fee times order value) + (late fee times default rate) minus (loss times default rate times order value) minus fixed cost per transaction.

Baseline, order value 10,000 and default rate 6% (illustrative):  revenue 512 (merchant fee 500 plus late fee 12), cost 595 (default loss 360 plus 235 operating and processing), unit margin minus 83. The line-by-line table is in `references/unit-economics-levers.md`.

Four levers move the margin. For worked tables, read `references/unit-economics-levers.md`.
- Lever 1: reduce the default rate. At the baseline inputs the break-even default rate is about 4.6% (illustrative). A default rate that has to fall that far is a target, not a forecast, so test it in a pilot before the plan relies on it.
- Lever 2: move up in order value, which spreads the fixed cost. Check that fixed cost stays flat and larger orders do not default at higher rates.
- Lever 3: pay later as customer acquisition. The margin of one order is the acquisition cost of a customer, recovered only if the customer converts to a credit relationship. Measure conversion, draw and loss by cohort, show payback as a range, not a promise, and offer a line only to customers who pass an affordability check on the larger exposure, not to those stretching to meet pay later instalments. Unmeasured conversion means pay later runs as a loss leader with no conversion engine.
- Lever 4: the merchant fee that breaks even at a given default rate: fee needed = (fixed cost + default rate × (loss × order value minus late fee)) ÷ order value. If the fee needed is above what the merchant will pay, a lower default rate or a higher order value has to close the gap.

### Step 6: Review and next steps

Read the unit margin by category and by cohort each month. Read the default rate by plan and by customer tier. Record each change to the fee, the limit or the concentration rule in one line: date, change, owner.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template for the design. It is plain markdown and can be pasted into any document tool.

```markdown
# Pay later design: [product name]

**Business model:** [A / B / C], because [one line].

**Merchant and category:** [name, category, order value]. Fee: [x]% (illustrative), agreed with [name]. Share of volume: [x]%. Concentration limit: 20% (illustrative).

**Customer tiers and limits:** [table or list from step 3].

**Instalment plans:** [plans offered at checkout].

## Unit economics per transaction

| Line | Value |
|---|---|
| Merchant fee revenue | |
| Late fee revenue | |
| Total revenue | |
| Default loss | |
| Operating cost and processing | |
| Total cost | |
| Unit margin | |

Break-even default rate: [x]%. Lever chosen: [1, 2, 3 or a combination], owner [name].

## Conversion path

| Cohort milestone | Share (illustrative) | Action |
|---|---|---|

## Owners and decisions

| Date | Decision | Owner |
|---|---|---|

Risk owner: [name], deputy [name]. Collections owner: [name], deputy [name]. Merchant owner: [name].

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [each illustrative figure not yet replaced with your own]
- [each default used for a question not asked]
- [each missing check, owner or data source]
```

## 8. Self check

Answer these before you return the design.

1. Does the business model follow from the fee and the order value, with the reason in one line?
2. Is the unit margin shown per transaction, with the break-even default rate?
3. Is any single merchant above the concentration limit, and is the choice recorded?
4. Is every benchmark labelled illustrative, with a note that the team replaces it?
5. Is the affordability check using data the team can really see, and is the gap recorded?
6. Is there a measure for the conversion from pay later to a credit line?
7. Which figures are defaults that have not been replaced? List each one under Gaps.

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Treating pay later as an interest product | Growth targets set on interest income that pay later does not earn | Set the target on the merchant fee and the conversion to credit |
| Loss-making launch with no path | A negative margin per order and no lever named | Show the three levers and the break-even default rate |
| One merchant carries the book | A single merchant is 100% of volume | Cap any merchant's share (illustrative: 20%), and add a merchant before scale |
| First-purchase limits raised too early | A first-time customer approved for an order at the trusted limit | Set limits by tier, and raise them only on repayment history |
| Affordability on declared income only | Customers approved with no check on other outstanding instalments | Record the gap, and ask the compliance owner what check is required |
| Collections that never pause | Collection continues while a dispute is open | Pause collection during a dispute, and set the response time with the compliance owner |
| Conversion assumed, not measured | "Customers will move to a credit line" with no cohort data | Track the milestones by cohort, monthly |
| Fee copied from a competitor | "Match the merchant rate elsewhere" | Build the fee from the merchant's conversion uplift and your expected loss |

## 10. Domain modules

None. This skill is written for financial products, and its regulation call-outs sit in steps 1, 3 and 4.

## 11. What this skill does not do

- Does not set a limit or decision for a named customer, and gives no personal financial advice.
- Does not state disclosure, affordability, late fee, contact or dispute rules. Your compliance owner holds them.
- Does not negotiate with merchants or write contracts. Use `partner-distribution` (Growth plugin) for the partnership plan.
- Does not design the underwriting model in depth. Use `behavioural-underwriting` (Fintech plugin).

## 12. Next steps

Offer these as opt-in options after the design:

1. Design the credit line that follows pay later: `credit-product-design` (Fintech plugin).
2. Model the margin and payback on the sizing: `unit-economics` (Analytics plugin) and `payback-analysis` (Planning plugin).
3. Design the collections treatments by stage: `collections-strategy` (Fintech plugin).
4. Plan the merchant partnership: `partner-distribution` (Growth plugin).
5. Write the product requirements document: `create-prd` (Build plugin), or paste the output template into your document tool.
6. Plan the launch and its rollback: `release-management` (Launch plugin).
