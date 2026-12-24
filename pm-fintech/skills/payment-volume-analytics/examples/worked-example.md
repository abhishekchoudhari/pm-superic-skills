# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. Every threshold is illustrative. Replace it with the team's own baseline.

Archetype: a prepaid card and transfer wallet with 800,000 monthly active users. Amounts are in units of the customer's currency. Payment volume fell in October. The PM asks why, and whether the card numbers are sound.

## 1. The prompt

> Payment volume fell in October against September. Why, and are the card numbers fine?

## 2. Depth offered and chosen

The agent asks the questions in section 5, then recommends a depth. The question concerns a failure rise and a fraud check, so the agent recommends the Standard review. The menu is:

- Quick check, about 10 minutes: decomposition, mix and yield, the weekly reading.
- Standard review, about 30 minutes: Quick check plus failure root causes and fraud-adjusted volume.
- Full review, 60 minutes or more: Standard plus category concentration and ranked growth levers.

The PM chooses **Standard review**.

## 3. The questions

Standard review asks Q1 to Q3. Q4 and Q5 are not asked at this depth, so the defaults are used.

| # | Question | PM's answer |
|---|---|---|
| 1 | Which product, which period and which payment methods are in scope? | wallet, October against September, all methods. |
| 2 | Are the figures gross, or net of reversals? | Gross. |
| 3 | Which attempt, success, fraud and chargeback figures are available? | October attempts, outcomes and fraud figures by method. September failure figures are not available. |
| 4 | What revenue does each payment method earn? (not asked at this depth; default used) | Default used: the yields in the finance table already in the conversation. |
| 5 | Is a known peak, fee change or limit change planned in the next eight weeks? (not asked at this depth; default used) | Default used: none known. |

## 4. The method applied

### Step 1: Volume decomposition

| Period | Active payers | Transactions per payer | Average value | Gross volume |
|---|---|---|---|---|
| September | 600,000 | 14 | 27.00 | 226.8M units (600,000 x 14 x 27.00) |
| October | 520,000 | 14 | 30.00 | 218.4M units (520,000 x 14 x 30.00) |

Change in gross volume: 218.4 / 226.8 = 0.963, so **-3.7%**.

| Driver | Change | Owner |
|---|---|---|
| Active payers | 520,000 / 600,000 = -13.3% | Activation team |
| Transactions per payer | 14 / 14 = 0% | Engagement team |
| Average value | 30.00 / 27.00 = +11.1% | Product and pricing |

Check: 0.867 x 1.000 x 1.111 = 0.963, which matches the -3.7% change.

Driver that moved most: active payers. The first recommendation goes to the activation team: find which of the 80,000 payers stopped paying, by cohort and by when they stopped. Average value rose, which offset part of the fall. The two drivers moved in opposite directions, so the Step 1 rule calls for a split by method before the decision. September volume by method was not provided, so the split was not run and is recorded under Gaps. The activation recommendation stands as a first look, not as a settled cause.

Volume per active payer rose from 378 (14 x 27.00) to 420 (14 x 30.00), up 11.1%. Total volume fell less than the number of payers because each remaining payer spent more.

### Step 2: Mix and yield

| Method | Volume | Volume share | Yield (illustrative) | Revenue | Revenue share |
|---|---|---|---|---|---|
| Card | 87.36M | 40% | 1.00% | 873,600 | 88.4% |
| Instant transfer | 98.28M | 45% | 0.05% | 49,140 | 5.0% |
| Wallet top-up | 32.76M | 15% | 0.20% | 65,520 | 6.6% |
| Total | 218.4M | 100% | | 988,260 | 100.0% |

Blended yield: 988,260 / 218,400,000 = 0.45%.

Checks against the Step 2 rules:
- Methods with yield below 0.1% hold 45% of volume. The trigger is above 60%, so no read.
- Card-type volume share is 40%. The threshold is 35%, so the status is OK.
- Card earns 88.4% of revenue, above the 80% trigger for one method. The read is that revenue is concentrated in card. Recommendation: a check on card pricing and card failure rate, which Step 4 covers.

### Step 4: Success rates and root causes

Scope of the card attempt counts in this step: online card only. The card figures were provided for online card, not for all card volume.

| Method | Attempts | Successes | Success rate | Target / alert (illustrative) | Status |
|---|---|---|---|---|---|
| Card, online | 900,000 | 864,000 | 96.0% | 96.5% / 95.0% | WATCH |
| Instant transfer | 1,400,000 | 1,386,000 | 99.0% | 99.0% / 98.0% | OK |

Card declines: 900,000 - 864,000 = 36,000.

| Root cause | Share of card declines | Declines | Owner | Fix |
|---|---|---|---|---|
| Insufficient funds | 30% | 10,800 | Product (pre-check) and the user | Balance check before submit |
| Bank or network timeout | 20% | 7,200 | Banking partner | Retry rules |
| Fraud rule wrongly declines a legitimate payment | 15% | 5,400 | Risk | Threshold review |
| User entry error | 15% | 5,400 | Design | Pre-filled fields |
| Feature not enabled | 10% | 3,600 | Product | Enable at issue |
| Other or unclassified | 10% | 3,600 | Gap | Classify |

Check: 10,800 + 7,200 + 5,400 + 5,400 + 3,600 + 3,600 = 36,000.

Fix first: insufficient funds, the largest cause. Its owner is product, so the recommendation is a balance pre-check, not an engineering ticket. The user still owns the balance itself.

Legitimate payments declined by fraud rules: 5,400 / 900,000 = 0.60% of card attempts. Target 0.5%, alert 1.0%, so the status is WATCH. Recommendation: the risk lead reviews the thresholds before any change. The risk lead decides and records the choice.

### Step 5: Fraud-adjusted volume

