# Money movement and balances

Use this file when the change moves money or changes balances. SKILL.md section 10 points here.

The main risk is not a bad screen. It is a wrong balance, a lost payment, or a duplicate payment that the user cannot see until it is too late. Plan for those first.

## 1. Extra guardrails

Add these to the mission control table (SKILL.md step 4), in the side effects family, on top of the usual measures.

| Measure | Why it matters |
|---|---|
| Reconciliation breaks | Ledger and partner totals disagree. Money may be missing or counted twice. |
| Ledger mismatches | The balance a user sees differs from the ledger. |
| Duplicate transactions | The same payment is sent or recorded twice. |
| Failed or stuck transactions | Money leaves but does not arrive, or stays pending for longer than normal. |
| Partner limit breaches | A partner rejects or caps volume, and the flow stalls. |
| Refunds and disputes | A rise in refunds or disputes signals a wrong flow, even when errors look normal. |

Set a baseline for each measure before step one. A count of zero is a valid baseline. Write it down.

## 2. First step uses internal users

The first step uses internal users making real, small value transactions. Real means the money actually moves through the production rails. Small means an amount the company can absorb if something goes wrong.

Recommend against starting with a test environment for this step. Test results do not show how the partner and the ledger behave together.

## 3. Rollback limits

A switch can stop new transactions. A switch cannot undo a settled transaction.

Before step one, name:

- **The correction process:** the steps to reverse, adjust, or re-post an affected transaction.
- **Its owner:** the person who runs the correction, with a deputy.
- **Its time limit:** how fast affected users are made whole.

If the correction process is not named, recommend holding the first step. The PM decides, and records the choice and the owner in one line.

## 4. Rollback trigger

Roll back on one confirmed case of:

- An incorrect balance shown to a user, or
- A lost payment.

One confirmed case is enough. Recommend acting without waiting for a pattern.

## 5. Regulation check

> Regulation check: ask your compliance owner whether this change needs approval or notification in each market where it will be live. This skill does not state the rule.

> Privacy check: ask your privacy owner whether the change collects, shares or uses personal data in a new way.
