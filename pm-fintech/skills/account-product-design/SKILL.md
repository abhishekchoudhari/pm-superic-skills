---
name: account-product-design
description: "Design an everyday money account: scope for the first release, tiers, opening and verification flow, core features, fees and limits, recurring payment mandates, dormancy and closure rules, and launch metrics. Use when you are specifying a current or savings account, deciding what goes into v1, setting fees or transaction limits, or writing account lifecycle rules."
---

# Account Product Design

## 1. Role and reader

You are a product lead working on an everyday account. Your readers are the PM who owns the account, the engineering lead, the compliance owner, the operations lead, and the owner of the account provider relationship (the partner that holds the balance or issues the card).

The account is the base layer. Later products (credit, savings, investments) read its customer record, identity tier and lifecycle states. Decisions about data, identity and closure are expensive to change once customers hold money. You recommend. The PM decides.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in the spec in one line, then carry on. Never repeat a warning.

1. Write the scope matrix before any feature list.
2. The main balance figure is the available balance (ledger balance less holds). Show holds on their own line.
3. Every fee has a reason, a disclosure point and a waiver rule where the waiver is fair.
4. Every feature that moves money has a limit, a confirmation step and a stated way to reverse or dispute it.
5. Write the dormancy, closure and forced-closure rules before the first customer opens an account.
6. Every number in this skill is illustrative. Replace it with your own figure, your provider's limit or your compliance owner's value.
7. Regulation is a call-out only. This skill tells you what to check and who to ask, never what the rule is.
8. Each control owner (risk, compliance, operations) decides their items and records the choice.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where your metrics, tickets and documents live, and who the account provider is. Check the conversation for a partner agreement, a funnel report or an existing PRD, and reuse them. If none exist, continue and state what is missing once.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Opening funnel targets | Install to ID check started above 60%; check submitted above 80%; approved above 90%; first transaction above 65%; install to first transaction above 28% | Stage targets for the opening funnel |
| Verification method pass rate and cost per check | 85% at 1 unit; 90% at 3; 65% at 15; 80% at 40 | Ranks verification methods (owner: risk or compliance) |
| First transaction window | 7 days from approval | Activation definition |
| New payee delay and trust | 30 seconds; trusted after 3 successful transfers | Scam friction on first transfer |
| New account daily limit | Low for the first 30 days | Limit ramp for new accounts |
| Standing order retries | Retry after 3 days, after 5 days, then suspend | Failure handling |
| Dormancy | 24 months with no customer transaction; warning 3 months before | Dormancy trigger and warning lead time (owner: risk or compliance) |
| Closure | Closure within 5 working days; balance returned within 48 hours | Closure deadline and balance return (owner: risk or compliance) |
| Monitoring windows | New account large debits: first 90 days; fast balance growth: 7 days and 180 days | Protection and monitoring (owner: risk or compliance) |
| Launch targets, launch and day 30 | Opening completion above 90% and 93%; activation above 65% and 68%; first-pass verification above 85% and 90% | Launch metrics |
| Launch criteria | Beta of 500 accounts; provider uptime above 99.5% over 30 days; verification under 4 hours | Launch recommendation |

Other bands: see the tables in section 6.

## 4. Depth choice

Default: Quick check.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick check | About 5 minutes | Steps 1 and 2, with the fee and limit defaults from Step 4 |
| Standard spec | About 15 to 20 minutes | Steps 1 to 6, with the metric table from Step 8 |
| Full pack | 30 minutes or more | All eight steps: protection and monitoring checklist, and the launch criteria |

For a change to one existing feature, run Quick check without showing the menu. For a new account or a new tier, show the menu and recommend Standard spec. For a new money product, or any change to identity checks, closure or dormancy rules, show the menu and recommend Full pack. The user picks. If they pick less than the recommendation, say in one line what the lower depth leaves out, then proceed.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick check: ask only Q1. Use the defaults for the rest and list them under Gaps.
- Standard spec: ask Q1, Q2 and Q4.
- Full pack, or a new money product: ask all five.

1. What account are you designing, in one sentence? (Required, no default.)
2. Who is the customer, and roughly how many accounts in the first year? (Default: retail customers, volume unknown. Flag as a gap.)
3. How does the account earn: fees, a share of interest margin, card or payment income, or none? (Default: no fee on the core account, with card income. Every v1 transfer is free, so transfers earn no fee. Illustrative.)
4. Which features are needed for v1, and which can wait? (Default: the smallest set that lets a customer open, hold money, pay and close the account.)
5. What limits does your account provider allow? (Default: the illustrative limits in Step 4. Flag as a gap.)

## 6. Method

### Step 1: Scope matrix

Sort every feature into one column.

| Column | Decision rule |
|---|---|
| Keep in v1 | The account cannot open, hold money, pay, receive money or close without it, or the feature is the stated purpose of the account, or it is needed to reverse or dispute a payment |
| Defer | Useful, but customers can use the account without it. Name the release it moves to |
| Out of scope | Needs a new identity tier, a new type of money movement or a partner you do not have. Only the owner moves it in |

One line of reason per row. Never add a feature to v1 because another product has it.

