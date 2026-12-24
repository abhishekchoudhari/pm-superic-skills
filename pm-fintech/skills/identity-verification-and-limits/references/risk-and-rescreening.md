# Domain module: risk score, screening and re-verification

Compliance owns every table in this file. The weights, bands and cadences are illustrative starting points for the design discussion. Your compliance owner replaces them with the approved model before any of them shapes a real customer decision.

> Regulation check: ask your compliance owner which risk factors, weights, bands and review cadences apply in each market where the product is live, and who approves them. This module does not state the rule.

## 1. Risk factors (illustrative weights)

Add the points for each factor that applies. The total gives the risk band in section 2.

| Group | Factor | Points (illustrative) |
|---|---|---|
| Customer type | Individual, employed | 0 |
| Customer type | Self-employed or business | 10 |
| Customer type | Non-profit or trust | 25 |
| Occupation | Public official, or an occupation the compliance owner lists as higher risk | 30 |
| Age | 18 to 60 | 0 |
| Age | Over 60, or under 21 | 5 |
| Expected monthly volume | Up to 5,000 units | 0 |
| Expected monthly volume | 5,000 to 50,000 units | 10 |
| Expected monthly volume | Above 50,000 units | 25 |
| Geographic pattern | Domestic only | 0 |
| Geographic pattern | One international corridor | 8 |
| Geographic pattern | Several international corridors | 20 |
| Source of funds | Employment or pension | 0 |
| Source of funds | Business income | 10 |
| Source of funds | Investments, inheritance or gifts | 15 |

Decision rule: the compliance owner decides which factors the product collects, and how each is verified. Product does not infer a factor from behaviour without that approval.

## 2. Score to level

| Total points (illustrative) | Risk band | Minimum level | Review cadence (illustrative) |
|---|---|---|---|
| 0 to 20 | Low | Level 2 | Annual |
| 21 to 40 | Medium | Level 2, plus a source of funds declaration | Every six months |
| 41 to 60 | High | Level 3 | Every three months |
| 61 and above | Very high | Level 3, with senior approval from the compliance owner | Monthly monitoring |

Decision rule: the score never lowers a level below what the capability needs. A user at Low risk still needs Level 3 for a large single transfer.

## 3. Screening outcomes

| Outcome | Handling |
|---|---|
| Exact match on a sanctions list | Stop the application. Refer to compliance under their procedure. Do not explain the match to the user unless compliance allows it |
| Possible name match | Manual review by the compliance team. Do not decide on the name alone |
| Politically exposed person, confirmed | Enhanced review and a higher review cadence, as set by compliance |
| Family or close associate of a politically exposed person | Enhanced monitoring, as set by compliance |
| No match | Continue with the risk score |

Recommend that screening lists are refreshed on the schedule the compliance owner sets, and that new matches on existing customers feed the same review queue.

## 4. Re-verification design

Design re-verification as a product moment, not a penalty.

| Step | Design rule |
|---|---|
| Pre-fill | Show the details already held, so the user confirms or edits |
| Time (illustrative) | Target under 2 minutes (illustrative) |
| Warning | Give a warning period before any restriction. The compliance owner sets the length |
| Restriction | Limit the capabilities that need the expired check first. Keep the rest on |
| Contact | Use the channel the user chose, with the reason for the request stated |

Recommend a completion measure for each cadence, and a review of the warning period when completion falls.

> Privacy check: ask your privacy owner whether re-verification collects new personal data, and whether the pre-fill shows data the user may not expect to see again.

## 5. Records

Compliance owns the retention period for verification records and screening results. Product does not set it. Ask the compliance owner before any design stores a copy of a document image outside the verification provider.

## Failed check decisions

Used in Step 5.

| What you see | Decision |
|---|---|
| First failed check | Retry at once, with the specific reason ("Photo too dark. Retake in good light") |
| Second failed check | Offer an alternative document type or the agent video call |
| Third failed check | Escalate to a human reviewer, who responds within a set time (illustrative: 1 hour) |
| Manual review open for more than 48 hours (illustrative) | Notify the user with the expected time and the escalation route |
| User says this is not their identity | Stop the flow, escalate to the fraud review route (`fraud-product-design` (Fintech plugin), or paste the case into your fraud process) |
| User can still use Level 1 features during review | Keep features that do not move money on, and show the status line. Do not lock the account for the review. Hold money movement only where the compliance owner says to |
