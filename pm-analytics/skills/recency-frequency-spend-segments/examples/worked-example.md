# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The 90-day usage cycle and every share are illustrative. Replace them with the team's own figures.

Archetype: an invented food ordering marketplace with 400,000 customers who ordered in the last 12 months.

## 1. The prompt

> Who are our best customers and who is about to leave? We have a loyalty launch next quarter.

## 2. Depth chosen

The agent recommends Full segmentation, because the output feeds a launch. The PM accepts it and also asks for Movement tracking, because last quarter's run exists. Depth recorded: Full segmentation plus Movement tracking, chosen by the PM. At this depth all five questions are asked.

## 3. Questions and answers

| # | Question | Answer | Source |
|---|---|---|---|
| 1 | What counts as an action? | An order (default for a marketplace) | Default accepted |
| 2 | What is the monetary measure? | Order value | The PM chose order value over take |
| 3 | Look-back window? | Trailing 12 months, snapshot at the end of the quarter | Default accepted |
| 4 | What decision is this for? | A loyalty launch, plus a health check | The prompt names the launch |
| 5 | Which customers are in scope? | All 400,000 customers with an order in the window, all markets | Default accepted |

The agent notes that the natural usage cycle is 90 days (illustrative). Catering customers order about every four months, so the infrequent flag matters here.

## 4. Method, step by step

### Step 1: Compute per customer

Recency (days since last order), frequency (orders in 12 months) and monetary (total order value in 12 months) are computed for each of the 400,000 customers.

### Step 2: Score 1 to 4

**Recency.** 400,000 customers split into four equal groups of 100,000. Each group scores one R value, from R = 1 (oldest) to R = 4 (most recent).

**Monetary.** The same split by total order value gives four groups of 100,000, from M = 1 (lowest) to M = 4 (highest).

**Frequency.** 184,000 customers placed exactly one order. That is 46% of 400,000, which is more than 25%. So:

- F = 1 for the 184,000 customers with one order.
- The other 216,000 customers (400,000 minus 184,000) split into three equal groups of 72,000 (216,000 divided by 3), scored F = 2, 3 and 4.

Cross-tab of recency and frequency (customer counts). Each row adds to 100,000 and each column adds to the frequency group total:

| Recency | F = 1 | F = 2 | F = 3 | F = 4 | Row total |
|---|---|---|---|---|---|
| R = 4 | 50,000 | 20,000 | 15,000 | 15,000 | 100,000 |
| R = 3 | 40,000 | 18,000 | 20,000 | 22,000 | 100,000 |
| R = 2 | 30,000 | 20,000 | 30,000 | 20,000 | 100,000 |
| R = 1 | 64,000 | 14,000 | 7,000 | 15,000 | 100,000 |
| Column total | 184,000 | 72,000 | 72,000 | 72,000 | 400,000 |

### Step 3: Infrequent flag

9,000 catering customers meet both tests: at least three orders in the last 24 months, and every gap between orders longer than 90 days (their gaps are about four months).

- 6,000 of them are within their own usual gap, so they are **Infrequent, healthy**. They are not named at risk.
- 3,000 are past their usual gap. They are not in the healthy group, so Step 4 names them. Because they are recent (R of 3 or more), they stay in Potential champions.

### Step 4: Name the segments (first match wins)

| Rule | Cells used from the cross-tab | Count |
|---|---|---|
| Infrequent, healthy | 6,000 catering customers, pulled out of Potential champions | 6,000 |
| F = 1 and R = 4: Recent | F = 1, R = 4 | 50,000 |
| F = 1 and R = 3: Recent dormant | F = 1, R = 3 | 40,000 |
| F = 1 and R of 2 or less: Testers | 30,000 (R = 2) + 64,000 (R = 1) | 94,000 |
| R = 4 and F = 4: Champions | R = 4, F = 4 | 15,000 |
| R of 3 or more: Potential champions | 20,000 + 15,000 (R = 4, F = 2 and 3) + 18,000 + 20,000 + 22,000 (R = 3, F = 2, 3 and 4) = 95,000, minus 6,000 healthy catering | 89,000 |
| R = 2 and F of 3 or more: At risk | 30,000 + 20,000 (R = 2, F = 3 and 4) | 50,000 |
| Anything else: Lost | 20,000 (R = 2, F = 2) + 14,000 + 7,000 + 15,000 (R = 1, F = 2, 3 and 4) | 56,000 |

Check: 6,000 + 50,000 + 40,000 + 94,000 + 15,000 + 89,000 + 50,000 + 56,000 = 400,000.

Volume split: M of 3 or 4 is High volume. Across all customers that is 200,000 (two quartiles of 100,000). The 6,000 healthy catering customers are all high volume, because catering orders are large.

