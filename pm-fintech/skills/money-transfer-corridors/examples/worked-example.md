# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. Corridors are labelled A, B and C. Every threshold and rate is illustrative. Replace it with the team's own figure. Amounts are in units of the customer's currency.

Archetype: a mobile app that sends money from a sender market to a receiver market for people who support family abroad. The team has three corridors in mind and must pick the first.

## 1. The prompt

> We want to launch transfers in our app. We have Corridors A, B and C. Which one first, at what fee, with which payout partner? And how do we get the first senders?

## 2. Depth offered and chosen

The agent asks the questions in section 5, then recommends a depth. The decision is close (launch, fee and partner in one), so the agent recommends the Standard plan. The menu is:

- Quick check, about 15 minutes: corridor scores and a launch sequence.
- Standard plan, about 45 minutes: scores, fund flow and cost, fee and margin, payout partner choice, compliance call-out and the acquisition hook.
- Full plan, 90 minutes or more: Standard plus sender segments, the acquisition plan with cohort measures and a 12-month sequence.

The PM chooses **Standard plan**.

## 3. The questions

Standard plan asks Q1 to Q3. Q4 and Q5 are not asked at this depth, so the defaults are used.

| # | Question | PM's answer |
|---|---|---|
| 1 | Which corridors are in scope, and what decision is being made? | Corridors A, B and C. Decision: which corridor launches first, at what fee, with which payout partner. |
| 2 | What is the monthly sent volume of each corridor in the market you can reach, what share can you win in the first year, and where do the estimates come from? | Corridor volumes: A 12M a month, B 4M, C 1.5M. Win share: default used, 5% (illustrative). Estimates from a pilot survey of 500 users. |
| 3 | What is the target customer fee, and the lowest margin the finance owner accepts? | Target fee 0.75%. Margin floor 0.10%. |
| 4 | Are any payout partner or licence decisions already made? (not asked at this depth; default used) | Default used: none. |
| 5 | What is the target date for the first live transfer? (not asked at this depth; default used) | Default used: none. |

## 4. The method applied

### Step 1: Corridor scoring

| Corridor | Volume | Fee gap | Regulatory ease | Banking partners | Digital adoption | Unit economics | Total | Average |
|---|---|---|---|---|---|---|---|---|
| A | 10 | 7 | 6 | 8 | 7 | 8 | 46 | 7.7 |
| B | 6 | 6 | 7 | 7 | 6 | 6 | 38 | 6.3 |
| C | 3 | 8 | 4 | 5 | 8 | 5 | 33 | 5.5 |

Volume scores use the bands in Step 1: A at 12M a month scores 10, B at 4M scores 6, C at 1.5M scores 3.

Banking and digital scores use the bands in Step 1. A has four usable partners (8) and 70% of senders pay online (7). B has three partners (7) and 60% (6). C has two partners (5) and 80% (8). Fee gap scores are the team's estimates, because incumbent total costs (fee and spread) per corridor were not in the inputs.

Averages: A is 46 / 6 = 7.7. B is 38 / 6 = 6.3. C is 33 / 6 = 5.5.

Reads:
- **A: Launch candidate, first wave.** Average 7.7 is 7.0 or above. Lowest dimension is regulatory ease at 6, which is above the deferral line of 4.
- **B: Second wave.** Average 6.3 falls in 6.0 to 6.9.
- **C: Defer.** Average 5.5 is below 6.0. Regulatory ease is 4, which triggers the deferral rule on its own. Recommend deferring until the compliance owner gives a licence plan.

Launch sequence: A first, B second, C deferred.

### Step 2: Fund flow and cost per reference transfer (Corridor A)

Reference transfer: 1,000, because the owner has no average size yet.

| Stage | What it costs | Time (illustrative) | Fallback |
|---|---|---|---|
| 1. Sender funding (local bank transfer) | 0.40 | Same day | Second funding method |
| 2. FX hedge (0.10% of 1,000) | 1.00 | 2-day settlement window | Shorter window |
| 3. Pre-funded position | 0.00 direct. Carrying cost not modelled (gap). | Held at partner | Top-up rule with a buffer |
| 4. Cross-border correspondent | 3.50 | 1 to 2 days | Second correspondent |
| 5. Payout to recipient (Partner 1, chosen in Step 5) | 0.15 | Within 2 hours | Partner 2 |
| Compliance and support overhead | 1.20 | n/a | n/a |
| **Total** | **6.25** | | |

Total cost: 6.25 on 1,000, which is 0.625%. Break-even fee: 0.625%.

### Step 3: Fee, margin and monthly margin

