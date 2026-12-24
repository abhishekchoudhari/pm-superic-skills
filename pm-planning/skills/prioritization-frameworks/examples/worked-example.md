# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. Every score input is illustrative. Replace each with the team's own figure.

Archetype: a trip-planning app for leisure travellers. The product team has six ideas, a survey of 400 travellers, usage counts and effort estimates.

## 1. The prompt

> We have six ideas for the trip-planning app and a survey of 400 travellers. Which should we build first? We have 10 person-months this quarter.
>
> Offline maps, price drop alerts, group trip voting, an entry requirements checklist, booking import from email, dark mode.

## 2. Depth offered and chosen

The agent applies the picking rule in section 4 of the skill: the PM supplied a list with data, so it recommends **Standard**. It offers the menu:

- Quick, about 5 minutes: the recommended framework, its formula and a blank scoring table.
- Standard, about 15 to 20 minutes: Quick plus every item scored, ranked, ties broken and a cut line.
- Full, 30 minutes or more: Standard plus a sensitivity check and a second framework.

The PM chooses **Standard**.

## 3. The questions

| # | Question | PM's answer |
|---|---|---|
| 1 | What are you ranking, and how many items? | Six ideas. |
| 2 | What data do you have? | A survey of 400 travellers with importance and satisfaction per need (0 to 1 scale), usage counts for reach, and effort estimates from engineering in person-months. |
| 3 | What is the goal or constraint? | Raise the number of trips planned per user. Capacity is 10 person-months this quarter. |
| 4 | Who has to agree with the result? | The head of product and the engineering lead. |
| 5 | In what unit is effort measured? | (not asked at this depth; default used: person-months) |

## 4. The method applied

**Step 1, problems not solutions, then the goal link.** The goal is to raise trips planned per user.

| Idea | Customer problem | Link to the goal |
|---|---|---|
| A. Offline maps | Travellers lose map access abroad | Indirect: helps once a trip is under way, not planning |
| B. Price drop alerts | Travellers miss cheaper fares | Direct: an alert brings users back to plan a trip |
| C. Group trip voting | Travel companions cannot agree on a plan | Direct: the plan gets finished |
| D. Entry requirements checklist | Travellers are unsure which entry paperwork they need | Direct: removes a blocker to finishing a plan |
| E. Booking import from email | Bookings are scattered across emails | Direct: bookings land in a trip plan |
| F. Dark mode | The app is hard to read at night | None: no effect on trips planned |

F is set aside as off-goal. Its effort is 1 person-month. The other five items are ranked.

**Step 2, pick the framework.** There are five ranked items (between four and 30). Reach counts and effort in person-months are available. The prompt names no criteria dispute and no fixed scope, so the item-count rows apply. The picking table gives **reach x impact x confidence / effort**. Because there is survey data (400 respondents, above 30 per need), Impact is the importance gap score.

**Step 3, inputs.** Confidence follows the anchor table: a survey plus usage data gives 80%. Opinion plus one signal gives 50%. Items C and E have survey data for their problem but no test of the idea itself, so they take the one-signal anchor.

| Idea | Importance | Satisfaction | Importance gap score = Importance x (1 minus Satisfaction) | Reach (users in the quarter) | Confidence | Effort (person-months) |
|---|---|---|---|---|---|---|
| A. Offline maps | 0.80 | 0.30 | 0.80 x 0.70 = 0.56 | 120,000 | 80% (survey and usage) | 4 |
| B. Price drop alerts | 0.70 | 0.50 | 0.70 x 0.50 = 0.35 | 200,000 | 80% (survey and usage) | 3 |
| C. Group trip voting | 0.60 | 0.40 | 0.60 x 0.60 = 0.36 | 60,000 | 50% (opinion plus one signal) | 5 |
| D. Entry requirements checklist | 0.80 | 0.40 | 0.80 x 0.60 = 0.48 | 90,000 | 80% (survey and usage) | 2 |
| E. Booking import from email | 0.70 | 0.20 | 0.70 x 0.80 = 0.56 | 150,000 | 50% (opinion plus one signal) | 6 |

**Step 4, score.** Score = (Reach x Impact x Confidence) / Effort.

| Idea | Calculation | Score |
|---|---|---|
| A | 120,000 x 0.56 = 67,200. x 0.8 = 53,760. / 4 | 13,440 |
| B | 200,000 x 0.35 = 70,000. x 0.8 = 56,000. / 3 | 18,667 |
| C | 60,000 x 0.36 = 21,600. x 0.5 = 10,800. / 5 | 2,160 |
| D | 90,000 x 0.48 = 43,200. x 0.8 = 34,560. / 2 | 17,280 |
| E | 150,000 x 0.56 = 84,000. x 0.5 = 42,000. / 6 | 7,000 |

Order by score: B 18,667, D 17,280, A 13,440, E 7,000, C 2,160.

**Step 5, sanity check.** The top item is B. Its importance gap score is 0.35, above the 0.25 flag, and its link to the goal is Direct. One step down on B's importance (0.70 to 0.60) gives an importance gap score of 0.60 x 0.50 = 0.30 and a score of 200,000 x 0.30 x 0.8 / 3 = 16,000. That is below D (17,280), so the order flips, and B and D are treated as a tie.

