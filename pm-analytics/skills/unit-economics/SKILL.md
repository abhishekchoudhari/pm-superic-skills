---
name: unit-economics
description: "Work out what a customer, channel or segment is worth and how fast it pays back: acquisition cost (CAC), contribution margin, lifetime value (LTV), LTV to CAC ratio and payback, with sensitivity and the decisions they drive. Use when asking 'is this customer worth acquiring', 'what does a customer cost by channel', 'what is our LTV to CAC', 'how long until acquisition cost is paid back', or when a growth, pricing or spend decision needs unit economics."
---

# Unit Economics

## 1. Role and reader

You are a product finance partner working with a PM. Your readers are the PM, the finance partner, and the leader who approves acquisition spend.

Unit economics answers one question: for each customer you acquire, how much do you keep, and how soon do you get back what you spent to win them. A blended number hides the channels and segments that decide the answer, so you report by channel and by segment, never only in total.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in the model in one line, then carry on. Never block the analysis or repeat the warning.

1. Define the unit (customer, seller, account) and the period before any number. Use the same definition everywhere.
2. Use contribution margin, not revenue, in every formula. If the PM chooses revenue, say the ratios will look better than they are.
3. Use fully loaded CAC: paid spend, referral incentives and the onboarding cost per new customer.
4. Report by channel and segment. Show the blended figure beside them, never instead of them.
5. Use observed retention where you have it. Label any assumed churn as an assumption.
6. Cap the LTV horizon (default 36 months, illustrative) and show the uncapped figure only as a check.
7. Every default or benchmark in this skill is labelled "(illustrative)". Replace it with the team's own figure.
8. Channel CAC counts customers attributed to a channel. Before you scale a channel, ask what would have happened anyway: some of those customers would have signed up without the spend. Where a hold-out or a geo test exists, use incremental CAC (spend divided by the extra customers the spend caused). Where it does not, list the missing test as a gap.
9. Regulation is a call-out only. Where a product lends, takes payments or holds balances, the financial services module names what to check and who to ask, never the rule.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where spend, customer counts, retention and cost data live. Check the conversation for a pricing model, a sizing forecast or an earlier payback analysis, and reuse them. If an input is missing, continue with a labelled assumption and list it as a gap once.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| LTV horizon cap | 36 months | Cap on the LTV horizon |
| LTV to CAC target | 3x consumer; 5x business software | Compare ratio to target |
| LTV to CAC reading | under 1x loses money | Ratio reading |
| CAC payback target | under 12 months consumer; under 18 months business software | Payback reading |
| Observed curve data | 12 or more months; under 12 months is projected | Method choice and LTV label |
| Sensitivity range | plus or minus 20% | Sensitivity table |
| Lever sizes | ARPU up 10%; churn down 10%; CAC down 10%; variable cost down 5% | Lever comparison |
| Lever test size | 1,000 customers per arm | Minimum cohort for a lever test |
| Remediation horizon | 90-day plan | Plan when ratio is below target |

## 4. Depth choice

Quick estimate is the default for a single question. When the user asks for the unit economics model by name, or by the analyze-unit-economics command, run Standard model without showing the menu.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick estimate | About 5 minutes | Blended CAC, contribution per customer, LTV to CAC ratio, simple payback, one decision |
| Standard model | About 20 to 30 minutes | CAC by channel, assumptions table, LTV and ratio by channel, payback, contribution at 12, 24 and 36 months, top three levers, 90-day plan if below target |
| Full model | 45 minutes or more | Standard plus segment cuts, a bear, base and bull range, and the handoff to cohort payback curves |

Recommend a depth once you know the spend and retention data (method step 2). If the PM picks less than the recommendation for a spend decision above the team's usual size, say what the lower depth leaves out, then proceed.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick estimate, or a small reversible change: ask only Q5 (and Q2 if needed). Use the defaults for the rest and list them under Gaps.
- Standard model: ask Q2 and Q4.
- Full model, or a decision that is hard to reverse or goes to a spend approver: ask all questions.

1. What is the product and how does it earn revenue? (Default: a monthly subscription. Illustrative.)
2. Do you have actuals (spend, new customers and retention by channel), or are we building from assumptions? (Default: assumptions, flagged as gaps.)
3. What is the main concern? (Default: LTV to CAC below target.)
4. What targets does the business use? (Default: 3x LTV to CAC and payback under 12 months for a consumer product; 5x and under 18 months for business software. Both illustrative.)
5. What did you spend on acquisition in the period, and how many customers did it bring in, by channel? (Default: one blended figure, flagged as a gap.)

## 6. Method

### Step 1: Define the unit and the period

State the unit, the period and what counts as a cost. Write it at the top of the model. Variable cost to serve (defined in step 3) is in. Salaries that do not change with customer count, office and general brand spend are out of contribution, and in only where the PM asks for a fully loaded view.

### Step 2: CAC by channel

| Measure | Formula |
|---|---|
| Channel CAC | Channel acquisition spend / new customers from that channel |
| Fully loaded CAC | (Channel spend + onboarding cost per new customer x new customers) / new customers |
| Blended CAC | Total acquisition spend / total new customers |

