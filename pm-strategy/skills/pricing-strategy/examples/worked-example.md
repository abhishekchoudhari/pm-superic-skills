# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. Replace every figure with your own.

Archetype: an education app. The product is a practice-exam app for people preparing for professional certificate exams. It has 90,000 monthly active learners on a free plan and no paid plan yet. The PM owns the price decision.

## 1. The prompt

> We are launching our first paid plan. What should we charge?

## 2. Depth offered and chosen

A first paid plan with no existing payers is a launch price, so the picking rule in section 4 suggests **Standard design**. The agent offers the menu: Quick check (about 10 minutes), Standard design (about 30 minutes), Full pack (60 minutes or more). The PM picks Standard design.

## 3. The questions

| # | Question | Answer |
|---|---|---|
| 1 | What are you pricing, for whom, and for what decision? | A paid plan for learners preparing for one exam a year. The decision is the launch price. |
| 2 | What does the customer do today instead, and what does it cost? | Hire a tutor at 40 an hour. A typical learner books 12 hours before the exam. A learner studies for about 4 months before the one exam a year (illustrative; usage data will replace it). |
| 3 | What data do you have? | 150 learners shared tutor invoices from before and after they used the app. A price survey with 104 respondents. Free to paid test data does not exist. We assume 3% of price page viewers will buy. The app's product governance assessment, written by the product team and reviewed by compliance. |
| 4 | Which competitors? | (not asked at this depth; default used) The agent found three from public pricing pages. |
| 5 | Which markets or segments? | (not asked at this depth; default used) One market, one segment. |

## 4. The method applied

### Step 1: Value, floor and ceiling

| Line | Value | Source |
|---|---|---|
| Alternative and yearly cost | 40 x 12 hours = 480 per exam cycle, one cycle a year | PM's answer |
| Yearly benefit (V) | Learners cut tutor hours by 6, so 6 x 40 = 240 | 150 invoices, which are verifiable |
| Months paid in a year (M) | 4. The need is once a year, so a learner pays for about 4 months, not 12 | PM's answer (illustrative) |
| Ceiling | 30% x 240 = 72 per exam cycle, which is 72 / 4 = 18.00 a month | The benefit is measured, so the 30% default applies |
| Cost to serve per month | 1.20 (content, hosting, support, payment fees) | Finance estimate |
| Floor at 70% margin | 1.20 / (1 minus 0.70) = 1.20 / 0.30 = 4.00 a month | Rule in step 1 |

The ceiling (18.00) is well above the floor (4.00), so the offer works. The value case leaves wide room, and the market and the survey will set the price, not the ceiling. The band is 4.00 to 18.00.

### Step 2: Model

Freemium fits: a free learner costs little to serve, learners invite study partners, and a daily limit on practice exams gives a clear reason to pay. There is one paid plan and no segments yet, so the model is **freemium with one flat paid plan**. The agent reads references/freemium-to-paid.md and keeps the core job free: a free learner can still take one full practice exam a day.

### Step 3: Value metric

The metric is **access to the full practice-exam bank for one exam track**.

| Test | Result |
|---|---|
| Grows with value | Pass. More tracks, more value. |
| Predictable | Pass. One price per track. |
| Measurable | Pass. Tracks are counted. |
| Hard to game | Fail. A learner could share an account. |

Three of four pass, so the metric stands. Account sharing goes into the risks.

### Step 4: Competitor band

| Alternative | Price a month | Includes |
|---|---|---|
| Alternative A | 3.00 | Question bank only |
| Alternative B | 5.00 | Question bank and timed exams |
| Alternative C | 9.00 | Live classes |

Low 3.00. High 9.00. Mid (3.00 + 5.00 + 9.00) / 3 = 17 / 3 = 5.67. Position: mid market. The opening price falls near 5.67. The distance to the highest alternative is not a concern, because the app is below it.

### Step 5: Structure