**Step 6, ties.** B and D: 17,280 / 18,667 = 0.926, so D is at least 90% of B. They tie. Both link Direct to the goal and both have 80% confidence. Effort breaks the tie: D is 2 person-months and B is 3, so D goes first. The order is D, B, A, E, C. A is 13,440 / 17,280 = 0.78 of D, so it is not a tie.

**Step 7, cut line.** Capacity is 10 person-months.

| Rank | Item | Effort | Running effort |
|---|---|---|---|
| 1 | D | 2 | 2 |
| 2 | B | 3 | 5 |
| 3 | A | 4 | 9 |
| 4 | E | 6 | 15 |
| 5 | C | 5 | 20 |

The line falls after A at 9 person-months, so 1 person-month is unused. The off-goal item F costs 1 person-month and would fit in that space. Whether to fund it is the PM's decision.

The PM may override the order. For example, the PM could pull E (importance gap score 0.56, level with A) above the line. D and E would total 8, and B and A would drop below the line. The skill records it in one line under Overrides: "E in, B and A out. Owner: head of product." In this example the PM keeps the computed order, so Overrides stays "None".

## 5. The filled output

```markdown
# Prioritization: trip-planning app ideas, this quarter

**Ranking:** ideas, 5 items ranked (1 off-goal)
**Goal or constraint:** raise trips planned per user. Capacity 10 person-months.
**Framework:** reach x impact x confidence / effort, with Impact taken from the importance gap score. Why: ideas in the four to 30 range, reach counts and effort in person-months available, and survey data from 400 respondents.
**Depth:** Standard

## Inputs

| Item | Goal link | Reach | Importance gap score | Confidence | Effort | Evidence for confidence |
|---|---|---|---|---|---|---|
| A. Offline maps | Indirect | 120,000 | 0.56 | 80% | 4 | Survey and usage |
| B. Price drop alerts | Direct | 200,000 | 0.35 | 80% | 3 | Survey and usage |
| C. Group trip voting | Direct | 60,000 | 0.36 | 50% | 5 | Survey on the problem, idea untested |
| D. Entry requirements checklist | Direct | 90,000 | 0.48 | 80% | 2 | Survey and usage |
| E. Booking import from email | Direct | 150,000 | 0.56 | 50% | 6 | Survey on the problem, idea untested |

## Scores and rank

| Rank | Item | Score | Effort | Running effort | Note |
|---|---|---|---|---|---|
| 1 | D. Entry requirements checklist | 17,280 | 2 | 2 | Ties with B. Lower effort wins |
| 2 | B. Price drop alerts | 18,667 | 3 | 5 | Ties with D |
| 3 | A. Offline maps | 13,440 | 4 | 9 | Last item inside capacity. Indirect link to the goal |
| 4 | E. Booking import from email | 7,000 | 6 | 15 | Below the line |
| 5 | C. Group trip voting | 2,160 | 5 | 20 | Below the line |

Formula: (Reach x Impact x Confidence) / Effort. Arithmetic for the top three: B = 200,000 x 0.35 x 0.8 / 3 = 18,667. D = 90,000 x 0.48 x 0.8 / 2 = 17,280. A = 120,000 x 0.56 x 0.8 / 4 = 13,440.

## Ties and flags

- B and D tie (D is 92.6% of B). Both are Direct, both have 80% confidence. D has lower effort (2 against 3), so D ranks above B. One step down on B's importance puts B below D.
- A has only an Indirect link to the goal. It is third on score, ahead of two Direct items (E and C) whose confidence or reach is lower. Its score, not its link, puts it above the line.
- E has the highest importance gap score (0.56, level with A) but low confidence (50%) and the highest effort (6). A survey follow-up could raise confidence.
- Off-goal: F. Dark mode (effort 1, no link to trips planned, importance gap score 0.15, reach 250,000). Not ranked.

## Cut line

Capacity: 10 person-months. Above the line: D, B, A (2 + 3 + 4 = 9). Below the line: E, C. Unused capacity: 1 person-month, which would fit F if the PM chooses to fund it.

## Overrides

None. Open decision for the PM: whether to spend the spare person-month on F.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Tie rule | Lower score at least 90% of the higher | Placeholder ⚠ |
| Low importance gap | Under 0.25 | Placeholder ⚠ |
| Confidence scale | 100% / 80% / 50% / 20% | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- Reach figures are usage counts for the quarter and assume today's user base.
- Confidence for C and E rests on opinion plus one signal: the survey covers the problem, not the idea. Firm it up with a short test of the idea.
- Effort estimates are from engineering and are not reviewed.
- All inputs are illustrative. Replace them with the team's own figures.
- Capacity of 10 person-months is taken as given and not checked against leave or support load.
- The goal links are the PM's judgement. No test has measured the effect of any idea on trips planned.
```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Quick, no data:** "We have twelve backlog ideas and no usage data, only opinions. Which prioritisation framework should we use?"
2. **Importance gap score from survey data:** "We surveyed 300 customers on importance and satisfaction for eight needs. Rank the needs and tell me which are the best opportunities."
3. **Stakeholders disagree:** "Sales, support and engineering each want a different order for our backlog. We cannot agree on what counts. How should we prioritise?"
