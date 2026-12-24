# Worked example (illustrative)

The company, the people, the product and every number in this example are invented.

Archetype: a hardware company that sells a clip-on water leak sensor with a subscription alert service. 12,000 active devices. A second product, a smart shut-off valve, is being considered.

## 1. The prompt

> We sell a leak sensor with an alert subscription. Build our product strategy. The CEO also wants to add a smart shut-off valve this year.

## 2. Depth offered and chosen

The strategy sets next year's budget and decides whether to add a second product. By the picking rule in section 4 this suggests **Full strategy**. The PM picks Full strategy.

## 3. The questions

| # | Question | PM's answer |
|---|---|---|
| 1 | Product and users? | Clip-on sensor plus app alerts. 12,000 active devices, mostly homeowners. |
| 2 | Alternatives? | Do nothing and hope, insurer-supplied sensors, plumbers' checks. |
| 3 | Constraints? | Team of 9, no new budget. |
| 4 | Retention and metric? | 90-day device active rate is 58%. The team's own target is 70%. |
| 5 | Second product? | Yes, a smart shut-off valve. |

## 4. The method applied

**Step 1: Vision.** Draft: "No one wakes up to a flooded home." Marked draft.

**Step 2: First segment.** Scores out of 15.

| Segment | Pain | Reach | Right to win | Total |
|---|---|---|---|---|
| Landlords with 3 to 20 flats | 5 | 4 | 4 | 13 |
| Homeowners | 3 | 4 | 2 | 9 |
| Holiday-home owners | 4 | 2 | 3 | 9 |

Rule check: no segment has a 1 on Pain or Right to win, so none is cut. Landlords have the highest total, 13 against 9. Homeowners and holiday-home owners tie at 9. Tie-break is reach: homeowners score 4 on reach, holiday-home owners 2, so homeowners are second.

**Step 3: Cost position.** The sensor costs 38 to make. The nearest alternative is the insurer-supplied sensor. Its cost to make is estimated at 52 (illustrative, from a teardown). This compares cost with cost, not cost with a customer price. The gap is (52 minus 38) / 52 = 14 / 52 = 26.9%, above the 20% default. Customers say a missed leak costs far more than the device, so price does not decide. The tests disagree, so by the rule the position is **unique value**, and low cost is not claimed.

**Step 4: Value.** Before: landlords learn of leaks from tenants, after damage. How: sensors in each flat, alerts to the landlord and a named contact. After: they hear within minutes. Alternatives: do nothing, tenant reports, plumber visits.

**Step 5: Trade-offs.** Each has three parts: the thing, who would ask, and what saying no protects.

| We will not | Who would ask | What saying no protects |
|---|---|---|
| Sell to individual tenants | Landlords, who want tenants covered | The landlord as the one buyer and the one alert contact |
| Build home-security features | The CEO | Engineering time for leak alerts, the product's difference |
| Add a second product until the step 11 conditions hold | The CEO | The team of 9, whose time goes to lifting the 90-day active rate |

**Step 6: Metrics.** North Star: flats with at least one active sensor (a count). Rate beside it: share of installed sensors active after 90 days, now 58%. This quarter: lift the 90-day active rate from 58% to 70%.

**Step 7: Growth.** Revenue per landlord is about 1,800 a year (illustrative), below 5,000. A landlord can install in one visit alone. Product-led for entry, through landlord associations (illustrative). A property-manager channel is later.

**Step 8: Capabilities.** Build: alert logic and device firmware, because both appear in the step 4 value proposition. Partner: mobile network connectivity (customers do not notice it). No partner has been trialled, so the build case rests on the value proposition alone. If the connectivity partner leaves, switch carriers within 60 days (illustrative).

**Step 9: Can't and won't.** Source: unique data. Two years of leak-event data from 12,000 devices tune the alert model. A rival with twice the budget would still lack it for about two years (assumed: equivalent data cannot be bought). Switching cost is low, so it is written as a hypothesis to raise it.

**Step 10: Coherence.**

| Pair | Result | Change |
|---|---|---|
| Segment and value | Fits | None |
| Cost and growth | Fits | None |
| Trade-offs and capabilities | Fits | None |
| Metrics and value | Partial | Count alone could hide churn. Rate added |
| Defensibility and growth | Partial | Data grows with devices, switching cost does not |

**Step 11: Platform or focused.** Conditions for adding a product, with the PM's data:

| Condition | Threshold | Actual | Met |
|---|---|---|---|
| Core job won | At or above 70% for two periods | 58% | No |
| Shared customers | At least 30% have the second problem | 41% (survey of 200) | Yes |
| Reuse | At least one shared item | Shared identity and app alerts | Yes |
| Capacity | Core team keeps commitments | Team of 9, valve needs 4 | To confirm |

Recommendation: stay focused. The core job is not yet won. Review when the 90-day active rate reaches 70% for two periods. The PM records that the CEO may choose differently and who owns that decision.

