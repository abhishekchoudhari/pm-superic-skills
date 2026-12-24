# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The baselines and targets are illustrative. Replace them with the team's own figures.

Archetype: a weekly meal-box subscription app.

## 1. The prompt

> Our meal-box subscribers stop ordering in the first six weeks. The diagnosis says the drop is worst for people who skip two deliveries in a row. What retention plays should we run?

## 2. Depth offered and chosen

The agent offers the depth menu, with Quick plan as the default:

- Quick plan, about 5 minutes: one play, its metric, its holdout, one page.
- Standard plan, about 15 to 20 minutes: plays for each drop point, lifecycle messages, win-back ladder, metrics and experiment design.
- Full pack, 30 minutes or more: Standard plus the recovery runbook, the message calendar and the review template.

The agent recommends Standard plan, because the diagnosis shows two drop points: a middle drop (two skips in a row) and cancel intent (a cancel flow started). SKILL.md section 4 suggests Standard plan for two or three drop points. The PM chooses **Standard plan**.

## 3. The five questions

| # | Question | PM's answer |
|---|---|---|
| 1 | Where do users drop off, in one sentence? | Subscribers who skip two deliveries in a row, between weeks 3 and 6. |
| 2 | Which segment is this for? | Subscribers who skipped two deliveries in a row by week 3. |
| 3 | What is the retention metric now, and its baseline? | Week 6 retention of this segment. Baseline 30% (calculated below). |
| 4 | What is the core action, and how often should a user repeat it? | Placing an order for the week. Weekly (not asked at this depth; default used). |
| 5 | Is there a cancel, close or pause flow today, and can you message users one by one? | Cancel exists, with no offer. Pause does not exist. In-app and email messages are possible. |

## 4. Drop point and segment

The diagnosis from `retention-diagnostics` (Analytics plugin) gives these numbers for the March cohort (invented). The count starts at week 3, when 7,000 users were still subscribed.

| Group (at week 3) | Users | Share | Left by week 6 | Retained at week 6 |
|---|---|---|---|---|
| All still subscribed | 7,000 | 100% | 1,715 | 5,285 |
| Skipped two in a row (the segment) | 2,100 | 30% | 1,470 | 630 |
| Did not skip two in a row | 4,900 | 70% | 245 | 4,655 |

Checks: 2,100 + 4,900 = 7,000. 1,470 + 245 = 1,715. 630 + 4,655 = 5,285. 7,000 - 1,715 = 5,285.

Segment retention at week 6: 630 / 2,100 = 30%. Churn in the segment: 1,470 / 2,100 = 70%. The other group churns at 245 / 4,900 = 5%.

## 5. Method, step by step

### Step 1: Drop point and play family

The skip signal falls between weeks 3 and 6. Two deliveries in a row is a frequency drop for two periods, so the family is **middle drop: deepen engagement**, using the Step 4 messages with the habit loop from Step 3. A save flow also applies, because cancels in the segment are high, so cancel intent is a second drop point. Two drop points, so Standard plan.

### Step 2: Segment

Two plays. The pause and swap play is for the 2,100 users who skipped two in a row. The save offer is for the cancellers from that segment. The other 4,900 keep the standard habit trigger. No play is designed for them in this plan.

### Step 3: Habit loop for the segment

| Part | Answer |
|---|---|
| Trigger | Reminder the day before the order cut-off |
| Routine | Chooses or skips the week's box |
| Reward | Delivery slot confirmed, with the saving against a takeaway shown (illustrative) |
| Investment | Saved favourite recipes, and a set delivery day |

Repeat count: in the team's own data, users who placed three or more orders in month one stayed to week 6 more often (illustrative, to be verified). Target day for the segment: reach three orders by day 21. Current average: day 35 (illustrative). Gap: 14 days, more than a week, so the first-month messages are designed to close it.

### Step 4: Lifecycle messages for the segment

| Trigger point | Channel | Message |
|---|---|---|
| First skip | In-app prompt | "Want to swap one recipe, or move this delivery to next week?" |
| Second skip in a row | In-app message, then email one day later | "Pause your box for two weeks? Your recipes and schedule stay saved." |

Frequency cap: at most three messages a week per user (illustrative). Stop the sequence when the user places an order.

### Step 5: Save flow on cancel

| Step | Design |
|---|---|
| Reason question | Too expensive / Not cooking this month / Delivery problem / Other |
| Option offered | Too expensive: a smaller box. Not cooking: a two-week pause. Delivery problem: a route to support. Other: no offer |
| Cancel placement | Cancel stays one tap below the offer |
| Logged | Reason and the option shown |

### Step 6: Win-back

Not in this plan. Users in the segment who leave by week 6 start the win-back ladder only after 30 days with no order. Recorded as a later play.

### Step 7: Service recovery

Not in this plan. The diagnosis shows no failure cluster in the segment. Recorded as a gap.

### Step 8: Metrics and holdout

