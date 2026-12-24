# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. Every fee, limit, volume and success rate is illustrative. Replace each with your sponsor's rate card and your own data.

Archetype: a wallet app for creators and small lenders. It pays creator earnings in bulk, collects loan instalments on their due dates, and funds loans.

## 1. The prompt

> We pay creator earnings, collect loan instalments and fund loans from one wallet. Which rails should each use?

## 2. Depth offered and chosen

The product has three use cases. The picking rule in section 4 recommends Standard plan for two or more use cases. The PM chooses **Standard plan**. The plan covers Steps 1 to 5. Steps 6 to 8 are not run at this depth.

- Quick check, about 5 minutes: Steps 1 to 3.
- Standard plan, about 15 to 20 minutes: Steps 1 to 5. **Chosen.**
- Full pack, 30 minutes or more: all eight steps.

## 3. The questions

Standard plan asks Q1, Q2 and Q3. Q4 and Q5 use their defaults.

| # | Question | PM's answer |
|---|---|---|
| 1 | What money movement does the product do, in one sentence? | Pays creators their earnings within one business day, collects loan instalments on their due dates, and funds loans the same business day. |
| 2 | What is the typical payment, and what is the largest? | Creator payouts average 800 units. Instalments average 2,000 units. Loan disbursements average 150,000 units, and the largest is 300,000 units. |
| 3 | Who are the parties, and in how many markets? | Individuals and small businesses, in one market. |
| 4 | What volume per month does each use case carry? (not asked at this depth; default used) | Default: about 100,000 payments in total (illustrative), split as in Step 5. Gap. |
| 5 | What does the sponsor charge per payment, and what limits does it set? (not asked at this depth; default used) | Default: the illustrative fees in the reference file, and a per-payment limit for instant transfer of 100,000 units (illustrative). Gap. |

## 4. The method, step by step

### Step 1: Classify each use case

| Use case | Shape | Volume per month (illustrative) |
|---|---|---|
| Bulk payout to creators | Many payments on a schedule, average 800 units | 40,000 |
| Loan instalment collection | Fixed amount on a due date, average 2,000 units | 60,000 |
| Loan disbursement | Few large payments, funds promised the same business day | 50 |
| Consumer send | Not in this product | 0 |

Total: 100,050 payments, about 100,000 (illustrative).

### Step 2: Choose the primary rail

Each use case runs the four rules in order: filter, cost, reversibility, fallback. Fees are per payment, in units (illustrative).

**Bulk payout to creators.**
- Filter. The low-fee instant route has a daily count cap of 200 payments for a business sender (illustrative). About 1,900 payouts a business day (40,000 across about 21 business days, illustrative) is far above it, so it is removed. The instant fixed-fee route and the next-day batch both pass. The promise of one business day is met by both.
- Cost. Next-day batch at 0.60 per payment is cheaper than the instant fixed-fee route at 3.00. **Primary: next-day batch transfer.**
- Fallback. The next cheapest route that passes is the instant fixed-fee route. **Fallback: instant transfer, fixed fee, for failed payouts only.**

**Loan instalment collection.**
- Filter. The promise is that the instalment settles on the due date. The instant mandate pull settles on the due date. The batch debit mandate settles the next business day after it is sent, but it can be submitted one business day early so it lands on the due date, so it passes too. Both are under the per-payment limit (2,000 units).
- Cost. Both pass, so cost decides. The batch debit costs 81,000 a month and the instant pull 99,000 (Step 5), a gap of 18,000.
- Reversibility. The batch debit can be recalled and returned later, which is a property to manage, not a reason to reject it. Returns reach the customer as a failed instalment, and the batch option fails 7% against 3%, so about 4,200 customers a month would see a returned debit against 1,800. The collections lead reviews that customer impact before the PM chooses.
- **Primary: batch debit mandate, submitted a day early. Fallback: instant mandate pull, for failed collections only.** The PM may instead choose the instant pull as primary to reduce returned debits, at 18,000 a month more. The choice is recorded under decisions.

**Loan disbursement.**
- Filter. The average disbursement (150,000 units) and the largest (300,000 units) are above the instant per-payment limit of 100,000 units (illustrative), so instant transfer fails. The promise is same-day funding, so next-day batch fails. High-value same-day transfer passes.
- **Primary: high-value same-day transfer.** **Fallback: next-day batch transfer, with a customer notice, for technical failures only.** The fallback misses the same-day promise. The step 2 rule allows this because the plan names the customer notice.

### Step 3: Routing table