| Item | Calculation | Result |
|---|---|---|
| Revenue at 0.75% fee and 0% FX spread | 1,000 x 0.75% | 7.50 |
| Total cost | from Step 2 | 6.25 |
| Margin per transfer | 7.50 - 6.25 | 1.25 (0.125%) |
| Margin floor check | 0.125% against the 0.10% floor | Above floor |
| Own monthly volume | 12,000,000 corridor volume x 5% win share (illustrative) | 600,000 |
| Monthly margin at that volume | 600,000 x 0.125% | 750 |

Recommendation: a 0.75% fee on Corridor A. The margin clears the floor. The owner decides and records the choice.

Note: the costs above are per transfer. The 1.20 overhead and the 3.50 correspondent cost are treated as fixed, so margin on a 100 transfer would be much lower. The size bands are a gap until the average transfer size is known. Simplification: monthly margin and payback use the flat 0.125% margin on all volume. Because part of the cost is fixed, the real monthly margin is lower at small average transfer sizes, so the payback figures in Step 8 are sensitive to this simplification.

### Step 4: Quote and rate lock

The product converts at the reference rate and charges the fee only, so its FX spread is 0% in this example. Its hedge cost is in the cost table. The quote shows: reference rate and time stamp, the fee of 7.50 on 1,000, a spread of 0.00, the amount the recipient gets, and the expected arrival time. Rate lock tiers are not designed in this example (gap).

### Step 5: Payout partner choice

Expected cost per delivered transfer = payout cost + (1 - success rate) x cost of one failed transfer. Cost of one failed transfer: 8 (illustrative: handling and resend).

| Partner | Payout cost | Success rate | Settlement | Coverage | Expected cost per delivered transfer | Role |
|---|---|---|---|---|---|---|
| Partner 1 | 0.15 | 99.2% | Within 2 hours | 90% of accounts | 0.15 + (0.008 x 8) = 0.21 | Primary |
| Partner 2 | 0.30 | 98.0% | Same day | 95% of accounts | 0.30 + (0.020 x 8) = 0.46 | Fallback |

Both partners meet the 90% coverage target. Partner 1 has the lower expected cost, so it is the primary. Partner 2 is the fallback for failed payouts. Partner 2's coverage is higher, so it also covers accounts Partner 1 cannot reach. The partner manager confirms both quotes in writing (gap).

### Step 6: Compliance

| Item | Status |
|---|---|
| Sender limit bands | Not confirmed. Compliance owner to define what each band collects. |
| Sanctions screening lists and timing | Not confirmed. |
| Proof of transfer for recipients | Not confirmed. |
| Licence route for Corridor A | Not confirmed. The regulatory score of 6 is the team's estimate. |

> Regulation check: ask your compliance owner which licence, approval or notification Corridor A needs, and whether the sender checks meet the rule in each market where the product will be live. This skill does not state the rule.

### Step 8: Acquisition hook and measures (summary)

The calculator takes the amount, the sending market, the receiving market, and the fee and exchange rate the user was quoted by their own provider. For 1,000 with a quoted fee of 2.5% (25.00) and a rate 1.5% below the reference rate (15.00), the incumbent total cost is 40.00. Product cost is 7.50. Saving is 32.50.

Funnel for paid search, with the spend in the period:

| Step | Count | Rate |
|---|---|---|
| Visits | 10,000 | |
| Used the calculator | 3,000 | 30% of visits |
| Signed up | 600 | 20% of calculator users |
| Completed a first transfer within 48 hours | 360 | 60% of sign-ups |

Spend: 9,000. Cost per active sender: 9,000 / 360 = 25.00.

Monthly margin per active sender: 800 sent a month x 0.125% = 1.00 (flat margin, see the simplification in Step 3; the payback below is sensitive to it).

Payback: 25.00 / 1.00 = 25 months. The target is 12 months (illustrative), so paid search reads as **Hold**.

Referral test: reward 10 to the referrer after the referred sender completes a first transfer. Cost per active sender: 10.00. Payback: 10.00 / 1.00 = 10 months, within the 12-month target, so the referral channel reads as **Test first** at small scale for four weeks (illustrative).

## 5. The filled plan

