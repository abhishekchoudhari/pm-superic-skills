# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The ratings, confidence levels, cut line and thresholds are illustrative. Replace them with the team's own figures.

Archetype: health. A home blood pressure service. Members get a connected cuff and a weekly coach, for a monthly fee.

## 1. The prompt

> We are planning a first batch of cuffs and a first team of coaches. Nothing is ordered or hired yet. Here are eight things we are assuming. What should we test first?

## 2. Depth offered and chosen

The PM has survey results and 8 assumptions in total, so the picking rule recommends Standard. The agent offers the menu:

- Quick, about 10 minutes: High or Low judgement, the matrix, one experiment.
- Standard, about 25 minutes: scored table, matrix, decisions, experiment briefs.
- Deep, 45 minutes or more: Standard plus a sensitivity check and sample sizes.

Nothing is ordered or hired yet, so the decision is still reversible. The PM chooses **Standard**.

## 3. The five questions

| # | Question | PM's answer |
|---|---|---|
| 1 | The idea and the assumptions? | The service above. Eight assumptions, listed below. |
| 2 | Evidence? | A survey of 300 waitlist members (illustrative) on what matters to them. Some behaviour data from a previous product. |
| 3 | Share of target customers affected? | Estimated by the team for each assumption, shown below. |
| 4 | Time and budget for tests? | 4 weeks, three tests at once, staff time plus loaned cuffs. |
| 5 | Anything already committed? | (not asked at this depth; default used: nothing, so no committed spend is excluded) |

## 4. Method applied

### Steps 1 to 3: Score Impact and Risk

Impact = 10 x Loss if false x share affected. Risk = (1 minus Confidence) x Effort. Confidence comes from the evidence ladder: 0.2 none, 0.4 anecdotes, 0.6 interviews or survey answers, 0.8 behaviour data from a similar product, 0.9 a prior experiment.

| # | Assumption | Loss if false | Share affected | Impact | Evidence | Confidence | Effort | Risk |
|---|---|---|---|---|---|---|---|---|
| A1 | Members take at least 4 readings a week for 8 weeks | 0.80 (the service depends on the habit) | 0.90 | 10 x 0.80 x 0.90 = 7.20 | Anecdotes | 0.4 | 7 | 0.6 x 7 = 4.20 |
| A2 | Members pay 29 a month after a 30 day trial | 0.80 (no revenue without it) | 0.80 | 10 x 0.80 x 0.80 = 6.40 | Anecdotes | 0.4 | 8 | 0.6 x 8 = 4.80 |
| A3 | One coach can serve 120 members | 0.80 (cost model fails) | 1.00 | 10 x 0.80 x 1.00 = 8.00 | Interviews with coaches | 0.6 | 5 | 0.4 x 5 = 2.00 |
| A4 | Members want a monthly report to share with their doctor | 0.20 (nice to have) | 0.50 | 10 x 0.20 x 0.50 = 1.00 | Behaviour data, previous product | 0.8 | 2 | 0.2 x 2 = 0.40 |
| A5 | A retail grade cuff reads within 3 mmHg of a clinic device | 0.80 (wrong readings harm members) | 1.00 | 10 x 0.80 x 1.00 = 8.00 | Anecdotes (supplier claims, reviews) | 0.4 | 9 | 0.6 x 9 = 5.40 |
| A6 | Members add family members to the account | 0.20 (a side feature) | 0.25 | 10 x 0.20 x 0.25 = 0.50 | None | 0.2 | 6 | 0.8 x 6 = 4.80 |
| A7 | A morning reminder raises weekly readings | 0.50 (halves the habit gain) | 0.90 | 10 x 0.50 x 0.90 = 4.50 | Behaviour data, previous product | 0.8 | 2 | 0.2 x 2 = 0.40 |
| A8 | Clinics accept data exports into their record systems | 0.50 (one channel closes) | 0.30 | 10 x 0.50 x 0.30 = 1.50 | None | 0.2 | 9 | 0.8 x 9 = 7.20 |

Loss if false uses High 0.8, Medium 0.5 and Low 0.2 (illustrative), set by the team with the reason shown. Share affected is the team's estimate of the share of members each assumption touches. Effort counts only spend still ahead, because nothing is ordered or hired yet.

### Step 4: Place on the matrix

Cut line: High at 3.0 or more on each axis. There are 8 assumptions, so the fixed cut applies, not the median.

| # | Impact | High or Low | Risk | High or Low | Decision |
|---|---|---|---|---|---|
| A1 | 7.20 | High | 4.20 | High | Test now |
| A2 | 6.40 | High | 4.80 | High | Test now |
| A3 | 8.00 | High | 2.00 | Low | Proceed to build |
| A4 | 1.00 | Low | 0.40 | Low | Defer |
| A5 | 8.00 | High | 5.40 | High | Test now |
| A6 | 0.50 | Low | 4.80 | High | Drop |
| A7 | 4.50 | High | 0.40 | Low | Proceed to build |
| A8 | 1.50 | Low | 7.20 | High | Drop |

### Step 5: Order the tests

Impact x Risk for the three test-now assumptions:

| # | Calculation | Result |
|---|---|---|
| A5 | 8.00 x 5.40 | 43.20 |
| A2 | 6.40 x 4.80 | 30.72 |
| A1 | 7.20 x 4.20 | 30.24 |

Order: A5, A2, A1. That is three tests, which is the limit of three at once, and fits the 4 week budget.

### Step 6: Design the experiments

Each threshold is set before the test starts.

