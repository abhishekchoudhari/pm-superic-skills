# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The limits, the 30-day and 7-day completion targets, the 1-hour escalation time, the 40 cases a day reviewer rate and the risk weights are illustrative. Replace them with your own figures, and with the checks your compliance owner confirms.

Archetype: a new current account app with 50,000 sign-ups a month. Users can receive money on day one. They want a card and larger transfers later.

## 1. The prompt

> We are redesigning sign-up for the new account. Today everyone has to finish full identity verification before they see the app. What should the levels look like?

## 2. Depth offered and chosen

The agent asks the questions in section 5 and checks the depth rule in section 4. A new level and a new method suggest Standard design. Changes to screening or the risk score would suggest the Full pack, but none are in this request. The agent offers the menu:

- Quick check, about 5 minutes: level map for the capabilities in scope, the top failure path, one limit table.
- Standard design, about 15 to 20 minutes: full method for levels, methods, triggers, failed checks, limits and measures.
- Full pack, 30 minutes or more: Standard plus the risk score and screening brief, re-verification design and a compliance question list.

The PM chooses **Standard design**.

## 3. The questions

| # | Question | PM's answer |
|---|---|---|
| 1 | What can a user do on day one, and what do they unlock next? | Day one: receive money, view balance, send up to a basic limit. Next: card and standard transfers, then large transfers and lending. |
| 2 | Which checks does compliance require before each capability? | Compliance confirmed screening at Level 1, and that Level 1 may send up to 1,000 units a month after screening, and the document and liveness check for Level 2. Level 3 checks are not yet confirmed. |
| 3 | How many sign-ups a month, and what share finish verification today? | 50,000 sign-ups a month. 35% finish verification today, so 17,500 (illustrative baseline). |
| 4 | Which methods can you offer? | (not asked at this depth; default used): automated document check with manual upload as fallback. |
| 5 | What review time can operations commit to? | (not asked at this depth; default used): 24 hours (illustrative). |

## 4. The method applied

### Step 1: Levels

| Level | Checks | Capabilities | Limit (illustrative) |
|---|---|---|---|
| 0. Contact | Email or phone code | Browse, view rates, savings goals | No money movement |
| 1. Basic identity | Name, date of birth, address, screening before money moves | Receive money, view balance, send money | 1,000 units per month |
| 2. Document and liveness | Photo ID and liveness check | Card, standard transfers | 10,000 units per month |
| 3. Enhanced review | Source of funds, purpose of large transfers, enhanced review of screening flags | Large single transfers, lending | Set per case |

Decision rule check: card sits at Level 2 because the document and liveness check is its lowest required check. Large single transfers sit at Level 3. Level 3 checks are not confirmed (question 2), so large transfers stay off until compliance confirms them. Recorded as a gap.

### Step 2: Methods

Level 2 uses the automated document check with liveness. Fallback: manual upload. Level 3 uses manual review for cases that fail twice. Decision rule: the cheapest method that meets the requirement, with a fallback. Digital identity is not offered yet (question 4 default).

### Step 3: Triggers

Sign-up asks for contact details only. Level 1 data is requested at the first receive-and-send screen, and screening runs before any money moves. The Level 2 request appears when a user tries to send above the Level 1 limit: "Verify your identity to send more. Takes about 5 minutes."

### Step 4: Friction and conversion

| Step | Single-gate flow today | Target for the new flow (illustrative) | Status |
|---|---|---|---|
| Sign-up to Level 1 (within 24 hours) | Not measured | 80% | Not live |
| Level 1 to Level 2 within 30 days | 35% of sign-ups verified | 50% of Level 1 users | Not live |

The new flow is planned, not live, so no result exists yet. The targets show what the redesign must reach.

Check: 50,000 sign-ups x 0.80 = 40,000 reach Level 1. 40,000 x 0.50 = 20,000 verified, if both targets are met.

