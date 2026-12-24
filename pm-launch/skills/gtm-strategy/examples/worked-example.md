# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The figures for price, margin, conversion and cost are illustrative. Replace them with the team's own.

Archetype: a hardware startup is launching a countertop kitchen compost device for apartment households in one city.

## 1. The prompt

> We launch our countertop compost device in one city in ten weeks. Build the go-to-market plan.

## 2. Depth offered and chosen

The agent offers the menu:

- Quick check, about 10 minutes: segment, two channels, message, one launch metric, a 30 day plan.
- Standard plan, about 30 minutes: channel tests against a cost cap, funnel arithmetic, targets, checkpoints, risks, 90 day phases.
- Full pack, 60 minutes or more: Standard plus a week by week roadmap, budget by channel and phase, and low, base and high scenarios.

By the picking rule, a new product in one market gets a Standard plan. There is one city, one segment and no inventory contract that cannot be undone, so the Full pack triggers do not apply. The agent recommends **Standard plan**. The PM agrees.

## 3. The questions

Q5 is not asked at Standard depth.

| # | Question | PM's answer |
|---|---|---|
| 1 | What is the product, and who is it for? | A countertop device that turns kitchen scraps into dry compost in 24 hours. For apartment households of two to four people. |
| 2 | What do you know about customers today? | 14 interviews with apartment households and a 30 unit pilot sale. |
| 3 | What is a customer worth? | Price 250, gross margin 40%. A filter refill sells at 30, margin 50%. How many buyers will reorder is not known yet. |
| 4 | Launch date, budget and team? | Ten weeks away. Budget up to 150,000. A marketing lead, a partnerships lead and one support agent. |
| 5 | Which markets or segments are you considering? | (not asked at this depth; default used: the segment named in Q1) |

## 4. Method applied

### Step 1: First segment

| Candidate | Conversations | Pain confirmed | Reachable | Passes |
|---|---|---|---|---|
| Apartment households, 2 to 4 people | 14 | 9 of 14 (64%) described the problem unprompted | Yes, through building managers and neighbourhood groups | 3 of 3 |
| Student shared houses | 3 | 1 of 3 | Yes | 1 of 3 |
| Suburban households with a garden | 6 | 1 of 6, most already compost outdoors | Yes | 1 of 3 |

Reading the table: the student row fails Evidence (fewer than five conversations) and has no value case yet. The suburban row has six conversations but only 1 of 6 confirm the pain, so Evidence fails, and Value fails because they already have a free alternative. Both pass Reach only.

Chosen: apartment households, 3 of 3. Not yet: student houses (add when there are five conversations and a reachable channel) and suburban households (add if a garden-free use appears).

### Step 2: Cost cap

Gross profit per customer inside a 12 month window (illustrative):
- Device: 250 x 40% = 100.
- One refill: 30 x 50% = 15.
- Refill attach rate: 20% of buyers (illustrative hypothesis, because the pilot ran four weeks and has no repeat data). Refill income in the cap: 15 x 0.20 = 3.
- Total: 100 + 3 = 103.

Cost cap with repeat income: 103. Cost cap with zero repeat income: 100. The channel decisions below are the same at both caps.

### Step 3: Channels

The team ran three small tests before launch, each until about 30 purchases.

| Channel | Test spend | Conversions | Cost per customer | Against cap | Decision |
|---|---|---|---|---|---|
| Partnerships (building managers, neighbourhood groups) | 2,400 | 30 | 80 (2,400 / 30) | Below the cap of 103 | Primary |
| Search ads | 3,000 | 30 | 100 (3,000 / 30) | Below the cap | Primary |
| Paid social video | 4,500 | 30 | 150 (4,500 / 30) | 1.46 times the cap (150 / 103), inside the 1.5 times limit of 154.5 | Test channel, one more round with a new message |

Scale check at 1.2 times the tested cost (illustrative):
- Partnerships: 80 x 1.2 = 96. Below the cap.
- Search ads: 100 x 1.2 = 120. Above the cap of 103. Listed as a cost risk. If search cost rises to 120 and the other channels hold, the blended cost is (40,000 + 60,000 + 30,000) / 1,200 = 108.3, above the cap, so the response is to move budget to partnerships.
- Paid social: 150 x 1.2 = 180. Above 1.5 times the cap (154.5). Stays a test channel with a hard budget limit.

### Step 4: Message

| Part | Content |
|---|---|
| Pain | "I hate the smell and the bin runs out of space" (9 of 14 interviews, in their own words) |
| Promise | Dry, odour free compost on your counter, no garden needed |
| Proof | Odour result from the 30 unit pilot: 27 of 30 households (90%) reported no odour after four weeks. This is a customer statement. "Saves 30% of your bin" is a hypothesis: no measurement yet, so it stays out of headlines. |

Variations: partnerships (a one page note for building managers), search (headline on odour), paid social (a 15 second counter demo).