| # | Rung | Sample | Metric | Proceed if | Stop if | In between |
|---|---|---|---|---|---|---|
| A5 | Working prototype, bench study, 3 weeks | 20 volunteers, 3 readings each, 60 paired readings against a clinic reference device | Readings within 3 mmHg of the reference | 54 or more of 60 (90%) | Fewer than 48 of 60 (80%) | 48 to 53: test a second cuff model |
| A2 | Smoke test, 2 weeks | 300 waitlist invitees see an offer with a refundable pre-order deposit at 29 a month | Pre-order rate | 24 or more of 300 (8%) | Fewer than 12 of 300 (4%) | 12 to 23: run again with a second price |
| A1 | Manual service, 4 weeks | 40 waitlist members get a loaned cuff and a weekly text | Share who take at least 4 readings in each of weeks 1 to 4 | 24 or more of 40 (60%) | Fewer than 16 of 40 (40%) | 16 to 23: change the weekly text and run again |

Arithmetic check: 90% of 60 is 54. 80% of 60 is 48. 8% of 300 is 24. 4% of 300 is 12. 60% of 40 is 24. 40% of 40 is 16.

## 5. The filled output

```markdown
# Assumption prioritisation: home blood pressure service

**Depth and data:** Standard. 8 assumptions. Evidence: survey of 300 waitlist members (illustrative), behaviour data from a previous product for A4 and A7.

**Cut line:** High at 3.0 or more on each axis (illustrative).

## Scored assumptions

| # | Assumption | Loss if false | Share affected | Impact | Confidence | Effort | Risk | Quadrant |
|---|---|---|---|---|---|---|---|---|
| A1 | 4 readings a week for 8 weeks | 0.80 | 0.90 | 7.20 | 0.4 | 7 | 4.20 | High, High |
| A2 | Pay 29 a month after trial | 0.80 | 0.80 | 6.40 | 0.4 | 8 | 4.80 | High, High |
| A3 | One coach serves 120 members | 0.80 | 1.00 | 8.00 | 0.6 | 5 | 2.00 | High, Low |
| A4 | Monthly report for the doctor | 0.20 | 0.50 | 1.00 | 0.8 | 2 | 0.40 | Low, Low |
| A5 | Cuff reads within 3 mmHg | 0.80 | 1.00 | 8.00 | 0.4 | 9 | 5.40 | High, High |
| A6 | Members add family | 0.20 | 0.25 | 0.50 | 0.2 | 6 | 4.80 | Low, High |
| A7 | Morning reminder raises readings | 0.50 | 0.90 | 4.50 | 0.8 | 2 | 0.40 | High, Low |
| A8 | Clinics accept data exports | 0.50 | 0.30 | 1.50 | 0.2 | 9 | 7.20 | Low, High |

## Decisions

| Decision | Assumptions |
|---|---|
| Test now (in order) | A5 (43.20), A2 (30.72), A1 (30.24) |
| Proceed to build | A3, A7 |
| Defer | A4 |
| Drop | A6, A8 |

## Experiment briefs

### A5: A retail grade cuff reads within 3 mmHg of a clinic device
- Method and rung: working prototype, bench study against a clinic reference device.
- Sample and time box: 20 volunteers, 3 readings each (60 paired readings), 3 weeks.
- Metric: readings within 3 mmHg of the reference.
- Proceed if: 54 or more of 60 (90%).
- Stop if: fewer than 48 of 60 (80%).
- In between: 48 to 53. Test a second cuff model.

### A2: Members pay 29 a month after a 30 day trial
- Method and rung: smoke test with a refundable pre-order deposit.
- Sample and time box: 300 waitlist invitees, 2 weeks.
- Metric: pre-order rate.
- Proceed if: 24 or more of 300 (8%).
- Stop if: fewer than 12 of 300 (4%).
- In between: 12 to 23. Run again with a second price.

### A1: Members take at least 4 readings a week for 8 weeks
- Method and rung: manual service. Loaned cuffs and a weekly text.
- Sample and time box: 40 waitlist members, 4 weeks.
- Metric: share who take at least 4 readings in each of weeks 1 to 4.
- Proceed if: 24 or more of 40 (60%).
- Stop if: fewer than 16 of 40 (40%).
- In between: 16 to 23. Change the weekly text and run again.

> Regulation check: ask your compliance owner whether this experiment or the assumption it tests needs approval or notification. This skill does not state the rule.

## Decisions recorded

- PM places the first batch order for cuffs only after the A5 bench result. Owner: PM.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Test capacity | 4 weeks, three tests at once, staff time | Yours |
| Cut line | High at 3.0 or more on each axis | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- Loss if false and share affected come from one survey and team judgement. Replace them with your own data.
- Confidence levels follow the illustrative evidence ladder. A5 rests on supplier claims and reviews.
- A1 tests the first 4 weeks only. Its stop threshold applies in full, because a habit that fails by week 4 will not last 8 weeks. Its proceed threshold supports a pilot but does not show the habit lasts 8 weeks. The last 4 weeks stay untested.
- A2 uses a refundable deposit, so it measures stated intent backed by a small commitment, not repeat payment.
- The 3.0 cut line, the scales and the thresholds are illustrative defaults.
- Fixed commitments were assumed to be none.
```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Short list, no data:** "We are thinking of adding a gift option to our course app. Here are five things we are assuming. Which should we test first?"
2. **No list yet:** "We want to launch a travel planning tool for families. I have not written down the assumptions. Help me find them and sort them."
3. **Hard to reverse:** "We are about to sign a two year contract for a warehouse robot. Here are twelve assumptions with ratings. What is worth testing before we sign?"