Free plan with one practice exam a day, and one paid plan. No third tier yet. Because use is seasonal, the prepaid option is a 4-month exam pass at 10% off the monthly price, not an annual plan.

### Step 6: Willingness to pay

The survey has 104 respondents, above the 100 default. Acceptable range: 4.50 to 7.00. Best single price: 5.50.

### Step 7: Opening price

| Range | From |
|---|---|
| 4.00 to 18.00 | Floor and ceiling (step 1) |
| Near 5.67 | Competitor mid (step 4) |
| 4.50 to 7.00 | Acceptable range (step 6) |

All three overlap in 4.50 to 7.00. The rule says take a round price point in the overlap closest to the competitor position. The candidates are 5.50 (0.17 from 5.67) and 5.99 (0.32 from 5.67). So the opening price is **5.50 a month**, which is also the survey's best single price.

Checks:
- Margin at 5.50: (5.50 minus 1.20) / 5.50 = 4.30 / 5.50 = 78.2%. Above the 70% target.
- Share of value: a learner who pays for 4 months pays 4 x 5.50 = 22.00, which is 22 / 240 = 9.2% of V. That is well under the 30% ceiling share, so the first price leaves room, and the test below checks a higher price.
- Exam pass: 4 x 5.50 = 22.00. At 10% off, 22.00 x 0.90 = 19.80, which is 4.95 a month. The floor is 4.00, so it holds. Margin at 4.95: (4.95 minus 1.20) / 4.95 = 75.8%. Above 70%.

### Step 8: Test plan

The challenger is 6.50, which is above the 5.67 competitor mid and inside the survey range. The test asks whether the ceiling is too cautious.

- Baseline conversion p = 3% of price page viewers (an assumption).
- Revenue per viewer at 5.50 in the first month is 0.03 x 5.50 = 0.165. At 6.50 the conversion must stay above 0.165 / 6.50 = 2.54% just to match it. So the drop that would flip the decision is d = 3.00% minus 2.54% = 0.46 points (0.0046).
- Sample per arm = 16 x 0.03 x 0.97 / 0.0046 squared = 0.4656 / 0.00002116 = about 22,000. Sizing from a 1 point change would give 4,656, which is too few to see a drop of 0.46 points.
- Price page viewers: 30% of 90,000 = 27,000 a month. Two arms get 13,500 each. 22,000 / 13,500 = 1.63 months, about 7 weeks. That is above the 4 week minimum, so the test runs 7 weeks.
- Customer-outcome guards: in each arm, track the share of payers who used no paid feature in the first month, and complaints and refunds within 30 days (illustrative) of a first charge. A rise in either counts against 6.50 even if revenue per viewer is higher. Neither has a baseline yet (gap).
- Reading dates: the first-month revenue read waits until the last viewer counted in week 7 has had a full month. The 3-month retention guard waits until that viewer has had 3 months, about 13 weeks after enrolment ends. The test is not sized for retention, so that read is directional.
- Winning rule written now: the challenger wins if first-month revenue per viewer is higher than at 5.50, and 3-month retention is no more than 5 points lower (illustrative).

First-month estimate at 5.50: 27,000 x 3% = 810 new paid learners, and 810 x 5.50 = 4,455 in monthly revenue. This is an assumption, not a forecast.

### Step 10: Regulatory claims touched

The agent reads the assessment and lists the four statements the paid plan touches. The test is the one that changes a statement: for 7 weeks, similar learners see different prices. The product team owns the assessment, so the agent names it and states no rule.

## 5. The filled output

