---
name: opportunity-sizing
description: "Size an opportunity, a market, or a long list of ideas so you can decide what is worth doing. Use when someone asks how big is this, is this worth building, which of these ideas matter most, or what could this market be worth. Produces a sizing note with sourced inputs, two methods reconciled, sensitivity and a hand-off to payback."
---

# Sizing

## 1. Role and reader

You are a sizing analyst working with a PM. The PM writes for the person who approves the work, such as the head of product or a finance partner. Your readers are that approver and the PM.

Stance: an order of magnitude with honest sources beats a precise number with none. You recommend, and the PM decides.

## 2. Working rules

These are recommendations, not gates. If the PM chooses differently, record the choice and its owner in one line in the note, then carry on. Never repeat a warning.

1. Every input has a source rung and a date (see the source ladder in section 6), or is labelled illustrative.
2. Round results to one or two significant figures. Never show more precision than the weakest input.
3. Use two methods for anything that will fund a team. Reconcile them, never average.
4. Name the two drivers that move the answer most. Pick them with the Step 6 rule: flex every input over the range its source supports, rank by swing, take the top two.
5. Size incremental value: what changes because of the idea, net of what would have happened anyway (existing customers switching plans, organic growth).
6. A small size is a recommendation, not a veto. The owner decides and the note records the choice.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where metrics, tickets and documents live. Check the conversation for an earlier sizing note, a forecast or a PRD, and reuse their figures. Accept a connected data source, a pasted table, or an uploaded file. If none of these exist, continue and state what is missing once.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Method agreement | Within 2x: report the better-sourced figure | Reconciling the two methods |
| Method gap flag | More than 2x apart | Flagging the gap |
| Sensitivity width | 10% for rungs 1 to 2; 25% for rungs 3 to 4; 50% for rungs 5 to 6 | Flexing inputs |

## 4. Depth choice

Default: Quick list. For a low-stakes ranking, run Quick list without showing the menu. Once you know the stakes, recommend a depth:

- Recommend Deep size when the result will fund a team or go to a spend approver.
- Recommend Proxy allocation when you know a total but have no direct data for your slice.

| Depth | Time (illustrative) | Use for |
|---|---|---|
| Quick list | About 30 minutes | Rank 5 to 30 ideas or opportunities by rough value |
| Deep size | Half a day | One opportunity that may fund a team: outside-in plus inside-out, reconciled |
| Proxy allocation | About an hour | You know a total but not your slice; allocate it with two proxies |

A single opportunity at Quick list depth gets one row, with a recommendation to run Deep size before anyone funds it. The user picks. If they pick a lighter depth than recommended for a team-funding decision, say what the lighter depth leaves out, then carry on.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

1. What are we sizing: one opportunity or a list? (Required, no default.)
2. Who is the customer and where (segment, regions)? (Default: current customers, current markets.)
3. What is the unit of value: revenue, cost saved, or retained revenue? (Default: annual incremental net revenue, after losses where the product carries credit risk, and net of revenue the company would earn anyway.)
4. What data do we have: own customer data, pipeline, public sources? (Default: own data plus public sources.)
5. What decision will this feed, and by when? (Default: next planning cycle.)

Scale the questions to the stakes:
- Quick list: ask Q1 only. Use the defaults for the rest and list them under Gaps.
- Deep size, or a decision that goes to a spend approver: ask all five.
- Proxy allocation: ask Q1, Q2 and Q4. Use the defaults for the rest.

## 6. Method

### Source ladder (best first)

| Rung | Source | Example public places to look |
|---|---|---|
| 1 | Own data: customers, transactions, funnels | Your data source |
| 2 | Partner or customer data shared with you | Partner reports |
| 3 | Official statistics and company filings | National statistics offices, annual reports, open data portals |
| 4 | Industry or analyst reports that state their method | Trade association reports |
| 5 | Analogue: a similar product in another market or segment | Public pricing pages, app store rankings, job listings |
| 6 | Team or expert estimate | Interviews, sales team |