Comparison with today: 35% of 50,000 is 17,500 verified today. 20,000 - 17,500 = 2,500 more verified users. 2,500 / 17,500 = 14.3% more. This is a target, not a result.

Caveat: the 35% figure is a baseline for the single-gate flow, not a controlled test. Recorded as a gap. Once the new flow runs, the team should measure it on its own sign-up count and confirm the comparison with a comparison group.

### Step 5: Failed checks and review

This month, 10,000 document checks were submitted, and 1,800 failed.

| Path | Count | Share of failed checks |
|---|---|---|
| Retry with the specific reason | 1,800 | 100% |
| Passed on the second attempt (retry with the reason) | 540 | 30% (540 / 1,800) |
| Passed on the third attempt (alternative document or manual upload) | 400 | 22.2% (400 / 1,800) |
| Sent to human review after the third attempt | 860 | 47.8% (860 / 1,800) |

Check: 540 + 400 + 860 = 1,800.

Review capacity: at 40 cases per reviewer per day (illustrative) and 22 working days a month, one reviewer closes 880 cases a month. 860 / 880 = 0.98, so review load is 98% of one reviewer's rate. Operations sets staffing. The 24-hour review time (default, illustrative) is a gap until operations confirms it.

### Step 6: Limits and tenure gates

| Capability | Tenure gate (illustrative) | Behaviour gate (illustrative) | Level |
|---|---|---|---|
| Receive and hold balance | None | None | 1 |
| Card | 14 days | 3 transactions | 2 |
| Lending | 90 days | 30 transactions, no disputes | 3 |
| Large single transfer | None | Level 3 review each time | 3 |

> Regulation check: ask your compliance owner which limits and holds apply at each level in each market where the product is live. This skill does not state the rule.

### Step 7: Risk score and screening

Full pack content. It is run here only to show the arithmetic for one sample applicant. It is not part of this Standard design.

One sample applicant: self-employed (10), age 18 to 60 (0), expected monthly volume 5,000 to 50,000 units (10), one international corridor (8), business income as source of funds (10).

Total: 10 + 0 + 10 + 8 + 10 = 38. Band 21 to 40, medium (illustrative bands). Minimum level: Level 2, plus a source of funds declaration. Review every six months (illustrative).

Screening: no exact match. No possible name match. Continue.

The weights are illustrative. Compliance owns the model.

> Privacy check: ask your privacy owner whether the screening, the risk score and the re-verification collect, share or use personal data in a new way, and whether the user needs a new notice.

### Step 8: Re-verification

Full pack content. It is run here only to show the completion arithmetic. It is not part of this Standard design.

Four thousand medium-risk customers fell due this quarter. 3,520 completed the pre-filled confirmation within the 30-day warning period (illustrative). 3,520 / 4,000 = 88%. The target is 90% (illustrative), so the target is missed by 2 points.

Decision: recommend reviewing the pre-filled fields first. The cause is not yet known. The PM decides and records the choice.

### Step 9: Measures

| Measure | This month | Target (illustrative) | Status |
|---|---|---|---|
| Sign-up to Level 1 within 24 hours | Not live | 80% | Not yet measured |
| Level 1 to Level 2 within 30 days | Not live | 50% | Not yet measured |
| Manual review closed inside the target time | Not measured yet | 90% | Gap |
| False rejection (sampled) | Not measured yet | Under 5% | Gap |
| Re-verification completion | 88% | 90% | Missed |

## 5. The filled design