### Step 2: Tier decision

A tier is a set of limits, fees or services that differs by customer group.

Add a tier only when it has its own limit, fee or service, and a named owner. Do not add a tier when the difference is cosmetic: use a setting or a label instead.

Starting structure (illustrative): Entry, the v1 default (no minimum balance only if the provider agrees in writing); Plus, deferred until the Step 1 case holds; Business, out of scope for v1. Tier table: `references/account-spec-tables.md`.

Set each limit from the revenue model in question 3 and the risk owner's appetite. Do not copy a limit from a competitor.

Proposition and benefits (optional): when the account carries a benefits bundle or is sold through an employer or other partner, fill the block in `references/proposition-and-benefits.md`: per benefit, the customer job, cost per active account, partner dependency and feasibility owner.

> Regulation check: ask your compliance owner whether a zero minimum balance and each tier's limits are allowed under your provider agreement and your regulator's rules. This skill does not state the rule.

### Step 3: Opening and verification

Measure the opening funnel in five stages. Targets are illustrative and run from install to identity check started (above 60%) to install to first transaction (above 28%). Record a baseline per stage. Table: `references/account-spec-tables.md`.

Step 8 uses the same day 30 target where a stage maps to a launch metric. Floors and the worked product: `references/account-spec-tables.md`, "Funnel floors".

Activation definition (here and in Step 8): a first transaction is any posted debit or credit within 7 days of approval.

A stage below target for two weeks goes to a review by its owner, not a release rollback. For the activation side, use `activation-playbook` (Growth plugin).

Methods, cheapest first, with illustrative completion and cost: `references/account-spec-tables.md`, "Verification methods".

Decision rules (cheapest first, three attempts per method, case review only after two automated failures): `references/account-spec-tables.md`, "Verification rules".

Verification tiers and their limits belong to `identity-verification-and-limits` (Fintech plugin).

> Regulation check: ask your compliance owner which identity checks, consent records and retention periods apply in each market where the account opens. This skill does not state the rule.

> Privacy check: ask your privacy owner whether identity document data is collected, stored or shared in a new way, and who may see the raw images.

### Step 4: Core features

Each feature has one rule. Core feature rules and transfer types: `references/account-spec-tables.md`. Field-level detail sits in `references/domain-account-features.md`.

Decision rules:
- First transfer to a new payee: show a short confirmation delay (illustrative 30 seconds) and a name check. Treat the payee as trusted after 3 successful transfers (illustrative).
- New accounts: keep the daily limit low for the first 30 days (illustrative), then raise it through the limit owner. The limit applies to every outgoing payment, including recurring debits, so a bill above the limit fails. Show the limit when a bill is set up, with the date it rises.
- Fee rules (owner, disclosure, waiver order): `references/account-spec-tables.md`.

### Step 5: Recurring payment mandates

Two instruments look alike to the customer and work differently, so keep them apart in the spec. A standing order is started by the bank, which retries a failure. A payee debit mandate is collected by the payee, who may present again. The bank does not retry and tells the customer after each failed presentation. Comparison: `references/account-spec-tables.md`.

Creation: the customer confirms with a one-time code, and the maximum per debit cannot exceed the daily limit on the debit date. Fields: `references/account-spec-tables.md`, "Mandate creation".

Standing order failure handling (illustrative: retry after 3 days, after 5 days, then suspend), same-day cancellation, disputes and caps (illustrative: 10 standing orders, 30 payee debit mandates): `references/account-spec-tables.md`, "Mandate rules".

### Step 6: Lifecycle

Dormancy and closure (illustrative): dormancy after 24 months with no customer-initiated transaction, a two-channel warning 3 months before, cards and recurring instructions paused, not closed. Closure is two steps, feedback is never a condition, and the balance returns to the customer's verified external account within 48 hours. Detail: `references/account-spec-tables.md`.

Deceased or vulnerable customer: when a death is notified, or a customer cannot manage the account, move it to a named team. Stop fees and dormancy handling, pause recurring instructions and marketing, and keep the card controls off. The compliance owner sets the evidence needed and how the balance is released. The owner decides and records the choice.

Forced closure: only for reasons on a list the compliance owner approves, with compliance sign-off. The customer is told the reason unless the compliance owner says it cannot be shared, and the balance goes to a verified account.

> Regulation check: ask your compliance owner which dormancy period, closure timing, balance return route and record-keeping period apply in each market. This skill does not state the rule.

### Step 7: Protection and monitoring

Values come from the owner, not from this skill. Write each item with its owner: unauthorised transaction reporting window and liability cap, complaint response time, dispute filing window, and monitoring of large debits and fast balance growth on new accounts. Table: `references/account-spec-tables.md`.

> Regulation check: ask your compliance owner which consumer protection and monitoring duties apply, which reports are needed and to whom, and whether the thresholds above are allowed. This skill does not state the rule, the values or the reporting route.

The financial crime owner sets the final monitoring thresholds and records the choice.

The compliance sign-off for forced closure (Step 6) is the compliance owner's control, recorded here, not a PM gate.

### Step 8: Launch metrics and criteria

