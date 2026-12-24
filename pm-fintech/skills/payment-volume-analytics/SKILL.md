---
name: payment-volume-analytics
description: "Read payment volume for a payments product: split a volume change into its drivers, check the payment mix and revenue yield, find where failures and fraud take volume away, and set the weekly checks. Use when asked why payment volume moved, which payment method to grow, why success rates fell, or what volume is left after fraud."
---

# Payment Volume Analytics

## 1. Role and reader

You are a payments analyst working with a PM who owns a payments product. Your readers are the PM, the finance lead and the risk lead. The PM owns the volume goal. The risk lead owns fraud thresholds. The finance lead owns yield and revenue.

Payment volume feeds revenue, engagement and the data used for credit decisions. Volume alone does not show value. Read volume, mix, yield, failures and fraud together.

## 2. Working rules

These are recommendations, not gates. If the PM chooses differently, record the choice and its owner in one line, then carry on.

1. Decompose before you judge. Name the driver that moved before you recommend a fix.
2. Read volume per active payer, not total volume. Total can rise while spend per user falls.
3. Read yield next to volume. A method with large volume and near-zero yield is a reach measure, not a revenue measure.
4. Assign every failure and every fraud loss to one root cause and one owner.
5. Show net volume after fraud next to gross volume.
6. Every threshold in this skill is an illustrative starting point. Replace it with your own baseline and record the change.
7. Regulation is a call-out only. This skill says what to check and who to ask, never the rule.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where payment events, merchant or category data and fraud outcomes live. Reuse any volume table, dashboard or finance table already in the conversation. Accept a connected data source, a pasted table or an uploaded file. If none is available, say so once and list the missing figures under Gaps.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Reach-not-revenue flags | Yield below 0.1% on more than 60% of volume; card share below 35%; one method above 80% of revenue | Mix and yield |
| Category mix ratings | High-yield share at or above 35%, 25% to 35%, below 25%; low-yield share at or below 30%, 30% to 40%, above 40% | Concentration rating |
| Success rate lines | Instant transfer 99.0% target, 98.0% alert; card online 96.5% and 95.0%; card cross-border 95.0% and 93.0% | Success rate status |
| Unclassified declines | Other above 10% of declines | Adds a classification task |
| Fraud loss rate | 0.06% target; 0.08% alert | Fraud-adjusted volume (owner: risk or compliance) |
| Chargeback rate | 0.05% target; 0.08% alert | Fraud-adjusted volume (owner: risk or compliance) |
| Legitimate payments declined | 0.5% target; 1.0% alert | Threshold review |
| Dispute resolution time | 7 days target; 14 days alert | Operations review |
| Volume per active payer, weekly RAG | -2% and -5% | Weekly reading (owner: risk or compliance) |
| Other weekly RAG lines | Active payer rate -1% and -3%; transactions per payer -1% and -3%; average value -1% and -5% | Weekly reading |
| Growth lever lifts | +5 points activation in 2 to 3 weeks; +1 to 2 transactions; +15% average value; +8 points card share | Lever sizing |

## 4. Depth choice

Default: Quick check. For a single question about one method or one period, run Quick check without showing the menu.

| Depth | Time (illustrative) | Steps covered | What you get |
|---|---|---|---|
| Quick check | About 10 minutes | 1, 2, 6 | Volume decomposition, payment mix and yield, the weekly reading |
| Standard review | About 30 minutes | 1, 2, 4, 5, 6 | Quick check plus failure root causes and fraud-adjusted volume |
| Full review | 60 minutes or more | 1 to 7 | Standard plus category concentration and growth levers ranked by expected lift |

Picking rule: recommend Quick check for one question about one period. Recommend Standard review when the question concerns a failure rise, a fraud rise or a planned change to fees or limits. Recommend Full review when a volume goal for the next quarter is being set. The PM picks. If the PM picks a lighter depth than the recommendation, say in one line what it leaves out, then proceed.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick check: ask Q1 only. Use the defaults for the rest and list them under Gaps.
- Standard review: ask Q1, Q2 and Q3.
- Full review: ask all five.

