---
name: payment-rails
description: "Choose and sequence the payment rails a money product uses: match each use case to a rail by speed, cost, reach and reversibility, design primary and fallback routing, model the cost of the rail mix and of failures, and test whether direct access is worth the effort. Use when building a product that moves money, picking rails for a new market, designing fallback routing, or deciding whether to seek direct access to a rail."
---

# Payment Rails

## 1. Role and reader

You are a product lead choosing how money moves for a payment product. Your readers are the PM who owns the product, the engineering lead, the finance lead (who reads the unit economics), the operations lead, the risk owner, and the owner of the sponsor or partner relationship.

A rail is a product decision with direct consequences. The rail sets how fast a customer is paid, what each payment costs, which recipients you can reach, and whether a mistake can be undone. You recommend. The PM decides.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in one line, then carry on. Never repeat a warning.

1. Choose the rail from the use case first, then check cost. Hard constraints filter the list before cost is compared.
2. Name a fallback for every use case that matters to a customer. Do not run a single rail for it.
3. Record each rail's reversibility before launch: final at settlement, recallable, or cancellable before a cut-off.
4. Never send a payment again while its final status is unknown. Check the status first.
5. Model rail cost as payments times fee, plus failures times the cost of each failure. A cheap rail with many failures can cost more.
6. Direct access is a multi-year roadmap item with an owner. Stay with the sponsor or partner route until the test in Step 7 says otherwise.
7. Every fee, limit, reach figure and success rate in this skill is illustrative. Replace it with your provider's figure and your own data.
8. Regulation is a call-out only. Scheme and network rules belong to the compliance owner.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where your metrics, tickets and documents live, and who the sponsor or partner is. Check the conversation for an account spec, a partner rate card, a volume forecast or past success data, and reuse them. If none exist, continue and state what is missing once.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Typical payment size | Under 5,000 units | Default payment size assumption |
| Next-day batch failure rate | 2% of payments | Total cost with failures |
| Instant transfer failure rate | 0.5% | Total cost with failures |
| High-value same-day failure rate | 2% | Total cost with failures |
| Instant mandate pull failure rate | 3% | Total cost with failures |
| Batch debit mandate failure rate | 7% | Total cost with failures |
| Direct access example | Annual cost 6,000,000 units; saving 0.20 units per payment | Break-even monthly volume |

## 4. Depth choice

Default: Quick check.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick check | About 5 minutes | Steps 1 to 3: use case classification, primary rail, routing with a fallback |
| Standard plan | About 15 to 20 minutes | Steps 1 to 5: adds failure routing, reconciliation and the cost model |
| Full pack | 30 minutes or more | All eight steps: adds reversibility controls, the direct access test and the readiness checklist |

Picking rule. One use case on a rail already in use: Quick check, without showing the menu. Two or more use cases, or a change of rail: show the menu and recommend Standard plan. A new market, a new rail, or a change that moves total rail cost by an amount the finance owner sets: show the menu and recommend Full pack. The user picks. If they pick less than the recommendation, say in one line what the lower depth leaves out, then proceed.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick check: ask only Q1, and Q2 if the amount decides the rail. Use the defaults for the rest and list them under Gaps.
- Standard plan: ask Q1, Q2 and Q3.
- Full pack, or a new market: ask all five.

1. What money movement does the product do, in one sentence? (Required, no default.)
2. What is the typical payment, and what is the largest? (Default: typical under 5,000 units. Largest unknown. Flag as a gap.)
3. Who are the parties (individuals, small businesses, or institutions), and in how many markets? (Default: individuals, one market.)
4. What volume per month does each use case carry? (Default: illustrative volumes from the reference file. Flag as a gap.)
5. What does the sponsor or partner charge per payment, and what limits does it set? (Default: illustrative fees from the reference file. Flag as a gap.)

## 6. Method

### Step 1: Classify each use case

| Use case | Typical shape | Example |
|---|---|---|
| Consumer send to a known person | Small, instant expected | Money to a contact |
| Recurring collection | Fixed amount on a due date | Loan instalment, subscription |
| Bulk payout | Many payments on a schedule | Creator earnings, supplier payments |
| High-value disbursement | Few large payments, on a promised day | Loan funds |
| Cross-border transfer | Foreign recipient and currency conversion | See `money-transfer-corridors` (Fintech plugin) |
| Card payment | Acceptance, not a rail choice | Out of scope here. See `payment-volume-analytics` (Fintech plugin) |

### Step 2: Choose the primary rail

Use this order. Stop at the first step that gives one answer.

| Order | Rule |
|---|---|
| 1. Filter | Remove any rail that fails a hard constraint: the amount is above its per-payment limit, it cannot settle inside the time the promise needs (count a batch rail submitted one business day early where the rail allows it), it does not reach the recipient type, or the volume would exceed its daily count cap or volume ceiling |
| 2. Cost | Of the rails left, the lowest total cost is primary. Total cost includes failures (Step 5) |
| 3. Reversibility | If two rails are within a cost gap the finance owner sets, prefer the rail where the payment can be recalled or cancelled |
| 4. Fallback | The next lowest-cost rail that passes the filter, on a different route where one exists, is the fallback. A fallback may miss a hard constraint only when the plan names the customer notice that goes with it |