### Step 5: Targets

Customer target for 90 days: 1,200 units. Split by channel and tested cost:

| Channel | Customers | Cost per customer | Budget | Reach needed |
|---|---|---|---|---|
| Partnerships | 500 | 80 | 40,000 (500 x 80) | 5,000 households approached at 10% buying (500 / 0.10) |
| Search ads | 500 | 100 | 50,000 (500 x 100) | 20,000 visits at 2.5% buying (500 / 0.025) |
| Paid social (test) | 200 | 150 | 30,000 (200 x 150) | About 13,334 visits at 1.5% buying (200 / 0.015, rounded up) |
| Total | 1,200 | 100 | 120,000 | |

Check: 500 + 500 + 200 = 1,200. 40,000 + 50,000 + 30,000 = 120,000. Blended cost per customer: 120,000 / 1,200 = 100, below the cap of 103. Test channel share: paid social carries 200 of 1,200 customers, 16.7%, within the 20% limit (illustrative).

Test spend and test customers. The three tests cost 2,400 + 3,000 + 4,500 = 9,900 and bought 90 customers (30 each). The test spend counts against the budget: 150,000 - 9,900 = 140,100 available, and the 120,000 plan leaves 20,100 for contingency. The 90 test customers were bought before launch, so they are not in the 1,200 target. With both included, the blended cost is (120,000 + 9,900) / (1,200 + 90) = 129,900 / 1,290 = 100.7, still below the cap of 103.

| Metric | Role | Target | Threshold |
|---|---|---|---|
| Units sold in 90 days, with the visit to purchase rate beside it | Primary | 1,200 units; search 2.5% | Review if search falls below 2.0% (illustrative) |
| Blended cost per customer | Cost guardrail | 100 | At or below the cap of 103 |
| 30 day return rate | Quality guardrail | At most 8% (illustrative) | Above 8% means recommend a pause |
| Share of buyers who order a refill by day 90 | Learning metric | At least 20% (illustrative), the refill attach rate used in the cap | Revisit the cap if below 10%, where the cap is 101.5 (100 + 15 x 0.10) |

Pace curve (20%, 35%, 45%, illustrative): month 1 is 240 (1,200 x 0.20), month 2 is 420 (1,200 x 0.35), month 3 is 540 (1,200 x 0.45). Check: 240 + 420 + 540 = 1,200.

### Step 6: Checkpoints

| Day | Cumulative target | Continue at or above (75%) | Change one thing (30% up to 75%) | Pause below (30%) |
|---|---|---|---|---|
| 30 | 240 | 180 (240 x 0.75) | 72 to 179 | Below 72 (240 x 0.30) |
| 60 | 660 (240 + 420) | 495 (660 x 0.75) | 198 to 494 | Below 198 (660 x 0.30) |

### Step 7: 90 days

| Phase | Weeks | Work |
|---|---|---|
| Pre launch | Four weeks before launch | Tracking live, support briefed, building manager pack ready, paid social message retest |
| Launch | Weeks 1 and 2 | Partnerships and search on, daily read of cost per customer |
| Momentum | Weeks 3 to 13 | Neighbourhood events, refill reminder content, weekly review, checkpoints at day 30 and day 60 |

### Step 8: Risks

| Risk | Trigger | Owner | First response |
|---|---|---|---|
| Cost: search cost rises above the cap at scale | Cost per customer above 103 for seven days | Marketing lead | Move budget to partnerships, retest the search message |
| Delivery: one support agent cannot handle the volume | Reply time above two working days | PM | Add a part time agent, add setup help pages |
| Message: odour proof does not hold in larger homes | Odour complaints above 5% of buyers (illustrative) | PM | Pause paid social, revisit the promise |
| Demand: building managers decline | Fewer than 10 managers sign up by week 3 | Partnerships lead | Shift to neighbourhood groups |
| Quality: return rate climbs | 30 day returns above 8% | PM | Recommend a pause, review returned units |

> Regulation check: ask your compliance owner whether the claims, channels or customer data use in this plan need approval or notification in each market where you will launch. This skill does not state the rule.

> Privacy check: ask your privacy owner whether tracking, targeting or lists used in the launch collect or use personal data in a new way.

## 5. The filled output

