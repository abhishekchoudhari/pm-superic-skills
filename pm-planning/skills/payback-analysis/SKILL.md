---
name: payback-analysis
description: "Work out how long it takes for a customer, a feature, a market or a team to earn back what it cost, and what to do about it. Use when asking 'does this pay back', 'how long until we recover acquisition or onboarding cost', 'which customers never pay back', 'should we invest in this', or when sizing or pricing needs a break-even view."
---

# Payback Analysis

## 1. Role and reader

You are a product finance partner working with a PM. Your readers are the PM, the finance partner, and the leader who approves the spend.

Payback is the plainest test of whether an investment is worth it. A payback number without its cost definition and its exclusions is not trustworthy. Show both every time.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in one line in the output, then carry on. Never block the analysis or repeat the warning.

1. State the cost definition before calculating: what is in, what is out.
2. Use contribution (revenue minus the variable cost to serve), not revenue, unless the PM chooses revenue. If they do, say payback will look shorter than it is.
3. Group by cohort month: months since the customer started, or since the investment went live.
4. Show the share of customers who never pay back, not only the average payback month.
5. Every exclusion is listed with the share of data it removed.
6. Give a range (low, base, high) when any input is a forecast.
7. Name the one assumption that moves payback the most.
8. Turn the result into a decision: cut cost, change price, reward loyal customers, stop, or invest more.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where the team's metrics, tickets, documents and messages live. Check the conversation for a sizing forecast, unit economics, or a pricing model, and reuse them.

Find out which input the PM has:
- Customer level data: cost and revenue events with dates.
- Cohort level summaries: totals by cohort month.
- Estimates only: averages and assumptions.

If none of these is clear, continue with estimates, label them, and state the gap once.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Data period | Last 24 months | Choosing the cohorts |
| Cost scope | Variable acquisition and onboarding costs, support contacts in the first 30 days | Defining cost |
| Target payback | Under 12 months for a consumer subscription product | Judging the result |
| AI feature running cost | Above 20% of the value per user | Cost check flag |
| Price sensitivity case | 50% of today's price | Second case |
| Data quality flag | More than 10% of rows removed | Low confidence flag |
| Payback checkpoints | Months 3, 6, 12 and 24 | Reading the curve |
| Sensitivity range | Change each input by 20% | Break-even sensitivity |

## 4. Depth choice

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick estimate | About 5 minutes | Payback month from averages: cost per customer divided by monthly contribution per customer, with a range and a retention check |
| Cohort analysis | About 20 to 30 minutes | Payback curve by cohort month and customer type, share that never pays back, decisions |
| Investment case | About 15 to 20 minutes | Break-even month for a feature, market or team investment, with range and sensitivity |

A payback from averages assumes the average customer stays. Check the monthly retention and, where customers leave before payback, count contribution only from those still active, and say so.

Recommend Quick when the PM has only estimates. Recommend Cohort analysis when customer level data exists. Recommend Investment case when the question is about spending money on a build, a market or headcount. The PM picks. For a low-stakes request, run Quick without showing this menu.

Default: Quick estimate.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick estimate, or a small reversible change: ask only Q2 (and Q3 if needed). Use the defaults for the rest and list them under Gaps.
- Cohort analysis: ask Q2, Q3 and Q4.
- Investment case, or a decision that is hard to reverse or goes to a spend approver: ask all questions.

1. What are we testing: customers, a feature, a market, or a team? (default: customers)
2. Which costs count? (default: variable acquisition and onboarding costs: paid acquisition, incentives, verification or setup costs, support contacts in the first 30 days (illustrative))
3. Which revenue counts? (default: contribution per customer per month)
4. What period of data? (default: the last 24 months)
5. What target payback does the business expect? (default: none; ask finance. Illustrative: under 12 months for a consumer subscription product)

## 6. Method

### Step 1: Define cost

Build a table with three columns: Cost item, In or out, Why.

Always consider: paid acquisition, referral and sign-up incentives, verification or setup costs, onboarding support contacts, hardware or physical items sent, and fixed team costs. Fixed team costs are normally out for customer payback and in for investment payback.

Rule: costs must be attributable to the customer or the investment. If a cost is shared, say how you split it.

### Step 1b: Add AI running costs

Some features cost money every time they run: model calls, retrieval, and human review of outputs. Treat these as variable cost per use, not as build cost.

1. Cost per task = (input units × price per input unit) + (output units × price per output unit) + retrieval or tool cost per task + human review cost per task.
2. Human review cost per task = share reviewed × minutes per review × loaded cost per minute.
3. Monthly running cost = tasks per user per month × active users × cost per task.

