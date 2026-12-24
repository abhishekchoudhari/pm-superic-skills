# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The thresholds are illustrative defaults. Replace them with the team's own baseline and owner.

Archetype: a digital current account with 1,000,000 customers, about 2,000,000 transactions a month, and a total payment volume (TPV) of 100,000,000 units a month. Amounts are in units of the customer's currency.

## 1. The prompt

> We are adding a step-up check to transfers to a new recipient above 1,000 units, and I want to set the score tiers for that case. Last month's fraud loss was 120,000 units. Where should the friction sit?

## 2. Depth offered and chosen

The agent scores the change. A change to score tiers is a Standard design under the picking rule. The agent offers the menu:

- Quick check, about 5 minutes: fraud types, first control, one owner per decision.
- Standard design, about 15 to 20 minutes: the full method, score tiers, step-up, controls, alerts, dispute flow and measures.
- Full roadmap, 30 minutes or more: Standard plus a baseline plan for each measure, review queue sizing, and an owner for each decision.

The agent recommends Standard design. The PM chooses **Standard design**.

## 3. The questions

Depth is Standard, but the change holds a customer's transfer until they approve it. Section 5 counts that as altering how money is held or stopped, so all five questions are asked.

| # | Question | PM's answer |
|---|---|---|
| 1 | What is the fraud problem or the change, in one sentence? | Transfers to a new recipient above 1,000 units get an in-app approval before they are sent, and the score tiers are set for that case. |
| 2 | Which fraud types cost the most now? | From last month's loss log: card not present 50%, account takeover 30%, customer-authorised scam 15%, identity fraud 5%. |
| 3 | What are the current fraud loss rate and the share of legitimate transactions stopped? | Fraud loss 120,000 units, which is 0.12% of TPV. Legitimate transactions stopped: 400 of 2,000,000, which is 0.02%. |
| 4 | Can the customer act alone today? (answered from context) | Yes. Freeze is already in the main navigation, so the customer can freeze the card alone. Not a gap. |
| 5 | Who owns the thresholds and the dispute process? | Default used: risk lead for thresholds, support lead for disputes. Recorded as the default. |

Check: 60,000 + 36,000 + 18,000 + 6,000 = 120,000 units. The shares are 50%, 30%, 15% and 5%, which sum to 100%.

## 4. Method applied

### Step 1: Fraud type to product response

The largest shares are card not present (50%) and account takeover (30%). The change targets the transfer path, so the response focuses on account takeover and the customer-authorised scam. Card not present is handled later by virtual cards.

Decision recorded: the PM starts with account takeover and the customer-authorised scam, not card not present, which is the costliest type at 50%. Card not present waits for the virtual card in phase 3. Owner: PM.

| Fraud type | Share of loss | Response in this change |
|---|---|---|
| Account takeover | 30%, 36,000 units | Approval in the app on a registered device for a new-recipient transfer |
| Customer-authorised scam | 15%, 18,000 units | Recipient name and match result, plus a scam warning, on the approval screen. The approval itself does not stop a coached customer, so a first-payment delay is a next option. |
| Card not present | 50%, 60,000 units | Later: virtual cards (phase 3) |
| Identity fraud | 5%, 6,000 units | Out of scope for this change |

### Step 2: Score one transfer and set the tier

A transfer of 3,000 units to a new recipient, from a customer who usually sends about 300 units, from a new device in a city the customer does not usually use.

| Factor (points from the illustrative table in SKILL.md Step 2) | Observed | Points |
|---|---|---|
| Amount relative to usual (10 times usual, factor 1) | Yes | 20 |
| Recipient risk (new recipient, factor 8) | Yes | 25 |
| New device (factor 5a) | Yes | 17 |
| Anonymising network (factor 5b) | No | 0 |
| Location unusual (factor 3) | Yes | 10 |
| Time of day, velocity, account age, category (factors 2, 4, 6, 7) | Normal | 0 |
| **Total (sum of factors; the cap of 100 is not reached)** | | **72** |

Score 72 falls in the 51 to 75 band, which is High. The decision is a step-up check: an approval in the app, about 5 seconds. The transfer goes out if the customer approves.

Tier table used (illustrative thresholds, owner: risk lead):

