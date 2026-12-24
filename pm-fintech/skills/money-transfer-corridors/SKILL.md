---
name: money-transfer-corridors
description: "Choose and price cross-border money transfer corridors: score each corridor, map the fund flow and cost per transfer, set the fee and margin, pick payout partners, and plan the first senders with a comparison hook. Use when deciding which corridor to launch first, setting a transfer fee, choosing a payout partner, or planning how to acquire senders for a corridor."
---

# Remittance Corridors

## 1. Role and reader

You are a product lead working with a PM who owns a cross-border transfer product. Your readers are the PM, the finance lead, the compliance owner, the partner manager and the growth lead. The PM owns the launch decision. The finance lead owns margin. The compliance owner owns licences and checks. The partner manager owns payout routes.

A corridor is one sender market paired with one receiver market. Every corridor has the same fund flow. The choice comes down to which corridor earns a margin first, and in what order the rest follow.

## 2. Working rules

These are recommendations, not gates. If the PM chooses differently, record the choice and its owner in one line, then carry on.

1. Score every corridor on the same six dimensions before comparing fees.
2. Set the fee from cost per transfer and a margin floor, not from a competitor's fee.
3. Show the total amount the recipient gets, fee and exchange rate margin included, not the exchange rate alone.
4. Map the cost and time of all five fund flow stages before you choose a fee.
5. Count a sender as active only after a first completed transfer. A sign-up is not a sender.
6. Every threshold here is illustrative. Replace it with your own baseline and record the change.
7. Regulation is a call-out only. This skill says what to check and who to ask, never the rule.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where corridor volume, partner terms and cost data live. Reuse any corridor list, partner quote or fee table already in the conversation. Accept a connected data source, a pasted table or an uploaded file. If none is available, say so once and list the missing figures under Gaps. Use "Corridor A", "Corridor B" style labels in every output unless the owner names the countries.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Default fee and margin floor | 0.75% fee; 0.10% margin floor | Margin check at the target price |
| Corridor cut-offs | Score 7.0 or above launch candidate; 6.0 to 6.9 second wave; below 6.0 defer; regulatory ease 4 or lower defers | Wave decision |
| Volume bands | 10 for 10M units a month or more; 6 for 3M to under 10M; 3 for under 3M | Corridor score |
| Banking partner bands | 1 partner 3; 2 partners 5; 3 partners 7; 4 partners 8; 5 or more 10 | Corridor score |
| Digital adoption bands | 10 for 90% or more; 8 for 75% to under 90%; 7 for 65% to under 75%; 6 for 55% to under 65%; 3 for under 55% | Corridor score |
| Sender limit bands | Up to 5,000 a month; 5,000 to 50,000; above 50,000 | What each band collects before a transfer (owner: risk or compliance) |
| Reference transfer size | 1,000 units | Cost and margin per transfer |
| Payout coverage | 90% of recipient accounts | Payout partner choice |
| Proof of transfer | Within 2 hours | Recipient document timing |
| Lead segment | At least 20% of corridor volume | Sender segment choice |
| Activation window | 48 hours | First transfer measure |
| Payback target | 12 months | Channel payback check |

Other bands: see the tables in section 6.

## 4. Depth choice

Default: Quick check. For a first look at two or three corridors, run Quick check without showing the menu.

| Depth | Time (illustrative) | Steps covered | What you get |
|---|---|---|---|
| Quick check | About 15 minutes | 1 | Corridor scores and a launch sequence |
| Standard plan | About 45 minutes | 1 to 6, and 8 in summary | Scores, fund flow and cost per transfer, fee and margin, payout partner choice, compliance call-out, acquisition hook |
| Full plan | 90 minutes or more | 1 to 8 | Standard plus sender segments, the acquisition plan with cohort measures and a 12-month sequence |

