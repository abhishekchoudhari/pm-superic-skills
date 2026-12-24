# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The 60 out of 100 score and every benchmark here are illustrative. Replace them with the team's own figures.

Archetype: a budgeting app with 1.2 million monthly users adds round-up savings. Spare change from each card purchase moves into a savings goal.

## 1. The prompt

> Here is our PRD for round-up savings. It is pre-engineering. Can you review it before it goes to the engineering lead?

## 2. Style offered and chosen

The agent asks Q1 and recommends a style once it has skimmed the PRD. The change moves money and the transfers cannot be recalled, so the picking rule recommends B. The PM chooses **A (Score-based diagnostic)**.

The agent records the choice in one line: "PM chose Mode A. Mode B would have challenged the case for funding; that is not in this review."

## 3. Questions

| # | Question | Answer | Asked at this depth? |
|---|---|---|---|
| Q1 | Which review style, A or B? | A | Yes |
| Q2 | What maturity stage is the PRD at? | Pre-engineering scoping | Yes |
| Q3 | Who will read the review? | The PM and the engineering lead | Yes |
| Q4 | Mode B only: one question at a time, or one batch? | Not applicable in Mode A | No (Mode B only) |
| Q5 | Which domain does the PRD sit in? | Payments / Transactions, the closest match | Yes |

The stakes rule for a hard-to-reverse decision is to ask all questions that apply. This change moves money and the transfers cannot be recalled, so the agent asks Q1, Q2, Q3 and Q5. Q4 is Mode B only and is not applicable here. Q5 has a default, and the PM confirms it: the PRD moves money, so Payments / Transactions is the closest match.

## 4. Method applied

### Step 1: Read first

Read the full PRD before scoring. Key facts:
- Each card purchase rounds up to the next whole unit of currency. The difference moves to a savings goal.
- The bank partner executes the transfer.
- Target: "30% of users activate round-up within 90 days."
- Out of scope: "Refunds of round-ups are handled by support. See Section 6."
- Launch: next quarter. No engineering dates or owners.

### Step 2: Domain and expected coverage

Domain: Payments / Transactions. The expected coverage list comes from `references/payments-transactions.md`, loaded after Q5. The checklist has more items than a round-up PRD touches. The table below keeps the seven that apply here and does not score the rest. Checking the PRD against them:

| Expected item | Status | Severity | Why it matters |
|---|---|---|---|
| Payment lifecycle from start to settlement is fully described | Partial | Moderate | The PRD names "pending" and "moved" but gives no entry or exit rules for either |
| Idempotency: the same round-up sent twice | Missing | Critical | A repeated request could move the same amount twice. The spec cannot be written without a rule |
| Bank partner downtime: queue behaviour, retry window, user message | Missing | Critical | The PRD does not say what a round-up does when the partner times out after the card is charged |
| Refund flow stated as out of scope | Present | Minor | "Refunds of round-ups are handled by support" names the owner |
| Limit breach behaviour | Partial | Moderate | A monthly cap is named. The PRD does not say whether a capped round-up is dropped or queued |
| Pending state: what the user sees and for how long | Missing | Moderate | Users cannot tell whether their saving has happened |
| Reconciliation of mismatches | Missing | Moderate | No check between the card ledger and the savings ledger is described |

Count: 1 present, 2 partial, 4 missing, 7 items in total.

### Step 3: Assumptions and biases

- **Assumption, "users will" type:** "Users will turn on round-ups within 90 days." No research is cited. Risk: the 30% target has no evidence behind it. Question for the PM: what did the test cohort do?
- **Bias, optimism:** the 30% target has no stop level. A more objective version would give the target and the number below it that would make the PM stop.

### Step 4: Score across 8 dimensions

| Dimension | Sub-dimension scores | Total |
|---|---|---|
| 1. Problem definition (max 20) | Specificity 6 of 8, root cause 4 of 6, user vs business impact 4 of 6 | 14 |
| 2. Why now (max 10) | Urgency 3 of 5, cost of inaction 3 of 5 | 6 |
| 3. User definition (max 10) | Primary segment 4 of 5, secondary segments 3 of 5 | 7 |
| 4. Success metrics (max 15) | Baselines 4 of 5, targets 3 of 5, guardrails 1 of 5 | 8 |
| 5. Solution design (max 15) | Bounded scope 4 of 5, alternatives 2 of 5, new states 4 of 5 | 10 |
| 6. Requirements quality (max 10) | Testable acceptance criteria 3 of 5, priority rationale 3 of 5 | 6 |
| 7. Edge cases and failure states (max 15) | Domain failure states 3 of 8, negative paths 4 of 7 | 7 |
| 8. Execution readiness (max 5) | Dependencies 1 of 3, open questions 1 of 2 | 2 |
| **Total** | | **60** |

