# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The 3-month window and the cluster counts are illustrative. Replace them with your own data.

Archetype: a grocery delivery app runs its monthly VoC review on support tickets and a survey export. The config is already set up, so the first-run setup does not apply.

## 1. The prompt

> Run our monthly VoC review for the last 3 months. The survey export is attached.

## 2. Depth offered and chosen

The agent checks the config, then recommends a depth before running.

- Quick scan, about 20 minutes: Pass 1 only, Layer 1 and Layer 2 headlines.
- Standard, about 1 hour: two-pass ingestion, all four layers, markdown report.
- Full, about 2 hours: Standard, plus HTML, raw CSV and publishing.

The request is a monthly review that sets priorities, so the agent recommends **Standard**. The picking rule in section 4 gives this result. The PM chooses **Standard**.

## 3. Questions and answers

| # | Question | Answer | Used |
|---|---|---|---|
| 1 | Focus: general, or one topic? | General | Yes |
| 2 | Time window? | June to August 2026, 3 months | Yes |
| 3 | Survey export to add? | Yes, 120 responses with score, comment and date | Yes |
| 4 | Previous run: incremental, full, or use existing? | (not asked at this depth; default used: incremental). No previous run exists, so the choice did not arise | No |
| 5 | After the report: HTML, raw CSV, publishing? | (not asked at this depth; default used: markdown only) | No |

Standard depth asks Q1 to Q3. Q4 and Q5 use their defaults, listed under Gaps.

## 4. Method applied, step by step

### Phase 0: Setup

- Ticket system: connected. Team chat: not connected (gap, see Gaps). Survey export: uploaded.
- Window: 1 June to 31 August 2026. All three months are full, so no partial month is excluded.
- No previous run for this topic in the run log. The run log is created empty and the analysis is a first run.

### Phase 0, Step 4: Pass 1 and Pass 2

Pass 1 fetched 1,140 tickets with metadata only. The monthly counts are:

| Month | Tickets |
|---|---|
| June | 360 |
| July | 410 |
| August | 370 |
| Total | 1,140 |

Context usage after Pass 1 stayed below the 60% threshold (illustrative), so Pass 2 ran. Pass 2 sampled up to 20 tickets for each of four provisional clusters. That is 80 tickets with full content. The other 1,060 tickets stay at summary depth.

### Phase 1: Ingestion totals

| Source | Records | Notes |
|---|---|---|
| Tickets | 1,140 | 80 at full depth, 1,060 at summary depth |
| Survey | 120 | 34 detractors, 46 passives, 40 promoters |
| **Total** | **1,260** | 1,140 + 120 |

Data quality: the closure reason field is empty on 412 of 1,140 tickets, which is 36.1%. This is above the 30% threshold (illustrative), so sub-clustering on closure reason will undercount. The flag goes in the report.

### Phase 2: Classification and clustering

The four clusters and the unclustered remainder add to the monthly totals:

| Cluster | June | July | August | Total | Share of 1,140 |
|---|---|---|---|---|---|
| A. Delivery slot change fails silently at checkout | 40 | 55 | 110 | 205 | 18.0% |
| B. Refund for a missing item takes more than five days | 60 | 58 | 62 | 180 | 15.8% |
| C. Substitution suggests an out-of-stock item | 25 | 30 | 21 | 76 | 6.7% |
| D. No way to repeat a weekly basket | 18 | 22 | 27 | 67 | 5.9% |
| Other, unclustered | 217 | 245 | 150 | 612 | 53.7% |
| **Monthly total** | **360** | **410** | **370** | **1,140** | 100% |

Check: 205 + 180 + 76 + 67 + 612 = 1,140. June: 40 + 60 + 25 + 18 + 217 = 360. July: 55 + 58 + 30 + 22 + 245 = 410. August: 110 + 62 + 21 + 27 + 150 = 370.

**Step 2, sub-clusters for cluster A.** The issue type field splits cluster A into two sub-types:

| Sub-type | June | July | August | Total |
|---|---|---|---|---|
| Payment taken, slot not saved | 27 | 33 | 74 | 134 |
| Chosen slot full at confirmation | 13 | 22 | 36 | 71 |

Check: 27 + 13 = 40, 33 + 22 = 55, 74 + 36 = 110. Totals: 134 + 71 = 205.

**Step 2, severity.** Of the 20 sampled tickets in cluster A, 6 use escalation language such as "charged twice". That is 30.0%. Cluster B has 4 of its 20 sampled tickets threatening to cancel, which is 20.0%.

**Step 2, triangulation.** Nine of 34 detractors (26.5%) mention a slot that did not save. Cluster A is a second source as well as the ticket source, so it carries the flag `[Multi-source: high confidence]`.