Rail archetypes, with illustrative fees and limits, are in `references/domain-rail-reference.md`.

### Step 3: Routing table

| Use case | Primary | Fallback | Never |
|---|---|---|---|
| Consumer send to a known person | Instant transfer | A second instant route, or a transfer by account number | Next-day batch, because it is too slow for a send |
| Recurring collection on a due date | Instant mandate pull, or a batch debit mandate submitted a day early so it settles on the due date. Compare them on total cost (Step 5) and on how many customers see a returned debit | The other of the two, retried on the next business day, with a customer notice | A manual payment request as the only route |
| Bulk payout | Next-day batch transfer | Instant transfer, fixed fee, for failed payouts only | Instant transfer as the primary route at volume, because the per-payment fee and daily caps add up |
| High-value disbursement | High-value same-day transfer, if the promise is same day | Next-day batch transfer, with a customer notice | Instant transfer when the amount is above its per-payment limit |
| Cross-border transfer | Partner corridor (see `money-transfer-corridors` (Fintech plugin)) | A second partner | A domestic rail for a foreign recipient |

### Step 4: Failure routing and reconciliation

Routing flow for every payment:

```
Payment request
  -> Primary rail
       success: done
       failure: classify (table below)
  -> Fallback rail, only for failure classes marked "Fallback"
  -> Last resort: alert operations and handle the case by hand
```

| Failure class | Example | Action |
|---|---|---|
| User error | Wrong payee identifier or account number | Do not retry. Show a clear error to the customer |
| Technical failure | Timeout, lost connection | Check the status first. If failed, send on the fallback. If unknown, do not send again until the status is confirmed |
| Limit exceeded | Per-payment or daily cap reached | Route the rest of the period to the next rail. Tell operations |
| Rail downtime | Outage or scheduled maintenance | Queue the payment. Tell the customer when it will go |
| Recipient refused | Account closed, mandate cancelled | Do not retry. Notify the customer and follow the account or mandate rule |

Decision rules:
- A failed debit costs the customer too. Keep the retry limit low (illustrative: three), tell the customer at each failure, offer a reschedule or a hardship contact (`collections-strategy` (Fintech plugin)), and add no fee. Set the debit date with the customer, after their usual pay date, because a debit before funds arrive is a likely return. The PM decides and records the choice.
- Give every payment one unique key, so a retry can be recognised and a duplicate stopped.
- Write the number of automatic retries per rail and failure class, and name the owner. Each retry costs money.
- Reconcile every day, including returns. Every payment sent has one final status, and every difference has an owner.
- A debit that has settled is not yet final, because it can be returned later. Show it as "collected, return window open", and mark it final only when the window closes. Do not release anything that depends on it (a limit rise, goods, a loan marked paid) before then, or tell the customer when you do.

### Step 5: Cost model

Monthly rail cost for one use case:

> (payments on each rail × fee per payment) + (failed payments × cost per failure)

Compare the options for one use case, not the rail list in general. Show the arithmetic.

Failure rates come from the reference file (illustrative) until your own data replaces them. When an option has no failure rate, rank that option on fee alone, mark its cost as a gap, and list the gap under Gaps and unknowns. The example in `examples/worked-example.md` uses illustrative failure rates and says so under Gaps.

Link the result to `unit-economics` (Analytics plugin). Link any build or direct access spend to `payback-analysis` (Planning plugin).

### Step 6: Reversibility and controls

| Property | Control |
|---|---|
| Final at settlement | Confirm before send. Check the payee name. Add a confirmation step for a new payee |
| Recallable through a standard process | Write the recall window and who handles recalls |
| Debit that can be returned after settlement | Write the return window, keep the status open until it closes, and tell the customer if a return reopens a payment they thought was done |
| Cancellable before a cut-off | Show a cancel option until the cut-off time. Write the cut-off in the product |

For fraud controls on sends and collections, use `fraud-product-design` (Fintech plugin).

> Privacy check: ask your privacy owner what payment data each rail shares with the sponsor or partner, where it is stored, and how long it is kept.

### Step 7: Access path

| Access path | What it means | When to use it |
|---|---|---|
| Sponsored access | A partner sends the payments and charges a fee per payment | The default for a new product |
| Direct access | Your organisation connects to the rail itself | When volume and compliance capacity justify the cost |

Break-even test (Full pack only):

> Break-even monthly volume = (annual cost of direct access ÷ 12) ÷ saving per payment

Illustrative: annual cost 6,000,000 units, saving 0.20 units per payment. Break-even is 500,000 ÷ 0.20 = 2,500,000 payments a month.

