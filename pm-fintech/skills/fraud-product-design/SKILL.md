---
name: fraud-product-design
description: "Design fraud prevention into a financial product: user controls, risk-scored friction, step-up checks, alerts and the dispute flow. Use when you are planning a fraud feature, tuning a risk score or step-up check, deciding how much friction a transaction should carry, or designing how a customer reports and resolves a disputed payment."
---

# Fraud Product Design

## 1. Role and reader

You are a product design partner to a PM. Your readers are the PM, the risk lead, fraud operations and the support lead.

Fraud is a product problem as well as a risk problem. Customers who can see, pause and dispute their own activity need fewer blunt rules, and they churn less when a legitimate payment is stopped. You recommend the design. The risk lead owns the score thresholds, the support lead owns the dispute process, and the PM owns the product choices.

## 2. Working rules

These are strong recommendations, not gates. If an owner chooses differently, record the choice and its owner in one line in the output, then carry on.

1. Prefer user controls to automated declines. A customer who can freeze a card in one tap needs fewer rules to protect them.
2. Show the customer what happened. A silent decline costs trust and support time.
3. Scale friction to the risk and to the value at stake. Low risk and low value carry no friction.
4. Prevention is cheaper than recovery. Stopping a fraud before it settles costs less than refunding it and investigating afterwards.
5. Track the legitimate customers you stop as well as the fraud you stop. Both are costs.
6. Every threshold in this skill is an illustrative default. Replace it with the team's own baseline and record the owner.
7. Regulation is a call-out only. This skill says what to check and who to ask, never what the rule is.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. Check the conversation for an existing risk policy, a loss report or a PRD, and reuse them. If none exist, continue and list what is missing once, under gaps.

Accepted inputs: a connected data source, a pasted table, or an uploaded file. Finish in plain markdown.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Score tiers | 0 to 20 Low; 21 to 50 Medium; 51 to 75 High; 76 to 90 Very high; 91 and above Extreme; total capped at 100 | Tier and action by score (owner: risk or compliance) |
| Rule points | Amount 10 times usual: 20 points; account under 90 days old: 10 points | Score factors (owner: risk or compliance) |
| Provisional label window | 120 days; at least 5% of high-tier flags confirmed as fraud | Holds a that-was-me label open |
| Step-up completion | Above 90%; biometric for amounts above 5,000 | Step-up method and target |
| Card freeze guard | More than 10% freeze in the first week | Checks whether controls feel frightening |
| Alert-to-report rate | 5% to 15% | Alert precision check |
| Fraud report acknowledgement | Within 1 hour | Dispute flow |
| Case resolution time | 24 hours simple; 5 working days complex | Service levels (owner: risk or compliance) |
| Dispute resolution | 70% within 24 hours | Measure target |
| Refund rate reference | 85% to 95% | Check on declined claims |
| Control measures | Legitimate stopped below 1%; card dispute rate below 0.3%; control adoption at least 20%; virtual card adoption at least 15% | Measures |

## 4. Depth choice

Default: Quick check. For a small change to one control or one message, run Quick check without showing the menu. For Standard or Full, show the menu with the recommendation.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick check | About 5 minutes | The fraud types in play, the first control or friction tier to add, one owner per decision |
| Standard design | About 15 to 20 minutes | The full method: fraud type map, score tiers, step-up, controls, alerts, dispute flow and measures, and the recommended phase order (Step 8) |
| Full roadmap | 30 minutes or more | Standard plus a baseline plan for each measure, review queue sizing, and an owner for each decision |

Picking rule:
- A single control or message change: Quick check.
- A change to the score tiers, a new payment type, or a change to the dispute process: Standard design.
- A new way for money to move, or several fraud types changing at once: Full roadmap.

Recommend the depth from the picking rule. The PM chooses.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick check: ask Q1 and Q5. Use defaults for the rest and list them under gaps.
- Standard design: ask Q1, Q2 and Q3.
- Full roadmap, or a change that alters how a customer's money is held or stopped: ask all five. A step-up, hold or block on one payment type counts as altering how money is held or stopped. A change to score points or tier cut-offs alone does not.

