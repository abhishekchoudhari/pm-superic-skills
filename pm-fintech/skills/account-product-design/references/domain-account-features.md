# Account features: field-level rules

Use this module when you write the detail behind the sections of `account-product-design`. Values are illustrative. Replace them with your provider's limits and your owners' figures.

## Balance

- Available balance = ledger balance less holds (card authorisations, pending debits, reserved amounts).
- Show available balance as the main figure.
- Show holds on their own line, for example: "Available: 42,300. Holds: 1,200."
- Balance by text message, if offered: return the available balance and the time it was read.
- Show the last five transactions on the home screen without a tap.

## Transaction record

Every line carries:

| Field | Rule |
|---|---|
| Timestamp | Date and time, not date only |
| Merchant name | Cleaned from the raw network name (raw text to a readable name) |
| Amount | Signed, with currency |
| Balance after | The available balance after this line |
| Status | Posted, pending, failed or reversed |

Default view: the latest 60 lines, with older lines loaded on scroll.

Search: by merchant, amount range, date range and category.

## Statements and export

- Export in one common format (spreadsheet or document) for a recent window, free of charge (illustrative: 90 days).
- Older records: by request, with a stated response time (illustrative: 72 hours).
- Keep the archive for the period your compliance owner sets. Confirm the format with them.

## Cards

Virtual card, issued on activation:
- Card number, security code and expiry visible only after strong authentication.
- International use off by default. The customer switches it on with an extra confirmation step.

Controls, each switched on or off on its own:
- Online purchases
- Cash withdrawal (physical card only)
- Contactless payment
- International use
- Recurring merchant payments
- Merchant category restrictions (customer chooses categories)

Physical card:
- Dispatch within 24 hours of activation (illustrative).
- Activation by PIN set at a machine or an in-app code.
- First replacement free. Later replacements at a fee the owner sets.

Cash withdrawal (only with a physical card or a cardless cash method):
- Free allowance per month at partner machines (illustrative: 5).
- Fee at other machines after the allowance (illustrative: 20 units).
- Limit per withdrawal and per day, editable by the customer up to the daily limit.

## Transfers

| Transfer type | Confirm before send | Fee | Notes |
|---|---|---|---|
| Instant | Yes, with payee name check | None | Settles in seconds. Mostly 24/7 |
| Next-day batch | Yes | None | Settles on the next business day |
| High-value same-day | Yes, with a second confirmation above a set amount | Low fixed fee | Minimum amount applies |
| Own account | No, for own accounts with a balance check | None | Immediate |

New payee: a short confirmation delay (illustrative: 30 seconds) and a clear name check. Trusted after 3 successful transfers (illustrative).

## Recurring payment mandates

Two instruments:
- Standing order: the bank sends each payment on the customer's instruction. The bank retries by the table in the main skill, Step 5.
- Payee debit mandate: the payee collects up to a maximum per debit. The bank does not retry. It tells the customer after each failed presentation.

Creation fields:
- Payee name and payee account identifier
- Maximum per debit (payee debit) or amount (standing order), never above the daily limit in force on the debit date
- Frequency
- Start date
- End date, or "until cancelled"
- Confirmation with a one-time code

States: requested, pending confirmation, active, retrying (standing order only), suspended, cancelled.

Notices: on activation, on each failure, on suspension, on cancellation.

Dispute route for a payee debit the customer did not authorise: written in the spec, with the response time from the operations owner.

## Dormancy

1. Trigger: no customer-initiated transaction for the set period (illustrative: 24 months).
2. Warning: two channels, at the lead time (illustrative: 3 months before).
3. Dormant: cards disabled, recurring instructions paused, no new debits.
4. Reactivation: one customer-initiated transaction, in either direction.
5. Owner of the dormant balance rules: compliance and operations, jointly.

## Closure

1. Customer requests closure in the app.
2. Summary shows what stops: cards, recurring instructions, transfers, statements.
3. Customer confirms. Feedback is optional.
4. Account closes within the stated time (illustrative: 5 working days).
5. Balance returns to the verified external account within the stated time (illustrative: 48 hours).
6. Virtual card closed at once. Physical card: customer told to destroy it.
7. Records kept for the period the compliance owner sets.

## Forced closure

Allowed only for reasons on the list the compliance owner approves. Needs compliance sign-off. The customer is told the reason in writing, unless the compliance owner says it cannot be shared. The balance goes to a verified account.

## Protection and monitoring checklist

Each item needs a value from its owner before launch:

- Unauthorised transaction reporting window and liability cap (compliance)
- Complaint response time (operations)
- Dispute filing window (operations)
- Monitoring thresholds for new accounts and fast balance growth (financial crime team)
- Reports to be filed, their route and their timing (compliance)

> Regulation check: ask your compliance owner which of these items apply in each market, which values are required, and which reports are needed. This skill does not state the rule, the values or the reporting route.