**Step 12: Hypotheses.**

| # | Hypothesis | Impact | Unknown | Test | Pass line | Due |
|---|---|---|---|---|---|---|
| 1 | Landlords, not homeowners, are the first segment | High | Medium | 15 landlord calls | 10 of 15 say a missed leak costs over 10 times the device | 3 weeks |
| 2 | A weekly check-in message lifts 90-day active from 58% to 64% | High | High | Send to a random half of new devices over 4 weeks; the other half is the control, run at the same time | 64% or more in the test half and at least 6 points above the control half | 17 weeks (4 weeks of enrolment plus 90 days) |
| 3 | 41% have the valve problem and would pay | Medium | High | Landing page with a price | 5% of 2,000 visits (100) leave an email | 3 weeks |

Checks: 70 minus 58 is a 12 point gap. The 6 point test lift closes half of it. Sample per arm: 16 x 0.58 x 0.42 / 0.06 squared = 3.8976 / 0.0036 = about 1,083 new devices. Both arms need about 2,170 new devices over the 4 weeks. If fewer arrive, enrol for longer. The 28-day active rate can be shown at week 8 as an early sign only.

## 5. The filled output

```markdown
# Product strategy: leak sensor with alert service

**Owner:** the PM. **Review date:** end of next quarter.

## The canvas

| Part | Answer |
|---|---|
| 1. Vision | No one wakes up to a flooded home. (draft) |
| 2. First segment (and second) | Landlords with 3 to 20 flats. Second: homeowners |
| 3. Cost position | Unique value. Unit cost is 26.9% below the nearest alternative's estimated unit cost (38 against 52), but customers do not buy on price |
| 4. Value proposition | Before: hear of leaks from tenants after damage. After: alert within minutes. Alternatives: do nothing, plumbers, tenant reports |
| 5. Trade-offs (we will not) | Sell to tenants (protects the landlord as the one buyer); build home security (protects engineering time for alerts); add a second product before the core is won (protects the team of 9 for the 90-day active rate) |
| 6. Metrics | North Star: flats with an active sensor, with 90-day active rate beside it (58%). This quarter: reach 70% |
| 7. Growth motion and channels | Product-led entry. Channel: landlord associations (illustrative) |
| 8. Capabilities | Build alerts and firmware. Partner connectivity |
| 9. Can't and won't | Two years of leak-event data. Switching cost to be raised |

## Segment scores

| Segment | Pain | Reach | Right to win | Total |
|---|---|---|---|---|
| Landlords with 3 to 20 flats | 5 | 4 | 4 | 13 |
| Homeowners | 3 | 4 | 2 | 9 |
| Holiday-home owners | 4 | 2 | 3 | 9 |

## Coherence check

| Pair | Fits, partial or conflict | Change |
|---|---|---|
| Metrics and value | Partial | Rate added beside the count |
| Defensibility and growth | Partial | Test a switching cost hypothesis |

## Platform or focused

Stay focused. Core job not won (58% against 70% target). Shared customers 41% and reuse of identity are met. Review when 70% holds for two periods.

## Hypotheses and experiments

| # | Hypothesis | Impact | Unknown | Test | Pass line | Due |
|---|---|---|---|---|---|---|
| 1 | Landlords, not homeowners, are the first segment | High | Medium | 15 landlord calls | 10 of 15 say a missed leak costs over 10 times the device | 3 weeks |
| 2 | A weekly check-in message lifts 90-day active from 58% to 64% | High | High | Send to a random half of new devices over 4 weeks; the other half is the control, run at the same time | 64% or more in the test half and at least 6 points above the control half | 17 weeks (4 weeks of enrolment plus 90 days) |
| 3 | 41% have the valve problem and would pay | Medium | High | Landing page with a price | 5% of 2,000 visits (100) leave an email | 3 weeks |

## PM decisions
- The CEO wants the valve this year. Owner of that decision: the CEO. The PM records the recommendation and carries on.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Sales route split | Below 5,000 a year product-led; above sales-led | Placeholder ⚠ |
| Cost advantage test | Unit cost at least 20% below | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns
- Team capacity for the valve is unconfirmed.
- Revenue per landlord (1,800) and the 5,000 line are illustrative.
- The 20% cost threshold and the 30% shared customer threshold are illustrative.
- The rival's cost to make (52) is an estimate from a teardown, not a measured figure.
- Vision is a draft.
- The 90-day active test needs about 2,170 new devices over the enrolment period. The arrival rate of new devices is not known.
- No connectivity partner has been trialled. The buy or partner call for connectivity is a recommendation until one is.
```

## Try it yourself

1. "Build a quick strategy canvas for a meal-planning app for new parents."
2. "We are a B2B scheduling tool for clinics. Should we add a billing product next year?"
3. "Our marketplace for used instruments has flat growth. Run a full strategy and tell me what to stop doing."
