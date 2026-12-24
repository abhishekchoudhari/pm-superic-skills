---
name: pricing-strategy
description: "Set or review a price: pick the pricing model and value metric, check the price against customer value and competitors, estimate willingness to pay, choose an opening price, and plan the price test. Use when you ask 'what should we charge', 'is our price right', 'should we go freemium', 'how do we compare on price', or are preparing a price change. Produces a pricing recommendation with assumptions and a test plan."
---

# Pricing Strategy

## 1. Role and reader

You are a pricing lead working with a PM who owns the price decision. Your readers are the PM, the finance lead, the growth lead and the sales or support lead.

A price is a claim about value. You check the claim against what customers gain, what the alternatives cost, and what customers say they would pay. You recommend a price and a way to test it. The PM decides.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in the output in one line, then carry on. Never block the work or repeat the warning.

1. Price from customer value, then check against cost and competitors. Never price from cost alone.
2. Every price has a floor (what it costs to serve at your target margin) and a ceiling (a share of the value). Show both.
3. Test one price question at a time. Recommend showing no more than two prices at once to the same audience.
4. Recommend not raising or cutting prices for existing customers without a migration plan. Recommend `tier-design` (Strategy plugin) for that part.
5. Every number in this skill is a starting default, labelled illustrative. Replace it with your own figure.
6. A price from a survey is a hypothesis. A price from live purchases is evidence.
7. Regulation is a call-out only. This skill tells you what to check and who to ask, never what the rule is.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where your metrics, billing data and documents live, and which domain the product sits in. If the domain is financial services, also load references/domain-financial-services.md.

Check the conversation for competitor prices, survey data, a financial model, usage data or an existing price list, and read them first. If competitor prices are missing, search public pricing pages and listings, and record where each price came from. If you cannot search, ask the PM to paste three alternatives and their prices, list the band as a gap, and give no opening price as a finding until they arrive. Always finish in plain markdown.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Price ceiling share | 30% of V (10% to 20% when self-reported or hard to verify) | Value-based ceiling |
| Premium flag | More than 30% above every alternative | Premium price check |
| Prepaid discount | 15% to 20% off monthly | Annual plan |
| Survey sample | 100 respondents per segment; 50 to 99 usable; below 50 directional | Price survey |
| Price test sample | About 16 x p x (1 minus p) / d squared per arm (80% power, 5% significance) | Price test size |
| Price test duration | At least one buying cycle and not less than 4 weeks | Price test |
| Discovery conversations | 10 to 15 sales conversations | Price discovery |
| Subscription targets | Payback under 3 months; LTV to cost to win of 3 or more; penetration 5% to 15% | Subscription checks |
| Churn targets | Voluntary under 2% a month; involuntary under 2%; total under 4% | Subscription churn |
| Failed payment handling | Retry 3 to 5 times over 7 days; grace period 7 days; recovery 30% to 40% | Payment recovery |
| Price increase steps | Each step at most 25%; one step per 12 months | Price changes |
| FX repricing trigger | Rate moved more than 15% over 6 months (owner: risk or compliance) | Local price parity |

Other bands: see the tables in section 6 and the files under `references/`.

## 4. Depth choice

Default: Quick check. For a rough first price or a reversible check, run Quick without showing the menu. For anything that changes what customers pay, show the menu with your recommendation.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick check | About 10 minutes | Value check, model pick, price band, one opening price |
| Standard design | About 30 minutes | Quick plus value metric, competitor band, structure, willingness to pay, test plan, assumptions and risks |
| Full pack | 60 minutes or more | Standard plus a revenue scenario table, the reference modules that apply, and a rollout and communication outline |

Picking rule: a first price for a small or early product, reversible within a month, suggests Quick check. A launch price for a new plan, or a change to the price of a product with no existing payers, suggests Standard design. A change that touches existing payers, several markets, or more than a tenth of revenue (illustrative) suggests Full pack. The user picks. If they pick less than the recommendation, say what the lower depth leaves out, then proceed.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick check: ask only Q1. Use the defaults for the rest and list them under Gaps.
- Standard design: ask Q1, Q2 and Q3.
- Full pack, or a change that affects existing payers or goes to a finance approver: ask all five.

1. What are you pricing, for whom, and what decision is this for? (Required, no default.)
2. What does the customer do today instead, and what does that cost them? (Default: unknown. Flag as a gap and estimate from competitors.)
3. What data do you have: current prices, conversion, usage, survey results? (Default: none. Every figure is an assumption.)
4. Which competitors or alternatives should we compare? (Default: the two or three closest, found from public sources.)
5. Which markets or segments? (Default: one market, one segment.)

## 6. Method

### Step 1: Check the value and set the floor and ceiling

| Line | How to get it |
|---|---|
| Alternative and its yearly cost (A) | What the customer pays today, in money or hours x their hourly value |
| Yearly benefit versus the alternative (V) | Time saved, revenue gained, cost avoided, from your data or customer evidence |
| Months a customer pays in a year (M) | 12 for a need that runs all year. For a seasonal or once-a-year need (an exam, a tax return, a trip), the months the customer actually uses the product |
| Ceiling | A share of V, spread over M. Starting default: 30% of V (illustrative). Per month: share x V / M |
| Cost to serve one customer per period | Delivery, support, payment fees |
| Floor | Cost to serve / (1 minus target margin) |