| Use case | Primary | Fallback | Never |
|---|---|---|---|
| Bulk payout to creators | Next-day batch transfer | Instant transfer, fixed fee, for failed payouts only | Instant transfer as the primary route at this volume |
| Loan instalment collection | Batch debit mandate, submitted a day early | Instant mandate pull, for failed collections only | A manual payment request as the only route |
| Loan disbursement | High-value same-day transfer | Next-day batch transfer, with a customer notice | Instant transfer above its per-payment limit |

### Step 4: Failure routing

Failure classes apply to every use case, using the table in the skill. For the instalment collection, the common case is insufficient funds on the due date. Routing: do not resend the same day. Notify the customer the same day, and follow the retry table in the account spec. Use one unique key per instalment, so a retry is not counted twice. A settled batch debit stays "collected, return window open" (illustrative: 5 business days) and the loan instalment is marked paid only when the window closes, so a late return does not surprise the customer.

Reconciliation runs every day. Every payment sent has one final status. Differences go to operations, with an owner.

### Step 5: Cost model

Monthly rail cost = (payments on each rail × fee per payment) + (failed payments × cost per failure). Cost per failure (illustrative): 15 units.

| Use case | Option | Payments | Fee per payment | Failed payments | Monthly cost |
|---|---|---|---|---|---|
| Bulk payout | Next-day batch (primary) | 40,000 | 0.60 | 800 (2%) | 36,000 |
| Bulk payout | Instant fixed fee (comparison only) | 40,000 | 3.00 | 200 (0.5%) | 123,000 |
| Instalment | Batch debit mandate, submitted a day early (primary) | 60,000 | 0.30 | 4,200 (7%) | 81,000 |
| Instalment | Instant mandate pull (comparison, and fallback) | 60,000 | 1.20 | 1,800 (3%) | 99,000 |
| Disbursement | High-value same-day (primary) | 50 | 25.00 | 1 (2%) | 1,265 |

Arithmetic, each line checked:
- Bulk payout, primary: 40,000 × 0.60 = 24,000. Failures 40,000 × 2% = 800. 800 × 15 = 12,000. Total 24,000 + 12,000 = 36,000.
- Bulk payout, comparison: 40,000 × 3.00 = 120,000. Failures 40,000 × 0.5% = 200. 200 × 15 = 3,000. Total 120,000 + 3,000 = 123,000.
- Instalment, primary: 60,000 × 0.30 = 18,000. Failures 60,000 × 7% = 4,200. 4,200 × 15 = 63,000. Total 18,000 + 63,000 = 81,000.
- Instalment, comparison: 60,000 × 1.20 = 72,000. Failures 60,000 × 3% = 1,800. 1,800 × 15 = 27,000. Total 72,000 + 27,000 = 99,000.
- Disbursement, primary: 50 × 25.00 = 1,250. Failures 50 × 2% = 1. 1 × 15 = 15. Total 1,250 + 15 = 1,265.

**Total monthly rail cost on the primary choices: 36,000 + 81,000 + 1,265 = 118,265 units (illustrative).** If the failed instalments are presented again on the fallback, add up to 4,200 × 1.20 = 5,040.

The batch debit is 18,000 units a month cheaper than the instant pull (99,000 less 81,000), on failure rates that are illustrative. It meets the due date when submitted a day early. The cost of the lower fee is more returned debits for customers, so the PM weighs 18,000 units a month against about 2,400 more customers with a returned debit (4,200 less 1,800).

Link the total to `unit-economics` (Analytics plugin). The failure rates (payout 2% and 0.5%, instalment 7% and 3%, disbursement 2%) are illustrative and unconfirmed. They stay as gaps until the sponsor's returns data replaces them.

### Steps 6 to 8

Not run at this depth. Defaults used:
- Reversibility (Step 6): each rail's property from the reference table. Instant transfers and disbursements are final at settlement. Instant mandate pulls are cancellable until the cut-off, and a settled debit can be returned within a window. Batch transfers are cancellable until the batch cut-off.
- Access path (Step 7): sponsored access, the default for a new product.
- Readiness checklist (Step 8): not started.

## 5. The filled plan

