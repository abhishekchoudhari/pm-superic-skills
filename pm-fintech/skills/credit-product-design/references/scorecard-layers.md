# Credit scorecard layers and calibration detail

Detail for the three scorecard layers used in credit product design. Points total 100: bureau 40, income 35, behaviour 25. Every band, point value and threshold is illustrative. Replace each with your own figure and say so in the plan. Step numbers in this file refer to the steps of the parent skill.

## Layers

Layer 1: bureau score (40 points). Band edges are set with your bureau provider. The example bands below are illustrative.

| Bureau band (illustrative) | Points | Typical approval rate (illustrative) |
|---|---|---|
| 750 or more | 40 | 80% |
| 700 to 749 | 28 | 60% |
| 650 to 699 | 16 | 35% |
| Below 650 | 0 | Behavioural override only |
| No bureau file | 0 | Behavioural override required |

Layer 2: income and stability (35 points). Ranked from most to least reliable.

| Income signal | Verification | Points |
|---|---|---|
| Verified regular salary credit, high band (illustrative: 50,000 or more a month) | High | 35 |
| Verified regular salary credit, middle band (illustrative: 25,000 to 50,000 a month) | High | 25 |
| Estimated inflow from payments, at least 12 months (illustrative: 30,000 or more a month) | Medium | 20 |
| Declared income only | Low | 10 |

Layer 3: behaviour (25 points).

| Behavioural feature | Points |
|---|---|
| Recurring debit mandate set up and active | 7 |
| Savings rate above 20% of inferred income (illustrative) | 6 |
| No bounced debits in the last 12 months | 5 |
| More than 40 transactions a month (illustrative) | 3 |
| Balance above one instalment for 20 or more days a month (illustrative) | 2 |
| No inbound credit from lending apps | 2 |

Score the recurring debit mandate feature only if your repayment rail can set up a mandate inside the app. If it cannot, it cannot score. Drop it and rescale the other five features to 25 points in proportion (they sum to 18, so multiply each by 25 ÷ 18). The rest of the scorecard is unchanged.

## Calibrating the points (Step 3)

Calibrating the points: fit points and band edges on pilot data, not judgement alone. Outcomes exist only for approved customers, so losses in the lower tiers are likely understated. Read tier losses as optimistic until live outcomes arrive. If a tier's observed loss is 20% or more away from its Step 4 expected loss (illustrative), recommend re-cutting that tier's bands. The risk owner decides and records the change.
