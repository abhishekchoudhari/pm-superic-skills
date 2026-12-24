# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The ratings, bands and capacity are illustrative. Replace them with the team's own figures.

Archetype: a marketplace that connects households with local home repair providers.

## 1. The prompt

> We have eight feature ideas and room for about five next quarter. Which ones should we build? We have survey ratings.

## 2. Depth offered and chosen

The prompt says customer ratings exist, so the picking rule recommends Standard. The agent offers the menu:

- Quick, about 10 minutes: buckets by judgement, then the top 5.
- Standard, about 25 minutes: scored table, top 5, trade-offs, capacity check.
- Deep, 45 minutes or more: Standard plus a sensitivity check.

The PM chooses **Standard**.

## 3. The five questions

| # | Question | PM's answer |
|---|---|---|
| 1 | Objective and metric? | Raise the share of requests that are booked and completed within 7 days from 54% to 60% (illustrative). |
| 2 | The items? | Eight items, pasted below. |
| 3 | Customer ratings? | A survey of 400 customers (illustrative) with importance and satisfaction, normalised to 0 to 1. Share of customers affected per item is also supplied. |
| 4 | Capacity? | 60 person-weeks next quarter. |
| 5 | Anything fixed? | (not asked at this depth; default used: nothing fixed) |

## 4. Method applied

### Step 2: Clean the list

Each item is rewritten as a problem, with the solution in brackets.

| Code | Problem (solution) |
|---|---|
| A | Customers cannot judge price before booking ([instant quotes for common jobs]) |
| B | Providers miss slots because their calendars are out of date ([calendar sync]) |
| C | Customers and providers cannot describe the job clearly ([in-app chat with photos]) |
| D | Customers have no reason to return ([loyalty points]) |
| E | Customers doubt whether a provider is trustworthy ([verification badges]) |
| F | Some customers find the app too bright at night ([dark mode]) |
| G | Customers with urgent jobs cannot get someone today ([same-day emergency booking]) |
| H | Customers with several jobs book each one separately ([multi-job bundles]) |

No duplicates, so nothing is merged. Nothing is fixed. Capacity is 60 person-weeks.

### Step 3: Model

Customer ratings exist, so Impact comes from the gap score, then the four criteria are scored.

### Step 4: Gap score and Impact

Gap score = Importance x (1 minus Satisfaction). Impact bands: under 0.2 is 1, 0.2 to under 0.4 is 2, 0.4 to under 0.6 is 3, 0.6 to under 0.8 is 4, 0.8 or more is 5 (illustrative).

| Item | Importance | Satisfaction | Gap score | Band | Share of customers affected | Reach adjustment | Impact |
|---|---|---|---|---|---|---|---|
| A | 0.90 | 0.30 | 0.90 x 0.70 = 0.63 | 4 | 70% | None | 4 |
| B | 0.80 | 0.40 | 0.80 x 0.60 = 0.48 | 3 | 55% | None | 3 |
| C | 0.75 | 0.45 | 0.75 x 0.55 = 0.41 | 3 | 65% | None | 3 |
| D | 0.40 | 0.60 | 0.40 x 0.40 = 0.16 | 1 | 80% | None | 1 |
| E | 0.85 | 0.50 | 0.85 x 0.50 = 0.43 | 3 | 90% | None | 3 |
| F | 0.20 | 0.50 | 0.20 x 0.50 = 0.10 | 1 | 30% | None | 1 |
| G | 0.70 | 0.20 | 0.70 x 0.80 = 0.56 | 3 | 8% | Under 10%, minus 1 | 2 |
| H | 0.60 | 0.35 | 0.60 x 0.65 = 0.39 | 2 | 15% | None | 2 |

Item G has a band of 3 but only 8% of customers are affected, so one point comes off. Impact is 2.

### Step 5: Score and rank

Alignment is scored with the PM from the scales in the skill. Effort and Risk are the PM's estimates for now, because no estimator was named. The engineering lead is the default estimator (section 5 of the skill). Value = Impact x Alignment. Cost = Effort + Risk. Score = Value divided by Cost.

| Item | Impact | Alignment | Effort | Risk | Value | Cost | Score |
|---|---|---|---|---|---|---|---|
| C | 3 | 4 | 2 | 1 | 3 x 4 = 12 | 2 + 1 = 3 | 12 / 3 = 4.00 |
| A | 4 | 5 | 4 | 4 | 4 x 5 = 20 | 4 + 4 = 8 | 20 / 8 = 2.50 |
| B | 3 | 4 | 2 | 3 | 3 x 4 = 12 | 2 + 3 = 5 | 12 / 5 = 2.40 |
| E | 3 | 3 | 2 | 2 | 3 x 3 = 9 | 2 + 2 = 4 | 9 / 4 = 2.25 |
| H | 2 | 4 | 4 | 4 | 2 x 4 = 8 | 4 + 4 = 8 | 8 / 8 = 1.00 |
| G | 2 | 3 | 4 | 5 | 2 x 3 = 6 | 4 + 5 = 9 | 6 / 9 = 0.67 |
| D | 1 | 2 | 3 | 2 | 1 x 2 = 2 | 3 + 2 = 5 | 2 / 5 = 0.40 |
| F | 1 | 1 | 2 | 1 | 1 x 1 = 1 | 2 + 1 = 3 | 1 / 3 = 0.33 |

