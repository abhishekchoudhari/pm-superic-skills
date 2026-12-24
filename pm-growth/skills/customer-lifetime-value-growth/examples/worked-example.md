# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The 4.0% paid churn, the 6% paid share and every target are illustrative. Replace them with the team's own figures.

Archetype: a home fitness subscription app with a free tier, a paid tier, and a marketplace where customers book live classes with independent trainers. The platform keeps a commission on each class. Monthly active customers: 400,000. All amounts are in your currency.

## 1. The prompt

> Revenue per customer has been flat for six months and I do not know where to look. We have a paid tier and class bookings. Where should we push first? Use the LTV growth skill.

## 2. Depth offered and chosen

The agent offers the depth menu, with Quick check as the default:

- Quick check, about 5 minutes: weakest dimension, revenue per user split, top three levers.
- Standard brief, about 15 to 20 minutes: full decomposition, lever sizing, quick win and long game split, 12-month roadmap.
- Full pack, 30 minutes or more: Standard plus a test plan for each lever and the rewards economics.

The agent recommends Full pack, because two dimensions are off (revenue per user and breadth) and one lever touches rewards, and Full pack includes the rewards economics and a test plan for each lever. The PM chooses **Full pack**.

## 3. The five questions

| # | Question | PM's answer |
|---|---|---|
| 1 | Which customers and which products does this cover? | All active customers. Paid tier and class bookings. |
| 2 | Revenue per user for the last six months, and its baseline? | Last month 2.20, this month 2.10. Earlier months not yet pulled. Gap. |
| 3 | Which revenue streams do you have? | Paid subscription, class commission, referral fee. |
| 4 | Which dimension feels flat or falling? | Revenue per user. Not sure about the rest. |
| 5 | Product capacity for the next two quarters? | One squad for two quarters. |

## 4. Diagnosis (step 1)

The agent compares each dimension with its own cohort baseline.

| Dimension | Measure | This quarter | Baseline | Change | Status |
|---|---|---|---|---|---|
| Revenue per user | Per active customer, per month | 2.10 | 2.20 last month | -4.5% | Watch, see mix check |
| Depth of use | Sessions per active customer, per month | 8.6 | 8.8 | -2.3% | Within the 10% band |
| Breadth | Share of active customers who book a class | 20% | 24% last quarter (assumed, unverified) | -4 points | Below baseline, unverified |
| Lifespan | Paid tier monthly churn | 4.0% | 4.0% | 0 | Flat |

Expected life, from expected life = 1 / monthly churn:
- Paid tier: 1 / 0.04 = 25 months.
- Free tier (assumed 9% churn, not yet pulled): 1 / 0.09 = 11.1 months (assumed).

**Weakest dimension: mix, no product dimension weak.** The revenue per user dip has a mix explanation (section 6), so by the mix rule in Step 1 it is an acquisition review, not a growth lever, and no LTV is credited for it. The first lever comes from the remaining dimensions. Breadth is the one furthest below its baseline (class booking attach, down 4 points, baseline unverified), so lever 1 is the booking prompt. It starts once a within-cohort split shows breadth fell inside each cohort.

## 5. Revenue per user, decomposed (step 2)

Revenue per user = sum over streams of (share of customers x units per customer x fee per unit).

| Stream | Share of customers | Units per customer per month | Fee per unit | Revenue per user per month |
|---|---|---|---|---|
| Paid subscription | 6% | 1 | 9.00 | 0.06 x 1 x 9.00 = **0.54** |
| Class commission | 20% | 1.5 bookings | 20 price x 25% commission = 5.00 | 0.20 x 1.5 x 5.00 = **1.50** |
| Referral fee | 3% | 1 | 2.00 | 0.03 x 1 x 2.00 = **0.06** |
| Total | | | | **2.10** |

Check against the totals: 400,000 customers x 2.10 = 840,000 per month. The three streams: 216,000 subscription (24,000 paid x 9.00), 600,000 commission (80,000 bookers x 1.5 bookings x 5.00), and 24,000 referral (12,000 x 2.00). Sum: 840,000. Matches.