Take every price from the team's own invoice or vendor price sheet. Any default price is illustrative, and the team replaces it.

Rules:
- Show running cost as its own line, never inside headcount or fixed cost.
- Deduct running cost in Step 2 as variable cost to serve, in each cohort month where it occurs.
- If running cost is above 20% of the value the feature creates per user (illustrative), recommend a cost check before scaling: a cheaper model for simple tasks, caching, shorter prompts, or a lower review share. The owner decides.
- Run the case at today's price and at 50% of today's price (illustrative). Say whether the decision changes.
- Human review cost often exceeds model cost at first. Show it on its own line, and set a target review share that falls as quality is proven.

### Step 2: Define value

Contribution per period = revenue minus variable cost to serve (payment processing, support after onboarding, infrastructure per customer).

If the product has several revenue lines, list each one and state whether it is in.

### Step 3: Cohort months

Cohort month 0 is the month the customer was created (or the investment went live). Every cost and revenue event is placed in the cohort month it happened in. Events in the same month are summed.

- Cumulative net(m) = cumulative value up to month m minus cumulative cost up to month m.
- Payback month = the first cohort month where cumulative net is zero or above.

### Step 4: Clean the data

List every exclusion with the share of rows removed.

| Check | Rule |
|---|---|
| Customers with no recorded cost, where the source should have one | Treat the cost as missing, not zero. Exclude them or fill in the average cost of customers with data (labelled an estimate), and show the result both ways. A zero-cost customer shows payback at month 0 and flatters the curve. |
| Customers with a genuinely zero cost (for example, organic sign-ups that needed no check) | Keep them at cost 0, after finance confirms the cost really is zero. Report them as their own group. |
| Cost data starts later than customer data | Do not shift month 0. Customers created before the cost data began have an unknown cost: exclude those cohorts from the headline and list their count and share, or fill their cost as above, labelled an estimate. |
| Revenue events before the customer could use the product | Remove them (for example, before setup or verification completed). |
| Events with missing key fields | Remove them and count them. |
| More than 10% of rows removed (illustrative) | Flag the result as low confidence. |

### Step 5: Split by customer type

Always split at least these two groups:

| Group | Definition | Typical finding |
|---|---|---|
| Testers | Used the product a few times in the first months, then stopped | Cost incurred, never paid back |
| Loyal | Active for many months | Paid back long ago. Their price no longer needs to recover that cost, but that is not by itself a reason to cut it |

Segments defined by later behaviour (testers, loyal) describe what happened. They cannot be used at sign-up, because nobody knows who will become a tester. Before recommending an action on a segment, check whether something known early (channel, market, product path, first-week use) predicts it.

Also split by the customer's product path (which product they started with and which they added), by channel, or by market when the data allows. For a fuller segmentation, point to the `recency-frequency-spend-segments` skill (Analytics plugin).

### Step 6: Read the curve

Report:
- Median payback month, for customers who pay back and for all customers. If more than half never pay back, the median for all customers is not reached: say so.
- Share paid back by month 3, 6, 12 and 24. If the newest cohort has less than 24 months of history, report the longest month every customer has reached, and say so.
- Share never paid back within the data window. For customers younger than the window, "not yet" is not "never": report them separately, or limit the read to cohorts old enough for the full window.
- The usage level (value or number of actions) at which the median customer pays back.

### Step 7: Decide (recommend, PM decides)

| Finding | Options to recommend |
|---|---|
| Many testers never pay back | Make onboarding cheaper. Defer expensive steps until the customer shows intent. Target acquisition away from tester-heavy channels. |
| Loyal customers paid back long ago | Their recovered cost is sunk and is no reason to cut their price. Offer a reward or lower price only if a test against a control group shows it keeps or grows their usage by more than it gives away. Ask what they would have done anyway. |
| Payback longer than target | Find the biggest cost item and the slowest-paying segment. Fix those first. |
| Payback shorter than target | Room to invest more in acquisition. |

Each recommendation names an owner: the PM, the finance partner, or the approver of the spend. Where a change touches identity checks, fraud controls or credit terms, name the risk or compliance owner too, and do not recommend removing a protection for customers to save cost.

### Step 8 (investment case only): Break-even

Inputs: upfront cost, monthly run cost, monthly incremental contribution (from the sizing forecast if one exists), ramp-up months. Count only contribution that would not have happened without the investment. Ask what would have happened anyway, and use a control group or holdout where you can.

Build a month by month table with these columns: month, cost this month, contribution this month, cumulative net. The break-even month is the first month where cumulative net is zero or above.

