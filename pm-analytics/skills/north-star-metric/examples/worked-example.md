# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. Every figure is illustrative. Replace it with the team's own.

Archetype: an online tutoring marketplace that connects adult learners with independent tutors for one to one video lessons. Learners pay per lesson. The company earns a share of each lesson price.

## 1. The prompt

> We keep arguing about what our single most important metric is. Finance wants revenue, growth wants signups. Can you help me pick a North Star?

## 2. Depth offered and chosen

The metric will go to leadership and into next quarter's OKRs, so the agent shows the menu and recommends Standard.

- Quick check, about 10 minutes: game, one North Star with its rate, three inputs.
- Standard, about 30 minutes: scored candidates, a data check, 3 to 5 inputs with owners, guardrails.
- Full, 60 minutes or more: Standard plus the review cadence and an adoption plan.

The PM chooses **Standard**.

## 3. The questions

| # | Question | PM's answer |
|---|---|---|
| 1 | What does the product do, who is the customer, how does it earn? | Adult learners book video lessons with independent tutors. The company keeps a share of each lesson price. |
| 2 | What is the moment a customer gets the value they came for? | Finishing a lesson that helped them. |
| 3 | What do you track, and do you have cohort data? | Signups, bookings and revenue. Yes, cohort data for last quarter's new learners. |
| 4 | Company vision in one line? | Everyone can learn a skill with a good tutor. |
| 5 | Which teams exist? | (not asked at this depth; default used: product, growth, operations) |

## 4. The method applied

### Step 1: Classify the game

Learners and tutors exchange lessons, and the company earns on each. The learner feels the value in a completed lesson. Game: **Transaction**. Revenue is earned on the same event, so there is no tie to break.

### Step 2: Value moment

"A learner gets value when they complete a lesson and keep coming back to learn." Unit: learner. Window: 28 days, because most learners book weekly. Threshold: 3 or more completed lessons in 28 days, which is roughly weekly use (illustrative).

Active learners are defined as learners with at least 1 completed lesson in the last 90 days. The definition is fixed in writing.

### Step 3: Candidates

| Id | Candidate | Formula |
|---|---|---|
| A | Lessons booked per month | Count of bookings in a calendar month |
| B | Completed lessons per active learner per month | Completed lessons divided by active learners |
| C | Learners with 3 or more completed lessons in 28 days | Count, with the rate beside it: that count divided by active learners |

Candidate A counts bookings, which includes lessons later cancelled. Candidate B is a per-active-learner rate.

### Step 4: Score against the seven criteria

| Candidate | Understand | Customer | Sustainable | Vision | Quantitative | Actionable | Leading | Total | Decision |
|---|---|---|---|---|---|---|---|---|---|
| A | 1 | 0 | 0.5 | 1 | 1 | 1 | 0.5 | 5.0 | Reject: cancelled bookings add no value |
| B | 1 | 1 | 0.5 | 1 | 1 | 1 | 0.5 | 6.0 | Keep as a comparison |
| C | 1 | 1 | 1 | 1 | 1 | 0.5 | 0.5 (unconfirmed) | 6.0 | Keep, rescore after Step 5 |

Check: A is 1 + 0 + 0.5 + 1 + 1 + 1 + 0.5 = 5.0, and its Customer-centric score is 0 because cancelled bookings fail the customer test, so it is removed whatever the total. B is 1 + 1 + 0.5 + 1 + 1 + 1 + 0.5 = 6.0. C is 1 + 1 + 1 + 1 + 1 + 0.5 + 0.5 = 6.0, with Leading indicator held at 0.5 until Step 5 supplies the data. B is held at 0.5 for the same reason.

A fails customer-centric outright and is removed by that rule. B and C do not fail customer-centric, actionable or leading indicator outright, so neither is removed by it. B and C both total 6.0, which is within 0.5 points, so both are kept. The total only filters: Step 5 decides between them. B has no retention split yet, because it has no threshold to split on. C is split below.

### Step 5: Check against data

Last quarter's new learners: 6,000, all of whom signed up at least 90 days ago, so every one has passed the full outcome window. The split uses their first 28 days. Day 90 retention means at least 1 completed lesson between day 29 and day 90.

| Group | Learners | 90 day retention | Retained learners |
|---|---|---|---|
| 3 or more completed lessons in first 28 days | 1,500 (25% of 6,000) | 62% | 930 |
| Fewer than 3 | 4,500 (75% of 6,000) | 18% | 810 |
| All new learners | 6,000 | 29% | 1,740 |

Arithmetic: 1,500 x 0.62 = 930. 4,500 x 0.18 = 810. 930 + 810 = 1,740. 1,740 / 6,000 = 29%.

Gap: 62% against 18% is 3.4 times (62 / 18) and 44 points. That is above the "3 times or more" row, so the reading is: strong signal, adopt. Caveat: learners who take three lessons differ in other ways (motivation, goals), so this is association, not proof of cause. The agent offers a test of a "book your next lesson" prompt after lesson one.

Rescore: the reading is a strong signal, so C's Leading indicator moves from 0.5 to 1 and its total from 6.0 to 6.5. B stays at 6.0 because it has no data.

Decision: **Candidate C**. Step 5 decided between the kept candidates: only C has a retention lift on record.

### Step 6: Rate and guardrail

Count: 9,600 learners with 3 or more completed lessons in the last 28 days. Active learners (at least 1 completed lesson in 90 days): 32,000. Rate: 9,600 / 32,000 = 30%.

