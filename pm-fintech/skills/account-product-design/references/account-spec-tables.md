# Account spec tables

Illustrative tables for account product design: tiers, opening funnel, verification methods, core features, transfers, protection items and launch metrics. Every value is illustrative. Replace it with your provider's limits, your baseline and your owners' figures. Step numbers in this file refer to the steps of the parent skill.

## Starting tier structure (illustrative)

Starting structure (illustrative):

| Tier | Minimum balance | Daily transfer limit | Monthly fee | Status |
|---|---|---|---|---|
| Entry | None, only if the provider agrees in writing | Low, set from Step 4 | None | v1 default for every new customer |
| Plus | None | Higher | Low fixed fee | Deferred, added only if the Step 1 case holds |
| Business | Set by provider | Higher | Set by provider | Out of scope for v1 |

## Opening funnel stages

| Stage | Target (illustrative) | Launch metric in Step 8 | Your baseline |
|---|---|---|---|
| Install to identity check started | Above 60% | None (funnel only) | Team baseline needed |
| Check started to submitted | Above 80% | None (funnel only) | Team baseline needed |
| Submitted to approved | Above 90% | Opening completion | Team baseline needed |
| Approved to first transaction within 7 days | Above 65% | Activation | Team baseline needed |
| Install to first transaction, overall | Above 28% | None (funnel only) | Team baseline needed |

## Verification methods

| Method | Expected completion | Cost per check (units) | On failure |
|---|---|---|---|
| Official digital document lookup, where your region offers one | 85% | 1 | Next method |
| Automated document and data check | 90% | 3 | Next method |
| Document upload, queued for review | 65% | 15 | Live agent review |
| Live agent video review | 80% | 40 | Manual case review |

## Core features and transfer types

| Feature | Rule | Limit or fee (illustrative) |
|---|---|---|
| Balance | Main figure is available balance. Holds on their own line | None |
| Transaction history | Each line has a timestamp, a cleaned merchant name, amount, balance after, and status (posted, pending, failed, reversed) | None |
| Export | Recent window free. Older records by request, with a stated response time | 72 hours response |
| Cards | Each control (online, cash for a physical card, contactless, international, recurring, merchant category) switches on its own. International off by default | Replacement card fee set by owner |
| Cash withdrawal | Only when a physical card or a cardless cash method exists. Free allowance per month at partner machines. A fee at others | Allowance of 5 a month, fee of 20 units |

Transfers (archetypes, values set by your provider):

| Transfer type | Settlement | Availability | Limit per payment | Fee |
|---|---|---|---|---|
| Instant transfer | Seconds | 24/7 | Set by provider | None |
| Next-day batch transfer | Next business day | Business days | Higher | None |
| High-value same-day transfer | Same day | Business hours | Highest, with a minimum | Low fixed fee |
| Transfer to own account | Immediate | 24/7 | Account balance | None |

## Protection and monitoring items

| Item | What to write | Owner |
|---|---|---|
| Unauthorised transaction reporting window and liability cap | The value the compliance owner confirms | Compliance |
| Complaint response time | The value the compliance owner confirms | Operations |
| Dispute filing window | The value the compliance owner confirms | Operations |
| Monitoring: large debit on a new account | Review any single debit above a set amount on accounts under 90 days old (illustrative) | Financial crime team |
| Monitoring: fast balance growth | Review growth above a set amount in 7 days on accounts under 180 days old (illustrative) | Financial crime team |

## Launch metrics

| Metric | Definition | Day 30 target (illustrative) | Month 12 target (illustrative) |
|---|---|---|---|
| Opening completion | Identity check submitted to approved (the Step 3 stage) | Above 90% | Above 93% |
| Activation | Accounts with a first transaction (any posted debit or credit) within 7 days of approval, as defined in Step 3 | Above 65% | Above 68% |
| 30-day activity | Accounts with at least one transaction in any 30-day window | Above 50% | Above 58% |
| Debits per active customer | Debit transactions divided by monthly active customers | Above 12 | Above 20 |
| Mandate adoption | Active customers with at least one recurring instruction | Above 15% | Above 30% |
| First-pass verification | Approved without resubmission | Above 85% | Above 90% |
| Opening time | Median from install to account number | Under 90 minutes | Under 45 minutes |
| Support contact rate | Support contacts divided by openings | Under 8% | Under 5% |