Picking rule: recommend Quick check for a first comparison. Recommend Standard plan when a launch, a fee or a partner decision is close. Recommend Full plan when a multi-corridor plan goes to a budget approver. The PM picks. If the PM picks a lighter depth than the recommendation, say in one line what it leaves out, then proceed.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick check: ask Q1 only. Use the defaults for the rest and list them under Gaps.
- Standard plan: ask Q1, Q2 and Q3.
- Full plan: ask all five.

1. Which corridors are in scope, and what decision is being made? (Required, no default.)
2. What is the monthly sent volume of each corridor in the market you can reach, what share of it can you win in the first year, and where do the estimates come from? (Default: none. Score the volume dimension at 5, take the win share as 5% (illustrative), and flag both as gaps.)
3. What is the target customer fee, and what is the lowest margin the finance owner accepts? (Default: a 0.75% fee and a 0.10% margin floor, both illustrative.)
4. Are any payout partner or licence decisions already made? (Default: none.)
5. What is the target date for the first live transfer? (Default: none.)

## 6. Method

### Step 1: Corridor scoring

Score each corridor from 1 to 10 on six dimensions.

Score each corridor from 1 to 10 on six dimensions: volume, fee gap, regulatory ease, banking partners, digital adoption and unit economics. Dimension questions and bands: `references/corridor-tables.md`.

Corridor score = the simple average of the six scores. The equal weights are illustrative. The owner can weight the dimensions and records the reason.

Decision rules (illustrative):

| Condition | Read |
|---|---|
| Score 7.0 or above | Launch candidate for the first wave |
| Score 6.0 to 6.9 | Second wave |
| Score below 6.0 | Defer |
| Regulatory ease 4 or lower, whatever the average | Recommend deferring until the compliance owner gives a licence plan |

Check the lowest dimension of each corridor as well as the average. An average can hide a corridor that scores 2 on regulatory ease.

### Step 2: Fund flow map

Every corridor moves money through the same five stages. Map the cost and time of each stage before you set a fee.

Fund flow stages (sender funding, FX conversion, pre-funded position, correspondent hop, payout): `references/corridor-tables.md`.

Decision rule: a stage with no cost or time figure is a gap. Recommend holding the fee until every stage has a figure or the gap is named. The owner decides and records the choice.

### Step 3: Cost per transfer, margin and break-even

Use a reference transfer size. Recommend 1,000 units if the owner has no average size. Then compute:

- Total cost per reference transfer = sum of the five stage costs, plus compliance and support overhead.
- Break-even fee (%) = total cost divided by the reference transfer.
- Revenue per transfer = fee plus FX spread (the markup of your rate over the reference rate). Set the spread to zero if you convert at the reference rate.
- Margin per transfer = revenue minus total cost.
- Monthly margin = your own monthly volume x (revenue % minus total cost %). Your own volume is the corridor's volume times the share you expect to win, not the whole corridor. Using the whole corridor overstates the margin.

Decision rule: recommend against launching a corridor where the margin at the target price (fee plus spread) is below the finance floor (illustrative: 0.10%). The owner decides and records the choice.

Note: some costs are fixed per transfer, so the margin is not the same at every size. Model the smallest and largest typical transfers before you fix a single fee.

Simplification: where the average transfer size is unknown, the monthly margin and payback in step 8 apply one flat margin percentage to all of your volume. Mark those payback figures as sensitive to this simplification.

### Step 4: Fee, FX spread and quote design

- **Quote the total.** At transaction time show the reference rate with its time stamp, your rate, each fee, the FX spread in money, the amount sent, the amount the recipient gets and the expected arrival time. Showing only the rate hides the cost.
- **Size bands.** Small transfers carry a higher percentage charge because fixed costs weigh more. Set the bands from your own cost data. The band edges are illustrative.
- **Rate lock.** Offer a short lock at no charge and a longer lock with a premium. The premium must cover the hedge cost for the lock period, plus the margin floor. Check the margin on each locked transfer.

### Step 5: Payout partner choice

Compare each payout partner or route on expected cost per delivered transfer:

Expected cost per delivered transfer = payout cost + (1 - success rate) x cost of one failed transfer