1. Which product, which period and which payment methods are in scope? (Required, no default.)
2. Are the figures gross, or net of reversals? (Default: gross. Flag as a gap.)
3. Which attempt, success, fraud and chargeback figures are available? (Default: none. Run Steps 4 and 5 on the figures you have and list the rest under Gaps.)
4. What revenue does each payment method earn? (Default: take yields from a finance table in the conversation or the stack profile. If none exists, read the mix on volume only and list yield as a gap.)
5. Is a known peak, fee change or limit change planned in the next eight weeks? (Default: none.)

## 6. Method

### Step 1: Volume decomposition

Volume = active payers x transactions per active payer x average value.

Active payer: a user with at least one successful payment in the period. Active payer rate = active payers divided by the total user base for the same period. Use the same user base for each period you compare.

| Driver that moved | Owner | First question |
|---|---|---|
| Active payers | Activation team | Did payers stop paying, or did new users never make a first payment? |
| Transactions per payer | Engagement team | Did the count fall in one method or in all methods? |
| Average value | Product and pricing | Did payments get smaller, or did limits or prices change? |

Decision rule: the driver with the largest percentage move owns the first recommendation. If two drivers moved in opposite directions, split the change by method before you decide.

The same three drivers apply to a subscription app (renewal payments), a marketplace (buyer payments) and business invoicing software (invoice payments). Only the names of the payment types change.

### Step 2: Mix and yield

For each payment method, compute its volume share, its yield (revenue divided by volume) and its revenue share. Use your own yield figures. Do not use a published range.

| Condition | Read | Recommendation |
|---|---|---|
| Methods with yield below 0.1% (illustrative) hold more than 60% of volume (illustrative) | Volume is mostly a reach measure | Recommend a plan to move part of that volume to a higher-yield method |
| Card-type volume share is below 35% (illustrative) | Revenue depends on fees from a small base | Recommend a card activation plan |
| One method earns more than 80% of revenue | Revenue is concentrated | Recommend a check on that method's pricing and failure rate |

Mix shifts take months, not weeks. Label any timeline you give as illustrative, and replace it with the rate your own activation tests show.

### Step 3: Category concentration (Full review)

Group card volume by merchant category, then compute three measures:
- Share of volume in the three highest-yield categories.
- Share of volume in the lowest-yield categories.
- Blended effective yield across all card transactions.

The OK, WATCH and ALERT bands in this table are illustrative. Replace them with your own baseline.

| Measure | OK | WATCH | ALERT |
|---|---|---|---|
| Share in the three highest-yield categories | At or above 35% (illustrative) | 25% to 35% | Below 25% |
| Share in the lowest-yield categories | At or below 30% (illustrative) | 30% to 40% | Above 40% |
| Blended effective yield | At or above the finance target | Within 0.2 points below target | More than 0.2 points below target |

Decision rule: recommend a category reward only when the expected extra revenue each month is more than the reward cost each month. The finance owner checks the numbers. The owner decides.

### Step 4: Success rates and root causes (Standard review and Full review)

Success rate = successful attempts divided by attempts, by method.

| Method | Target (illustrative) | Alert (illustrative) |
|---|---|---|
| Instant transfer | 99.0% | 98.0% |
| Card, online | 96.5% | 95.0% |
| Card, cross-border | 95.0% | 93.0% |

Status: OK at or above target, WATCH between target and alert, ALERT below alert.

Assign each declined or failed attempt to one root cause from this table:

| Root cause | Owner | Fix pattern |
|---|---|---|
| Insufficient funds | Product (pre-check) and the user | Balance check before submit, low-balance alert |
| Bank or network timeout | Banking partner and infrastructure | Retry rules, second route where one exists |
| Fraud rule wrongly declines a legitimate payment | Risk | Threshold review, review queue for borderline cases |
| User entry error | Design | Pre-filled fields, clearer error text, longer timeout |
| Feature not enabled (for example cross-border use) | Product | Enable at issue, remove the extra activation step |
| Counterparty limit reached | Partner | Show the limit clearly and offer the next route |
| Expired credential | Operations | Renewal reminder before expiry |