Check: 14 + 6 + 7 + 8 + 10 + 6 + 7 + 2 = 60.

Notes on the score:
- Guardrails scored 1 of 5 because the PRD says "we will monitor complaints" with no threshold.
- Alternatives scored 2 of 5 because the PRD names one rejected option, with no reason given.
- Execution readiness scored 2 because the partner is named with no owner, and the launch is "next quarter" with no milestones.
- "Next quarter" is a launch window, so the timeline is partial, not absent. The 0 to 1 calibration does not apply, and the sub-dimensions score it.
- The 60 sits in the 60 to 69 band: significant gaps, would stall engineering review, needs a second draft.

### Step 5: Adversarial questions

- **Senior engineer:** What does a round-up do when the partner times out after the card is charged?
- **QA lead:** Which test covers two purchases that round up at the same moment?
- **Compliance reviewer:** Which rule covers the customer's consent to move money, and who confirmed it in writing? (The skill does not state the rule. Ask the compliance owner.)

### Step 6: Coaching output

The filled output follows the section 7 Mode A template.

```markdown
# PRD Review: Round-up savings

**Reviewer:** Expert PRD Reviewer (Mode A, score-based diagnostic) | **Date:** 2026-11-30
**Domain:** Payments / Transactions | **Maturity stage:** pre-engineering scoping

## Overall score: 60 / 100 (illustrative)
The PRD has a clear problem and a clear out-of-scope list. The score is held back by three things: no rule for a duplicate round-up, no rule for a partner timeout, and a 30% target with no evidence.

## Scorecard

| Dimension | Score | Max |
|---|---|---|
| Problem definition | 14 | 20 |
| Why now | 6 | 10 |
| User definition | 7 | 10 |
| Success metrics | 8 | 15 |
| Solution design | 10 | 15 |
| Requirements quality | 6 | 10 |
| Edge cases and failure states | 7 | 15 |
| Execution readiness | 2 | 5 |
| **Total** | **60** | **100** |

## What works
- The Out of scope section names refunds and who handles them.
- The problem is quantified: "1.2 million monthly users" in the opening section.
- The mechanic is stated in one sentence: each card purchase rounds up to the next whole unit of currency, and the difference moves to a savings goal.

## Assumptions flagged
- Quote: "Users will turn on round-ups within 90 days." Type: "users will". Risk: the target has no evidence. Question: what did the test cohort do?

## Biases detected
- Optimism bias. Quote: "30% of users activate round-up within 90 days." A more objective version gives the target and the level that would make the team stop.

## Domain gap analysis
Expected coverage list: the seven items from the Payments checklist that apply to a round-up PRD.

| Item | Status | Severity | Why it matters |
|---|---|---|---|
| Payment lifecycle from start to settlement is fully described | Partial | Moderate | The PRD names "pending" and "moved" but gives no entry or exit rules for either |
| Idempotency: the same round-up sent twice | Missing | Critical | A repeated request could move the same amount twice. The spec cannot be written without a rule |
| Bank partner downtime: queue behaviour, retry window, user message | Missing | Critical | The PRD does not say what a round-up does when the partner times out after the card is charged |
| Refund flow stated as out of scope | Present | Minor | "Refunds of round-ups are handled by support" names the owner |
| Limit breach behaviour | Partial | Moderate | A monthly cap is named. The PRD does not say whether a capped round-up is dropped or queued |
| Pending state: what the user sees and for how long | Missing | Moderate | Users cannot tell whether their saving has happened |
| Reconciliation of mismatches | Missing | Moderate | No check between the card ledger and the savings ledger is described |

## Adversarial questions

### Senior engineer
- What does a round-up do when the partner times out after the card is charged?

### QA lead
- Which test covers two purchases that round up at the same moment?

### Compliance or legal reviewer
- Which rule covers the customer's consent to move money, and who confirmed it in writing? (The skill does not state the rule. Ask the compliance owner.)

## Growth coaching
This section is for the PM, not the document.
- I think the largest gap is failure paths. The happy path is complete, but no failure rule appears. Mastery looks like a failure row for every user action. Maybe practise by writing one failure row per action in the next PRD.
- I think the targets lack their evidence. The 30% figure names no test cohort. Mastery looks like each target carrying its source and a stop level. Maybe pair every target with both before it goes in.
- One honest observation: the PRD draws its out-of-scope line clearly and names who owns refunds.

## Priority fixes before next review
1. Write the duplicate rule. Why: a repeated request can move the same amount twice. Good looks like: "A round-up carries a unique ID. A second request with the same ID is ignored."
2. Write the partner timeout rule. Why: the card is charged and the saving may not land. Good looks like: "Retry for 24 hours, then queue for support, and tell the user in the app."
3. Add a guardrail with a threshold. Why: "We will monitor complaints" cannot stop a launch. Good looks like: "Pause if complaints are above 1.5 times the baseline (illustrative)."
4. Name a partner owner and a date. Why: nobody can plan the partner work. Good looks like: "Partner lead: name. Sign-off: date."
5. Give the pending state an entry and exit rule. Why: users cannot tell whether a saving happened. Good looks like: "Pending for up to 2 hours, then shows moved or failed."

Close these by: before the engineering kickoff.

## Choices recorded
- PM chose Mode A over the recommended Mode B. Owner: PM.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Score bands | 60 to 69: significant gaps | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns
- The 30% target has no methodology. The PM should replace it with the test cohort figure.
- The guardrail thresholds are illustrative defaults.
- Q4 is Mode B only and was not applicable. Q5 was asked and the PM confirmed Payments / Transactions.
- The compliance question is open. The compliance owner decides which rule applies.
- No partner owner is named. The PM should name one.
```