| Score | Tier | Decision |
|---|---|---|
| 0 to 20 | Low | Process normally |
| 21 to 50 | Medium | Process, log |
| 51 to 75 | High | Step-up check |
| 76 to 90 | Very high | Decline, explain, offer review |
| 91 and above | Extreme | Decline, restrict account, notify |

### Step 3: Match the step-up method

A transfer above 5,000 units to a new recipient would move to the biometric method. This example is 3,000 units, so the in-app approval applies. The text code is used only where the app is not installed.

Scope note: the step-up in place today covers other payment types. The check on new-recipient transfers above 1,000 units is new. The figures below are for the existing step-up, used only as a completion reference.

Last month's step-up numbers (existing step-up):
- Step-up triggered on 6,000 of 2,000,000 transactions, which is 0.3%.
- Completed: 5,400 of 6,000, which is 90%. Step 7 shows 480 of the 600 failures were confirmed fraud, so legitimate customers failed only 120 times. Assuming the completed ones were legitimate, completion among legitimate customers is 5,400 of 5,520, which is 97.8%. The target is above 90%, so it is met.

### Step 4: User controls

Freeze is already in the main navigation, so this change adds no control. The phase 2 list applies: freeze, limits, category restrictions. The virtual card (phase 3) addresses the 50% card-not-present share.

### Step 5: Alerts

Last month's alerts: 9,000 sent, 900 reported as fraud by the customer. The alert-to-report rate is 900 of 9,000, which is 10%. This is inside the illustrative 5 to 15% range, so the alert-to-report target (5 to 15%, Step 5) is met and no change is called for this month.

### Step 6: Dispute flow

Last month: 240 disputes.
- Resolved without a person: 204 of 240, which is 85%.
- Reviewed by a person: 36 of 240, which is 15%.
- Resolved within 24 hours: 168 of 240, which is 70%. This is at the illustrative target.
- Refunded: 210 of 240, which is 87.5%. This is inside the illustrative 85 to 95% range.

### Step 7: Measures and the illustrative target

Stops last month: 1,600 in total.
- Declines: 1,000. Of these, 720 were confirmed fraud and 280 were legitimate.
- Failed step-ups: 600. Of these, 480 were confirmed fraud and 120 were legitimate.
- Fraud stopped: 720 + 480 = 1,200. Legitimate stopped: 280 + 120 = 400. Total: 1,200 + 400 = 1,600.

Legitimate transactions stopped: 400 of 2,000,000, which is 0.02%. This is below the illustrative 1% ceiling.

Fraud loss: 120,000 units, which is 0.12% of TPV. The illustrative target of 0.08% would be 80,000 units, which is 40,000 units lower than last month. This is a target, not a result. The change has not run yet.

### Step 8: Phasing

The change sits in phase 1 (scoring and alerts) and phase 4 (step-up). The virtual card in phase 3 is the response to the 50% card-not-present share, and it has its own design.

## 5. The filled design brief

