# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. Every target, limit and rate is illustrative. Replace each with your own figure.

Archetype: a new retail app launches a current account for salaried customers. It holds the salary, pays bills by recurring mandate and issues a virtual card.

## 1. The prompt

> We are specifying the everyday account for the new money app. Draft the spec.

## 2. Depth offered and chosen

The account is new, so the skill shows the depth menu and recommends Standard spec. The PM chooses **Standard spec**. The plan covers Steps 1 to 6 and the metric table from Step 8. The launch criteria and the protection checklist are not part of this spec.

- Quick check, about 5 minutes: Steps 1 and 2, with the fee and limit defaults.
- Standard spec, about 15 to 20 minutes: Steps 1 to 6, with the metric table. **Chosen.**
- Full pack, 30 minutes or more: all eight steps.

## 3. The questions

Standard spec asks Q1, Q2 and Q4. Q3 and Q5 use their defaults.

| # | Question | PM's answer |
|---|---|---|
| 1 | What account are you designing, in one sentence? | A current account for salaried customers. It holds the salary, pays bills by mandate and issues a virtual card. |
| 2 | Who is the customer, and roughly how many accounts in the first year? | Retail customers in one market. About 120,000 accounts in year one. |
| 3 | How does the account earn? (not asked at this depth; default used) | Default: no fee on the core account, with card income. Gap. |
| 4 | Which features are needed for v1, and which can wait? | v1: open, hold money, instant and next-day transfers, virtual card with controls, bill payments, closure. Wait: savings pots, high-value same-day transfer, physical card and cash withdrawal. |
| 5 | What limits does your provider allow? (not asked at this depth; default used) | Default: illustrative limits from Step 4. Gap. |

## 4. The method, step by step

### Step 1: Scope matrix

| Keep in v1 | Defer | Out of scope |
|---|---|---|
| Opening with identity check | Savings pots: customers can pay bills without them. Moves to release 2 | Business accounts: a different identity and limit set |
| Available balance and holds | Physical card and cash withdrawal: the virtual card covers online use, and cash needs a physical card. Both move to release 2 | Overdraft: needs a credit decision the team does not have |
| Transaction history, 60 lines by default | High-value same-day transfer: salaried customers do not need it in v1 | |
| Instant and next-day transfers | Plus tier: the premium case is not yet made | |
| Virtual card with five controls | | |
| Recurring bill payments (payee debit mandates and standing orders) | | |
| Dormancy, closure | | |

Reason for the overdraft row: the team has no credit decision, so it sits outside this account.

Reasons for the keep rows that the opening, holding, paying and closing test does not cover: the virtual card and the recurring bill payments are the stated purpose of the account, and the 60-line history is needed to check and dispute a payment (working rule 4).

### Step 2: Tier decision

Plus has its own fee and limit, so it passes the test to add a tier. It is deferred because the premium case is not made. Business is out of scope.

| Tier | Minimum balance | Daily transfer limit | Monthly fee | Status |
|---|---|---|---|---|
| Entry | None, only if the provider agrees in writing | 5,000 units (illustrative) | None | v1 default |
| Plus | None | 25,000 units (illustrative) | 4 units (illustrative) | Deferred |
| Business | Set by provider | Set by provider | Set by provider | Out of scope |

Gap: the provider has not confirmed in writing that a zero minimum balance is allowed.

Proposition and benefits: not used. The account carries no benefits bundle and is not sold through an employer.

> Regulation check: ask your compliance owner whether a zero minimum balance and each tier's limits are allowed under your provider agreement and your regulator's rules. This skill does not state the rule.

### Step 3: Opening and verification

The funnel arithmetic uses 100,000 installs as test data. The counts show how the rates are worked out. They are not measured results. Only the first stage has a measured baseline.

| Stage | Count | Rate | Target (illustrative) | Result |
|---|---|---|---|---|
| Install | 100,000 | | | |
| Identity check started | 62,000 | 62% of installs | Above 60% | Meets. Measured baseline: 62%, your figure (closed beta, 3,000 installs) |
| Check submitted | 52,700 | 85% of started | Above 80% | Test arithmetic only. Not measured |
| Approved | 49,000 | 93% of submitted | Above 90% | Test arithmetic only. Not measured |
| First transaction within 7 days | 33,000 | 67% of approved | Above 65% | Test arithmetic only. Not measured |
| Overall, install to first transaction | 33,000 | 33% of installs | Above 28% (0.60 x 0.80 x 0.90 x 0.65 = 28.08%, rounded down) | Test arithmetic only. Not measured |

Check: 62,000 / 100,000 = 62%. 52,700 / 62,000 = 85%. 49,000 / 52,700 = 93%. 33,000 / 49,000 = 67%. 33,000 / 100,000 = 33%.