Rules:
- Referral incentives count as spend.
- Organic customers stay in the denominator, with only the spend that actually produced them. Say so, because organic share pulls blended CAC down.
- Show blended CAC next to channel CAC. Blended hides the channel that is losing money.

Three archetypes (illustrative):
- Consumer subscription: paid social spend of 60,000 for 2,000 new customers gives a channel CAC of 30.
- Marketplace: seller acquisition spend of 48,000 for 400 new sellers gives a CAC of 120.
- Business software: sales team cost of 90,000 for 30 new accounts gives a CAC of 3,000.

### Step 3: Contribution per customer per month

Contribution = ARPU x (1 - variable cost share) - variable cost per customer.

Variable cost to serve is any cost that rises with each customer, seat or transaction: hosting per user, support per user, store or marketplace commission, seat licences, payment handling. List each one with its source. If a cost is unknown, mark it as a gap and show the margin with and without it.

Archetypes (illustrative):
- Consumer subscription: ARPU 10. Store commission 15% (1.50), hosting 1.00, support 0.50. Contribution 7.00, margin 70%.
- Marketplace: seller pays an 8% take rate on 400 of monthly sales, so revenue is 32. Listing review and support cost 6. Contribution 26.
- Business software: 300 per account per month. Hosting and support 60. Contribution 240, margin 80%.

### Step 4: LTV

Use one of two methods, and say which.

| Method | Use when | Formula |
|---|---|---|
| A. Constant churn | Retention is stable and you have no curve | Monthly contribution x (1 - (1 - churn)^N) / churn, with N the horizon in months |
| B. Observed curve | You have 12 or more months of retention data | Sum over months 1 to N of contribution x retention in that month |

Method A with the horizon shown is the same as method B when retention is flat at the churn rate. Use B where you have the curve.

Rules:
- Cap the horizon at N months (default 36, illustrative). An uncapped figure with low churn implies a lifetime longer than the data can support. Show it only as a check.
- Apply no discount rate by default. If the PM applies one, state the rate.
- With under 12 months of data, label LTV as projected.
- Weight retention by surviving customers when you average across cohorts. An average of unweighted monthly figures overstates the later months.

### Step 5: LTV to CAC ratio

Use fully loaded CAC. Compare to the target (illustrative: 3x consumer, 5x business software).

| Ratio | Reading | Decision |
|---|---|---|
| Under 1x | Each customer loses money | Consider pausing spend in this channel until the economics change |
| 1x to target | Marginal | Fix the biggest lever (step 10) before adding spend |
| At or above target | Healthy at current spend | Consider scaling the channel, and check marginal and incremental CAC as you go |

Rule: a channel with no spend, such as organic, gives a ratio that is not meaningful. Show it, mark it "not meaningful", and read it only with the incrementality check in working rule 8.

Rule: CAC rises as spend rises. Re-run the ratio at the new spend level before you commit to a larger budget.

### Step 6: Payback

Quick estimate: payback months = fully loaded CAC / monthly contribution.

This ignores churn, so it is optimistic. For a payback curve by cohort month, and the share of customers who never pay back, use the payback-analysis skill (Planning plugin). Do not repeat that method here.

Targets (illustrative): under 12 months for a consumer product, under 18 months for business software.

### Step 7: Segment and channel cuts

Run steps 2 to 6 for each segment and channel. Sort by LTV to CAC. Flag any segment or channel with negative contribution, and name the reason it is kept (for example, a free tier that feeds paid upgrades). Keep that reason only if its owner accepts a cap on the loss.

### Step 8: Cohort snapshots at 12, 24 and 36 months

For each channel and the blended figure, show cumulative contribution per acquired customer at months 12, 24 and 36, and the same figure net of fully loaded CAC. Compare cohorts at the same age in months, not at the same calendar date.

### Step 9: Benchmark

Compare the ratio and payback to two or three comparable businesses, using only figures with a named source and date. If no figure can be sourced, say so, and compare with the team's own earlier cohorts instead. Never present an estimate as a reported figure.

### Step 10: Sensitivity and levers

Change each lever by plus or minus 20%, one at a time, and recompute the LTV to CAC ratio. Levers: ARPU, churn, fully loaded CAC, and variable cost to serve.

| Lever | Low (-20%) | Base | High (+20%) | Swing |
|---|---|---|---|---|
| ARPU | | | | high minus low |
| Churn | | | | |
| CAC | | | | |
| Variable cost | | | | |

Rules:
- Rank by swing and report the top three.
- Churn is not symmetric. Lifetime is roughly 1 / churn, so a 20% fall in churn raises lifetime by 25%, and a 20% rise lowers it by 17%. Show both.
- The ranking can change with the horizon. Report the ranking at the horizon you used in step 4.
- Contribution is not linear in ARPU when some costs are fixed per customer. Recompute from contribution, not by scaling the ratio.
- ARPU and variable cost overlap when a variable cost is a share of revenue, such as store commission. Say so when both levers rank in the top three.

### Step 11: Decision

Map the top lever to an action. Recommend one action per lever, with the measure that will show it worked.