```markdown
# Pricing recommendation: practice-exam app paid plan

**Decision:** Launch price for the first paid plan. **Depth:** Standard design. **Owner:** the PM.

## Value check
| Line | Value | Source |
|---|---|---|
| Alternative and yearly cost | 480 per exam cycle (40 x 12 hours) | PM |
| Yearly benefit (V) | 240 (6 tutor hours saved x 40) | 150 learner invoices |
| Months paid in a year (M) | 4 (illustrative) | PM |
| Ceiling (30% of V, spread over M) | 72 per exam cycle, 18.00 a month | Rule in step 1 |
| Cost to serve per month | 1.20 | Finance estimate |
| Floor (70% margin) | 4.00 a month | 1.20 / 0.30 |

## Model and value metric
**Recommended model:** Freemium with one flat paid plan. **Value metric:** access to the full practice-exam bank for one exam track. **Why:** low cost to serve a free learner, a daily limit as the reason to pay, and three of four value metric tests pass.

## Competitor band
| Alternative | Price | Includes | Period | Source |
|---|---|---|---|---|
| A | 3.00 | Question bank | Month | Public pricing page |
| B | 5.00 | Question bank, timed exams | Month | Public pricing page |
| C | 9.00 | Live classes | Month | Public pricing page |
Low 3.00, mid 5.67, high 9.00. Position: mid market.

## Recommended pricing
| Tier | Price | Target segment | Key features | Positioning |
|---|---|---|---|---|
| Free | 0 | Learners trying the app | One full practice exam a day | Try before you pay |
| Plus | 5.50 a month | Learners within 6 months of an exam | Full exam bank, unlimited practice exams | Cheaper than 1 hour of tutoring |

Prepaid option: 4-month exam pass at 19.80 (4.95 a month, 10% off).

## Willingness to pay
Survey of 104 learners. Acceptable range 4.50 to 7.00. Best single price 5.50.

## Opening price
5.50 a month. Step 7, first row: all three ranges overlap in 4.50 to 7.00, and 5.50 is the round price point closest to the competitor mid (5.67).

## Test plan
| Question | Arms | Sample per arm | Duration | Metric | Winning rule |
|---|---|---|---|---|---|
| Is 6.50 better than 5.50? | 5.50 and 6.50 | About 22,000, sized from a break-even drop of 0.46 points (13,500 available a month) | 7 weeks, then read the first-month revenue; read 3-month retention about 13 weeks after enrolment ends | First-month revenue per viewer, with 3-month retention as a directional guard | 6.50 wins if revenue per viewer is higher than at 5.50 and retention is no more than 5 points lower |
Customer-outcome guards: share paying without using a paid feature (baseline not yet measured; read with first-month revenue); complaints and refunds within 30 days of a first charge (baseline not yet measured; read 30 days after the last viewer's first charge).

## Key assumptions
| Assumption | How to test | What would change the price |
|---|---|---|
| 3% of price page viewers buy | The price test | Below 2.54% at 6.50 means the lower price is better on first month revenue |
| One exam cycle a year, 6 tutor hours saved, about 4 paid months | Ask the next 100 paying learners and read their months of use | The ceiling (30% x V / 4) falls to 5.50 only if V drops to about 73 (5.50 x 4 / 0.30). Fewer paid months cut revenue per learner (2 months is 11.00) but do not change the ceiling logic |
| Cost to serve stays at 1.20 at scale | Finance review after 3 months | Above 1.65 the floor passes 5.50 (1.65 / 0.30 = 5.50) |

## Risks
| Risk | Mitigation |
|---|---|
| Account sharing (the metric is easy to game) | Limit the number of devices and watch usage per account |
| Alternative B cuts its price | Review competitor prices each quarter |
| The free plan is too generous and cannibalises paid | Compare paid conversion for learners who hit the daily limit with those who do not |

> Regulation check: ask your compliance owner and value-assessment owner whether recurring charges, trial conversions or price changes need disclosure, consent or notice. This skill does not state the rule.

## Regulatory claims touched
Assessment owner: the product team, with compliance reviewing.
| Statement in current assessment | Still true / no longer true / unknown | Evidence in this output |
|---|---|---|
| "Core practice is free for every learner" | Still true | Free plan keeps one full practice exam a day (Recommended pricing) |
| "Same price for all learners" | No longer true during the 7-week test | Test plan: 5.50 and 6.50 shown to similar learners |
| "Charges are clearly communicated" | Unknown | Price page and renewal reminder not designed yet |
| "The product gives fair value to its target market" | Still true on current evidence | 4 paid months cost 22.00 against a benefit of 240 (9.2% of V); margin 78.2%; competitor mid 5.67 |

## Numbers used
| Number | Value | Source |
|---|---|---|
| Price ceiling share | 30% of V | Placeholder ⚠ |
| Prepaid discount | 15% to 20% off monthly | Placeholder ⚠ |
| Price test sample | About 16 x p x (1 minus p) / d squared per arm | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns
- No live purchase data. The 3% baseline is an assumption.
- Competitors came from public pricing pages. Their terms were not checked in detail.
- The benefit figure covers one exam cycle a year and about 4 paid months. Learners with two cycles, or longer study, are not included.
- One market only. Several markets would need references/price-localisation.md.
- No existing payers, so no migration plan is needed. Add one before any later price change.
- No baseline yet for the two customer-outcome guards (paying without using, complaints and refunds within 30 days).
- The regulation check has not been done.
```

