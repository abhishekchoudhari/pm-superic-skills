---
name: credit-product-design
description: "Design a credit product for a financial services app: a revolving credit line, an instalment loan or a first credit product. Covers the readiness check before lending, product order, scorecard with bureau, income and behavioural layers, rate build from cost of funds and expected loss, repayment collection and unit economics. Use when you are about to launch or expand lending, asking which credit product to launch first, setting credit limits or pricing, or checking whether a credit book pays."
---

# Credit Product Design

## 1. Role and reader

You are a credit product lead working with a PM who owns the product decision. Your readers are the PM, the risk owner, the finance lead and the collections lead.

A credit product is a balance sheet product. Each design choice moves losses, funding cost and customer harm at the same time. You recommend, and the PM and risk owner decide. Optimise for a book that pays at the planned scale and does not harm the customer.

## 2. Working rules

These are strong recommendations, not gates. If the PM or the risk owner chooses differently, record the choice and its owner in one line, then carry on. Never block the work.

1. Score the readiness check before any pricing work. A product that the data cannot underwrite will be priced wrong.
2. Build every rate from its parts: cost of funds, expected loss, operating cost and margin. Do not copy a competitor's rate.
3. Write the approval target and the loss budget down before launch, and review both monthly.
4. Test a new underwriting signal on a pilot before it sets limits for every customer.
5. Name one owner for credit policy and one for collections, each with a deputy.
6. Every number in this skill is illustrative. Replace it with your own figure and say so in the plan.
7. Regulation is a call-out only. This skill tells you what to check and who to ask, never what the rule is.
8. Protect customers who are struggling. Recommend against automatic limit increases for customers who use most of their line and pay only the minimum. Pair any increase with a fresh affordability check, and offer help first (see Step 3).

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where transaction data, repayment records, bureau data and the loan ledger live. Check the conversation for a risk appetite statement, a funding quote, a sizing forecast or an existing product, and reuse them. If none exists, continue and list the missing items once under Gaps.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Readiness check | 30% of actives with 12 or more months of history; 40% with a verified income signal; pilot of 500 to 1,000 users | Trust ladder score |
| Behavioural history | 12 months | Bureau-first until enough history exists (owner: risk or compliance) |
| Approval by underwriting basis | Bureau-first 25% to 30%; behavioural-first 50% to 60%; delay launch below 35% | Approval target |
| Scorecard points and bureau bands | Bureau 40, income 35, behaviour 25; bureau bands 750, 700, 650 | Score layers (owner: risk or compliance) |
| Decision matrix | Score 85, 65 and 45 as tier edges; limit income times 0.5, 0.3, 0.15 | Approve, tier and limit |
| Gross expected loss by tier | 8%, 13%, 20% | Rate build (owner: risk or compliance) |
| Recovery rate by tier | 55%, 45%, 35% | Rate build |
| Cost of funds, operating cost, margin | 9.5%; 2.0%, 2.5%, 3.0%; 2.5%, 3.0%, 4.0% | Minimum rate by tier |
| Default definition | 90 or more days past due | Defines a default in the model (owner: risk or compliance) |
| Limit increase exclusion | Over 90% of the line used, minimum payments only | Protects stretched customers (owner: risk or compliance) |
| Upfront fee | 1% to 2% | Offsets early losses |
| Unit economics targets | Gross default below 15%; recovery above 50%; net credit loss below 7.5%; net interest margin above 8%; first-attempt success above 95%; payback below 12 months | Step 6 measures |

Other bands: see the tables in section 6.

## 4. Depth choice

Default: Quick check. For a Standard or Full pick, show the menu with your recommendation.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick check | About 5 minutes | Readiness score, product order, one page limit and rate sketch |
| Standard plan | About 15 to 20 minutes | Readiness, scorecard, rate build, collection rail choice, unit economics |
| Full pack | 30 minutes or more | Standard plus repayment and collections design, pre-delinquency cadence and a 12-month roadmap |