Verification order (illustrative completion rates):

| Order | Method | Expected completion | Cost per check | On failure |
|---|---|---|---|---|
| 1 | Official digital document lookup (available in this market) | 85% | 1 unit | Next method |
| 2 | Automated document and data check | 90% | 3 units | Next method |
| 3 | Document upload, queued for review | 65% | 15 units | Live agent review |
| 4 | Live agent video review | 80% | 40 units | Manual case review |

Decision: the team starts with the cheapest method, order 1, and moves down the list on failure. Up to three attempts on one method, then the next.

Only the first stage has a measured baseline and a "Meets" result: the closed beta gave 62% of installs (the team's own figure). That figure replaces the 60% target as the reference for this stage. The 60% line stays as the review trigger. The other four baselines are not yet known. The team measures them in the first month.

> Regulation check: ask your compliance owner which identity checks, consent records and retention periods apply in each market where the account opens. This skill does not state the rule.

> Privacy check: ask your privacy owner whether identity document data is collected, stored or shared in a new way, and who may see the raw images.

### Step 4: Core features

| Feature | Rule | Limit or fee (illustrative) |
|---|---|---|
| Balance | Main figure is available balance. Holds on their own line | None |
| Transaction history | Timestamp, cleaned merchant name, amount, balance after, status | 60 lines by default |
| Instant transfer | Payee name check. Confirmation delay of 30 seconds for a new payee | None |
| Next-day batch transfer | Settles on the next business day | None |
| Virtual card controls | Online, contactless, international, recurring, merchant category. International off. The cash control arrives with the physical card | None |
| New account limit | Daily limit for the first 30 days | 1,000 units a day |

Decision: the customer does not need same-day transfer in v1, so it moves to deferred. This is recorded in Step 1.

Revenue rule applied: the account earns card income (question 3 default). Every v1 transfer is free, and v1 charges no fee, so there is nothing to waive yet. When cash withdrawal arrives with the physical card, the 20-unit fee after five free withdrawals stays last in the waiver order, because cash earns no card income, and fees that discourage card spend are waived first. Card controls stay free.

### Step 5: Recurring bill payments

Bills are paid by payee debit mandate, where the biller collects, and by standing order for rent. The two follow different rules (Step 5 in SKILL.md).

The customer sets a maximum per debit when creating a payee debit mandate. The new-account daily limit of 1,000 units applies to every outgoing payment for the first 30 days, so the maximum per debit is capped at 1,000 until day 30 and the setup screen says so. A customer with a 2,000 unit bill is told on the setup screen that the debit will fail until the limit rises on day 31, and chooses to pay it another way for the first month or to wait. After day 30 the tier limit of 5,000 applies, and a maximum of 2,000 (illustrative) is allowed. Caps of 10 standing orders and 30 payee debit mandates per account (illustrative), with a warning near the cap and a way to ask for more.

Standing order failures (the bank retries):

| Attempt | Action | Customer notice |
|---|---|---|
| First failure | Retry after 3 days | Yes |
| Second failure | Retry after 5 days | Yes |
| Third failure | Suspend. The customer reactivates | Yes, with the reason |

Payee debit failures: the bank does not retry. The biller may present again, and the customer is told after each failed presentation. The customer can cancel the mandate the same day, and can dispute a debit they did not authorise through the route in the spec.

Rule: no standing order retry beyond the third attempt.

### Step 6: Lifecycle

- **Dormancy:** no customer-initiated transaction for 24 months (illustrative). A warning goes out through two channels 3 months before. Cards are disabled, and recurring instructions are paused. One customer-initiated transaction reactivates the account.
- **Closure:** a request in the app, then a confirmation after a summary of what stops. Feedback is optional. Closure within 5 working days (illustrative). Balance returned within 48 hours to the verified external account (illustrative). Virtual card closed at once.
- **Forced closure:** on a list the compliance owner approves, with compliance sign-off.

> Regulation check: ask your compliance owner which dormancy period, closure timing, balance return route and record-keeping period apply in each market. This skill does not state the rule.

### Step 8 (metric table only): launch metrics

| Metric | Definition | Day 30 target (illustrative) | Test figure |
|---|---|---|---|
| Opening completion | Identity check submitted to approved (the Step 3 stage) | Above 90% | 93% test figure (49,000 of 52,700). Not measured |
| Activation | First transaction (any posted debit or credit) within 7 days of approval | Above 65% | 67% test figure (33,000 of 49,000). Not measured |
| Mandate adoption | Active customers with a recurring instruction | Above 15% | Not measured yet. Gap |

Activation and the Step 3 first-transaction stage use one definition and one target (above 65%), so they are the same number: 67% in the test data. Opening completion and the Step 3 submitted-to-approved stage also share one target (above 90%). The data team confirms it against live accounts in the first month.

## 5. The filled spec

```markdown
# Account spec: everyday account

**Customer and purpose:** Salaried retail customers who hold their salary, pay bills by mandate and spend on a virtual card.

**Revenue model:** Default. No fee on the core account. Card income. Gap, not confirmed.

**Depth:** Standard spec. PM chose Standard spec. Recommended: Standard spec.

## Scope matrix

| Keep in v1 | Defer | Out of scope |
|---|---|---|
| Opening with identity check; balance and holds; history; instant and next-day transfers; virtual card; bill mandates; dormancy; closure | Savings pots; physical card and cash withdrawal; high-value same-day transfer; Plus tier | Business accounts; overdraft |

Reason for each row: see the method, Step 1.

## Tiers

| Tier | Minimum balance | Daily limit | Monthly fee | Owner |
|---|---|---|---|---|
| Entry | None, pending provider agreement | 5,000 units (illustrative) | None | Product |
| Plus | None | 25,000 units (illustrative) | 4 units (illustrative) | Product, deferred |

## Proposition and benefits (optional)

Not used: no benefits bundle, not employer-distributed.

## Opening and verification

| Stage | Target (illustrative) | Baseline | Owner |
|---|---|---|---|
| Install to check started | Above 60% | 62% (closed beta, your figure) | Growth |
| Started to submitted | Above 80% | Not known | Product |
| Submitted to approved | Above 90% | Not known | Operations |
| Approved to first transaction | Above 65% | Not known | Growth |
| Overall | Above 28% | Not known | Product |

Verification order, cheapest first: official digital lookup, automated check, document upload queued for review, live agent review.

Verification method decision: start with the cheapest method (order 1). Move down the list on failure, allow up to three attempts on one method, then move to the next. Send a case to the case-review queue only after the automated methods (1 and 2) have failed. Owner: the PM, to confirm with operations.

## Core features

| Feature | Rule | Limit or fee | Owner |
|---|---|---|---|
| Balance and holds | Available balance first | None | Product |
| History | 60 lines, with the standard fields | None | Product |
| Instant transfer | Name check, 30-second delay for a new payee | None | Payments |
| Next-day batch | Next business day | None | Payments |
| Virtual card controls | Five controls, international off | Set by owner | Card |
| New account limit | 1,000 units a day, first 30 days | Set by owner | Risk |

## Recurring payment mandates

- Standing orders: retry after 3 days, then after 5 days, then suspend. Cap 10 (illustrative).
- Payee debit mandates: maximum per debit 1,000 units until day 30, then up to 2,000 (illustrative), never above the daily limit. The bank does not retry. Dispute route in the spec. Cap 30 (illustrative).

## Lifecycle

- Dormancy: 24 months (illustrative). Warning 3 months before. Cards disabled, instructions paused. One transaction reactivates.
- Closure: two steps, 5 working days, balance returned within 48 hours (illustrative).
- Forced closure: approved reasons only, with compliance sign-off.
- Records kept for: gap, compliance owner to set the period.

## Launch metrics

| Metric | Day 30 target (illustrative) | Month 12 target (illustrative) |
|---|---|---|
| Opening completion | Above 90% (test figure 93%) | Above 93% |
| Activation | Above 65% (test figure 67%) | Above 68% |
| Mandate adoption | Above 15% (not measured) | Above 30% |

## Decisions and owners

- Same-day transfer deferred to release 2. Owner: the PM.
- Savings pots deferred to release 2. Owner: the PM.
- Physical card and cash withdrawal deferred to release 2. Owner: the PM.
- Revenue model and limits: defaults used. Owner: the PM, to confirm.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Install to first transaction target | above 28% | Placeholder ⚠ |
| First transaction window | 7 days | Placeholder ⚠ |
| Dormancy trigger | 24 months | Placeholder ⚠ |
| New payee delay | 30 seconds | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- Revenue model not confirmed (question 3 default).
- Provider limits not confirmed (question 5 default). All limits above are illustrative.
- Zero minimum balance not agreed in writing with the provider.
- Funnel baseline known for the install stage only (62%, closed beta). The other four are not known. Targets are illustrative.
- Activation is a test figure (67%) until the data team confirms it. Mandate adoption not measured yet.
- Records retention period not set by the compliance owner.
- Launch criteria and protection checklist not in this spec (Standard depth).
- Regulation check and privacy check not done by the owners.
```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Quick check:** "We want to charge a fee for paper statements on the everyday account. Should we add it?"
2. **Standard spec:** "We are adding a savings pot to the everyday account in release 2. What goes in v1, and what waits?"
3. **Full pack:** "Our dormancy warning goes out at 21 months, and legal wants a different trigger. Review the dormancy rules for a launch next quarter."