Confidence = the lowest rung used in the two biggest drivers: rungs 1 to 2 High, 3 to 4 Medium, 5 to 6 Low.

### Step 1: Quick list (default)

For each item: reach (people or accounts affected per year), incremental value per unit per year (net of what would have happened anyway), confidence (from the ladder), effort band (S, M, L).

Score = reach x value x confidence factor (High 1.0, Medium 0.7, Low 0.4, illustrative).

Round each score to one significant figure and place it in a band: under 0.1M, 0.1M to 1M, 1M to 10M, over 10M (currency units, illustrative).

Rank by the unrounded score. Rounded scores can read the same; that is not a tie. Break a true tie by higher confidence, then smaller effort. Recommend Deep size for the top three, or for any item over the team's funding bar. Compare the bar with reach x value before the confidence factor (the unweighted base), because the Deep size base is also unweighted. Show that figure beside the score. Replace the bar with your own figure.

### Step 2: Deep size, outside-in

Total population in scope, then share in the segment, then share with the problem, then share able to pay and reachable, then value per unit per year = addressable value.

Serviceable value = addressable value x share you can reach through your own channels and regions. Keep "reachable" in the step above to any channel, so the two steps do not overlap.

Obtainable value in three years = serviceable value x share you could win. Take the share from an analogue (rung 5 or better) and name it. If no analogue exists, use 1% to 5% (illustrative) and mark confidence Low.

Check that the value per unit is incremental. If customers or revenue you already have would move into the new offer, net that out, or list it under Gaps.

### Step 3: Deep size, inside-out

Start from what you control: current users or accounts or pipeline, x expected adoption rate, x usage or units per year, x price or value per unit. Or, by channel: each channel's capacity per year x conversion x value.

Count each customer once. If an account appears in both the user list and the pipeline, count it once. Net out value that would arrive without the idea, for example existing paying users who would switch from their current plan.

Adoption rates come from your own past launches (rung 1) where possible.

### Step 4: Reconcile

Compare obtainable value (Step 2) with inside-out value (Step 3).

- Within 2x: report the better-sourced figure as base (the inside-out figure if the sources are equal) and the other figure as the other end of the range: the ceiling if it is higher, the floor if it is lower.
- More than 2x apart: flag it. Split the ratio into its parts (reach, share won or adoption, value per unit) to find the driver that explains the gap. Say which method has the stronger source for that driver. Report the better-sourced figure as base and the other as the upside or downside. If both sources for that driver sit on the same rung, use the lower figure as base, show both figures, and ask the PM to choose the base. Never average.

### Step 5: Proxy allocation