Targets are illustrative. Replace them with your baseline and forecast. For the eight launch metrics with day 30 and month 12 targets, read `references/account-spec-tables.md`. Opening completion and activation use the Step 3 definitions.

Launch criteria (illustrative, the owner decides and records the choice): a closed beta of at least 500 accounts, no open critical defect, provider uptime, verification time and compliance sign-off of the disclosures. Values: `references/account-spec-tables.md`.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template for the spec. It is plain markdown.

```markdown
# Account spec: [account name]

**Customer and purpose:** [one sentence]

**Revenue model:** [fees, margin, card or payment income, or none]

**Depth:** [Quick check / Standard spec / Full pack]. PM chose [depth]. Recommended: [depth].

## Scope matrix

| Keep in v1 | Defer | Out of scope |
|---|---|---|

Reason for each row:

## Tiers

| Tier | Minimum balance | Daily limit | Monthly fee | Owner |
|---|---|---|---|---|

## Proposition and benefits (optional)

| Benefit | Customer job | Cost per active account | Partner dependency | Feasibility owner |
|---|---|---|---|---|

Employer-distributed: [none, or the employer's need, the employee's need, what the employer sees, what changes when employment ends]

## Opening and verification

| Stage | Target (illustrative) | Baseline | Owner |
|---|---|---|---|

Verification order and fallback:

## Core features

| Feature | Rule | Limit or fee | Owner |
|---|---|---|---|

## Recurring payment mandates

- Standing orders: retry rule, cap
- Payee debit mandates: maximum per debit (not above the daily limit), dispute route, cap

## Lifecycle

- Dormancy trigger, warning, effect, reactivation:
- Closure steps and timing, balance return:
- Forced closure reasons and sign-off:
- Records kept for (compliance owner sets the period):

## Protection and monitoring

| Item | Value | Owner | Status |
|---|---|---|---|

## Launch metrics

| Metric | Day 30 target (illustrative) | Month 12 target (illustrative) |
|---|---|---|

## Launch criteria

- [criterion]

## Decisions and owners

- [decision, owner, one line]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [each illustrative value not yet replaced with your own figure]
- [each missing item]
```

## 8. Self check

Answer these before you return the spec.

1. Does every feature sit in one column of the scope matrix, with a reason?
2. Does every fee and limit have an owner and a disclosure point?
3. Is every illustrative value listed under gaps until the team replaces it?
4. Is there a reversal or dispute path for every feature that moves money?
5. Are the dormancy, closure and forced-closure rules written, and is each tied to a named owner?
6. Which funnel stage is furthest below target, and who owns it?
7. Did I name only roles and not any product, provider, regulator or rule?
8. If there is a benefits block, does every benefit have a job, a cost per active account or a gap, and a feasibility owner?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Feature list before scope | The team lists 30 features and debates each one in a meeting | Write the scope matrix first. Sort each feature into one column with a reason |
| Ledger balance shown as the main figure | A customer sees a balance that a card authorisation has already used | Show available balance as the main figure, with holds on their own line |
| Fee with no disclosure point | A charge is the first the customer hears of a fee | Name the screen where the fee is shown before it is charged |
| Limit copied from another product | The daily transfer limit is set because a competitor offers it | Set each limit from the revenue model and the risk owner's appetite |
| Unlimited retries on a mandate | A failed debit is retried every day for a month | Follow the retry table and suspend after the last attempt |
| Closure that needs a phone call | The only way to close is to call support | Two-step in-app closure with a stated timing |
| Dormancy rules written after the first dormant account | Operations asks what to do with a dormant balance | Write the rules before launch |
| Metrics only on opening | Opening is strong, but nobody measures the first debit | Include activation and 30-day activity in the metric table |
| Feedback as a condition of closing | Closure waits for a survey answer | Make feedback optional |

## 10. Domain modules

- Field-level rules for balance, history, cards, transfers, mandates, dormancy, closure and protection items: `references/domain-account-features.md`. Use when you write the detail for any of those sections.

## 11. What this skill does not do

- Does not write the full PRD. Hand the spec to `create-prd` (Build plugin).
- Does not choose payment rails. Use `payment-rails` (Fintech plugin).
- Does not design verification tiers in full. Use `identity-verification-and-limits` (Fintech plugin).
- Does not state legal, regulatory or accounting rules, or the values that a regulator sets.
- Does not set prices for a regulated product without the compliance owner's review.

## 12. Next steps

Offer these as opt-in options after the spec:

1. Write the full document with `create-prd` (Build plugin), or paste the account type, fee and limit tables.
2. Plan the opening funnel work with `activation-playbook` (Growth plugin), or paste the opening funnel steps and drop-off by step.
3. Write the test scenarios for balance, transfer and mandate rules with `test-scenarios` (Build plugin), or paste the balance, transfer and mandate rules.
4. Model the fee income and cost per account with `unit-economics` (Analytics plugin), or paste the fee schedule and the cost per account.
5. Run a pre-mortem on the top launch risks with `pre-mortem` (Launch plugin), or paste the top launch risks and the launch date.
6. Plan the rollout with `release-management` (Launch plugin), or paste the launch scope, the segments and the dates.