| Item | Value |
|---|---|
| Segment size | 2,100 |
| Sample size, pause play | Rule of thumb: 16 x 0.30 x 0.70 / 0.10 squared = 336 per arm (illustrative). Exact two-proportion check: about 354 per arm. |
| Holdout, pause play | 360 users (about 17%), never shown the pause prompt. Clears both figures. |
| Treated group, pause play | 1,740 users (2,100 minus 360) |
| Baseline, week 6 retention | 30% (630 of 2,100) |
| Target, week 6 retention | 40% (illustrative), which is 840 of 2,100, or 210 more users than baseline |
| Guardrail | Opt-out rate, and cancels per week |
| Minimum run | Six weeks from the first treated user, one full cycle to week 6 |
| Decision date | Six weeks after the first treated user |

The holdout is compared with the treated group, not with the whole cohort.

**Save flow play** (its own play, with its own holdout):

| Item | Value |
|---|---|
| Segment | About 1,470 skip-two cancellers expected in the next cohort, if it matches March (illustrative) |
| Primary metric | 90-day retention of cancellers who were offered an option |
| Baseline | 20% (assumed, not measured) |
| Target | 30% (illustrative), a 10-point gain |
| Sample size | Rule of thumb: 16 x 0.20 x 0.80 / 0.10 squared = 256 per arm (illustrative). Exact two-proportion check: about 291 per arm. |
| Holdout | 294 cancellers (20%), shown the current cancel with no offer |
| Treated group | 1,176 cancellers (80%), shown the reason-matched offer |
| Stop rule | Remove the offer if 90-day retention is not above the holdout at day 90 |
| Decision date | 90 days after the last offered cancel. Read the save rate at six weeks. |

## 6. Filled output template

```markdown
# Retention plan: meal-box app, skip-two segment

**Drop point:** Middle drop, with cancel intent. Subscribers who skip two deliveries in a row, between weeks 3 and 6 (from `retention-diagnostics` (Analytics plugin)).
**Segment:** Skipped two in a row by week 3. 2,100 users (30% of the 7,000 still subscribed at week 3).
**Depth:** Standard plan.
**Decision owner:** the PM.

## Plays

| Play | Drop point | Segment | Primary metric | Baseline | Target | Holdout | Stop rule |
|---|---|---|---|---|---|---|---|
| Pause and swap prompts | Middle | 2,100 | Week 6 retention | 30% | 40% (illustrative) | 360 users | Opt-outs above twice baseline (illustrative) |
| Save flow offer | Cancel intent | 1,470 skip-two cancellers (expected) | 90-day retention of cancellers | 20% (assumed) | 30% (illustrative) | 294 cancellers | Remove the offer if 90-day retention is not above the holdout at day 90 |

## Habit loop

- Trigger: reminder the day before order cut-off
- Routine: chooses or skips the week's box
- Reward: delivery slot confirmed, saving shown
- Investment: saved recipes, set delivery day
- Repeat count and target day: three orders by day 21 (current: day 35, illustrative)

## Lifecycle messages

| Stage | Message | Send time | Frequency cap | Stop when |
|---|---|---|---|---|
| First skip | Swap a recipe or move delivery | In-app, on skip | 3 a week | Order placed |
| Second skip | Pause for two weeks | In-app, then email at +1 day | 3 a week | Order placed |

## Save flow

| Reason | Option offered | Cancel placement | Logged |
|---|---|---|---|
| Too expensive | Smaller box | One tap below the offer | Yes |
| Not cooking | Two-week pause | One tap below the offer | Yes |
| Delivery problem | Route to support | One tap below the offer | Yes |
| Other | No offer | Cancel shown | Yes |

## Win-back ladder

Not in this plan. Starts after 30 days with no order.

## Service recovery

Not in this plan.

## Experiments

| Test | Change | Holdout | Minimum run | Decision date |
|---|---|---|---|---|
| Pause prompt on second skip | Prompt and email | 360 users | 6 weeks | Six weeks after first treated user |
| Save offer by cancel reason | Reason-matched offer, with cancel one tap below | 294 cancellers | 6 weeks of offers, then 90 days of follow-up | 90 days after the last offered cancel |

## Numbers used
| Number | Value | Source |
|---|---|---|
| Lapse | no use for 30 days or more | Placeholder ⚠ |
| Offer suppression | no repeat of a declined offer for 90 days | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- The 30% baseline is from the invented March cohort. Replace it with the team's own week 6 figure.
- The 40% target is illustrative.
- The repeat count (three orders) is not verified. Check it in the team's data before the first send.
- The 35-day current average is illustrative.
- The holdouts (360 and 294) follow the sample-size rule. Run the exact two-proportion calculation before launch.
- The 20% save-flow baseline is assumed. Measure it before the offer runs.
- The opt-out cap (twice baseline) is a default. Replace it with the team's baseline.
- The save flow options are not reviewed. Check with the lifecycle owner whether a pause changes the subscription terms.
- Win-back and service recovery are not designed in this plan.
```

## 7. Try it yourself

Paste any of these prompts to run the skill.

1. **Early drop on a marketplace:** "Sellers on our local services marketplace stop listing after their first booking. Diagnosis shows most leave within 30 days. What retention plays should we run?"
2. **Save flow on business software:** "Users who cancel our invoicing tool say it is too expensive or that they no longer send invoices. Design the save flow."
3. **Recovery after a failure:** "A duplicate charge hit 4,000 subscribers yesterday. Plan the recovery, with the SLAs and the compensation rule."