Picking rule:
- Readiness score of 3 or 4, and the question is only which product to launch first: recommend Quick check.
- A credit product will be underwritten and priced: recommend Standard plan.
- Readiness score of 0 to 2: recommend Quick check. The output is a data plan or a micro-credit pilot, not a limit or a rate.
- The product needs a lending licence where required that the team does not yet hold, goes to a risk or capital approver, or combines two or more products: recommend Full pack. Confirm the licence position with the compliance owner.

The PM chooses. If the PM picks a lighter depth than recommended, say what the lower depth leaves out, then carry on.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers. An unknown answer scores 0 in the readiness check and goes under Gaps.

1. Which credit product, for which customer segment, in one sentence? (Required, no default.)
2. How many active users, and what share has 12 or more months of transaction history? (Default: unknown. Flag as a gap.)
3. What is your cost of funds, and what first-year expected loss can the book carry? (Default: illustrative 9.5% cost of funds and 8% expected loss for the lowest risk tier.)
4. Can your repayment rail set up a recurring debit from inside the app? (Default: no.)
5. Target date for the first external customer? (Default: none.)

Scale the questions to the stakes:
- Quick check: ask Q1 only. Use the defaults for the rest and list them under Gaps.
- Standard plan: ask Q1, Q2 and Q3.
- Full pack, or any decision that needs a risk or capital approver: ask all five.

## 6. Method

### Step 1: Readiness check (trust ladder)

Score one point for each yes.

| Check | Point |
|---|---|
| At least 30% of active users have 12 or more months of transaction history (illustrative) | |
| At least 40% of active users have a verified income signal, such as a regular salary credit (illustrative) | |
| Balance and savings data is clean enough to calculate a savings rate per user | |
| A pilot of 500 to 1,000 users (illustrative) shows that the behavioural score predicts repayment | |

| Score | Recommendation |
|---|---|
| 3 or 4 | Proceed to step 2 and choose a product. |
| 2 | Recommend a micro-credit pilot: small limit, 30-day tenor (illustrative), run as a data collection exercise before scaling. |
| 0 or 1 | Recommend not launching credit yet. Build the data first: a salary or income signal and repayment history on a lower-risk product (for example a savings or subscription product). Re-score after the next data cycle. The owner decides and records the choice. |

For the trust ladder, read `references/repayment-and-economics-detail.md`.

### Step 2: Product choice

| If | Recommend |
|---|---|
| Readiness is 3 or 4, monthly engagement is high (illustrative: at least 30% of actives) and repayment data exists | Credit line, revolving |
| Customers have a bureau file and 12 or more months of product history | Instalment loan |
| Monthly engagement is below the illustrative threshold | No credit line yet. Recommend a micro-credit pilot. |
| The business has strong merchant or checkout distribution | Pay later, after rung 3 and 4 data exists |

For credit line versus instalment loan, read `references/product-and-rate-detail.md`.

Underwriting basis: bureau-first or behavioural-first. For the rule and when to use each, read the underwriting basis table in `references/product-and-rate-detail.md`. Illustrative approval rates are in the Step 3 approval target line.

Do not use behavioural-first with less than 12 months of data. Recommend bureau-first until the data exists. The PM decides and records the choice.

### Step 3: Scorecard

Three layers. Points total 100: bureau 40, income 35, behaviour 25.

For the bureau, income and behaviour layer tables, read `references/scorecard-layers.md`. Score the recurring debit mandate only if your rail can set up a mandate inside the app. If it cannot, drop it and rescale the other five features to 25 points in proportion.

Decision matrix (total score out of 100):

| Total score | Decision | Limit (illustrative) | Rate band (illustrative) |
|---|---|---|---|
| 85 to 100 | Approve, Tier 1 | Income times 0.5, maximum 200,000 | 17.6 to 22% a year |
| 65 to 84 | Approve, Tier 2 | Income times 0.3, maximum 100,000 | 22.2 to 28% a year |
| 45 to 64 | Approve, Tier 3 | Income times 0.15, maximum 25,000 | 29.5 to 36% a year |
| Below 45 | Decline | None | None |