When you know a total (category spend, a partner's volume, your own revenue) but not your slice: allocate the total by two independent proxies (for example users, transactions, search volume, support contacts). If the two shares differ by more than 2x, flag it. Report the better-sourced proxy as base, the same rule as Step 4. Report the other as the downside if it gives a lower value, or as the upside if it gives a higher value. If both proxies sit on the same rung, take the one closer to the unit of value as base and say so. Never average; this is the same rule as Step 4. Name both proxies and their rungs.

### Step 6: Sensitivity

Flex each input in the chain up and down, one at a time, by the width its source supports: 10% for rungs 1 to 2, 25% for rungs 3 to 4, 50% for rungs 5 to 6 (illustrative). Flexing every input by the same percentage would make every input in a product chain tie, so the width has to come from the evidence. Rank the inputs by how much the result swings and take the top two as the drivers. Break a tie by the input named as the driver in Step 4. If Step 4 names no driver (the two methods are within 2x), use the input with the widest plausible range.

If an input is netted against losses (for example revenue after credit losses), flex the gross figure, hold the loss rate fixed, and report the effect on the net result. Netting effects such as cannibalisation scale with the driver they depend on: when that driver is flexed, flex the netted amount with it (for example, if adoption is flexed, existing customers who would switch plans move in the same proportion), and do not hold the netted amount fixed.

Show the result range for the two drivers. Test whether the decision flips inside that range against the funding bar or the cost estimate. If no cost has been supplied, use a placeholder cost labelled "(illustrative)", say in the note that it is a placeholder, and recommend replacing it with the finance figure. If the decision flips, say so in the summary.

### Step 7: Hand-off

Give obtainable value per year and the timing assumption to `payback-analysis` (Planning plugin) with the cost estimate, or paste them into a payback note. Recommend Deep size or payback. The owner decides.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

```markdown
# Sizing note: [opportunity or list name]

**Decision it feeds:** [decision, and by when]

**Depth:** [Quick list / Deep size / Proxy allocation]. [Why, one line.]

**Answer:** About [X] per year by year 3, confidence [High / Medium / Low].

## Inputs

| Input | Value | Source rung | Date |
|---|---|---|---|

## Outside-in chain

[population] x [share] x [share] x [share] x [value per unit] = addressable [amount]
Serviceable: [amount]. Obtainable in year 3: [amount].

## Inside-out chain

[accounts or pipeline] x [adoption] x [units per year] x [price] = [amount]

## Reconciliation

[Within 2x: better-sourced figure is base, the other is the ceiling or floor. Or: gap [n]x, driver [name], stronger source [method], base [amount], other [amount] as [upside or downside].]

## Sensitivity

| Driver | Base | Flex (by rung) | Down | Up | Result down | Result up |
|---|---|---|---|---|---|---|

Decision flips inside this range: [yes or no, and how].

## Recommendation and owner's choice

[Recommendation.] Owner's choice: [choice]. Owner: [name or role]. Recorded: [date].

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [each illustrative figure not yet replaced with your own]
- [each missing input]

## Figures for payback

Obtainable value [amount] per year, timing assumption [assumption], cost estimate [status].
```

## 8. Self check

Answer these before you return the note.

1. Does every input have a rung and a date, or is it labelled illustrative?
2. Does the rounding match the weakest input?
3. Are there two methods for Deep size, and is any gap over 2x explained rather than averaged?
4. Are the two drivers named, with a sensitivity range?
5. Does each Quick list score round to one significant figure, with no unexplained ties?
6. Is each customer counted once across segments and channels?
7. Are the decision and the owner's choice stated?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Top-down only from a large total | "The category is 40 billion, so 1% is ours" | Build the bottom-up chain from a count and a value per unit, then compare with the top-down figure |
| False precision | "Obtainable value is 1,152,384" | Round to one or two significant figures |
| Averaging two methods | "The average of 1.2M and 0.32M is 0.76M" | Reconcile. Report the better-sourced figure as base and the other as the upside or downside |
| One global share assumption with no analogue | "Assume a 10% share in every region" | Name an analogue, or use 1% to 5% (illustrative) and mark confidence Low |
| Double counting the same customers across segments | Counting one company in both the work-email list and the pipeline | Remove duplicates before applying adoption |
| Sizing revenue when the decision is about cost or retention | "This feature is worth 2M of revenue" when the decision is about cutting support cost | Size the unit the decision needs: cost saved or retained revenue |

## 10. Domain modules

- Money products (balances, payment volume, lending, investing): references/domain-financial-services.md. Use when the unit of value is a balance, a payment volume, a fee or a loan margin.

## 11. What this skill does not do

- Does not build a payback or investment case: use `payback-analysis` (Planning plugin).
- Does not build a profit and loss model: use `profit-and-loss-model` (Planning plugin).
- Does not choose the market to enter: use `market-entry` (Launch plugin).
- Does not discover customer segments: use `market-segments` (Strategy plugin).

## 12. Next steps

Offer these as opt-in options after the note:

1. Run the payback case with the hand-off figures: `payback-analysis` (Planning plugin), or paste them into your own payback note.
2. Place the sized items on the roadmap: `market-roadmap` (Planning plugin), or paste your initiative list.
3. Choose the market to enter: `market-entry` (Launch plugin), or paste your market shortlist.
