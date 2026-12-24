# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. Every baseline and target is illustrative. Replace each with the team's own figure.

Archetype: a language-learning app with 1.2 million monthly learners and about 15,000 new learners a week. The onboarding and early learning team drafts OKRs for next quarter (13 weeks).

## 1. The prompt

> Draft OKRs for our onboarding team for next quarter. The company wants more daily practice, and leadership will review our goals.

## 2. Depth offered and chosen

The agent applies the picking rule in section 4 of the skill: the OKRs go to people outside the team, so it recommends **Standard**. It offers the menu:

- Quick, about 10 minutes: three sets, each with an objective, three key results and a tag.
- Standard, about 20 to 30 minutes: Quick plus rationale, a health metric per set, an alignment table and check-in dates.

The PM chooses **Standard**.

## 3. The five questions

| # | Question | PM's answer |
|---|---|---|
| 1 | Which team, and which quarter? | Onboarding and early learning team, next quarter (13 weeks). |
| 2 | What are the company objectives or strategy? | CO1: make daily practice a habit for learners. CO2: grow paying learners sustainably. |
| 3 | What metrics does the team own, and what are their baselines? | Onboarding completion 58%. Median time to first lesson complete 14 minutes. Day-1 lesson completion 40%. Day-7 retention 22%. Learners with 3 or more sessions in week 1: 31%. Trial-to-paid conversion 9.0%. Month-2 paid retention 82%. Share of new payers who finish 8 or more lessons in 30 days: 55%. Day-14 retention 15%. |
| 4 | What has the team shipped before, and how far did each metric move in a typical past quarter and in the best one? | Typical (best), per quarter. Onboarding step tests: onboarding completion up 5 points (8), time to first lesson down 3 minutes (5). Reminder notifications: day-7 retention up 2 points (3), 3 or more sessions in week 1 up 3 points (5). Lesson nudges: new payers finishing 8 or more lessons up 4 points (7). Billing reminders: month-2 paid retention up 2 points (3). Never a placement quiz, a social feature or an annual plan offer in the trial. |
| 5 | Is there a north star metric or KPIs in use? | Weekly active learners is the north star. Day-7 retention is a tracked KPI. |

## 4. The method applied

**Step 1, levers.** The team can move three areas directly: first-lesson experience, first-week habit, and the trial-to-paid moment. A fourth, "content quality", is owned by the content team, so it is dropped (we would need their roadmap to hit the number).

**Step 2, three distinct sets.** Set A is activation, Set B is retention, Set C is monetisation. No lever is shared. Each fits one team for 13 weeks.

**Step 4, commitment or learning.** The agent applies the two-part test to each key result.

| Key result | Similar work shipped? | Baseline? | Type |
|---|---|---|---|
| A1 Onboarding completion | Yes, onboarding step tests | Yes, 58% | Commitment |
| A2 Time to first lesson | Yes, same tests | Yes, 14 minutes | Commitment |
| A3 Placement quiz | No | Yes, 40% | Learning milestone |
| B1 Day-7 retention | Yes, reminder notifications | Yes, 22% | Commitment |
| B2 3 or more sessions in week 1 | Yes, reminder notifications | Yes, 31% | Commitment |
| B3 Study-buddy invites | No | Yes, 15% day-14 retention | Learning milestone |
| C1 New payers finishing 8 or more lessons | Yes, lesson nudges | Yes, 55% | Commitment |
| C2 Month-2 paid retention | Yes, billing reminders | Yes, 82% | Commitment |
| C3 Annual plan offer on day 10 | No | Yes, 9.0% conversion | Learning milestone |

Each set has one learning milestone, which meets the limit of one per set.

**Sample check for each learning milestone.** The rule of thumb is 16 x p x (1 minus p) / d squared users per arm.

| Milestone | p | d | Calculation | Per arm | Traffic | Answerable by date? |
|---|---|---|---|---|---|---|
| A3 placement quiz, 3 point lift in day-1 completion | 0.40 | 0.03 | 16 x 0.40 x 0.60 / 0.0009 = 3.84 / 0.0009 = 4,267 | About 4,300 | 15,000 new learners a week, two arms need 8,600 | Yes, under one week. Due week 6. |
| B3 study-buddy invites, 5 point lift in day-14 retention | 0.15 | 0.05 | 16 x 0.15 x 0.85 / 0.0025 = 2.04 / 0.0025 = 816 | 816 | Pilot of 2,000 per arm | Yes, 2,000 clears 816. Due week 8. |
| C3 annual offer, 1.5 point lift in trial-to-paid | 0.09 | 0.015 | 16 x 0.09 x 0.91 / 0.000225 = 1.3104 / 0.000225 = 5,824 | About 5,800 | 6,000 trial starters a week, two arms need 11,600 | Yes, about two weeks. Due week 6. |