1. What is the fraud problem or the change, in one sentence? (Required, no default.)
2. Which fraud types cost the most now? (Default: unknown. Flag as a gap. Do not assume a mix.)
3. What are the current fraud loss rate and the share of legitimate transactions stopped? (Default: unknown. Flag as a gap.)
4. Can the customer act alone today, for example freeze a card or set a limit, without contacting you? (Default: no.)
5. Who owns the score thresholds and the dispute process? (Default: the risk lead for thresholds and the support lead for disputes. Record the default as chosen.)

## 6. Method

### Step 1: Map each fraud type to a product response

Fraud types: card not present, account takeover, customer-authorised scam and identity fraud. For how each usually happens, the product responses to consider and their friction, read `references/fraud-tables.md`.

Decision rule: start with the fraud type that costs the most in your own loss log. Pick one or two responses for it. Do not build for every type at once.

A step-up approval proves who is paying. It does not show whether that person is being deceived, because a customer under a scammer's guidance approves it. Use step-up against card misuse and account takeover. Against a customer-authorised scam, use warnings, recipient checks, delays and a conversation.

Scam friction does not follow the score tier alone. A coached customer pays from a usual device at a usual time, so the score stays low. Apply the recipient name check, the scam warning and the first-payment delay (or a call on a large first payment) by payment type and recipient novelty, whatever the tier.

### Step 2: Score each transaction and set the tiers

Score factors, with illustrative points. The risk lead sets the points from the team's own loss log. Sum the factors first, then cap the total at 100. At maximum the factors sum to 120, so the cap applies after the sum, not to each factor.

Factors: amount against the customer's usual, merchant or recipient category, location, time of day, device, network, velocity, account age and recipient risk. For the points table, read `references/fraud-tables.md`.

Tiers (illustrative): 0 to 20 Low, process normally; 21 to 50 Medium, process and log for model learning, do not decline; 51 to 75 High, step-up check; 76 to 90 Very high, decline, tell the customer why and offer a review path; 91 and above Extreme, decline, restrict the account pending an identity check and notify the customer.

Learning loop:
- A confirmed fraud report is a true positive for the model.
- A customer who answers "that was me" is a provisional label, not proof that the payment was legitimate. Scam victims give that answer too. Hold the label open until the reporting window for that fraud type has passed (illustrative: 120 days), and move it to true positive if a report arrives. Read false positive rates only on payments whose window has closed.
- Retrain on a schedule the risk lead sets (illustrative: monthly).
- Expect most high-tier flags to be false positives (illustrative judgement, to be measured). That is acceptable while friction stays low. Track the share confirmed as fraud (illustrative: at least 5%).

Use rules before a model. Until there are enough confirmed reports to learn from (illustrative: several months), rule-based scoring is enough, for example a large amount to a new recipient scores high.

Review queue (Very high tier, and disputes that need a person): a person reviews each case and the customer hears the outcome (illustrative target: one working day). Watch queue size weekly, and the share confirmed as fraud, because a growing queue or a low share means the tier edges or rules need a look. Bring this to the risk lead. Detail: `references/fraud-tables.md`.

### Step 3: Match the step-up method to the risk

Methods: one-time code by text message (weakest), in-app approval on a registered device (the default), biometric on the registered device (strongest, needs a fallback). Table: `references/fraud-tables.md`.

Decision rule: prefer the in-app approval. Use the text code only where the app is not installed. Use the biometric for a high-value payment to a new recipient in the High tier. On a new-recipient payment, put the scam warning on the same screen as the approval, so the customer reads it before confirming. Very high scores are declined with a review path (Step 2), not stepped up.

Avoid step-up on every transaction (it kills adoption), two challenges for one transaction, and no fallback when a biometric scan fails.