## Recurring payment instruments

| Instrument | Who starts each payment | Who retries a failure |
|---|---|---|
| Standing order | The bank, on the customer's instruction (fixed payee, amount and date) | The bank, by the retry table below |
| Payee debit mandate | The payee collects, under the customer's authority, up to a maximum per debit | The payee may present again. The bank does not retry, and tells the customer after each failed presentation |

## Dormancy and closure values (illustrative)

Dormancy (values illustrative):
- Trigger: no customer-initiated transaction for 24 months.
- Warning: notify through two channels 3 months before the trigger.
- Effect: cards disabled, recurring instructions paused, no new debits.
- Reactivation: one customer-initiated transaction, in either direction.

Closure:
- Two steps: a request in the app, then a confirmation after a short summary of what will stop. Feedback is optional and never a condition of closing.
- Close within 5 working days (illustrative).
- Return the balance to the customer's verified external account within 48 hours of closure (illustrative).
- Close a virtual card at once. Tell the customer to destroy a physical card.

## Launch criteria (illustrative)

Launch criteria (illustrative, the owner decides and records the choice):
- Opening completion above 90% in a closed beta of at least 500 accounts.
- No open critical defect in the balance, transfer or mandate flows after a two-week stabilisation period.
- Provider uptime above 99.5% over the prior 30 days.
- Verification provider average processing time under 4 hours in testing.
- Compliance owner has signed off the customer disclosures.

## Funnel floors

One target per measure: where a stage maps to a launch metric, Step 8 uses the same day 30 target. The overall floor sits at or below the product of the four stage floors: 0.60 x 0.80 x 0.90 x 0.65 = 0.2808, so 28% (illustrative). If you change a stage floor, recompute the overall floor.

## Mandate creation

Creation: the customer enters the payee, the account identifier, the maximum per debit (payee debit) or the amount (standing order), the frequency, the start date and either an end date or "until cancelled". The customer confirms with a one-time code. Notify the customer when it activates. The maximum per debit cannot exceed the daily limit in force on the debit date, and the setup screen says so.

## Fee rules

Used in Step 4.

- Every fee needs an owner, a reason, a disclosure at the point of charge and a waiver rule.
- The revenue model in question 3 sets the waiver order. If the account earns card income only, waive first the fees that discourage card spend, because card spend earns the income, and keep the fee on cash withdrawals past the allowance, because cash earns nothing and costs money (illustrative judgement). If the account earns a fee, keep it and waive the others first. Whatever the model, waive a fee where the bank caused the problem or the customer is in hardship.

## Verification rules

Used in Step 3.

- Start with the cheapest method. Move down the list on failure.
- Allow up to three attempts on one method, then move on. Liveness checks follow the same rule.
- Send a case to the case-review queue only after the first two automated methods have failed. "Manual review" in this rule means that queue and nothing else.
- Record the completion rate of each method, and replace the illustrative figures within the first month.

## Mandate rules

Used in Step 5.

Failure handling for standing orders (illustrative): retry after 3 days, retry after 5 days, then suspend so that the customer reactivates it. Notify the customer at each failure, and on suspension give the reason and how to fix it.

- Never retry a standing order beyond these retries. Each retry costs money and the payee's goodwill.
- Cancelling either instrument takes effect the same day, in the app or through support.
- Let the customer dispute an unauthorised payee debit, with the refund route written in the spec (working rule 4 in SKILL.md).
- Set caps from observed use (illustrative: 10 standing orders and 30 payee debit mandates per account). A cap that blocks real bills does harm, so warn near the cap and give a way to ask for more. The cap is an operations choice.