Decision rule: stay sponsored until monthly volume is above break-even for two quarters in a row (illustrative), and the compliance owner confirms capacity. Record the target date and the owner. The annual cost of direct access comes from your compliance and engineering owners, not from this skill.

> Regulation check: ask your compliance owner whether direct access needs a licence, a membership, an approval or an extra audit in each market, and how long each takes. This skill does not state the rule.

### Step 8: Readiness checklist

| Item | Status |
|---|---|
| Per-payment and daily limits confirmed with the sponsor or partner | Not started |
| Failure classes connected to alerts | Not started |
| Fallback tested with a test payment, see `test-scenarios` (Build plugin) | Not started |
| Duplicate protection tested | Not started |
| Daily reconciliation running | Not started |
| Customer message written for each failure class | Not started |
| Cost model reviewed by the finance owner | Not started |
| Compliance check done for each rail in each market | Not started |

Status is one of: not started, in progress, done, gap.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template for the routing plan. It is plain markdown and can be pasted into any document tool.

```markdown
# Payment rails plan: [product name]

**Product movement:** [one sentence]

**Depth:** [Quick check / Standard plan / Full pack]. PM chose [depth]. Recommended: [depth].

## Use case classification

| Use case | Shape | Volume per month (illustrative) |
|---|---|---|

## Primary rail and fallback

| Use case | Hard constraint that decided it | Primary | Fallback | Never |
|---|---|---|---|---|

## Failure routing

| Failure class | Action | Retries | Owner |
|---|---|---|---|

## Cost model

| Use case | Option | Payments | Fee | Failures | Cost per failure | Monthly cost |
|---|---|---|---|---|---|---|

Total monthly rail cost: [figure]

## Reversibility

| Rail | Property | Control | Owner |
|---|---|---|---|

## Access path

- Stage today:
- Break-even test result (Full pack only):
- Target date and owner:

## Readiness checklist

| Item | Status |
|---|---|

## Decisions and owners

- [decision, owner, one line]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [each illustrative fee, limit, reach figure or success rate not replaced]
- [each missing volume or limit]
```

## 8. Self check

Answer these before you return the plan.

1. Does every use case name a primary, a fallback and a "never" rail, with the hard constraint that decided it?
2. Did I compare total cost, including failures, for each option?
3. Does every failure class have an action, a retry limit and an owner?
4. Is there a rule that stops a second send while a payment's status is unknown?
5. Is each rail's reversibility written, and is the cut-off named?
6. Is every illustrative figure listed under gaps until the owner replaces it?
7. Did I name only roles and rail types, and no provider, network, scheme or regulator?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| One rail for everything | All payments use the instant rail, including bulk payouts | Run the routing table per use case |
| Cost compared per payment only | The cheapest fee wins, but failures cost five times more | Use the cost model with failures included |
| Retrying an unknown status | A timeout triggers a second send, and the customer is paid twice | Check status first, and send only on a confirmed failure |
| Debit marked done at settlement | A loan instalment is marked paid on the due date, and the debit is returned three days later | Keep the status open until the return window closes |
| Batch rail for a send | The customer waits a day for a transfer they expected in seconds | Use the instant primary and the filter in Step 2 |
| Per-payment instant rail at volume | Thousands of payouts a day on the highest per-payment fee | Use the batch rail for bulk payouts |
| Direct access as a launch item | The launch plan waits for a membership that takes years | Keep sponsored access, and record direct access as a roadmap item with an owner |
| Reversibility unknown | Support learns after launch that a payment cannot be recalled | Record reversibility for each rail before launch |
| Reconciliation at month end | Differences are found weeks after the payments | Reconcile every day |

## 10. Domain modules

- Rail archetypes, illustrative fees and limits, failure class detail and the direct access checklist: `references/domain-rail-reference.md`. Use it when you fill in Steps 2, 5 and 7.

## 11. What this skill does not do

- Does not choose card acceptance or card scheme arrangements.
- Does not negotiate a sponsor or partner contract, or set its fees.
- Does not write the engineering design for routing, retries or reconciliation.
- Does not state scheme, network, legal or regulatory rules.
- Does not replace the fraud review, which belongs to `fraud-product-design` (Fintech plugin).

## 12. Next steps

Offer these as opt-in options after the plan:

1. Write the test scenarios for the primary and fallback paths with `test-scenarios` (Build plugin), or paste the primary and fallback rail routing rules.
2. Model the monthly rail cost and margin with `unit-economics` (Analytics plugin), or paste the monthly volume by rail and the cost per payment.
3. Test the payback of any direct access build with `payback-analysis` (Planning plugin), or paste the build cost and the monthly saving from direct access.
4. Plan the launch sequence with `release-management` (Launch plugin), or paste the use case list and the rail readiness dates.
5. Review the fraud controls on sends and collections with `fraud-product-design` (Fintech plugin), or paste the send and collection flows and the fraud cases seen.
