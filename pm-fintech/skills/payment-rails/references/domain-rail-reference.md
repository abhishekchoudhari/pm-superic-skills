# Rail reference: archetypes, illustrative values and access checklist

Use this module with `payment-rails`, Steps 2, 5 and 7. Every fee, limit, speed and reach figure is illustrative. Replace each with your sponsor or partner's rate card and your own measured data. Fees are in your currency units.

## Rail archetypes

| Archetype | Speed | Fee per payment (illustrative) | Reach | Reversibility | Per-payment limit | Best for |
|---|---|---|---|---|---|---|
| Instant transfer, low fee | Seconds, around the clock | 0.00 | Recipients your identifier reaches. Measure it | Final at settlement | Low. Daily count cap for business senders (illustrative: 200 payments a day) | Consumer sends, refunds, small volumes |
| Instant transfer, fixed fee | Seconds, around the clock | 3.00 | Broad | Final at settlement | 100,000 a payment (illustrative). Replace with the provider's limit | Sends above the low-fee limit, or as a fallback |
| Instant mandate pull | Seconds, on the due date | 1.20 | Accounts that accepted the mandate | Cancellable until the cut-off. After settlement it may be returned within a window. Write the window | Set by the mandate | Recurring collections that must land on the due date |
| Batch debit mandate | Next business day | 0.30 | Accounts that accepted the mandate | Recall through a standard process. Returns arrive after settlement. Write the window | Set by the mandate | Collections where a one-day delay is allowed, or submitted a business day early to land on the due date |
| Next-day batch transfer | Next business day | 0.60 | Broad | Cancellable until the batch cut-off | High. Set by provider | Bulk payouts, non-urgent transfers |
| High-value same-day transfer | Same business day | 25.00 | Broad | Final at settlement | Highest, with a minimum | Large disbursements with a same-day promise |
| Partner corridor | Set by partner | Set by partner | Corridor-specific | Set by partner | Set by partner | Cross-border transfers. See `money-transfer-corridors` (Fintech plugin) |

Cut-off times: write the cut-off for every batch rail into the product copy and the customer message. A payment after the cut-off moves to the next batch.

## Default volumes and costs

If no volume is given, use 100,000 payments a month across all use cases, split by the team's estimate (illustrative). Cost per failure (illustrative): 15 units, covering support time and the handling of a retry or a return.

Failure rates by rail, for the cost model in Step 5 (illustrative, replace with the sponsor's returns and your own reconciliation data):

| Rail | Failure rate (illustrative) | Used for |
|---|---|---|
| Next-day batch transfer (bulk payouts) | 2% of payments | Bulk payouts |
| Instant transfer, fixed fee | 0.5% of payments | Bulk payout fallback comparison |
| High-value same-day transfer (disbursements) | 2% of payments | Loan disbursements |
| Instant mandate pull (instalments) | 3% of payments | Loan instalment collection, comparison and fallback |
| Batch debit mandate (instalments, submitted a day early) | 7% of payments | Loan instalment collection, primary option |

## Failure notes by rail

| Rail type | Typical failure | Routing note |
|---|---|---|
| Instant | Recipient unreachable, timeout | Check status before any resend |
| Instant mandate pull | Insufficient funds, mandate changed | Notify the customer the same day. Follow the retry table in the account spec (`account-product-design`, Fintech plugin) |
| Batch | Return after settlement | Reconcile the return the next business day. Keep the payment open until the return window closes |
| High-value same-day | Missed cut-off | Move to next-day batch with a customer notice |

## Direct access checklist

Use this list in Step 7 (Full pack). Each item has an owner. The skill does not estimate the values.

| Item | What to write | Owner |
|---|---|---|
| Membership or approval needed | Requirements in each market, and time to approve | Compliance |
| Integration effort | Engineering estimate in person-months | Engineering lead |
| Reconciliation capacity | Who reconciles direct files, and at what volume | Operations lead |
| Annual cost of direct access | Fixed cost, running cost, audit cost | Finance lead |
| Saving per payment | Sponsor fee less direct cost, per payment | Finance lead |
| Volume forecast for 24 months | Monthly payments, by use case | Product lead |
| Exit terms with the sponsor | Notice period and any minimum volume | Partner owner |

Break-even monthly volume = (annual cost of direct access ÷ 12) ÷ saving per payment.

> Regulation check: ask your compliance owner which membership, licence, approval or audit applies to direct access in each market, and how long each takes. This skill does not state the rule.