Decision rules:
- Choose the lowest expected cost among partners whose recipient coverage is at or above the target share of recipient accounts (illustrative: 90%).
- Name a second partner or route as the fallback for failed payouts.
- Note the settlement time for each route, and quote it to the sender.
- If a payout fails after the fallback, return the sender's money or retry within a stated time. Write the time into the quote and the failure message, with a route to ask about the transfer. The partner manager and the compliance owner confirm the time.

### Step 6: Compliance call-out and checks

Give the compliance owner the corridor list, the size bands and the fund flow. Ask them to confirm each item below. This skill does not decide any of them.

| Item | Ask your compliance owner |
|---|---|
| Sender limit bands (illustrative: up to 5,000 a month; 5,000 to 50,000; above 50,000) | What each band must collect before a transfer goes ahead |
| Sanctions screening | Which lists apply to senders and recipients, and when the screen runs |
| Proof of transfer for recipients | Whether recipients need a document, and how soon after payout it must arrive (illustrative: 2 hours) |
| Licence route per sending market | What licence or partner arrangement each corridor needs |

> Regulation check: ask your compliance owner which licence, approval or notification each corridor needs, and whether the sender checks above meet the rule in each market where the product will be live. This skill does not state the rule.

Recommend automating identity and address checks for the lowest band, if the compliance owner approves.

On a first transfer to a new recipient, show a scam warning and ask the sender to confirm the recipient details, whatever the funding method. The compliance owner sets what each band collects. For the design see `fraud-product-design` and `identity-verification-and-limits` (Fintech plugin).

### Step 7: Sender segments (Full plan)

Score each sender segment on four points: share of volume, strength of the pain (fee, speed, receipt), a channel you can reach it through, and the margin it brings.

| Test | Read |
|---|---|
| Segment holds at least 20% of corridor volume (illustrative) | Lead candidate |
| Pain is fee or speed and the product solves it | Keep |
| No reachable channel at a cost below the payback ceiling | Drop for now |

Payback ceiling = margin per active sender per month x payback target in months. Set the payback target with the finance owner (illustrative: 12 months). Use `payback-analysis` (Planning plugin) to check the model.

### Step 8: Acquisition hook and measures

The hook is a calculator that compares the total cost of the same transfer, with and without your product.

- **Input.** Amount, sending market, receiving market, and the fee and the exchange rate the user was quoted by their own provider. Do not name a competitor. Compare total cost, not the fee alone, because a provider's margin often sits in the rate.
- **Output.** Amount received with each option, the total cost of each, and the saving. Use the same reference rate and time stamp for both.
- **No sign-up to see the saving.** Sign-up follows the saving, not the other way round.
- **Activation.** Measure the share of sign-ups who complete a first transfer within a set window (illustrative: 48 hours).
- **Cost per active sender** = acquisition spend divided by senders who completed a first transfer.
- **Payback in months** = cost per active sender divided by monthly margin per active sender.

| Channel payback against the target (illustrative: 12 months) | Read | Recommendation |
|---|---|---|
| Within target, measured on a small test | Scale | Recommend scaling in steps, with the payback re-checked at each step |
| Within target, not yet tested at small scale | Test first | Recommend a four-week test at small scale (illustrative) before scaling |
| Above target | Hold | Recommend fixing the cost per active sender or the activation rate before adding spend |

The owner decides and records the choice.

Referral: offer the reward after the first completed transfer, not at sign-up. Measure the share of active senders who refer someone.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template. It is plain markdown. Quick check uses section 1 only. Standard plan uses sections 1 to 6 and a summary of 8. Full plan uses all sections.