**Step 2, iceberg.** All four clusters have 10 or more records, so each carries the iceberg note.

**Step 3, symptom and root cause for cluster A:**

| Item | Statement |
|---|---|
| Symptom | "I was charged and the slot never saved" |
| Root cause (hypothesis) | The slot service returns success before the slot is written when the slot closes during payment |
| Solution class | Product fix |

### Phase 3: Trends

Trend rule: compare the latest full month with the prior month.

| Cluster | July | August | Change | Label |
|---|---|---|---|---|
| A | 55 | 110 | (110 - 55) / 55 = +100.0% | ↑↑ Spike |
| B | 58 | 62 | (62 - 58) / 58 = +6.9% | → Stable |
| C | 30 | 21 | (21 - 30) / 30 = -30.0% | ↓ Declining (one month; June to July rose 20.0%, so not sustained) |
| D | 22 | 27 | (27 - 22) / 22 = +22.7% | ↑ Growing |

Cluster C's June to July rise is exactly +20.0% (25 to 30). That change is Stable, because the Growing band starts above 20%, so it is not counted as growth.

Ops signal: unresolved (open) ticket volume rose from 96 in July to 141 in August. That is +46.9%, which is the growing band, not the spike band. The banner says so.

### Phase 4: Report

Layer 1 is the monthly table from Phase 2 with the trend labels. Layer 2 orders clusters by impact tier. Cluster A and cluster B are both tier 1 (trust and safety, because money is involved), so A comes first as the larger rise. Cluster C is tier 3 (high-frequency reliability, a core checkout flow). Cluster D is tier 6 (feature gap). The filled template is in section 5.

## 5. The filled report