Share of revenue per user: subscription 0.54 / 2.10 = 25.7%, commission 1.50 / 2.10 = 71.4%, referral 0.06 / 2.10 = 2.9%. Check: 25.7 + 71.4 + 2.9 = 100.0%. The referral fee is under the 5% rule in Step 2 (illustrative), so it is parked: it stays in the revenue total of 2.10 but gets no lever. Subscription and commission are in lever scope. The PM can overrule this and record the choice.

## 6. Mix check before any build (step 3)

| Cohort | Share last month | Share this month | Revenue per user (both months) |
|---|---|---|---|
| Organic and referral | 70% | 60% | 2.50 |
| Paid ads | 30% | 40% | 1.50 |

Blended last month: 0.70 x 2.50 + 0.30 x 1.50 = 1.75 + 0.45 = 2.20.
Blended this month: 0.60 x 2.50 + 0.40 x 1.50 = 1.50 + 0.60 = 2.10.

**Finding:** each cohort held its revenue per user. The blend fell because the paid-ads share rose from 30% to 40%. The product did not get worse. This is a mix shift, not a product problem.

Decision: this is not a lever. Each paid-ads customer is worth 1.50 a month in revenue, or 0.90 net at the 60% margin (illustrative), so cutting paid-ads customers would raise the average and lower total revenue and total net contribution. The question for the acquisition owner is whether net LTV per paid-ads customer beats what each one costs to acquire. That cost is not given, so it goes to the gaps. No LTV is credited for changing the mix.

External driver check (check 6): each cohort held its revenue per user, so no outside driver is needed to explain the fall. The PM has not said whether partner commission terms or seasonality changed in the two months, so this is listed as a gap.

Guardrail check: blended revenue per user, month on month, is -4.5% ((2.10 - 2.20) / 2.20). Alert is -5% (illustrative). Status: OK, close to the alert.

## 7. Size each lever (step 4)

The booking lever is sized from the change in attach rate applied to the team's own commission per booker, not from a published figure. Confirm the selection effect in the test (see below). Each lever is sized on revenue, then converted to net contribution at a 60% contribution margin (illustrative). Net LTV is that net contribution multiplied by expected life.

| Lever | Realistic 12-month upside in revenue per user (illustrative) | Net contribution per user per month (60% margin, illustrative) | Net LTV per user (net contribution x 25 months, illustrative) | Product change | Time to impact (illustrative) |
|---|---|---|---|---|---|
| 1. Booking attach, 20% to 25% (after the within-cohort check) | +0.375 | +0.225 | +5.63 | Prompt to book after the first completed workout | 45 days |
| 2. Paid conversion, 6% to 8% | +0.18 | +0.108 | +2.70 | Seven-day free trial of the paid tier, triggered at the fifth workout | 60 days |
| Attendance rewards | Not yet paid | Not sized | Not sized | Earn and burn design, see below | 9 to 18 months |

Arithmetic:
- Paid: 2 points of 400,000 = 8,000 extra subscribers. 8,000 x 9.00 = 72,000. / 400,000 = 0.18. Net: 0.18 x 0.60 = 0.108.
- Booking: 5 points of 400,000 = 20,000 extra bookers. 20,000 x 1.5 bookings x 5.00 = 150,000. / 400,000 = 0.375. Net: 0.375 x 0.60 = 0.225.
- Total of the two levers: revenue 0.18 + 0.375 = 0.555. Net: 0.108 + 0.225 = 0.333.
- Net LTV at 25 months (the paid-tier life from section 4, illustrative, used for both levers): 0.108 x 25 = 2.70. 0.225 x 25 = 5.625, shown as 5.63. Total 0.333 x 25 = 8.325, shown as 8.33. Check: 2.70 + 5.63 = 8.33.
- The levers are ordered by the weakest dimension (Step 1), not by net LTV.

**Selection check:** customers who book classes may already be more committed. Before the booking prompt scales, the test holds back 10% of the audience (illustrative) to measure the true effect.

## 8. Quick wins and the long game (step 5)

| Action | Class | Reason |
|---|---|---|
| Booking prompt after the first completed workout | Quick win | Uses existing screens and data, no new build. Starts after the within-cohort check |
| Seven-day paid trial at the fifth workout | Quick win | A pricing and packaging test, no new licence |
| Attendance rewards | Long game | Needs a new earn and burn design and a trainer funding agreement |