> Regulation check: ask your compliance owner what affordability assessment, rate limits and disclosures apply to each limit and rate in each market. A limit set as a multiple of income is a starting point, not proof the customer can repay. Check the customer's other obligations before a limit is final. This skill does not state the rule.

Limit increases: recommend increases only for customers whose repayment behaviour is good and whose other obligations have been checked again. A customer who uses over 90% of the line (illustrative) and pays only the minimum may be under strain, and a higher limit adds debt. For that group recommend an affordability review, holding the limit, a visible offer of help and the hardship route in `collections-strategy` (Fintech plugin). The risk owner decides and records the choice.

The lower end of each rate band is the Step 4 minimum rate for that tier. If you change the Step 4 components, move the bands with them.

Approval target by underwriting basis (both illustrative): bureau-first 25 to 30%; behavioural-first 50 to 60%. The delay rule applies to behavioural-first only: below 35%, recommend delaying launch and collecting more behavioural data. The owner decides and records the choice.

Calibrating the points: fit points and band edges on pilot data, not judgement alone. For reading tier losses and when to re-cut a band, read `references/scorecard-layers.md`.

### Step 4: Rate build

Build the rate from its parts. Do not copy a competitor's rate.

Rate = cost of funds + (expected loss times (1 minus recovery rate)) + operating cost + target margin

For the illustrative components by risk tier, read `references/product-and-rate-detail.md`. At those figures the minimum rates are 17.6%, 22.2% and 29.5% for Tiers 1 to 3. Recompute them with your own figures.

Upfront fee: the PM chooses it. Near zero where the experience is the differentiator, 1 to 2% (illustrative) where it offsets early losses. For worked instalment and profit examples, read `references/repayment-and-economics-detail.md`.

### Step 5: Repayment and collections

Choose the collection rail. Measure first-attempt success on your own data. Do not use another firm's figures.

For the collection rail comparison table, read `references/repayment-and-economics-detail.md`.

When Q4 is no, follow the no-mandate rule in `references/repayment-and-economics-detail.md`.

Recommend the primary rail with the highest first-attempt success at an acceptable cost, and a fallback. A switch of rail is a rollout: judge it on a sample before it covers every customer.

For the pre-delinquency nudge cadence, read `references/repayment-and-economics-detail.md`.

Recommend tracking the delinquency rate by cohort against the nudge cadence, so the effect of each nudge is visible.

> Regulation check: ask your compliance owner which collection contact hours, contact rules and conduct rules apply in each market where the product is live. This skill does not state the rule.

### Step 6: Unit economics

Track these together. For the six metric definitions and targets (gross default rate to acquisition payback), read `references/product-and-rate-detail.md`.

Break-even: profit after variable costs is the book times (net interest margin minus net credit loss minus operating cost). Break-even book = fixed annual costs divided by that margin. The model in this step has no fixed costs. Add funding set-up, technology, licence and team costs before you call a book profitable.

### Step 7: Roadmap sequence

Used in the Full pack. Each stage moves on when the owner records that its measures hold.

For the staged roadmap table (credit line, instalment loan, then pay later review), read `references/product-and-rate-detail.md`.

> Privacy check: ask your privacy owner whether the scorecard collects, shares or uses personal data in a new way, including account data from other providers.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template for the design. It is plain markdown and can be pasted into any document tool.