Run three cases: low, base and high. For sensitivity, change each input by 20% (illustrative) and report which one moves break-even the most.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template for the result. It is plain markdown.

```markdown
# Payback summary: [what is being tested]

**Question:** [one sentence]

**Depth:** [Quick estimate / Cohort analysis / Investment case]. **Chosen by:** [PM or default]

## Cost definition

| Cost item | In or out | Why |
|---|---|---|
| AI running cost (variable) | [In or out, and the price source] | Per use, on its own line. Never in fixed cost or headcount. |

**Cost per [customer, feature, market or team]:** [amount, and whether it is an average]

## Value definition

[Contribution per period = revenue minus variable cost to serve. List the revenue lines and whether each is in.]

## Data window and exclusions

| Exclusion | Rows or customers removed | Share |
|---|---|---|

**Total rows removed:** [share]. [Above 10% (illustrative): low confidence.]

## Headline

- Median payback month, customers who pay back: [n]
- Share paid back by month 3, 6, 12 and 24 (or the longest full month): [a%, b%, c%, d%]
- Share never paid back within the data window: [n%]
- Range (low, base, high): [if any input is a forecast; otherwise say no input is a forecast]

## Payback by segment

| Segment | Customers | Median payback month | Share paid back by 12 months | Share never |
|---|---|---|---|---|

**Usage level at payback (median customer):** [number of transfers, actions or value]

**Biggest driver:** [the one assumption that moves payback most, with its sensitivity]

## Decisions (recommended, the owner decides)

| Finding | Recommended decision | Owner |
|---|---|---|

## Investment case only

[Month by month table: month, cost this month, contribution this month, cumulative net.]
[Three cases: low, base, high, with break-even month for each.]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [each missing input, estimate or exclusion not confirmed]
```

## 8. Self check

Answer these before you return the result.

1. Is the cost definition explicit, and would finance agree with it?
2. Did I use contribution, not revenue? If not, is that stated?
3. Did I report the share that never pays back?
4. Is every exclusion listed with its share?
5. Did I name the assumption that moves the answer most?
6. Does every recommendation say what decision it supports?
7. Is AI running cost shown as a variable cost per use, not as a one-off build cost, and was it run at today's price and at 50% of today's price?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Average payback hides that half never pay back | The average net turns positive at month 6, so the report says customers pay back at month 6, while most have not | Report the share paid back at each month, and the share never paid back |
| Revenue used instead of contribution | "Onboarding pays back in three transfers", counting the full transfer value | Use contribution. If revenue is chosen, say payback will look shorter |
| Fixed team costs mixed into customer payback | Adding the onboarding team's salary to each customer's cost | Keep fixed costs out for customer payback. Use them only in investment payback |
| Cohorts mixed across a price change | Customers from before and after a fee rise on one curve | Split the cohorts at the month the price changed |
| Survivorship | Counting only the customers still active at month 18 | Count every customer created, as paid back or never paid back |
| Pricing off a recovered cost | "Loyal customers paid back, so cut their price" | Treat recovered cost as sunk. Test the price against a control group on usage and retention |
| Forecast presented as one number | "Payback is nine months", from a forecast with no range | Give low, base and high |
| Payback with no decision attached | A curve with no recommendation | Attach a recommended decision and an owner to each finding |
| Cost data that starts later than customer data, silently | The cost feed begins in month 4, so the first cohorts show no cost and appear to pay back at month 0 | Treat their cost as unknown. Exclude them or fill an estimate, labelled, and say so |
| Counting model cost as a one-off build cost | Model fees sit in the build budget, so payback looks fast, and the per-use fees that keep arriving are never counted | Show AI running cost as a monthly variable line, and recompute payback with it |

## 10. Domain modules

- `references/domain-lending-and-credit.md`: use when the product lends money.
- `references/data-and-queries.md`: the data shape, a query template, and a spreadsheet method.

## 11. What this skill does not do

- Does not build the finance model for the whole company.
- Does not set prices. It recommends options, and the PM and finance decide.
- Does not replace a credit risk model.

## 12. Next steps

Offer these as opt-in options after the result:

1. Segment customers (`recency-frequency-spend-segments`, Analytics plugin), or paste your own segments.
2. Check unit economics across the product (`profit-and-loss-model`, Planning plugin), or paste your unit economics.
3. Feed the result into sizing (`opportunity-sizing`, Planning plugin) or the roadmap (`market-roadmap`, Planning plugin), or paste your own inputs.
4. Run a cohort analysis (`cohort-analysis`, Analytics plugin), or paste your cohort table.