## 9. Rewards economics check (reference: rewards-and-loyalty)

Proposed reward: 5% of the class price, credited as points, pending until the class is attended.

- Class price: 20. Commission kept by the home fitness app: 25% x 20 = 5.00.
- Reward: 5% x 20 = 1.00.
- Reward as a share of commission: 1.00 / 5.00 = 20%. Inside the 25% buffer (illustrative).

Monthly exposure at scale: 120,000 bookings per month x 1.00 = 120,000 of reward cost against 600,000 of commission (a 20% ratio).

Fraud check: at an illustrative 10% fraud rate on rewards, the monthly loss would be 12,000. Set a hold window until the class is attended and the trainer confirms it. Show this before launch.

Incrementality: the reward is paid on every attended class, including classes that would have been booked anyway. If only 20% of rewarded bookings are extra (illustrative), the cost per extra booking is 1.00 / 0.20 = 5.00, which equals the whole commission and is above the net margin of 3.00 (60% of 5.00, illustrative). The break-even incremental share is 1.00 / 3.00 = 33%. The pilot holdout measures the real share.

**Decision for the PM:** design the rewards in the long game. Do not count any reward lift in the 12-month target until the design passes the margin check, the fraud check and an incremental share of at least 33% in the pilot.


## 10. Guardrails

| Guardrail | Value | Alert (illustrative) | Status |
|---|---|---|---|
| Revenue per user, month on month | -4.5% | Down 5% | OK, watch |
| Top-tier (paid) churn | 4.0% | Above 5% | OK |
| Depth of use | -2.3% | Down 10% | OK |

## 10a. Test plan per lever (Full pack)

| Lever | Holdout (illustrative) | Read | Decision rule |
|---|---|---|---|
| 1. Booking prompt | 10% of eligible customers see no prompt (the selection check in section 7) | Booking attach at 30 days, net LTV at 90 days | Ship if the attach lift is significant and holds inside the within-cohort split |
| 2. Paid trial | 10% of eligible free users see no trial offer | 90 days, on conversion and net LTV | Ship if net LTV per customer beats the holdout at two-sided 5% significance, and the read states its 95% confidence interval |
| Attendance rewards | Pilot with a holdout that is offered no reward | 90 days, with fraud rate and incremental share reported | Not counted in the target until the fraud check in section 9 passes and the incremental share is at least 33% |

## 11. Roadmap (step 7)

| Quarter | Target net contribution per user per month | Primary lever | Milestone |
|---|---|---|---|
| Q1 | 1.26 (baseline: revenue 2.10 at 60%) | No lever shipped. Pull six months of cohort data, set up the mix dashboard, pull the within-cohort booking split, review paid-ads net LTV against acquisition cost | Mix dashboard and booking split live |
| Q2 | 1.49 | Booking prompt after first workout (+0.225), if the within-cohort split shows breadth fell | Booking attach at 25% against the holdout |
| Q3 | 1.59 | Paid trial at the fifth workout (+0.108) | Paid conversion at 8%; paid churn at or below 4.0% |
| Q4 | 1.59 (hold) | Rewards designed and piloted; not counted in the target | Pilot read at 90 days, with fraud rate reported |

Sum check: 1.260 in Q1. 1.260 + 0.225 = 1.485, shown as 1.49 in Q2. 1.485 + 0.108 = 1.593, shown as 1.59 in Q3. This matches the sized net total of 0.333 on a baseline of 1.26 (1.26 + 0.333 = 1.593).

Decision owner: the PM (not yet named in the plan, see gaps).

## 12. The filled output