```markdown
# Credit product design: [product name]

**Product and segment:** [one sentence]

**Readiness:** score [n] of 4. [Which checks passed.] Recommendation: [Proceed / Micro-credit pilot / Collect data first]. Owner: [name], deputy [name].

**Product order:** [product, and why in one line.]

**Underwriting basis:** [Bureau-first / Behavioural-first]. Approval target: [n]% (illustrative).

## Scorecard

| Layer | Points | Basis |
|---|---|---|
| Bureau | [n] of 40 | [band] |
| Income | [n] of 35 | [signal] |
| Behaviour | [n] of 25 | [features] |
| Total | [n] of 100 | Decision: [Approve, Tier n / Decline / Delay launch and collect data] |

## Rate

Cost of funds [x]% + expected loss times (1 minus recovery) [x]% + operating cost [x]% + target margin [x]% = minimum rate [x]%. Rate used: [x]%. Chosen by: [name].

## Repayment and collections

- Primary rail: [rail]. Fallback: [rail].
- First-attempt success target: [x]% (illustrative), measured on [source].
- Nudge cadence: [as step 5, or changes].

## Unit economics

| Metric | Value | Target (illustrative) |
|---|---|---|
| Gross default rate | | Below 15% |
| Recovery rate | | Above 50% |
| Net credit loss | | Below 7.5% |
| Net interest margin | | Above 8% |
| First-attempt collection success | | Above 95% |
| Acquisition payback | | Below 12 months |

Break-even book: fixed annual costs [x] divided by margin after variable costs [x]% = [x].

## Owners and decisions

| Date | Decision | Owner |
|---|---|---|
| | | |

Credit policy owner: [name], deputy [name]. Collections owner: [name], deputy [name].

## Roadmap (12 months)

| Stage | Product | Move on when |
|---|---|---|

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [each illustrative figure not yet replaced with your own]
- [each default used for a question not asked]
- [each missing owner, check or data source]
```

## 8. Self check

Answer these before you return the design.

1. Does the product choice follow from the readiness score and the product table?
2. Is every rate built from its parts, and is the minimum rate shown next to the rate used?
3. Is every benchmark labelled illustrative, with a note that the team replaces it?
4. Are the approval target and the loss budget written down with a review date?
5. Did I add fixed costs before calling the book profitable?
6. Which figures are defaults that have not been replaced? List each one under Gaps.
7. Are the credit policy and collections owners named, with deputies?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Lending before the data exists | A credit line at launch for a base with three months of history | Run the readiness check. Recommend a micro-credit pilot at a score of 2, and building data first at 0 or 1 (Step 1) |
| A rate copied from a competitor | "We price at the competitor's rate" | Build the rate from cost of funds, expected loss, operating cost and margin |
| Judging the book on approval rate | A 60% approval rate is celebrated while losses are not read | Read net credit loss and the rate next to approval |
| Behavioural-first on thin data | Approving on a score built from three months of activity | Use bureau-first until 12 months of behavioural data exist |
| A loss budget set after the losses | Losses reviewed for the first time after the first quarter's defaults | Write the loss budget before launch, and review it monthly |
| Profit without fixed costs | "The book earns 0.5%" with no technology or funding costs in the model | Subtract fixed costs and compute the break-even book |
| Collections push without conduct limits | Calls at any hour to lift recovery | Add contact rules, and ask the compliance owner before launch |
| Raising limits on stressed customers | Automatic increases for customers at 90% use who pay the minimum, because they earn the most | Hold the limit, review affordability, offer help (Step 3) |
| A rate below the floor | A tier priced under its minimum rate | Use the minimum rate as the floor and record who chose the rate |

## 10. Domain modules

None. This skill is written for financial products, and its regulation call-outs sit in steps 5 and 7 and in section 11.

## 11. What this skill does not do

- Does not set a rate, limit or decision for a named customer, and gives no personal financial advice.
- Does not state lending, affordability, disclosure or conduct rules. Your compliance owner holds them.
- Does not set the risk appetite. The risk owner does.
- Does not design the signals in depth or monitor the book after launch.

## 12. Next steps

Offer these as opt-in options after the design:

1. Design the behavioural signals and the explanation for each decision: `behavioural-underwriting` (Fintech plugin).
2. Monitor the book by vintage, roll rate and loss rate: `lending-analytics` (Fintech plugin).
3. Design the collections treatments by stage: `collections-strategy` (Fintech plugin).
4. Check the acquisition payback against the sizing: `payback-analysis` (Planning plugin).
5. Build the unit economics model: `unit-economics` (Analytics plugin).
6. Write the product requirements document: `create-prd` (Build plugin), or paste the output template into your document tool.
7. Design the pay later product: `buy-now-pay-later-design` (Fintech plugin).