```markdown
# Payment rails plan: creator and lender wallet

**Product movement:** Pays creator earnings within one business day, collects loan instalments on due dates, and funds loans the same business day.

**Depth:** Standard plan. PM chose Standard plan. Recommended: Standard plan.

## Use case classification

| Use case | Shape | Volume per month (illustrative) |
|---|---|---|
| Bulk payout to creators | Scheduled, average 800 units | 40,000 |
| Loan instalment collection | Due date, average 2,000 units | 60,000 |
| Loan disbursement | Same-day promise, average 150,000 units | 50 |

## Primary rail and fallback

| Use case | Hard constraint that decided it | Primary | Fallback | Never |
|---|---|---|---|---|
| Bulk payout | Low-fee instant route capped at 200 a day (illustrative). Cheapest passing rail | Next-day batch transfer | Instant transfer, fixed fee, failed payouts only | Instant transfer as primary at this volume |
| Instalment | Must settle on the due date. Both rails pass, batch submitted a day early. Cheapest total cost, with a customer-impact review | Batch debit mandate, submitted a day early | Instant mandate pull, failed collections only | Manual request as the only route |
| Disbursement | Above per-payment limit (100,000 units, illustrative). Same-day promise | High-value same-day transfer | Next-day batch, customer notice, technical failures only | Instant transfer above its limit |

## Failure routing

| Failure class | Action | Retries | Owner |
|---|---|---|---|
| User error (wrong payee identifier) | Do not retry. Show a clear error to the customer | 0 | Product lead |
| Technical failure (timeout) | Check status first. Resend on the fallback only if the status is confirmed failed | 1 status check, then 1 resend on the fallback (illustrative) | Engineering lead |
| Limit exceeded (daily count cap reached) | Route the rest of the day to the next rail and tell operations | 0 on the capped rail | Operations |
| Rail downtime | Queue the payment and tell the customer when it will go | 1 automatic retry when the rail is back (illustrative) | Operations |
| Recipient refused (mandate cancelled or account closed). Insufficient funds on an instalment is handled here too | Do not retry on the same day. Notify the customer the same day. For insufficient funds, follow the retry table in the account spec | 0 for a cancelled mandate or closed account. For insufficient funds, up to 2 retries, after 3 days and after 5 days (illustrative, as the account spec retry table) | Operations |

## Cost model

| Use case | Option | Payments | Fee | Failures | Cost per failure | Monthly cost |
|---|---|---|---|---|---|---|
| Bulk payout | Next-day batch (primary) | 40,000 | 0.60 | 800 | 15 | 36,000 |
| Instalment | Batch debit mandate (primary) | 60,000 | 0.30 | 4,200 | 15 | 81,000 |
| Disbursement | High-value same-day (primary) | 50 | 25.00 | 1 | 15 | 1,265 |

Total monthly rail cost: 118,265 units (illustrative), plus up to 5,040 if failed instalments are presented again on the fallback.

## Reversibility

Not run at this depth. Default: see the reference table.

## Access path

- Stage today: sponsored access (default).
- Break-even test result: not run at this depth.
- Target date and owner: none set.

## Readiness checklist

| Item | Status |
|---|---|
| Per-payment and daily limits confirmed with the sponsor | Not started |
| Failure classes connected to alerts | Not started |
| Fallback tested with a test payment | Not started |
| Duplicate protection tested | Not started |
| Daily reconciliation running | Not started |
| Customer message for each failure class | Not started |
| Cost model reviewed by the finance owner | Not started |
| Compliance check for each rail in the market | Not started |

## Decisions and owners

- Instalment primary is the batch debit submitted a day early (18,000 units a month cheaper, about 2,400 more returned debits a month). The PM confirms after the collections lead reviews the customer impact. Owner: the PM.
- Access path: sponsored, default. Owner: the PM, to confirm.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Instant transfer failure rate | 0.5% | Placeholder ⚠ |
| Batch debit mandate failure rate | 7% | Placeholder ⚠ |
| Next-day batch failure rate | 2% of payments | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- Sponsor fees, limits and the daily count cap are illustrative and unconfirmed.
- Retry counts in the failure table are illustrative. The engineering lead and operations lead have not confirmed them.
- Volumes are default estimates. Replace them with the team's forecast.
- Failure rates are illustrative and unconfirmed: payout 2% and 0.5%, instalment 7% and 3%, disbursement 2%. They stay as gaps until the sponsor's returns data replaces them.
- Cut-off times are not set.
- Reversibility controls and the readiness checklist were not run at Standard depth.
- Direct access test not run (Full pack only).
- Regulation check and privacy check not done by the owners.
```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Quick check:** "Customers send money to saved contacts from our app. Which rail is primary, and what is the fallback?"
2. **Standard plan:** "We pay 25,000 suppliers a month and collect a weekly subscription from 80,000 customers. Compare the rail mix."
3. **Full pack:** "We are considering direct access to the rail our instant payments use. Run the break-even test with an annual cost of 4,000,000 units and a saving of 0.15 units per payment."