```markdown
# LTV growth brief: the home fitness app

**Weakest dimension:** mix, no product dimension weak. The revenue per customer dip is mix, which is not a lever and earns no LTV credit. Breadth is the dimension furthest below baseline (class booking attach 20%, against a 24% baseline last quarter, assumed and unverified), so the first lever comes from breadth.

**Revenue per user:** 2.10 per month, down from 2.20 last month. Streams: paid subscription 0.54, class commission 1.50, referral fee 0.06 (parked, 2.9% of revenue per user, no lever).

**Mix check:** mix shift, not product. Paid-ads share rose from 30% to 40%. Organic and referral cohort held at 2.50. Paid-ads cohort held at 1.50.

**Lifespan:** paid churn 4.0% (expected life 25 months). Free churn 9.0% assumed (expected life 11.1 months, assumed).

**Levers, in order (net contribution per customer per month, 60% margin, illustrative):**
1. Booking prompt after first completed workout: +0.225 per month (+0.375 revenue), net LTV +5.63 (illustrative), quick win once the within-cohort split confirms breadth fell, 45 days, product lead for bookings.
2. Seven-day paid trial at fifth workout: +0.108 per month (+0.18 revenue), net LTV +2.70 (illustrative), quick win, 60 days, growth lead.
3. Attendance rewards: not sized, long game, 9 to 18 months, rewards lead. Margin, fraud and incrementality checks first (break-even incremental share 33%).

**Acquisition review, not a lever:** paid-ads customers are worth 0.90 net a month each. Cutting them lowers total contribution. The acquisition owner compares their net LTV with their acquisition cost (not yet known).

**12-month target:** 1.59 net contribution per customer per month, from 1.26 today. Quarter by quarter: Q1 1.26, Q2 1.49, Q3 1.59, Q4 1.59 (hold).

**Guardrails:** revenue per customer month on month -4.5% (OK, alert at -5%). Paid churn 4.0% (OK, alert at 5%).

**Customer-outcome risks:** none counted. Lever 2 sends a reminder before the trial ends and is read on 90-day net LTV, so its sizing does not rely on customers missing the charge. The share of paid customers who pay without opening a paid feature is not pulled (gap).

**Decision owner:** not yet named.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Lever materiality | stream under 5% of revenue per user is not a lever | Placeholder ⚠ |
| Revenue per user guardrail | alert down 5% in a month | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

**Gaps:** six months of revenue per customer (one month only); the 24% breadth baseline is from last quarter and unverified; the 11.1 month free-tier life rests on an assumed 9% free churn that has not been pulled; the 60% contribution margin is illustrative; the trial length is a default; no fraud or breakage data for rewards; selection effect for bookings not yet tested; the cost to acquire a paid-ads customer is not known; the two levers are summed with no interaction effect.

> Regulation check: not applicable. The products here are subscriptions and bookings, not financial products. Ask your compliance owner if attendance rewards or referral fees need any disclosure in a market where they run.

> Privacy check: ask your privacy owner whether the booking prompt and the trial trigger use personal data in a new way.
```

## 13. Gaps and unknowns

- Six months of revenue per customer have not been pulled. Only two months are known. The mix explanation rests on one month of cohort split.
- The 24% breadth baseline is from last quarter and has not been checked against the data source. It is assumed.
- The free-tier life of 11.1 months rests on an assumed 9% free churn, which has not been pulled. It is assumed.
- The 60% contribution margin is illustrative. Replace it with the finance owner's figure before the net numbers are used.
- The cost to acquire a paid-ads customer is not known, so the paid-ads channel cannot yet be judged on net LTV against acquisition cost.
- No check yet on drivers outside product control (partner commission terms, seasonality) over the two months.
- The two levers are summed with no interaction effect.
- Net LTV uses the 25-month paid-tier life for every lever, which is illustrative. The booking lever reaches customers on both tiers. At the 11.1-month free-tier life, lever 1 net LTV would be about 2.50 (0.225 x 11.1).
- The seven-day trial and the 10% holdout are defaults, not chosen by the PM.
- The rewards lever has no fraud rate, breakage figure or incremental share. It is not sized.
- The selection effect for booking has not been tested. The 0.375 may be overstated.
- No decision owner is named.
- The share of paid customers who pay without using a paid feature has not been pulled, so revenue that depends on customers not noticing the charge is not yet ruled out.
- Product capacity is one squad for two quarters. The rewards design may not fit in that capacity.

## Try it yourself

Paste any of these prompts to run the skill.

1. **Quick check, one flat dimension:** "Our meal-kit subscription's revenue per customer has been flat for six months. Where should we look first?"
2. **Full pack with a rewards design:** "We run a freelance marketplace and take 12% of every job. We want a loyalty programme for buyers. Design the reward economics and check the fraud exposure."
3. **Price change, net LTV:** "Our business software's price per seat goes up from 30 to 36 next quarter. Monthly churn is 3% today. Is the lifetime value effect positive?"