```markdown
# GTM plan: countertop compost device

**Product and customer:** A countertop device that turns kitchen scraps into dry compost in 24 hours. For apartment households of two to four people.

**Depth:** Standard. **Decision owner:** the PM.

## First segment

| Candidate | Conversations | Pain confirmed | Reachable | Passes |
|---|---|---|---|---|
| Apartment households, 2 to 4 people | 14 | 9 of 14 | Yes | 3 of 3 |
| Student shared houses | 3 | 1 of 3 | Yes | 1 of 3 |
| Suburban households with a garden | 6 | 1 of 6 | Yes | 1 of 3 |

Chosen: apartment households. Not yet: student houses (add at five conversations and a channel), suburban households.

## Cost cap

Gross profit per customer inside 12 months: 100 (device) + 3 (refill income: 15 x 20% attach) = 103. Cost cap with repeat income: 103. Cost cap with zero repeat income: 100.

## Channels

| Channel | Test spend | Conversions | Cost per customer | Against cap | Decision |
|---|---|---|---|---|---|
| Partnerships | 2,400 | 30 | 80 | Below | Primary |
| Search ads | 3,000 | 30 | 100 | Below | Primary |
| Paid social video | 4,500 | 30 | 150 | 1.46 times | Test, one more round |

At 1.2 times tested cost: partnerships 96, search 120 (above the cap, listed as a risk), paid social 180.

## Message

- Pain: smell and bin space, in customers' words (9 of 14 interviews).
- Promise: dry, odour free compost on your counter, no garden needed.
- Proof: 27 of 30 pilot households reported no odour after four weeks. "Saves 30% of your bin" is a hypothesis, kept out of headlines.
- Channel variations: building manager note, odour headline for search, 15 second demo for social.

## Targets

| Channel | Customers | Cost per customer | Budget | Reach needed |
|---|---|---|---|---|
| Partnerships | 500 | 80 | 40,000 | 5,000 households approached |
| Search ads | 500 | 100 | 50,000 | 20,000 visits |
| Paid social (test) | 200 | 150 | 30,000 | About 13,334 visits |

Blended cost per customer: 100 against cap 103. Test channel share of target: 16.7%. Plan 120,000, plus 9,900 test spend already used, is 129,900 of the 150,000 budget, leaving 20,100. The 90 test customers are outside the 1,200 target. Blended with them: 129,900 / 1,290 = 100.7.

| Metric | Role | Target | Threshold |
|---|---|---|---|
| Units sold, with visit to purchase rate beside it | Primary | 1,200; search 2.5% | Review below 2.0% |
| Blended cost per customer | Cost guardrail | 100 | At or below 103 |
| 30 day return rate | Quality guardrail | At most 8% | Above 8%: recommend a pause |
| Refill orders by day 90 | Learning | At least 20% | Revisit the cap below 10% (cap 101.5) |

Pace curve: month 1, 240; month 2, 420; month 3, 540.

## Checkpoints

| Day | Cumulative target | Continue at or above | Pause below |
|---|---|---|---|
| 30 | 240 | 180 | 72 |
| 60 | 660 | 495 | 198 |

Between the two numbers: change one thing, then re-check in 14 days.

## 90 day phases

| Phase | Weeks | Work | Owner |
|---|---|---|---|
| Pre launch | Four weeks before launch | Tracking live, support briefed, building manager pack, social message retest | Marketing lead |
| Launch | Weeks 1 and 2 | Partnerships and search on, daily cost read | Partnerships lead |
| Momentum | Weeks 3 to 13 | Neighbourhood events, refill content, weekly review, checkpoints | PM |

## Risks

| Risk | Trigger | Owner | First response |
|---|---|---|---|
| Search cost above the cap at scale | Above 103 for seven days | Marketing lead | Move budget to partnerships |
| Support capacity | Reply time above two working days | PM | Add a part time agent |
| Odour proof fails in larger homes | Complaints above 5% of buyers | PM | Pause paid social, revisit promise |
| Building managers decline | Fewer than 10 sign up by week 3 | Partnerships lead | Shift to neighbourhood groups |
| Returns climb | 30 day returns above 8% | PM | Recommend a pause, review returns |

## Choices that differ from the recommendation

- None.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Payback window | 12 months | Placeholder ⚠ |
| Channel rule | Test up to 1.5 times the cap | Placeholder ⚠ |
| Pace curve | 20%, 35%, 45% | Placeholder ⚠ |
| Tracking bands | 75% and 30% | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- Price, margin and the 20% refill attach rate are illustrative. The attach rate is untested: with none, the cap is 100 and the decisions are unchanged. Replace them with finance figures.
- Each channel test reached only about 30 purchases, which is thin. Costs may rise at scale, and a channel's cost counts every purchase it is credited with, including some buyers who would have bought anyway.
- Search at 1.2 times tested cost is above the cap.
- The pace curve (20%, 35%, 45%), the checkpoint bands and the 8% return limit are defaults, not team baselines.
- No competitor data was given.
- Q5 (other segments) was not asked, so the plan covers one segment only.
- The regulation check and the privacy check have not been done.
- Standard depth was chosen, so there is no week by week roadmap or scenario view.
```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Small launch:** "We are adding a refill reminder email to our device. How do we tell existing customers?"
2. **New segment:** "Our device sells well to apartment households. We want to sell to small offices next. Plan the go-to-market."
3. **No evidence yet:** "We have a prototype and no customers. We want to launch in three countries in six months. Where do we start?"