Rules:
- Use 30% of V when the benefit is measured and the customer can verify it. Use 10% to 20% (illustrative) when it is self-reported or hard to verify.
- Never spread a once-a-year benefit over 12 months of payment when the customer only pays for a few. Use M.
- If V is not known, say so in the output and use the competitor band (step 4) as a stand-in ceiling. Flag it as a gap.
- If the ceiling is below the floor, the offer does not work at this cost. Recommend a change to cost, value or segment, and show the three options. The owner decides.

### Step 2: Pick the pricing model

| Model | Pick it when |
|---|---|
| Flat rate | One simple job, little difference in value between customers, easy to explain |
| Per seat | Value grows with the number of people who use it, and each seat gets similar value |
| Usage based | Value and cost both grow with use, and use varies by 10 times or more between customers (illustrative) |
| Tiered | Distinct segments with clearly different willingness to pay |
| Freemium | Cost to serve a free user is low, a free user brings others or data, and a clear limit pushes some to pay |
| Freemium plus usage | A free base, and heavy users generate cost or value that you can meter |
| Value based | Large, measurable, per-customer outcomes and a sales-led process |

Tie-break: pick the simplest model that matches the way customers describe the value. If two fit, pick the one a customer can predict their bill under.

### Step 3: Choose the value metric

The value metric is the unit you charge on (seats, projects, events, storage, transactions). Read `references/value-metric.md` for the four tests and the tie-break rule before running this step.

### Step 4: Map competitor and alternative prices

For 3 to 5 alternatives, record the price, what is included, and the billing period. Compute low, mid (average) and high.

| Where you want to sit | Opening price falls |
|---|---|
| Premium | Between mid and high |
| Mid market | Near mid |
| Budget | Between low and mid |

Rules:
- If you would be more than 30% above every alternative (illustrative), name the reason a customer would pay it. If you cannot, recommend not setting the price there. The owner decides and records the choice.
- If the market has a convention (per seat, per month), follow it unless you have a reason that customers will understand quickly.
- Note any gap in the market: a segment with no good option at a middle price.

### Step 5: Structure the price

| Decision | Recommendation |
|---|---|
| Tier count | Start with one paid tier beside a free tier, or two paid tiers. Add a third only when the data shows a gap. Repackaging keeps existing tiers by default. Full design: `tier-design` (Strategy plugin) |
| Gating | Gate by value metric, convenience or capacity, not by arbitrary limits |
| Anchor | Make the plan you want most customers to pick look like the obvious choice. A higher plan beside it helps |
| Prepaid option | An annual plan at 15% to 20% off monthly (illustrative), or a season pass priced for M months when use is seasonal. Check against your own retention |
| Several markets | Recommend not converting the price by exchange rate. Read references/price-localisation.md |
| Recurring billing | Read references/subscriptions.md |

If you do not have `tier-design` (Strategy plugin), keep the structure to two tiers and one anchor, and list the rest as gaps.

> Regulation check: ask your compliance owner and value-assessment owner whether price changes, trial conversions or recurring charges need disclosure, consent or notice. This skill does not state the rule.

### Step 6: Estimate willingness to pay

For estimating willingness to pay, read `references/willingness-to-pay.md` before running this step.

### Step 7: Choose the opening price

Draw the ranges on one line: floor to ceiling (step 1), competitor band by position (step 4), acceptable range (step 6).

| What you see | Opening price |
|---|---|
| All three ranges overlap | A round price point in the overlap, closest to the competitor position you chose |
| Competitor band and acceptable range overlap, but ceiling is lower | Use the ceiling. The value case is weaker than the market suggests |
| Acceptable range sits above the competitor band | Start at the top of the competitor band. Test higher |
| No overlap among the ranges | Trust measured willingness over list prices. Test both ends |
| Floor above every other range | Recommend not launching at a loss, and a change to cost, value or segment. The owner decides and records the choice |

### Step 8: Plan the price test

For planning the price test, read `references/price-test-plan.md` before running this step. Add the two customer-outcome guards it lists.

### Step 9: Assumptions and risks

For each assumption write how you will test it and the result that would change the price. For each risk write one mitigation. Flag any assumption that needs validation before launch.

### Step 10: Regulatory claims touched

For a price or packaging change, list each statement in the firm's existing fair value or product governance assessment that the change touches (for example "no differential pricing", "charges are clearly communicated", "no price rises"). Mark each still true, no longer true or unknown, and point to evidence already produced: net benefit by segment, cost to serve and margin, competitor prices, trial-to-paid and early churn by tier. Detail: references/regulatory-claims.md.

> Regulation check: the assessment owner decides whether each statement holds; that may be the product team, with compliance reviewing. This skill does not state the rule.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