```markdown
# Remittance corridor plan: Corridor launch | Standard plan

**Decision:** Which corridor launches first, at what fee, with which payout partner, and how to get the first senders.
**Inputs:** Pilot survey corridor volumes (A 12M, B 4M, C 1.5M a month). Win share 5% (default). Target fee 0.75%. Margin floor 0.10%. Partner quotes for two routes.

## 1. Corridor scores

| Corridor | Volume | Fee gap | Regulatory | Banking | Digital | Unit economics | Average | Read |
|---|---|---|---|---|---|---|---|---|
| A | 10 | 7 | 6 | 8 | 7 | 8 | 7.7 | Launch candidate |
| B | 6 | 6 | 7 | 7 | 6 | 6 | 6.3 | Second wave |
| C | 3 | 8 | 4 | 5 | 8 | 5 | 5.5 | Defer (regulatory 4 and average below 6.0) |

Launch sequence: A in the first wave, B second, C deferred until a licence plan exists.

## 2. Fund flow and cost per reference transfer (Corridor A)

| Stage | Cost | Time (illustrative) | Fallback |
|---|---|---|---|
| Sender funding | 0.40 | Same day | Second funding method |
| FX hedge | 1.00 | 2-day window | Shorter window |
| Pre-funded position | 0.00 (carrying cost not modelled) | Held at partner | Top-up rule |
| Correspondent | 3.50 | 1 to 2 days | Second correspondent |
| Payout | 0.15 | Within 2 hours | Partner 2 |
| Overhead | 1.20 | n/a | n/a |

Total cost: 6.25 (0.625%). Break-even fee: 0.625%.

## 3. Fee and margin

Fee: 0.75%. FX spread: 0%. Margin per 1,000 transfer: 1.25 (0.125%). Margin floor: 0.10%, cleared. Monthly margin at 600,000 own volume (5% of 12M, default share): 750.

## 4. Quote and rate lock

Quote shows the reference rate with time stamp, the fee, the spread (0), the amount received and the arrival time. Rate lock tiers and size bands: not designed (gap).

## 5. Payout partner choice

| Partner | Payout cost | Success | Settlement | Coverage | Expected cost | Role |
|---|---|---|---|---|---|---|
| Partner 1 | 0.15 | 99.2% | 2 hours | 90% | 0.21 | Primary |
| Partner 2 | 0.30 | 98.0% | Same day | 95% | 0.46 | Fallback |

## 6. Compliance

Compliance owner: to be named. Items confirmed: none. Open: sender limit bands, sanctions lists and timing, proof of transfer for recipients, licence route for Corridor A.

> Regulation check: ask your compliance owner which licence, approval or notification Corridor A needs, and whether the sender checks meet the rule in each market where the product will be live. This skill does not state the rule.

## 8. Acquisition hook and measures

Calculator: amount, sending market, receiving market, and the fee and rate quoted by the user's own provider. Example: 1,000 at a 2.5% fee and a 1.5% rate margin gives 40.00 against 7.50, a saving of 32.50.
Paid search: 10,000 visits, 600 sign-ups, 360 active senders. Cost per active sender 25.00. Payback 25 months against 12. Read: Hold.
Referral: 10 reward after first transfer. Cost per active sender 10.00. Payback 10 months. Read: Test first, four weeks.

## Decisions recorded

- Corridor A first, Corridor B second, Corridor C deferred. Owner: PM. Date: [to set].
- Fee 0.75% on Corridor A. Owner: finance lead. Decision: recommended, owner to confirm.
- Partner 1 primary, Partner 2 fallback. Owner: partner manager. Decision: recommended, quotes to confirm in writing.
- Paid search on hold at current spend. Owner: growth lead. Decision: recommended.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Target fee | 0.75% | Yours |
| Margin floor | 0.10% | Yours |
| Payback target | 12 months | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- Volume bands (10M and 3M units a month, scores 10, 6 and 3) are illustrative.
- The 5% win share is a default, not an estimate. Own volume and the monthly margin of 750 move with it.
- Average transfer size not provided. Reference transfer of 1,000 used. Size bands not set.
- Carrying cost of the pre-funded position not modelled.
- Volumes come from a pilot survey of 500 users (invented). Treat as estimates.
- Corridor scores are the team's estimates. The regulatory score of 6 for Corridor A has no licence plan behind it.
- Compliance and support overhead of 1.20 is an estimate.
- FX hedge at 0.10% for a 2-day window is an assumption.
- Partner quotes are not confirmed in writing.
- Calculator conversion rates, the 48-hour activation window and the 800 monthly sent per active sender are illustrative.
- Payback target of 12 months and margin floor of 0.10% are illustrative.
- Full plan not run: no sender segments and no 12-month sequence.
- Rate lock tiers not designed.
- Flat 0.125% margin is a simplification. Payback figures are sensitive to it.
- Incumbent total costs (fee and spread) per corridor not provided. Fee gap scores are estimates.
```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Quick check:** "We have four corridors. Here are their volumes and rough fees. Score them and tell us the launch order."
2. **Standard plan:** "We are about to launch Corridor A at a 0.6% fee. The correspondent costs 4 a transfer and the payout partner has a 97% success rate. Is the fee safe, and which fallback should we add?"
3. **Full plan:** "We have one launched corridor and two planned. Build the sender segments, a paid and referral channel plan with cohort measures, and a 12-month sequence for a budget approver."