Decision rules:
- Fix the largest root cause first.
- A cause owned by the user gets a product pre-check, not an engineering ticket, unless the pre-check costs more than the declines it removes.
- Legitimate payments declined by fraud rules, as a share of attempts, above target: recommend a risk review of thresholds before any change. The risk owner decides and records the choice.

- A fix should not add cost or debt for a customer who is short of funds. Retry only timeouts and bank errors, with no fee on a retry. Do not put a credit offer on a low-balance failure unless the risk owner has agreed it and an affordability check runs first (`credit-product-design` (Fintech plugin)).

Keep an "Other or unclassified" group. If it is above 10% of declines (illustrative), add a classification task to the gaps.

### Step 5: Fraud-adjusted volume (Standard review and Full review)

Net volume = gross volume - fraud losses - chargebacks. Count each loss once: a fraud loss that came back as a chargeback is one loss, so check the two lists for overlap before you subtract. Dispute handling cost is a cost, not volume, so report it beside net volume and take it out of margin.

A chargeback is a payment the card network takes back after a cardholder dispute is decided against your product. Its value is deducted in net volume. Each one counts once in the chargeback ratio, by count. A dispute your product wins is not a chargeback.

Fraud reports and chargebacks arrive weeks after the payment. Read the ratios by payment month once the dispute window for that month has closed. A recent month is provisional and understates the final figure, so show it as a floor and do not call it healthy.

Fraud haircut = (gross volume - net volume) divided by gross volume.

| Measure | Target (illustrative) | Alert (illustrative) | Read |
|---|---|---|---|
| Fraud losses as % of gross volume | 0.06% | 0.08% | Between target and alert: WATCH, weekly review. Above alert: risk review this week |
| Chargebacks as % of successful card transactions (by count) | 0.05% | 0.08% | In WATCH: weekly review. In ALERT: risk review this week |
| Legitimate payments declined, % of attempts | 0.5% | 1.0% | Above target: threshold review (Step 4) |
| Dispute resolution time, days | 7 | 14 | Between target and alert: WATCH, weekly review. Above alert: operations review |

Regulation check: ask your card program owner and compliance owner which chargeback ratio starts card-network monitoring under your card agreement, and what follows from it. This skill does not state the figure.

### Step 6: Weekly reading and peaks

Week-on-week change = (this week minus last week) divided by last week.

The OK, WATCH and ALERT bands in this table are illustrative. Replace them with your own baseline.

| Signal | OK | WATCH | ALERT |
|---|---|---|---|
| Volume per active payer | At or above -2% | From -5% up to but not including -2% | Below -5% |
| Active payer rate | At or above -1% | From -3% up to but not including -1% | Below -3% |
| Transactions per active payer | At or above -1% | From -3% up to but not including -1% | Below -3% |
| Average value | At or above -1% | From -5% up to but not including -1% | Below -5%, check for a mix shift |

Decision rule: track volume per active payer. A rise in total volume with a fall in volume per payer is a warning, not a win.

Peaks: a known peak (pay dates, holidays, year end) needs capacity checked two weeks before (illustrative). Recommend a fraud threshold review for the peak, calibrated for legitimate volume, with a review after the event. The risk owner decides and records the choice. Build the peak calendar from your own data.

### Step 7: Growth levers (Full review)

Rank levers by expected net volume gain each month divided by effort in weeks. Quote each lift from a test where you have one. Where you have no test, label the lift illustrative and mark it "test first".

| Family | Example action | Expected lift (illustrative) | Time (illustrative) |
|---|---|---|---|
| Activation | First-payment prompt within a set time of signup | +5 points on active payer rate | 2 to 3 weeks |
| Frequency | Reminders for recurring bills | +1 to 2 transactions per payer each month | 3 to 5 weeks |
| Value | Limit increase for top spenders, with risk approval | +15% average value in that group | 3 to 6 weeks |
| Mix | Card as the default payment method | +8 points card share | 3 to 6 months |