```markdown
# Grocery App Customer Feedback Report

**Period:** 1 June 2026 to 31 August 2026. **Depth:** Standard. **Sources:** tickets (1,140), survey export (120).
**Total feedback records:** 1,260. **Previous run:** First run for this topic. **Incremental delta:** Full analysis.
**Excluded months:** None. **Generated:** 1 September 2026.

**Ops signal:** Unresolved (open) ticket volume is growing: 96 in July, 141 in August (+46.9%). This is below the 50% spike threshold.

## Layer 1: Trend dashboard

| Cluster | June | July | August | Total | Trend |
|---|---|---|---|---|---|
| A. Delivery slot change fails silently at checkout | 40 | 55 | 110 | 205 | ↑↑ Spike +100.0% MoM |
| B. Refund for a missing item takes more than five days | 60 | 58 | 62 | 180 | → Stable +6.9% MoM |
| C. Substitution suggests an out-of-stock item | 25 | 30 | 21 | 76 | ↓ Declining -30.0% MoM (one month) |
| D. No way to repeat a weekly basket | 18 | 22 | 27 | 67 | ↑ Growing +22.7% MoM |
| Other, unclustered | 217 | 245 | 150 | 612 | (not clustered) |
| **Monthly total** | **360** | **410** | **370** | **1,140** | |

## Layer 2: Problem clusters (in impact order)

**A. Delivery slot change fails silently at checkout**
**Type:** Bug
**Volume:** 205 tickets | 18.0% of total | ticket system; survey detractor comments (9 of 34). [Multi-source: high confidence]
**Iceberg note:** This count is a floor: most affected users do not write in. The size of the silent group is unknown; state a ratio only if the team has measured its own.

| Sub-type | June | July | August | Total |
|---|---|---|---|---|
| Payment taken, slot not saved | 27 | 33 | 74 | 134 |
| Chosen slot full at confirmation | 13 | 22 | 36 | 71 |

1. **August volume doubled: 110 tickets against 55 in July (+100.0%, spike).** The release log (illustrative, unverified) shows a checkout release in August. The timing fits but does not prove the cause. Most of the rise sits in the payment-taken sub-type: 47 of the 70 extra tickets since June.
   > **RCA (hypothesis):** The slot service returns success before the slot is written when the chosen slot closes during payment. Confirm by counting slot write errors in server logs for August.

2. **74 of 110 August tickets (67.3%) report a successful payment with no slot saved.** The other 36 (32.7%) report that the chosen slot was full at confirmation.
   > **RCA (hypothesis):** Both sub-types point to one mechanism: the capacity check and the slot write run as separate steps. Confirm by comparing the two timestamps on the 110 August tickets.

3. **9 of 34 survey detractors (26.5%) mention a slot that did not save.** Six of the 20 sampled tickets (30.0%) use escalation language such as "charged twice".
   > **RCA:** Same as finding 1. Survey comments carry no ticket ID, so the match is by text only.

**B. Refund for a missing item takes more than five days**
**Type:** Process Failure
**Volume:** 180 tickets | 15.8% of total | ticket system
**Iceberg note:** This count is a floor: most affected users do not write in. The size of the silent group is unknown; state a ratio only if the team has measured its own.

1. **41 of 62 August tickets (66.1%) say the refund had not appeared after five days.** Volume is flat across the window (60, 58, 62; Stable, +6.9% MoM).
   > **RCA (hypothesis):** Refunds for orders with a substitution flag wait in manual review. Confirm by counting manual-review queue entries against that flag.

2. **4 of the 20 sampled tickets (20.0%) say the customer is threatening to cancel.** This is a money-loss escalation, so it sits in tier 1 with the slot cluster.
   > **RCA:** Not separately established. The queue delay is the likely trigger.

**C. Substitution suggests an out-of-stock item**
**Type:** Data Quality Issue
**Volume:** 76 tickets | 6.7% of total | ticket system
**Iceberg note:** This count is a floor: most affected users do not write in. The size of the silent group is unknown; state a ratio only if the team has measured its own.

1. **21 August tickets, down 30.0% from 30 in July.** June to July rose 20.0%, so this is one month of decline, not a sustained trend. An unexplained decline may be a data gap rather than an improvement.
   > **RCA (unconfirmed):** The stock feed may update later than the substitution list. Check whether a stock-feed fix shipped in July or August.

2. **9 of 21 August tickets (42.9%) say the substituted item was out of stock on delivery.**
   > **RCA (hypothesis):** Stock status is cached for longer than the substitution list uses. Confirm by comparing cache timestamps with order times.

**D. No way to repeat a weekly basket**
**Type:** Missing Feature
**Volume:** 67 tickets | 5.9% of total | ticket system
**Iceberg note:** This count is a floor: most affected users do not write in. The size of the silent group is unknown; state a ratio only if the team has measured its own.

1. **27 August tickets, up 22.7% from 22 in July (growing).** No fix is known to be in progress, so this is recorded as unaddressed.
   > **RCA:** Not a fault. Customers rebuild the same basket each week, which the app does not support. This is a hypothesis from ticket wording. Confirm with a query on repeat orders.

2. **19 of 27 August tickets (70.4%) mention "every week".**
   > **RCA:** Same as finding 1.

## Layer 3: Period delta

Not shown. This is the first run for this topic.

## Layer 4: Evidence appendix

**A. Delivery slot change fails silently at checkout**
- "I was charged and the slot never saved", ticket CS-1043, 14 August 2026
- "Chosen slot went full while I was paying", ticket CS-1098, 19 August 2026
- "Charged twice and no delivery slot", survey detractor, score 3, 22 August 2026

**B. Refund for a missing item takes more than five days**
- "Refund still not here after six days", ticket CS-1120, 2 August 2026

**C. Substitution suggests an out-of-stock item**
- "The swapped item was not in the bag", ticket CS-1210, 9 August 2026

**D. No way to repeat a weekly basket**
- "I rebuild the same basket every week", ticket CS-1305, 26 August 2026

## Decisions recorded

- Depth: Standard chosen by the PM (agent recommended Standard for a monthly review that sets priorities).
- Window: 3 months, accepted by the PM.
- Export and output: markdown only (default used).

## Numbers used
| Number | Value | Source |
|---|---|---|
| Default window | Last 3 months | Yours |
| Field data quality flag | Null rate above 30% | Placeholder ⚠ |
| Trend labels | Spike above +50% MoM; growing above +20% | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- Q4 and Q5 used their defaults: incremental update (not applied, because no previous run exists) and markdown only.
- Team chat not connected. No chat source is in this run, so chat triangulation was not run.
- Closure reason is empty on 412 of 1,140 tickets (36.1%). Sub-clustering on closure reason undercounts.
- Pass 2 sample sizes: A, 20 of 205 (9.8%); B, 20 of 180 (11.1%); C, 20 of 76 (26.3%); D, 20 of 67 (29.9%). Findings on counts rest on Pass 1; findings on wording and severity rest on the samples.
- The "Other, unclustered" group (612 tickets, 53.7%) was classified into no cluster and has not been reviewed in depth.
- Every root cause is a hypothesis. Server logs, the refund queue data, the stock-feed timestamps and the repeat-order query are needed to confirm them.
- Cross-cluster overlap between A and B was not checked.
- The release date for the checkout change is taken from the release log (illustrative). It has not been verified.
- Document tool not connected. The report is saved locally at voc-reports/voc-2026-09-01-general.md.
```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Quick scan:** "Give me a quick VoC scan on refund complaints from the last month, ticket system only."
2. **Standard, with a survey export:** "Run our monthly VoC review for checkout over the last 3 months. I have a survey export to attach."
3. **Full pack:** "Prepare the full VoC pack for the leadership team for the last 3 months: publish it, and export the raw CSV."