**Value shares** (reported with the Step 4 segments):

Share of total order value per segment (illustrative, computed from the value totals in the run, rounded to whole percent): Recent 9%, Recent dormant 6%, Testers 8%, Champions 22%, Potential champions 28%, At risk 12%, Lost 9%, Infrequent, healthy 6%. Sum: 100%.

### Step 5: Recommend an action per segment

- Champions: 3.75% of customers but 22% of value. Keep them and learn from them.
- Potential champions: 22.25% of customers and 28% of value. Move them up. Their high-volume group is the target for the loyalty launch.
- At risk: 12.50% of customers. Personal outreach for the 24,000 high-volume customers. Fix the reason for drop-off for the 26,000 low-volume customers.
- Lost: 14.00% of customers. Win-back offers for the 40,000 high-volume customers only. Stop spending on the 16,000 low-volume customers.

### Step 6: Movement tracking

The previous snapshot used the same rules and 380,000 customers (assumed for this example, see gaps). The 20,000 customers with no last-quarter segment form the New row. Rows are last quarter's segments, columns are this quarter's.

| Last quarter \ This quarter | Recent | Recent dormant | Testers | Champions | Potential champions | At risk | Lost | Infrequent, healthy | Gone | Total |
|---|---|---|---|---|---|---|---|---|---|---|
| Recent | 30,000 | 3,000 | 0 | 0 | 10,000 | 0 | 0 | 0 | 0 | 43,000 |
| Recent dormant | 0 | 35,000 | 8,000 | 0 | 0 | 0 | 0 | 0 | 0 | 43,000 |
| Testers | 5,000 | 2,000 | 86,000 | 0 | 3,000 | 0 | 0 | 0 | 0 | 96,000 |
| Champions | 0 | 0 | 0 | 11,500 | 1,500 | 1,000 | 0 | 0 | 0 | 14,000 |
| Potential champions | 0 | 0 | 0 | 3,500 | 64,500 | 5,000 | 17,000 | 2,000 | 0 | 92,000 |
| At risk | 0 | 0 | 0 | 0 | 1,000 | 43,000 | 0 | 0 | 0 | 44,000 |
| Lost | 0 | 0 | 0 | 0 | 4,000 | 0 | 38,000 | 0 | 0 | 42,000 |
| Infrequent, healthy | 0 | 0 | 0 | 0 | 0 | 1,000 | 1,000 | 4,000 | 0 | 6,000 |
| New | 15,000 | 0 | 0 | 0 | 5,000 | 0 | 0 | 0 | 0 | 20,000 |
| Total | 50,000 | 40,000 | 94,000 | 15,000 | 89,000 | 50,000 | 56,000 | 6,000 | 0 | 400,000 |

Row and column totals check: each row equals last quarter's count (the New row equals the 20,000 new customers), each column equals this quarter's count from the segments table, and the grand total is 400,000. Gone is 0: no customer from last quarter's snapshot lacks a segment this quarter, so no one dropped out.

The three biggest flows (customers who stayed in the same segment, and New customers, are left out):

1. Potential champions to Lost, 17,000. Hypothesis: the delivery fee change this quarter slowed repeat orders, so some customers fell behind the recency cut-off.
2. Recent to Potential champions, 10,000. Hypothesis: the reorder reminder launched this quarter moved Recent customers into a second order.
3. Recent dormant to Testers, 8,000. Hypothesis: no offer reached dormant customers this quarter, so their single order aged further.

Finding, not a hypothesis: 43,000 of 44,000 At risk customers stayed At risk. Only 1,000 moved out.

## 5. Filled output