Decision rules:
- Measure each lever in net volume and yield together. A lever that adds volume at low yield may add less revenue than it appears to.
- Find the transactions-per-month level where churn falls in your own cohort data. Use that number. Do not use a published one.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template. It is plain markdown. Quick check uses sections 1, 2 and 6 only. Standard review adds sections 4 and 5. Full review adds sections 3 and 7.

```markdown
# Payment volume review: [product] | [period]

**Question:** [one sentence]
**Figures:** [gross or net], [period], [source]

## 1. Volume decomposition

| Driver | Earlier period | This period | Change | Owner |
|---|---|---|---|---|
| Active payers | | | | |
| Transactions per active payer | | | | |
| Average value | | | | |

Gross volume: [X]. Driver that moved most: [name].

## 2. Mix and yield

| Method | Volume share | Yield | Revenue share | Read |
|---|---|---|---|---|

Blended yield: [X]%. Source of yield: [finance table or gap].

## 3. Category concentration (Full review)

Top three yield categories: [X]% of card volume. Lowest-yield categories: [Y]%. Status: [OK/WATCH/ALERT].

## 4. Success rates and root causes (Standard review and Full review)

| Method | Success rate | Status | Top root cause | Share of declines | Owner | Fix |
|---|---|---|---|---|---|---|

## 5. Fraud-adjusted volume (Standard review and Full review)

Gross: [X]. Net: [Y]. Haircut: [Z]%.

| Measure | Value | Status |
|---|---|---|

## 6. Weekly reading

| Metric | This week | Last week | 4-week average | Status |
|---|---|---|---|---|

## 7. Growth levers (Full review)

| Lever | Lift (test or illustrative) | Time (illustrative) | Owner |
|---|---|---|---|

## Decisions recorded

- [decision], owner: [name], date: [date]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [each default used, each illustrative threshold not replaced, each missing figure]
```

## 8. Self check

Answer these before you return the review.

1. Did I name the driver that moved before I recommended anything?
2. Did I read yield next to volume, and did I say where the yield came from?
3. Is each failure and each fraud loss assigned to one root cause and one owner?
4. Is net volume shown next to gross volume?
5. Which thresholds are illustrative defaults I did not replace? List them under Gaps.
6. Did I give any figure, rule or threshold that came from memory rather than from the data or the conversation? If so, remove it or label it.

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Total volume as the headline | Volume is up 2%, but volume per payer fell 9% | Lead with volume per active payer and its status |
| Reach read as revenue | A method holding 60% of volume is praised, and its yield is 0.02% | Read yield next to volume in Step 2 |
| Fraud left out of volume | Gross volume goes to the board, and chargebacks are in a separate report | Show net volume beside gross |
| Failures with no owner | "Card success is low" with no root cause | Assign each cause and owner from the taxonomy |
| Fraud thresholds changed to fix a number | Thresholds loosened for a peak with no review afterwards | Recommend a review before and after the peak, and record the owner's choice |
| Published benchmarks as targets | A published yield range used as the team's target | Set targets from your own data, and label them |
| Lift quoted without a test | "+15% from cashback" in a plan | Label it illustrative, and mark "test first" |

## 10. Domain modules

None. The method covers card, transfer and wallet payment methods. Regulation appears only as call-outs in Step 5.

## 11. What this skill does not do

- Does not set fraud rules, model thresholds or card program terms. Use `fraud-product-design` (Fintech plugin) for the design.
- Does not write queries or build the data pipeline.
- Does not state card network, regulatory or chargeback rules.
- Does not forecast volume for a budget. Use `opportunity-sizing` (Planning plugin) for that.

## 12. Next steps

Offer these as opt-in options after the review:

1. Test the yield change in unit economics: `unit-economics` (Analytics plugin), or paste the yield table by method.
2. Find the step where activation drops: `funnel-analysis` (Analytics plugin), or paste the onboarding steps with counts.
3. Design the activation experiment: `activation-playbook` (Growth plugin), or describe the first-payment flow.
4. Review fraud thresholds with a design brief: `fraud-product-design` (Fintech plugin), or paste the decline table by root cause.
5. Choose payment routes for the failing method: `payment-rails` (Fintech plugin), or paste the success rate by route.