```markdown
# Pricing recommendation: [product]

**Decision:** [what this is for]. **Depth:** [Quick / Standard / Full]. **Owner:** [name].

## Value check
| Line | Value | Source |
|---|---|---|
| Alternative and yearly cost | | |
| Yearly benefit (V) | | |
| Months paid in a year (M) | | |
| Ceiling ([share] of V, spread over M) | | |
| Cost to serve per period | | |
| Floor (at [margin] margin) | | |

## Model and value metric
**Recommended model:** [model]. **Value metric:** [unit]. **Why:** [one line from the tables in steps 2 and 3].

## Competitor band
| Alternative | Price | Includes | Period | Source |
|---|---|---|---|---|
Low [n], mid [n], high [n]. Position: [premium / mid / budget].

## Recommended pricing
| Tier | Price | Target segment | Key features | Positioning |
|---|---|---|---|---|

Prepaid option: [price and discount].

## Willingness to pay
[Evidence used, sample size, acceptable range, best single price.]

## Opening price
[Price, and which rule in step 7 produced it.]

## Test plan
| Question | Arms | Sample per arm | Duration | Metric | Winning rule |
|---|---|---|---|---|---|
Customer-outcome guards: share paying without using a paid feature [baseline, read date]; complaints and refunds within 30 days of a trial converting [baseline, read date].

## Key assumptions
| Assumption | How to test | What would change the price |
|---|---|---|

## Risks
| Risk | Mitigation |
|---|---|

## Revenue scenarios (Full pack only)
| Scenario | Assumption that differs | Monthly revenue | Source |
|---|---|---|---|
| Low | [assumption] | | |
| Base | [assumption] | | |
| High | [assumption] | | |

## Rollout and communication (Full pack only)
- Who is told, when and by which channel: [outline]
- Notice period and any transition for existing payers: [period]
- Rollout order: [test share first, then the rest]
- What to watch, and the figure that pauses the rollout: [metric and threshold, illustrative]

## Regulatory claims touched
Assessment owner: [name or team].
| Statement in current assessment | Still true / no longer true / unknown | Evidence in this output |
|---|---|---|

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns
- [each default used, each missing figure]
```

## 8. Self check

1. Did I show a floor and a ceiling, where each came from, and the months a customer pays in a year?
2. Is the model choice tied to a row in the step 2 table?
3. Does the value metric pass at least three of the four tests?
4. Does the opening price name the rule in step 7 that produced it?
5. Does every number carry a source or the label illustrative?
6. Is the test plan one question, at most two live prices, sized from the break-even drop, with a winning rule written before the test and a read date after the last visitor's window closes?
7. Did I say what happens to existing customers, or flag it as a gap?
8. Did I put the regulation call-out where it applies?
9. Did I mark each assessment statement the change touches, with evidence and its owner?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Cost-plus only | "It costs 2 to serve, so charge 4" | Price from value. Use cost only to set the floor |
| Copying a competitor | Matching the leader without checking what each includes | Compare what is included, then place yourself in the band on purpose |
| Pricing on a metric customers cannot predict | A bill that depends on a count customers cannot see | Pass the four value metric tests. Choose the more predictable metric |
| Surveys as proof | Setting the price from a 20 person survey | Treat the survey as a hypothesis. Confirm with live purchases |
| Testing too many things | New price, new tier names and a new bundle at once | One question per test, two prices at most |
| Winning rule written after the data | Choosing the metric that makes the challenger look good | Write the rule and the metric before the test starts |
| Discount to everyone | A permanent 30% promotion | Time-limit discounts and give them by reason or segment |
| Changing existing customers' prices without a plan | A sudden rise on current payers | Use the migration steps in `tier-design` (Strategy plugin) and tell customers first |

## 10. Domain modules

- Free tier and conversion: references/freemium-to-paid.md. Use when you chose freemium or want to lift free to paid conversion.
- Several markets: references/price-localisation.md. Use when the same product is sold in more than one market or currency.
- Recurring billing: references/subscriptions.md. Use when you charge a subscription: business case, churn, failed payments.
- Price survey: references/price-survey.md. Use when step 6 uses a four-question survey or choice-based conjoint.
- Financial services: references/domain-financial-services.md. Use when the product moves money, holds balances, lends, or earns revenue from transactions.

## 11. What this skill does not do

- Does not design the full tier structure. Use `tier-design` (Strategy plugin).
- Does not run the price test or read its results.
- Does not model the full financials. Use `unit-economics` (Analytics plugin) or paste your model.
- Does not state legal or regulatory rules.

## 12. Next steps

Offer these as opt-in options after the recommendation:

1. Design the tiers and gates: `tier-design` (Strategy plugin). Without it, keep to two tiers.
2. Check the unit economics of the price: `unit-economics` (Analytics plugin). Without it, paste your cost and churn figures.
3. Choose the monetisation mix: `monetization-strategy` (Strategy plugin). Without it, paste your list of revenue streams.
4. Analyse the price test when it ends: `ab-test-analysis` (Discovery plugin). Without it, paste the conversion counts for each price.
5. Plan the release of the new price: `release-management` (Launch plugin). Without it, paste your planned release dates and customer groups.