## 5. Sponsor challenge excerpt (not run in this example)

The PM chose A. For comparison, this is how the same PRD would read in Mode B, in batch style. It is an excerpt, not a full review. Sizes and costs are illustrative and come from the PM's invented plan: 24 engineer-weeks for the full build.

**Worth solving now (excerpt)**

| Check | Rating | PRD line | Evidence that would settle it |
|---|---|---|---|
| Evidence | Missing | Silent. No research on why users do not save | Five customer calls, or the share of users who move money by hand today |
| Cost of doing nothing | Missing | Silent | The number of manual transfers per month today |

Two checks are Missing, so the B1 decision rule applies and B2 to B7 run as provisional.

**Size of the bet**
- Target as written: 30% of 1,200,000 users is 360,000 activations.
- Smaller cut: a pilot with 5% of users is 60,000 users. At the same 30% rate it would show 18,000 activations. It costs 8 engineer-weeks, which is 8 / 24 = 33% of the plan, under the 40% threshold. Recommended size: smaller.
- Ideal-state fit: Silent. The PRD names no 12-month ideal state for the savings product, so the fit cannot be judged.

**Riskiest assumption (one row)**

| # | Assumption (quote) | Impact if wrong | Evidence today | Cheapest test | Time and cost band |
|---|---|---|---|---|---|
| 1 | "Users will turn on round-ups within 90 days" | High | None | Pilot with 60,000 users, compared with a control group of similar users who do not get round-ups | 8 weeks, 33% of the build |

**Decision ask check:** Approval Vague (pilot or full plan not stated). Kill signal Missing.

**Decision summary**

Rows that fit: Rework (two B1 checks Missing, approval Vague) and Go smaller (pilot cut at 33%). Took Rework; the smaller pilot becomes condition 1.

| Recommendation | Top three conditions | Owner (role) | Date or week |
|---|---|---|---|
| Rework | 1. Approve a 60,000-user pilot for 8 engineer-weeks | Sponsor | Week 1 |
| | 2. Write the duplicate-transfer and partner timeout rules | Engineering lead | Week 2 |
| | 3. Write a kill signal: fewer than 9% of pilot users activate within 60 days of their own start (illustrative), read only once every counted user has had the 60 days. 9% of 60,000 is 5,400 users | PM | Week 2 |

The PM answers: go smaller, with a pilot of 10% of users, which is 120,000. The choice is recorded as set aside from the Rework recommendation: "Go smaller, pilot size 10%. Owner: PM."

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Mode A on a pre-launch PRD:** "Review this PRD for our card-linked savings top-up. It is at pre-launch sign-off. Give me the score-based review."
2. **Mode B before leadership:** "Challenge the scope of our new budget-alerts PRD before it goes to the leadership review. Run the sponsor challenge in batch style."
3. **Mode A on an early draft:** "Here is an early draft of a data platform migration PRD. Score it, and list only the gaps that would stall the next stage."