Cut rules applied:
- No ties, so the tie-break is not needed.
- Fifth place is H at 1.00. The bar is 1.0 or more, so five picks stand.
- F has Alignment 1, so it is parked.
- A has Impact 4 and Risk 4, so it is marked "Test first".

### Capacity check

Effort bands in person-weeks (illustrative): 2 is about 5, 4 is about 20.

| Pick | Effort band | Person-weeks |
|---|---|---|
| C | 2 | 5 |
| A | 4 | 20 |
| B | 2 | 5 |
| E | 2 | 5 |
| H | 4 | 20 |
| Total | | 55 |

55 of 60 person-weeks. Five person-weeks are spare. No cut is needed.

## 5. The filled output

```markdown
# Feature prioritisation: home repair marketplace, next quarter

**Objective and metric:** Raise the share of requests booked and completed within 7 days, from 54% to 60% (illustrative baseline and target).

**Model and depth:** Gap score plus four criteria, Standard. Data: survey of 400 customers (illustrative).

**Capacity:** 60 person-weeks, no fixed commitments.

**Effort and Risk estimated by:** the PM (no engineering estimate yet), to confirm with the engineering lead.

## Scored table

| Rank | Item (problem) | Gap score | Impact | Alignment | Effort | Risk | Value | Cost | Score | Flag |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | C: describing the job | 0.41 | 3 | 4 | 2 | 1 | 12 | 3 | 4.00 | |
| 2 | A: judging price before booking | 0.63 | 4 | 5 | 4 | 4 | 20 | 8 | 2.50 | Test first |
| 3 | B: out of date provider calendars | 0.48 | 3 | 4 | 2 | 3 | 12 | 5 | 2.40 | |
| 4 | E: trust in providers | 0.43 | 3 | 3 | 2 | 2 | 9 | 4 | 2.25 | |
| 5 | H: booking several jobs | 0.39 | 2 | 4 | 4 | 4 | 8 | 8 | 1.00 | |
| 6 | G: urgent jobs | 0.56 | 2 | 3 | 4 | 5 | 6 | 9 | 0.67 | |
| 7 | D: reason to return | 0.16 | 1 | 2 | 3 | 2 | 2 | 5 | 0.40 | |
| 8 | F: bright screen at night | 0.10 | 1 | 1 | 2 | 1 | 1 | 3 | 0.33 | Parked |

## Top picks

| Rank | Item | Rationale | Effort (person-weeks) |
|---|---|---|---|
| 1 | C: chat with photos | Best Score (4.00): Impact 3 at low effort and low risk | 5 |
| 2 | A: instant quotes | Highest gap score (0.63) and 70% reach. Test first | 20 |
| 3 | B: calendar sync | Score 2.40. Fewer missed slots feeds the completion metric directly | 5 |
| 4 | E: verification badges | Score 2.25. Reaches 90% of customers at low effort | 5 |
| 5 | H: multi-job bundles | Score 1.00, exactly on the bar. Alignment 4 | 20 |

Total effort of the picks: 55 of 60 person-weeks.

## Trade-offs

- Choosing A at rank 2 means 20 of 55 person-weeks go to the riskiest item before its test result is known. If the test fails, those 20 person-weeks are free for G (score 0.67, 20 person-weeks), the best item left out.
- Choosing H as the fifth pick uses 20 of the 55 person-weeks for a score of 1.00. If capacity drops by 20, H is the first to go.
- Leaving out G means urgent jobs stay unserved this quarter, even though importance is high (0.70) and satisfaction is low (0.20). Only 8% of customers are affected.

## Left out

| Item | Score | Reason |
|---|---|---|
| G: same-day emergency booking | 0.67 | Too costly for the return |
| D: loyalty points | 0.40 | Low impact |
| F: dark mode | 0.33 | Low alignment |

## Decisions recorded

- PM starts building A alongside the pricing test. Owner: PM. Rework risk if the test fails: up to 20 person-weeks.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Impact bands | Gap score under 0.2 scores 1; 0.4 to under 0.6 scores 3; 0.8 or more scores 5 | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- Importance, satisfaction and reach come from one survey of 400 customers. Replace with your own data when you have a larger sample.
- The impact bands, effort bands and the 1.0 bar are illustrative defaults.
- Provider-side effects were not measured. Alignment for B and E rests on judgement.
- Effort and Risk are the PM's estimates, not the engineering lead's. Confirm them before the picks are committed.
- Fixed commitments were assumed to be none.
```

After the table, the agent offers `prioritize-assumptions` (Discovery plugin) for item A (pricing accuracy, willingness to book from a quote).

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Small list, no data:** "We have six ideas for our onboarding flow and one goal: more users finishing setup. Rank them quickly."
2. **Capacity squeeze:** "Our top five features add up to 90 person-weeks and we only have 60. Here is the scored list. What do we cut?"
3. **Stakeholder override:** "Our CEO wants the loyalty programme in the top three, but it scores low. How do we record that and carry on?"