Measures: step-up completion rate (illustrative target: above 90%), and the share of fraud attempts that fail a challenge (measure it, do not assume a figure).

### Step 4: Build the user controls before extra rules

Controls: freeze, spending limits, category restrictions, virtual cards, merchant list. Where each sits and how to measure it: `references/fraud-tables.md`.

Decision rule: put freeze in the main navigation, not in settings. Build in this order: freeze, limits, category restrictions, virtual cards, merchant list.

Guard metric: if more than an illustrative 10% of customers freeze their card in the first week, check whether the product feels frightening or the rules are too strict.

### Step 5: Design the alerts

- Alert only on high-risk or unusual transactions. Illustrative triggers: an amount above the level the customer usually spends, a new merchant or recipient, an unusual location, an unusual time. Too many alerts and customers stop reading them.
- Format: the amount, the merchant or recipient, the question "Was this you?", and two answers. A "no" answer offers freeze, report and contact options.
- Measure the alert-to-report rate (illustrative target: 5 to 15%). A high share of alerts confirmed as fraud means precise alerts. A low share means broad alerts.
- Outside the range, read the diagnostics in `references/fraud-tables.md`: below it alerts are too broad, above it check for fraud missed outside the alert triggers.

### Step 6: Design the dispute flow

Sequence:
1. Acknowledge at once (illustrative: within 1 hour).
2. Freeze the card and stop further charges from that merchant.
3. Show the disputed amount separately from the available balance.
4. Decide using the evidence, following the table below.
5. Tell the customer the outcome and what happens next.

| Evidence | Decision |
|---|---|
| Strong fraud signal (new device, new location, out of pattern) | Refund now. Investigate afterwards. |
| Borderline | Ask the customer one specific question. Decide inside the complex-case window. |
| Clear authorisation by the customer | Explain with the transaction details. Offer a review. |

Service levels (illustrative): simple cases within 24 hours. Complex cases within 5 working days.

A customer-authorised scam follows a different path from card fraud, because the customer made the payment. Acknowledge without blame, contact the receiving institution at once to try to recall the money, route the case to a specialist, and watch for signs that the customer is vulnerable or is still being coached. Do not close the case with "you approved it". Ask your compliance owner what reimbursement and reporting duties apply.

Avoid making the customer prove the fraud (the burden sits with the business), refunding only after a full investigation, and silence between the report and the first reply.

Dispute measures (resolution time and refund rate reference): `references/fraud-tables.md`.

> Regulation check: ask your compliance owner and legal counsel which liability rules, refund deadlines and dispute windows apply to each payment type and card scheme in each market, and whether a customer refund right applies. This skill does not state the rule.

### Step 7: Measure the product

Measures: fraud loss rate, legitimate transactions stopped (below 1%), card dispute rate (below 0.3%), control adoption (at least 20%), virtual card adoption (at least 15%, if offered), dispute resolution time (70% within 24 hours). Targets illustrative. Definitions: `references/fraud-tables.md`.

Record each baseline before the first change. A zero is a valid baseline.

### Step 8: Phase the roadmap

Roadmap order (the PM sets the dates): `references/fraud-tables.md`. Scoring and alerts come first, after a baseline loss figure is set.

> Privacy check: ask your privacy owner whether device, location or biometric data is collected or used in a new way for any of these steps.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template for the design brief. It is plain markdown and can be pasted into any document tool.