```markdown
# Verification design: current account app

**Capabilities in scope:** receive money, balance, send money, card, standard transfers, large transfers, lending.

**Decision owner:** the PM. **Compliance owner:** the compliance lead. **Operations owner for review:** the operations lead.

## Levels

| Level | Checks (compliance confirmed) | Capabilities | Limit (illustrative) |
|---|---|---|---|
| 0. Contact | Email or phone code (yes) | Browse, rates, savings goals | None |
| 1. Basic identity | Name, date of birth, address, screening (yes) | Receive, balance, send | 1,000 units per month |
| 2. Document and liveness | Photo ID and liveness (yes, confirmed by compliance) | Card, standard transfers | 10,000 units per month |
| 3. Enhanced review | Source of funds, purpose, enhanced screening review (not yet confirmed) | Large transfers, lending | Set per case. Off until confirmed |

## Methods

| Level | Method | Fallback | Owner |
|---|---|---|---|
| 2 | Automated document and liveness | Manual upload | Product |
| 3 | Manual review for cases that fail twice | None | Operations |

## Progressive triggers

| Trigger | Ask for | Message |
|---|---|---|
| Send above Level 1 limit | Level 2 document and liveness | "Verify your identity to send more. Takes about 5 minutes" |
| Large transfer | Level 3 questions, one at a time | "We need to confirm the purpose of this transfer" |
| Lending opened | Level 3 review | "Check your eligibility. We will confirm your identity first" |

## Failed checks

| Attempt | Action |
|---|---|
| First | Retry with the specific reason |
| Second | Alternative document or manual upload |
| Third | Human review, response within 1 hour (illustrative) |
| Review over 48 hours (illustrative) | Notify with expected time |

This month: 1,800 failed. 540 passed on the second attempt (30%). 400 passed on the third (22.2%). 860 to human review (47.8%). Review load: 98% of one reviewer's rate. Operations sets staffing.

## Limits and tenure gates

| Capability | Tenure gate | Behaviour gate | Level |
|---|---|---|---|
| Receive and hold | None | None | 1 |
| Card | 14 days (illustrative) | 3 transactions (illustrative) | 2 |
| Lending | 90 days (illustrative) | 30 transactions, no disputes (illustrative) | 3 |
| Large single transfer | None | Level 3 review each time | 3 |

Not in scope at Standard design. Run Full pack for the score model, screening and re-verification.

## Measures

| Measure | This month | Target (illustrative) | Baseline | Owner |
|---|---|---|---|---|
| Sign-up to Level 1 within 24 hours | Not live (target only) | 80% | None in the new flow | Growth lead |
| Level 1 to Level 2 within 30 days | Not live (target only) | 50% | 35% of sign-ups verified in the single-gate flow (illustrative) | Growth lead |
| Manual review inside target time | Not measured | 90% | None | Operations lead |
| False rejection (sampled) | Not measured | Under 5% | None | Compliance lead |

## Numbers used
| Number | Value | Source |
|---|---|---|
| Level 1 limit | 1,000 units a month | Yours |
| Manual review commitment | 24 hours | Placeholder ⚠ |
| Level 0 to 1 completion target | 80% | Placeholder ⚠ |
| Level 1 to 2 completion target | 50% in 30 days | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- Level 3 checks are not confirmed by compliance. Large transfers and lending stay off until confirmed.
- The 35% single-gate baseline is not a controlled comparison. Confirm with a comparison group.
- The new-flow figures (80% and 50%) are targets. The flow is not live, so no result exists. Measure them in a pilot with its own sign-up count.
- Review time of 24 hours (illustrative) is not confirmed by operations. Review load is 98% of one reviewer's rate (from an illustrative rate of 40 cases a day); operations sets staffing.
- Manual review time and false rejection are not measured yet.
- Tenure and behaviour gates are illustrative. The credit owner sets the real gates before lending.
- Digital identity is not offered. Default used.
```

## Try it yourself

Paste any of these prompts to run the skill.

1. **Quick check:** "We are changing the sign-up form so that address is asked on the second screen, not the first. What should we decide first?"
2. **Standard design:** "We run a savings app with 20,000 sign-ups a month. Users want to withdraw above a basic limit. Design the levels, the methods and the failed-check path."
3. **Full pack:** "We plan to add a screening check and a risk score to our existing levels. Draft the design, the measures and the questions for our compliance owner."