Guardrail 1, quality: share of lessons rated 4 or 5 stars by the learner, so a flood of short low quality lessons cannot lift the metric. Baseline 88%. Review below 85%.
Guardrail 2, count of active learners (the absolute count beside the rate): 32,000. Review if it falls 5% in a month, because the rate can rise as learners leave.

### Step 7: Input metrics

The inputs follow the journey of a new learner. They use last quarter's 6,000 new learners.

| Input | Type | Baseline | Owner |
|---|---|---|---|
| New learners completing a first lesson within 7 days of signup | Breadth | 3,300 of 6,000 = 55% | Growth |
| First-lesson learners completing a second lesson within 14 days | Depth | 2,310 of 3,300 = 70% | Product |
| Second-lesson learners reaching a third lesson by day 28 | Frequency | 1,500 of 2,310 = 64.9% | Product |
| Booking requests answered by a tutor within 2 hours | Efficiency | 78% | No owner yet (provisional) |

The efficiency input has no owner, so it is provisional. It stays listed, but it is left out of the chain check and does not count toward the three firm inputs.

Check the chain: 6,000 x 0.55 = 3,300. 3,300 x 0.70 = 2,310. 2,310 x 0.649 = 1,499, which rounds to the 1,500 in Step 5. The three firm journey inputs multiply to 25% of new learners reaching the North Star threshold (1,500 / 6,000).

The agent notes that a plausible quarter move is breadth from 55% to 60% and depth from 70% to 75%. At the same 64.9% third lesson rate: 6,000 x 0.60 = 3,600. 3,600 x 0.75 = 2,700. 2,700 x 0.649 = 1,752, which is 29.2% of new learners. That is a hypothesis for the key result, not a target, and is handed to the OKR step.

## 5. The filled output

```markdown
# North Star: Online tutoring marketplace

**Game:** Transaction. A learner feels value in a completed lesson, and the company earns on the same event.

**Value moment:** A learner gets value when they complete a lesson and keep coming back to learn.

**North Star:** Learners with 3 or more completed lessons in a rolling 28 days
- Count: 9,600 (current month, booking and lesson records)
- Rate beside it: 9,600 / 32,000 = 30%
- Active customers defined as: learners with at least 1 completed lesson in the last 90 days

## Candidates considered

| Candidate | Understand | Customer | Sustainable | Vision | Quantitative | Actionable | Leading | Total | Decision |
|---|---|---|---|---|---|---|---|---|---|
| A. Lessons booked per month | 1 | 0 | 0.5 | 1 | 1 | 1 | 0.5 | 5.0 | Reject |
| B. Completed lessons per active learner | 1 | 1 | 0.5 | 1 | 1 | 1 | 0.5 | 6.0 | Comparison only |
| C. Learners with 3+ lessons in 28 days | 1 | 1 | 1 | 1 | 1 | 0.5 | 1 | 6.5 | Chosen |

## Data check

Last quarter's 6,000 new learners. 1,500 (25%) had 3 or more completed lessons in their first 28 days and 62% were still active at day 90. The other 4,500 had 18%. Gap: 3.4 times, 44 points. Reading: strong signal, adopt. Association only, not proof of cause.

## Input metrics

| Input | Type | Baseline | Owner | Moves within a quarter? |
|---|---|---|---|---|
| First lesson within 7 days of signup | Breadth | 55% | Growth | Yes |
| Second lesson within 14 days of the first | Depth | 70% | Product | Yes |
| Third lesson by day 28, given a second | Frequency | 64.9% | Product | Yes |
| Booking requests answered by a tutor within 2 hours (provisional) | Efficiency | 78% | No owner yet | Yes |

## Guardrails

| Guardrail | Why | Level that triggers a review |
|---|---|---|
| Share of lessons rated 4 or 5 stars | Stops the metric rising through low quality lessons | Below 85% (illustrative) |
| Active learners (absolute count) | The rate can rise when learners leave | Down 5% in a month (illustrative) |

## Decisions recorded

- The finance lead asked to keep monthly revenue as the headline. The PM kept revenue as a business outcome check beside the North Star. Owner: the PM.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Window and repeat threshold | 28 days; 3 or more completed lessons | Placeholder ⚠ |
| Candidate scoring cut-off | within 0.5 points of the top total | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- The efficiency input is provisional: it has no owner yet, so it is left out of the chain check. Three firm inputs remain.
- The 3 lesson threshold is a starting default. Test 2 and 4 lessons on the same cohort.
- Candidate B has no retention split. Run one if the team prefers a rate as the headline.
- The 28 day window assumes weekly use. If many learners book monthly, test a 56 day window.
- Question 5 was not asked at this depth; default used (product, growth, operations).
- The data check shows association, not cause.
- The 85% rating guardrail level and the 5% decline trigger are illustrative.
- Tutor side metrics (supply quality, earnings) are not covered. Add them if tutor supply is a constraint.
- No target is set. Targets belong in the OKR step.
```

## 6. Try it yourself

1. "We run a meditation and sleep app. Growth says daily active users is our North Star. Is it, and what should sit beside it?"
2. "Our business software tool for accountants has 4,000 paying firms. Pick a North Star and inputs. We have cohort retention for the last two years."
3. "We are replacing our North Star of 'monthly signups' for a food delivery app. Here is a table of order counts and 60 day retention by first month order count. Which metric should replace it?"