| Item | Value |
|---|---|
| Gross volume | 218,400,000 |
| Fraud losses | 120,000 |
| Chargebacks (value lost after resolution: 540 chargebacks, average 111.11, total 60,000) | 60,000 |
| Net volume | 218,220,000 |
| Haircut | 180,000 / 218,400,000 = 0.08% |

Net volume is 218,400,000 - 120,000 - 60,000 = 218,220,000. The fraud and chargeback lists were checked for overlap and share no payment (assumed in this example). Dispute handling cost of 20,000 is reported beside net volume and comes out of margin, not volume.

| Measure | Value | Target / alert (illustrative) | Status |
|---|---|---|---|
| Fraud losses, % of gross volume | 120,000 / 218,400,000 = 0.055% | 0.06% / 0.08% | OK |
| Chargebacks, % of successful online card transactions (base labelled: the only successful-card count available is online, 864,000) | 540 / 864,000 = 0.0625% | 0.05% / 0.08% | WATCH |
| Dispute resolution time | Not provided | 7 days / 14 days | Gap |

The chargeback rate is in WATCH, so the card team runs a weekly review. October is the latest month, so its chargebacks are provisional: more will arrive until the dispute window closes, so 0.0625% is a floor and the final ratio will be higher. The card program owner confirms which ratio starts card-network monitoring under the card agreement. This skill does not state the figure.

### Step 6: Weekly reading

Step 6 is part of the Standard review, but the weekly figures were not in the conversation, so it is run as a gap. Week-on-week change cannot be computed. The monthly comparison in Step 1 stands in: volume per active payer rose 11.1% while total volume fell 3.7%. The weekly bands in Step 6 are illustrative and are not applied here.

## 5. The filled review

```markdown
# Payment volume review: wallet | October against September

**Question:** Why did payment volume fall in October, and are the card numbers fine?
**Figures:** Gross, October and September, from the finance and payment tables in the conversation.

## 1. Volume decomposition

| Driver | September | October | Change | Owner |
|---|---|---|---|---|
| Active payers | 600,000 | 520,000 | -13.3% | Activation team |
| Transactions per active payer | 14 | 14 | 0% | Engagement team |
| Average value | 27.00 | 30.00 | +11.1% | Product and pricing |

Gross volume: 226.8M to 218.4M, -3.7%. Driver that moved most: active payers.

## 2. Mix and yield

| Method | Volume share | Yield | Revenue share | Read |
|---|---|---|---|---|
| Card | 40% | 1.00% | 88.4% | OK on share. Revenue concentrated here. |
| Instant transfer | 45% | 0.05% | 5.0% | Below the 60% low-yield trigger |
| Wallet top-up | 15% | 0.20% | 6.6% | No read |

Blended yield: 0.45%. Source of yield: finance table in the conversation.

## 4. Success rates and root causes

| Method | Success rate | Status | Top root cause | Share of declines | Owner | Fix |
|---|---|---|---|---|---|---|
| Card, online | 96.0% | WATCH | Insufficient funds | 30% | Product and user | Balance pre-check |
| Instant transfer | 99.0% | OK | Not reviewed (no alert) | n/a | n/a | n/a |

Fraud-rule declines on legitimate card payments: 0.60% of attempts, WATCH.

## 5. Fraud-adjusted volume

Gross: 218.4M. Net: 218.22M. Haircut: 0.08%.

| Measure | Value | Status |
|---|---|---|
| Fraud losses, % of gross | 0.055% | OK |
| Chargebacks, % of successful card transactions | 0.0625% | WATCH |
| Dispute resolution time | Not provided | Gap |

## 6. Weekly reading

Run as a gap: weekly figures not provided. Monthly: volume per active payer 378 to 420, +11.1%.

## Decisions recorded

- Activation team finds which 80,000 payers stopped, by cohort. Owner: activation lead. Date: [to set].
- Risk lead reviews the fraud-rule declines (WATCH) before any threshold change. Owner: risk lead. Decision: pending.
- Product adds the balance pre-check as the first card fix. Owner: product lead. Decision: recommended, owner to confirm.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Fraud loss rate | 0.06% target; 0.08% alert | Placeholder ⚠ |
| Instant transfer success | 99.0% target; 98.0% alert | Placeholder ⚠ |
| Card share | below 35% | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- September attempts, declines and fraud figures not provided, so failure rates cannot be compared month on month.
- Weekly figures not provided, so the weekly reading is not run.
- Full review not run: no category concentration, no ranked growth levers, no peak calendar.
- Dispute resolution time not provided.
- October chargebacks and fraud losses are provisional until the dispute window closes. Reread them for October once it has.
- September volume by method not provided, so the opposite-direction split by method (Step 1) was not run.
- The chargeback base is online card successes (864,000). Successful card transactions across all card channels were not provided, so the chargeback ratio is on the online base only and the WATCH read applies to that base.
- "Other or unclassified" declines are 10% of the total. Classify them.
- Whether any October rule change links to the fall in active payers is not known. This review does not establish a cause.
- Every threshold is illustrative: card 96.5% and 95.0%, transfer 99.0% and 98.0%, fraud 0.06% and 0.08%, chargebacks 0.05% and 0.08%, false positives 0.5% and 1.0%, low-yield share 60%, card share 35%.
- Yields come from the finance table in the conversation, used as the default for an unasked question.
```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Quick check:** "Card volume is down 6% week on week, and active card users are flat. Which driver moved, and what should we check first?"
2. **Standard review:** "Card success rate fell to 94.8% this month. Which root cause owns most of the declines, and who fixes it? We have the decline table by cause."
3. **Full review:** "We have 300,000 active payers on our wallet and a 12-month cohort curve. Set a volume goal for next quarter, rank the growth levers and build the peak calendar for the year-end period."