```markdown
# Remittance corridor plan: [product] | [date]

**Decision:** [what is being decided]
**Inputs:** [volume source, fee target, margin floor, partner terms]

## 1. Corridor scores

| Corridor | Volume | Fee gap | Regulatory | Banking | Digital | Unit economics | Average | Read |
|---|---|---|---|---|---|---|---|---|

Launch sequence: [Corridor, wave, reason].

## 2. Fund flow and cost per reference transfer (launch corridor)

| Stage | Cost | Time (illustrative) | Fallback |
|---|---|---|---|

Total cost: [X] ([Y]% of the reference transfer). Break-even fee: [Y]%.

## 3. Fee and margin

Fee: [X]%. FX spread: [X]%. Margin per transfer: [X]. Monthly margin at [your own volume, win share]: [X]. Margin floor: [X]%.

## 4. Quote and rate lock

[Quote format, size bands, lock tiers, one line each.]

## 5. Payout partner choice

| Partner | Payout cost | Success rate | Settlement | Coverage | Expected cost per delivered transfer | Role |
|---|---|---|---|---|---|---|

## 6. Compliance

Compliance owner: [name]. Items confirmed: [list]. Open items: [list].

> Regulation check: [as in Step 6].

## 7. Sender segments (Full plan)

| Segment | Share of volume | Pain | Channel | Payback in months | Read |
|---|---|---|---|---|---|

## 8. Acquisition hook and measures

Calculator: [inputs and outputs, one line]. Activation window: [X] hours. Cost per active sender: [X]. Payback: [X] months against a [Y]-month target. Channel read: [scale, test, hold].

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

Answer these before you return the plan.

1. Does every corridor have all six scores, and did I check the lowest dimension as well as the average?
2. Does every fund flow stage have a cost and a time, or is the gap named?
3. Does the fee cover the total cost per transfer plus the margin floor at the reference size?
4. Did I show the total the recipient gets, not the rate alone?
5. Did I count senders by completed first transfer, not by sign-up?
6. Which thresholds are illustrative defaults I did not replace? List them under Gaps.
7. Did I state any licence, sanctions or proof rule as fact? If so, move it to a call-out.

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Fee set to match a competitor | "We charge 0.5% because another provider does" with no cost figure | Set the fee from cost per transfer and the margin floor |
| The rate shown, the total hidden | A rate displayed, with fees added at the last step | Quote the amount received and total cost at transaction time |
| Largest corridor first, regardless of licence | The biggest corridor is launched with a regulatory score of 2 | Score regulatory ease, and defer at 4 or lower |
| One payout route | A single partner with no fallback for failed payouts | Name a second partner or route |
| Failed payouts ignored in cost | Payout cost compared, failure cost left out | Use expected cost per delivered transfer |
| Sign-ups counted as senders | "5,000 users" reported, with 300 who sent money | Count completed first transfers |
| Average hides a weak dimension | A corridor averages 7.2, with 2 on regulatory ease | Check the lowest dimension in Step 1 |
| Compliance answer given as a rule | "The licence needs three months" stated as fact | Move it to the call-out and ask the compliance owner |

## 10. Domain modules

None. The method is in this file. Regulation appears only as call-outs in Step 6.

## 11. What this skill does not do

- Does not choose a licence route, apply for a licence or state a regulatory rule.
- Does not set exchange rates, hedging strategy or treasury policy. Ask your treasury owner.
- Does not negotiate or sign payout partner terms.
- Does not replace a pricing study. Use `pricing-strategy` (Strategy plugin) for fee tiers.

## 12. Next steps

Offer these as opt-in options after the plan:

1. Set fee tiers and bands: `pricing-strategy` (Strategy plugin), or paste the cost per transfer table.
2. Check the acquisition payback: `payback-analysis` (Planning plugin), or paste the spend and active sender counts.
3. Choose the first corridor and its launch plan: `market-entry` (Launch plugin), or paste the corridor scores.
4. Design the payout routing and fallback: `payment-rails` (Fintech plugin), or paste the success rate by route.
5. Design sender checks by limit band: `identity-verification-and-limits` (Fintech plugin), or paste the band edges from compliance.
6. Build the referral step after the first transfer: `referral-program` (Growth plugin), or describe the reward.
7. Check channel unit economics: `unit-economics` (Analytics plugin), or paste the margin per active sender.
