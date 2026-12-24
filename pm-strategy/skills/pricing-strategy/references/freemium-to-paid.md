# Freemium to paid: the funnel and the moments

Use this file when part of your model is a free tier that you want users to leave for a paid one. SKILL.md step 5 points here. For tier structure, feature gates, trial design and churn on the paid side, use `tier-design` (Strategy plugin). This file covers the funnel, where to intervene, and the arithmetic.

Every benchmark below is a starting default (illustrative). Replace each one with your own baseline.

## 1. Measure the funnel on active users

| Stage | Count | Rate to measure |
|---|---|---|
| Active free users (active in the last 30 days) | | The base. Also record total registered |
| Saw an upsell | | Exposure rate: seen / active free |
| Clicked or opened it | | Click rate: clicked / seen |
| Started a trial or checkout | | Start rate: started / clicked |
| Paid | | Paid rate: paid / started |
| Still paying at 90 days | | Keep rate: still paying / paid |

Rule: always use active free users as the base, not registered users. Dormant accounts hide the real rate.

## 2. Find the bottleneck

| Stage | Starting benchmark (illustrative) |
|---|---|
| Exposure | 30% or more of active free users see an upsell each month |
| Click rate, contextual upsell | 8% to 15% |
| Click rate, generic banner | 2% to 3% |
| Trial or checkout start, of those who clicked | 10% to 20% |
| Trial to paid, of those who used the paid feature in the trial | 35% to 50% |
| Free to paid, engaged free users | 3% to 8% |

Decision rules:
- Compare each stage with your benchmark and fix the stage with the largest relative gap. Ties go to the earliest stage, because fixing it feeds every later stage.
- If exposure is below half the benchmark, fix exposure before copy, price or design. Few people are seeing the offer.
- If trial to paid is below 25% (illustrative) among users who used the paid feature, the paid value is weak. Fix that before spending more on upsells.

## 3. Rank the friction moments

A friction moment is an event where a free user hits a limit, or asks for something the free tier does not give.

Score = share of active free users who hit it each month x share who say they would pay to remove it. Stated willingness overstates real payment, so treat the score as a ranking, and check the top moments against actual upgrades.

| Moment | Reach | Would pay | Score | Role |
|---|---|---|---|---|
| A: monthly limit reached | 60% | 80% | 0.60 x 0.80 = 0.48 | Primary |
| B: gated feature tried | 30% | 70% | 0.30 x 0.70 = 0.21 | Secondary |
| C: rare power use | 5% | 90% | 0.05 x 0.90 = 0.045 | Tertiary |

Rule: the top three scores become the triggers. A low reach, high willingness moment is real but small. Do it last.

## 4. Intervention rules

1. Show the offer within 1 second of the friction event, while the user is still in the task.
2. Contextual beats generic. Use the generic banner only for users who have never hit a moment.
3. Lead with the outcome in the user's own terms (money saved, time saved), then the price. Show an outcome number only if you can compute it for that user.
4. One primary action, one secondary action. Primary is the trial or the upgrade. Secondary is "see plans".
5. Cap the pressure: at most 1 upsell per session and 2 per week per user (illustrative). Stop a trigger for a user after 3 dismissals (illustrative).
6. A delight message (after a measurable benefit) goes out 3 to 7 days after the event. Expect a lower click rate than a limit-hit message.

## 5. Never wall the core job

Test: after a free user hits the limit, can they still complete the core job, at a higher cost or with more friction? If not, recommend a redesign. The owner decides and records the choice.

> Regulation check: ask your compliance owner and value-assessment owner whether any limit, fee or gate on access to a user's own data or money needs approval or disclosure. This skill does not state the rule.

## 6. Trial guardrails

Trial design is in `tier-design` (Strategy plugin). Add these guardrails here:
- Offer a trial for a paid feature the user tried to use. A trial offered with no trigger converts far less.
- Eligibility: tenure of 7 days or more and no history of payment failure (illustrative). This reduces abuse.
- Measure two rates: trial started to feature used (activation), and feature used to paid. A weak first rate is a discovery problem. A weak second rate is a value problem.

## 7. Annual option

- Offer annual beside monthly at 15% to 25% off (illustrative).
- Annual buyers often churn less (one source of reference is 40% to 50% lower, illustrative). Check it in your data. Annual buyers may be the users who were already going to stay.
- Test which option is the default on the price page. Pick the one with the higher 90-day revenue per visitor.

## 8. Who is likely to convert

Signals to check, each as a yes or no per user: active on day 7, used 3 or more features in the first 7 days, spent above your median in month one, used a feature that costs you money to serve.

Rules:
- Compare the free to paid rate for users with 0, 1, 2, 3 or 4 signals.
- Aim upsells at the cohorts with the highest rate first.
- Read the low cohort as a product signal (they found no value), not as a target for more upsells.

## 9. Funnel arithmetic

Illustrative inputs: 400,000 active free users.

| Stage | Today | After raising exposure by 15 points |
|---|---|---|
| Saw an upsell | 30% = 120,000 | 45% = 180,000 |
| Clicked (8%) | 9,600 | 14,400 |
| Started a trial (20% of clicked) | 1,920 | 2,880 |
| Paid (40% of started) | 768 | 1,152 |

New paid users per month rise by 1,152 minus 768 = 384. Over 12 months that is 4,608 more sign-ups before churn. Subtract the monthly churn of the paid base to get net adds. Do not forecast from sign-ups alone.