```markdown
# Fraud product design: step-up for transfers to a new recipient

**Problem:** Transfers to a new recipient above 1,000 units get an in-app approval before they are sent, and the score tiers are set for that case.

**Depth:** Standard design. **Owners:** thresholds, risk lead (default). Dispute process, support lead (default). Product, PM.

## Fraud risk profile

- Fraud loss rate: 0.12% of payment volume (120,000 units on 100,000,000 units, last month)
- Share of legitimate transactions stopped: 0.02% (400 of 2,000,000)
- Fraud types, by share of loss: card not present 50%, account takeover 30%, customer-authorised scam 15%, identity 5%
- Card dispute rate: 240 disputes on 2,000,000 transactions, which is 0.012%

## Response by fraud type

| Fraud type | Response | Friction | Owner |
|---|---|---|---|
| Account takeover | In-app approval for new-recipient transfers above 1,000 units | About 5 seconds | Risk lead |
| Customer-authorised scam | Recipient name, match result and scam warning on the approval screen. Step-up is not the defence here. | None extra | PM |
| Card not present | Virtual cards, phase 3 | None | PM |

## Score tiers (illustrative thresholds, owner: risk lead, default)

| Score | Tier | Decision |
|---|---|---|
| 0 to 20 | Low | Process normally |
| 21 to 50 | Medium | Process, log |
| 51 to 75 | High | Step-up check: in-app approval |
| 76 to 90 | Very high | Decline, explain, offer review |
| 91 and above | Extreme | Decline, restrict account pending identity check |

## Step-up method

| Tier | Method | Fallback |
|---|---|---|
| High | In-app approval on a registered device | Text code where the app is not installed |
| High, new recipient, above 5,000 units | Biometric on the registered device | In-app approval |
| Very high (76 to 90) | Decline, explain, offer review. No step-up | Review queue |

## User controls (build order)

1. Freeze and unfreeze: already in main navigation
2. Spending limits: phase 2
3. Category restrictions: phase 2
4. Virtual cards: phase 3
5. Trusted and declined merchant list: phase 2

## Alerts

- Trigger criteria: amount above the customer's usual level, new recipient, unusual location
- Format: amount, recipient, "Was this you?", freeze option
- Alert-to-report target: 5 to 15% (last month 10%)

## Dispute flow

- Acknowledge within: 1 hour (illustrative)
- Simple case window: 24 hours (illustrative)
- Complex case window: 5 working days (illustrative)
- Refund rule: refund first when the evidence favours the customer

## Measures

| Measure | Baseline | Target | Owner |
|---|---|---|---|
| Fraud loss rate | 0.12% (120,000 units) | 0.08% (illustrative) | Risk lead |
| Legitimate transactions stopped | 0.02% | Below 1% | Risk lead |
| Step-up completion, legitimate customers | 97.8% (5,400 of 5,520, assumes completions were legitimate) | Above 90% | PM |
| Dispute resolution in 24 hours | 70% (168 of 240) | 70% (illustrative) | Support lead |
| Refund rate on reported fraud | 87.5% (210 of 240) | Reference range 85 to 95% (illustrative), a check not a goal | Support lead |

## Roadmap

1. Scoring and alerts: phase 1, this change
2. User controls: phase 2
3. Virtual cards and retraining: phase 3
4. Step-up across tiers: phase 4, this change
5. Identity and account takeover extras: phase 5

## Decisions and owners

- Score tiers as shown, chosen by the PM from the default. Owner: risk lead. Not yet confirmed.
- Start with account takeover and the customer-authorised scam, not card not present (the costliest type). Chosen by the PM. Recorded.
- First-payment delay deferred to the next release. Owner: risk lead. Date: [to set].

## Numbers used
| Number | Value | Source |
|---|---|---|
| Score tier: High | 51 to 75 | Placeholder ⚠ |
| Step-up completion | above 90% | Placeholder ⚠ |
| Case resolution time | 24 hours simple | Placeholder ⚠ |
| Amount rule | 10 times usual: 20 points | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- Every threshold above is illustrative. The risk lead has not replaced them with the team's own score distribution.
- The fraud mix comes from one month of loss data. It needs a longer window before it drives phase 3.
- The step-up on new-recipient transfers is new. The 6,000 step-up volumes and 97.8% legitimate completion are for the existing step-up, a reference only, not a forecast for this path.
- Step-up completion is not split by device type. Older devices may fail the approval more often.
- The 0.08% target is not a forecast. No sizing exists for this change.
- Virtual card design is not started. Its loss effect is unknown.
- The regulation check is not done. Compliance has not confirmed the liability rules for the transfer type.
- The privacy check is not done. Device and location signals are used in the score, and their use has not been confirmed with the privacy owner.
- The decision owner for the score tiers is a default, not a named person.
```

> Regulation check: ask your compliance owner and legal counsel which liability rules, refund deadlines and dispute windows apply to each payment type and card scheme in each market, and whether a customer refund right applies. This skill does not state the rule.

> Privacy check: ask your privacy owner whether device, location or biometric data is collected or used in a new way for any of these steps.

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Small change:** "We are moving the freeze button on the card screen to the top of the screen. Is there anything to check first?"
2. **Standard change:** "After last week's scoring change, legitimate transfers stopped went from 0.02% to 0.09% of all transactions, and step-up completion fell from 90% to 80%. What should we change?"
3. **Dispute question in a full roadmap:** "We get about 300 card disputes a month, and 60% are resolved within 24 hours. Design the dispute flow for a new virtual card product, and phase the roadmap for it."