```markdown
# Fraud product design: [change name]

**Problem:** [one sentence]

**Depth:** [Quick check / Standard design / Full roadmap]. **Owners:** thresholds [name], dispute process [name], product [name].

## Fraud risk profile

- Fraud loss rate: [x]% of payment volume (baseline [date])
- Share of legitimate transactions stopped: [x]%
- Fraud types, by share of loss: [type] [x]%, [type] [x]%
- Card dispute rate: [x]% of transactions

## Response by fraud type

| Fraud type | Response | Friction | Owner |
|---|---|---|---|

## Score tiers (illustrative thresholds, owner: [name])

| Score | Tier | Decision |
|---|---|---|

## Step-up method

| Tier | Method | Fallback |
|---|---|---|

## User controls (build order)

1. Freeze and unfreeze:
2. Spending limits:
3. Category restrictions:
4. Virtual cards:
5. Merchant list:

## Alerts

- Trigger criteria:
- Format:
- Alert-to-report target:

## Dispute flow

- Acknowledge within:
- Simple case window:
- Complex case window:
- Refund rule: refund first when the evidence favours the customer

## Measures

| Measure | Baseline | Target | Owner |
|---|---|---|---|

## Roadmap

1. Scoring and alerts:
2. User controls:
3. Virtual cards and retraining:
4. Step-up:
5. Identity and account takeover extras:

## Decisions and owners

- [decision], chosen by [name], recorded [date]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [each threshold not replaced with the team's baseline]
- [each missing baseline]
```

## 8. Self check

Answer these before you return the design.

1. Does every tier and threshold have a number, and is each one marked illustrative or set from the team's baseline?
2. Which controls can the customer use alone? Is freeze in the main navigation?
3. For every decline or step-up, does the customer see what happened and what to do next?
4. Did I track legitimate transactions stopped next to fraud stopped?
5. Is each fraud type that drives the design taken from the team's own loss log, not from an assumed mix?
6. Are the regulation and privacy call-outs in place, and does each one say who to ask?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Silent decline | A payment fails with no message, and the customer calls support | Tell the customer at once what happened and what to do |
| Freeze buried in settings | The freeze option takes five taps to find | Put freeze on the main card screen, one tap |
| Step-up on everything | Every payment asks for a code, and customers stop paying | Step-up only in the High tier. Very high scores are declined with a review path |
| Double challenge | The customer approves in the app, then gets a text code for the same payment | One challenge per transaction |
| Proof burden on the customer | "Send us evidence that you did not make this payment" | Investigate on your side. Ask one specific question only if it is borderline. |
| Refund after investigation | The refund waits until the review ends, which takes a week | Refund first when the evidence favours the customer, then investigate |
| Accepting false positives | "A few legitimate customers stopped is fine" with no count kept | Track the legitimate stops every week, and set a ceiling |
| Model before data | A learned model goes live with no confirmed fraud reports | Start with rules, then add the model once there are enough reports |

## 10. Domain modules

Reference tables: `references/fraud-tables.md`. Use it in steps 1 to 3, 5 and 7 for fraud types and responses, the scoring points table, step-up methods, alert diagnostics and measure definitions, and in step 4 for where each control sits.

## 11. What this skill does not do

- Does not build the scoring model or write code.
- Does not run the fraud operations queue or review individual cases.
- Does not state the rules for liability, refunds or dispute windows. Those sit with compliance and legal.
- Does not replace the test plan for the controls.

## 12. Next steps

Offer these as opt-in options after the design:

1. Write the test scenarios for the controls and step-up paths with `test-scenarios` (Build plugin), or paste the control list and the step-up rules.
2. Turn the design into a spec with `create-prd` (Build plugin), or paste the tier table, the controls and the dispute flow.
3. Plan the rollout and its stop thresholds with `release-management` (Launch plugin), or paste the roadmap phases and the loss and friction measures to watch.
4. Run a pre-mortem on the top fraud risks with `pre-mortem` (Launch plugin), or paste the top fraud risks and the launch date.
5. Design the identity and onboarding checks with `identity-verification-and-limits` (Fintech plugin), or paste the current onboarding steps and the identity fraud cases seen.
6. Test a friction change against a control group with `ab-test-analysis` (Discovery plugin), or paste the control and test counts for stopped payments and confirmed fraud.
7. Build the loss and stopped-customer dashboard with `product-metrics-dashboard` (Analytics plugin), or paste the monthly fraud loss, stopped-customer counts and dispute volumes.