```markdown
# RFM segmentation: food ordering marketplace

**Action:** an order. **Monetary measure:** order value.
**Window:** trailing 12 months to 30 September. **Snapshot date:** 30 September. **Customers in scope:** 400,000.
**Decision this serves:** loyalty launch next quarter, plus a health check.
**Infrequent cycle:** 90 days (illustrative until the team confirms its own cycle).

## Segments

| Segment | Customers | Share of customers | Share of value | High volume | Low volume |
|---|---|---|---|---|---|
| Recent | 50,000 | 12.50% | 9% | 22,000 | 28,000 |
| Recent dormant | 40,000 | 10.00% | 6% | 16,000 | 24,000 |
| Testers | 94,000 | 23.50% | 8% | 20,000 | 74,000 |
| Champions | 15,000 | 3.75% | 22% | 10,000 | 5,000 |
| Potential champions | 89,000 | 22.25% | 28% | 62,000 | 27,000 |
| At risk | 50,000 | 12.50% | 12% | 24,000 | 26,000 |
| Lost | 56,000 | 14.00% | 9% | 40,000 | 16,000 |
| Infrequent, healthy | 6,000 | 1.50% | 6% | 6,000 | 0 |
| Total | 400,000 | 100.00% | 100% | 200,000 | 200,000 |

Infrequent, healthy: 6,000 customers, 1.50% of customers. Not named at risk.

## Action per segment

| Segment | Recommended action | Owner |
|---|---|---|
| Champions | Keep and learn: early access, referral asks, interviews on why they stay | Retention owner |
| Potential champions, high volume | Move up: first target for the loyalty launch | PM, with lifecycle marketing |
| Potential champions, low volume | Move up after the high-volume group | Lifecycle marketing |
| Recent | Guided second order within the first usage cycle | Lifecycle marketing |
| Recent dormant | Restart: reminder tied to the reason they came | Lifecycle marketing |
| Testers | Ask why they stopped; win-back only for high volume | Product research |
| At risk, high volume | Personal outreach | Retention owner |
| At risk, low volume | Fix the reason for drop-off | Retention owner |
| Lost, high volume | Win-back offer | Retention owner |
| Lost, low volume | Stop spending | Retention owner |
| Infrequent, healthy | Remind at their natural four-month rhythm | Lifecycle marketing |

Launch targeting: start with Potential champions, high volume (62,000 customers, 15.50% of customers). Then Potential champions, low volume.

## Movement (previous quarter)

| Last quarter \ This quarter | Recent | Recent dormant | Testers | Champions | Potential champions | At risk | Lost | Infrequent, healthy | Gone | Total |
|---|---|---|---|---|---|---|---|---|---|---|
| Recent | 30,000 | 3,000 | 0 | 0 | 10,000 | 0 | 0 | 0 | 0 | 43,000 |
| Recent dormant | 0 | 35,000 | 8,000 | 0 | 0 | 0 | 0 | 0 | 0 | 43,000 |
| Testers | 5,000 | 2,000 | 86,000 | 0 | 3,000 | 0 | 0 | 0 | 0 | 96,000 |
| Champions | 0 | 0 | 0 | 11,500 | 1,500 | 1,000 | 0 | 0 | 0 | 14,000 |
| Potential champions | 0 | 0 | 0 | 3,500 | 64,500 | 5,000 | 17,000 | 2,000 | 0 | 92,000 |
| At risk | 0 | 0 | 0 | 0 | 1,000 | 43,000 | 0 | 0 | 0 | 44,000 |
| Lost | 0 | 0 | 0 | 0 | 4,000 | 0 | 38,000 | 0 | 0 | 42,000 |
| Infrequent, healthy | 0 | 0 | 0 | 0 | 0 | 1,000 | 1,000 | 4,000 | 0 | 6,000 |
| New | 15,000 | 0 | 0 | 0 | 5,000 | 0 | 0 | 0 | 0 | 20,000 |
| Total | 50,000 | 40,000 | 94,000 | 15,000 | 89,000 | 50,000 | 56,000 | 6,000 | 0 | 400,000 |

Top three flows:
1. Potential champions to Lost, 17,000. Hypothesis: the delivery fee change slowed repeat orders.
2. Recent to Potential champions, 10,000. Hypothesis: the reorder reminder moved Recent customers into a second order.
3. Recent dormant to Testers, 8,000. Hypothesis: no offer reached dormant customers, so their single order aged further.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Look-back window | trailing 12 months | Placeholder ⚠ |
| Score bands | quartiles (25% each) | Placeholder ⚠ |
| Infrequent-healthy test | 24 months; at least three actions | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- The 90-day cycle is illustrative. Replace it with the team's own cycle.
- Value shares are from illustrative value totals. Replace them with the run's figures.
- Movement assumes a previous snapshot of 380,000 customers, with 20,000 New customers in the New row. Replace these with the real figures.
- The movement causes are hypotheses. No test has confirmed them.
- Scores are relative to each quarter's distribution, so part of the movement may be re-ranking, not changed behaviour. Re-run with fixed cut points to check.
- Win-back and outreach offers should be tested against a held-out group before the full spend.
- The tuned segment rules are the defaults. The PM has not changed them.
```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Subscription app:** "Who are our best subscribers and who is about to cancel? Our core action is a completed study session. We are testing a family plan next month."
2. **Business software:** "Which of our business accounts are at risk before renewal season? The key action is a completed workflow run. Use contract value as the monetary measure."
3. **Movement after a campaign:** "We ran a win-back campaign for Lost customers last quarter. Here are two RFM snapshots, one from each quarter. Show the movement from Lost to At risk and the three biggest flows."