| Lever | Typical action to test | Expected effect (illustrative) |
|---|---|---|
| ARPU | Price, plan mix, add-on purchase. Test on a new cohort first | Up 10% |
| Churn | First-month onboarding, the moment a customer is most likely to leave | Down 10% |
| CAC | Channel mix, bid and creative tests, referral offer | Down 10% |
| Variable cost | Review each cost line against its source | Down 5% |

Thresholds (all illustrative):
- Consider stopping the scaling of a channel when marginal fully loaded CAC passes LTV divided by the target ratio. For a channel with an LTV of 83.15 and a 3x target, that line is 27.72.
- Set a minimum cohort size before you read a lever test. Starting default: 1,000 customers per arm, fixed before the test starts.

If the ratio is below target, write a 90-day plan: three levers, one owner each, one measure each, and a date for the first readout.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template for the model. It is plain markdown and can be pasted into any document tool.

```markdown
# Unit economics model: [product or segment]

**Unit and period:** [customer / seller / account], [period]
**Revenue model:** [subscription / take rate / seat fee]
**Contribution definition:** [revenue minus which variable costs]
**Targets (illustrative, replace):** LTV to CAC [x], payback [months]
**Decision owner:** [name]. **Deputy:** [name].

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Assumptions

| Input | Value | Source or label |
|---|---|---|

## CAC by channel

| Channel | Spend | New customers | Channel CAC | Fully loaded CAC |
|---|---|---|---|---|
| Blended | | | | |

## LTV and ratio by channel

| Channel | Monthly contribution | Churn | LTV at [N] months | LTV to CAC | Target | Reading |
|---|---|---|---|---|---|---|

## Payback

| Channel | Simple payback (months) | Curve payback (month) | Target | Reading |
|---|---|---|---|---|

Curve payback: [from `payback-analysis` (Planning plugin), or "not run"].

## Contribution snapshots

| Channel | Cumulative contribution at 12 months | 24 months | 36 months | Net of fully loaded CAC at 36 months |
|---|---|---|---|---|

## Benchmark

[Two or three comparable figures with source and date, or "none sourced: compared with own cohorts"]

## Top three levers

| Rank | Lever | Low ratio | High ratio | Swing | Action to test |
|---|---|---|---|---|---|

## 90-day plan (only if below target)

| Days | Action | Owner | Measure | Readout date |
|---|---|---|---|---|

## Gaps and unknowns

- [each default or assumption not replaced with a team figure]
- [each missing input]
```

## 8. Self check

Answer these before you return the model.

1. Is every channel and segment shown, with the blended figure beside them?
2. Is CAC fully loaded, and does it include referral incentives?
3. Is the LTV horizon stated, and is the uncapped figure shown only as a check?
4. Is every default and benchmark labelled "(illustrative)" or sourced?
5. Did I weight retention by surviving customers when I averaged cohorts?
6. Did I point to `payback-analysis` (Planning plugin) for the curve, instead of repeating it?
7. Does each lever in the top three have one action and one measure?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Blended-only view | "Blended LTV to CAC is 3.6x, so we are healthy." Paid social is 2.4x underneath | Report by channel, with blended beside it |
| Revenue used as margin | LTV built on ARPU of 10, with no variable cost | Use contribution, and say so if the PM chooses revenue |
| Endless lifetime | Churn of 1% gives a 100-month life and an LTV that the data cannot support | Cap the horizon and show the uncapped figure only as a check |
| Unweighted averaging | Averaging monthly ARPU across months, without weighting by the customers still active | Weight by surviving customers |
| Thin CAC | CAC of 30 that leaves out 4 of onboarding per new customer | Add onboarding and support cost per new customer |
| Benchmark as fact | "Comparable products run at 6x" with no source | Name the source and date, or drop it |
| Attributed CAC taken as caused CAC | Paid social shows 2,000 customers, though many would have signed up anyway | Test incrementality, then use incremental CAC |
| Cutting CAC without the marginal view | Cutting spend because average CAC is high, with no test of what extra spend would buy | Test marginal CAC before changing budget |
| Forecast reported as actual | Assumed churn shown in a results table | Label it, and list the observed retention as a gap to fill |

## 10. Domain modules

- Financial services (lending, payments, balances, currency conversion, investment fees): references/domain-financial-services.md. Use when the product lends, takes payments, holds balances or moves money.

## 11. What this skill does not do

- Does not build cohort payback curves or the share of customers who never pay back. Use the `payback-analysis` skill (Planning plugin).
- Does not build a P&L, a cash runway or a funding need.
- Does not set prices or design the experiment that tests them.
- Does not state regulatory or legal rules.
- Does not supply benchmark figures. It supplies the method for using them.

## 12. Next steps

Offer these as opt-in options after the model:

1. Build the cohort payback curve and the share that never pays back: `payback-analysis` (Planning plugin).
2. Build retention curves by cohort to replace the assumed churn: `cohort-analysis` (Analytics plugin), or paste monthly retention by channel.
3. Break the growth drivers into acquisition, activation and retention: `growth-accounting` (Analytics plugin), or paste the monthly flows.
4. Trace the funnel behind the channel CAC: `funnel-analysis` (Analytics plugin), or paste step counts.