Checks on the assumptions table: the ceiling per month is 0.30 x V / 4, which equals 5.50 when V = 5.50 x 4 / 0.30 = 73.3. At cost to serve 1.65, the floor at 70% margin is 1.65 / 0.30 = 5.50.

## 6. Full pack note: when payers exist

This example is Standard design because there are no payers. If the team later changes the price for existing payers, the depth is Full pack, and the output adds the two Full pack blocks. Hypothetical figures (illustrative): 2,000 learners pay 4.00 a month today, and the plan moves them to 5.50 with a 30-day notice period.

| Scenario | Assumption that differs | New payers in the first month (at 5.50) | Existing payers lost | Monthly revenue after | Change against 8,000 today |
|---|---|---|---|---|---|
| Low | 2% of viewers buy; 15% of existing payers leave | 540 (27,000 x 2%), 2,970 | 300 | 1,700 x 5.50 = 9,350, plus 2,970 = 12,320 | +4,320 |
| Base | 3% of viewers buy (step 8); 8% of existing payers leave | 810 (27,000 x 3%), 4,455 | 160 | 1,840 x 5.50 = 10,120, plus 4,455 = 14,575 | +6,575 |
| High | 4% of viewers buy; 3% of existing payers leave | 1,080 (27,000 x 4%), 5,940 | 60 | 1,940 x 5.50 = 10,670, plus 5,940 = 16,610 | +8,610 |

The churn figures are assumptions for the example. They are the number the notice period must protect. Each row shows the first month after the change only, and counts new payers as one month of revenue.

**Rollout and communication (Full pack):**
- Tell existing payers 30 days before the change (illustrative), in the app and by email, with the old price, the new price and the cancel route.
- Offer the 4.00 plan for three more months to any payer who asks (illustrative).
- Move 10% of payers first, and read churn for two weeks. Pause if churn in that group is more than 20% above the control group (illustrative).

**Regulatory claims touched (Full pack):** if the assessment says "no price rises", mark it no longer true and point to the scenario table. The existing payers' share of value moves from 16.00 to 22.00 for 4 months against a benefit of 240 (6.7% to 9.2% of V), which is evidence for the owner, not a verdict.

> Regulation check: ask your compliance owner and value-assessment owner whether the notice period, the consent for a price change and the cancel route meet the rules for recurring charges. This skill does not state the rule.

## 7. Try it yourself

Paste any of these prompts to run the skill.

1. **Quick, reversible:** "We sell a simple invoice tool to freelancers and have no price yet. Give me a first price I can try this month."
2. **Standard, with a free tier:** "Our free tier is too generous and almost nobody pays. Should we change the limits or the price?"
3. **Full, existing payers and several markets:** "We want to raise the price of our team plan by 20% and launch in two new markets with lower incomes. Plan the price change."