**Step 5, key result checks.** Each set has at least one customer result. Set C holds the business results across the three sets (conversion and paid retention). Each key result can move independently of the others in its set.

## 5. The filled output

```markdown
# OKRs: onboarding and early learning team, next quarter

**Company objectives used:** CO1 make daily practice a habit for learners. CO2 grow paying learners sustainably.
**Depth:** Standard

## Set A: activation

**Objective:** Help every new learner finish a first lesson without friction.

| # | Key result | Type | Baseline | Target | Date |
|---|---|---|---|---|---|
| 1 | Onboarding completion rate | Commitment | 58% | 63% | End of quarter |
| 2 | Median time from install to first lesson complete | Commitment | 14 minutes | 11 minutes | End of quarter |
| 3 | By week 6, we know whether a placement quiz lifts day-1 lesson completion by at least 3 points, measured in a two-arm test of about 4,300 new learners per arm | Learning milestone | 40% | Answer: yes or no | Week 6 |

**Health metric:** support contacts per 1,000 new learners. Baseline: team baseline needed. Floor: at or below baseline.
**Rationale:** A learner who finishes a first lesson is more likely to return, which supports CO1. This team owns the first-lesson path.

## Set B: retention

**Objective:** Turn first-week learners into regulars.

| # | Key result | Type | Baseline | Target | Date |
|---|---|---|---|---|---|
| 1 | Day-7 retention | Commitment | 22% | 24% | End of quarter |
| 2 | Share of learners with 3 or more sessions in week 1 | Commitment | 31% | 34% | End of quarter |
| 3 | By week 8, we know whether a study-buddy invite lifts day-14 retention by at least 5 points, measured in a pilot of 2,000 invited learners and 2,000 comparison learners | Learning milestone | 15% | Answer: yes or no | Week 8 |

**Health metric:** notification opt-out rate. Baseline: team baseline needed. Floor: at or below baseline.
**Rationale:** Day-7 retention is the tracked KPI and feeds weekly active learners, the north star. This team owns the first-week experience.

## Set C: monetisation

**Objective:** Make the first paid month clearly worth it.

| # | Key result | Type | Baseline | Target | Date |
|---|---|---|---|---|---|
| 1 | Share of new payers finishing 8 or more lessons in their first 30 days | Commitment | 55% | 59% | End of quarter |
| 2 | Month-2 paid retention | Commitment | 82% | 84% | End of quarter |
| 3 | By week 6, we know whether an annual-plan offer on day 10 of the trial lifts trial-to-paid conversion by at least 1.5 points, measured in a two-arm test of about 5,800 trial starters per arm | Learning milestone | 9.0% | Answer: yes or no | Week 6 |

**Health metric:** refund requests within 30 days of first payment. Baseline: team baseline needed. Floor: at or below baseline.
**Rationale:** Paying learners who keep practising stay longer, which supports CO2. This team owns the trial and the first paid month.

## Alignment

| Company objective | Set A | Set B | Set C |
|---|---|---|---|
| CO1 daily practice | Indirect | Direct | Indirect |
| CO2 paying learners | None | Indirect | Direct |

## Recommendation

Set B. It moves the KPI the company already tracks, and its commitments rest on reminder work the team has shipped. The tradeoff: its learning milestone depends on a social feature the team has never built, so a pilot is needed. Choice and owner: to be recorded by the PM.

## Check-ins

- Week 4: read B1, B2, C1 and the health metrics.
- Week 6: A3 and C3 answered. Write the commitments that follow.
- Week 8: B3 answered. Write the commitment that follows.
- End of quarter: score each key result.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Commitment confidence | 60 to 70% | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- Health metric baselines (support contacts, opt-outs, refunds) are not known. Replace the defaults.
- All baselines and targets are illustrative. Replace them with the team's own figures.
- Commitment targets are baseline plus the typical past movement the PM reported in question 4 (illustrative). The best past movement is the stretch level: 66% onboarding completion, 9 minutes, 25% day-7 retention, 36% for 3 or more sessions, 62% of new payers, 85% month-2 retention. The team's own figures to confirm, not a forecast.
- A3, B3 and C3 depend on a test setup the team has not confirmed. Check the test tool can split traffic.
- Assumption: weekly traffic stays at about 15,000 new learners and 6,000 trial starters.
- The PM has not yet picked a set.
```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Quick, no baselines:** "Give me OKRs for our new three-person payments team. We launched last month and have no metrics yet."
2. **Standard, company strategy attached:** "Here is our company strategy for the year. Draft three OKR sets for the growth team for Q2, and show how each lines up with the strategy."
3. **Fixing weak key results:** "These are our draft key results: launch the referral page, add three new reward types, run five campaigns. Rewrite them as outcomes and tell me which ones are commitments and which are learning milestones."
