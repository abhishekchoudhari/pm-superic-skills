# Financial products: launch readiness module

Use this file when the launch moves money, holds balances, lends, or opens accounts. SKILL.md section 10 points here. Add these items and metrics to the plan. They sit on top of the core method and do not replace it.

Every number here is illustrative. Replace it with the team's own baseline before the phase starts.

## 1. Extra readiness items

Add these to the readiness table in SKILL.md step 1.

| Workstream | Item | Needed by |
|---|---|---|
| Partners | Banking or payment partner named, with written service levels for uptime, response time and fees | Internal |
| Partners | Split of responsibility agreed in writing: who runs identity checks, screening, complaints and account safety | Internal |
| Partners | Incident path with the partner's on-call engineering contact | Internal |
| Partners | Physical card supplier and delivery time confirmed, if cards are part of the launch. Print and delivery time is a lead time to confirm with the supplier (four to six weeks, illustrative) | Limited |
| Operations | Process for failed payments, refunds and disputes, with a named owner and a time limit | Internal |
| Operations | Correction process for a wrong or duplicate transaction, with a named owner and deputy | Internal |
| Support | Complaint handling with an escalation path to the owner who answers for the product | Internal |
| Product | Limits per user (for example, transfer or balance caps) set, tested, and visible to the user | Internal |
| Product | Fail-safe rule: if a user's status is unknown, the money feature stays off | Internal |
| Legal | Identity and screening requirements mapped with the compliance owner | Demand |
| Legal | Data retention periods set with the privacy owner | Demand |

> Regulation check: ask your compliance owner which approvals, licences, notices, complaint rules and customer limits apply in this market, and whether a partner's own approval is needed before your customers can use its accounts. This skill does not state the rule.

## 2. Phase changes

- **Internal phase.** Use internal users making small real transactions on the production systems. A test environment does not show how the partner and the ledger behave together. Small means an amount the company can absorb if something goes wrong.
- **Limited phase.** Run a daily check that your ledger matches the partner's totals. Recommend starting the phase once the check has run cleanly for at least five working days (illustrative). If the owner starts earlier, the owner records the choice.
- **Open phase.** Keep the same checks running. Any pause or rollback needs the correction process from section 1 to be named.
- **Gates.** Recommend holding the phase on one confirmed wrong balance. Fixing it is the gate, not the calendar. The owner decides and records the choice.

## 3. Extra launch metrics

Add these to the targets table in SKILL.md step 3.

| Metric | Illustrative target | From phase |
|---|---|---|
| Ledger and partner totals that do not match, unexplained | Zero at the end of each day | Limited |
| Duplicate transactions | Zero | Internal |
| Failed or stuck transactions as a share of all transactions | Below 1%, and falling each week | Limited |
| Payment success rate | At least 99.5% | Open |
| Refund and dispute rate | Team baseline. A rise above baseline triggers a review. | Open |
| Partner limit breaches | Zero | Open |

## 4. Launch-day call-out

> Regulation check: ask your compliance owner how long records and complaints must be kept in this market, and which rules apply to a customer who asks for their records after leaving. This skill does not state the rule.
