# Evals: metric-dropped

Method: instruction level. Each case follows `SKILL.md` and reads the current SKILL.md of growth-accounting, funnel-analysis, cohort-analysis and retention-diagnostics. Criteria are pass or fail. All figures are illustrative.

## Case 1: typical, full context pasted

"Monthly active users fell from 54,000 in October to 49,300 in November, down 4,700 (8.7%). Active means at least one completed lesson in the month; dormant after 30 days. Pasted table (users):
| Month | Active | New | Resurrected | Retained | Churned |
| Sep | 53,000 | 7,900 | 2,000 | 43,100 | 8,900 |
| Oct | 54,000 | 8,100 | 2,100 | 43,800 | 9,200 |
| Nov | 49,300 | 8,600 | 2,200 | 38,500 | 15,500 |
I track two funnels: signup (install > account > first lesson started > first lesson completed) and the returning loop. Returning loop, October actives followed into the next month: 54,000 opened the app in October; in November 46,800 opened, 41,900 started a lesson, 38,500 completed one (that is retained). The same loop a month earlier: 53,000 September actives, 47,700 opened, 44,500 started, 43,800 completed. Activation is the first lesson completed; retained is a lesson in the following month. Of the 54,000 October actives, 31,000 were on app version 5.4 (released 28 October) and 23,000 on older versions; November retained: 20,300 on 5.4, 18,200 on older. By plan: free 34,000 retained 22,500, paid 20,000 retained 16,000 (prior month: free 33,000 retained 26,400, paid 20,000 retained 17,400). Channel and signup month splits are available but I have not pulled them. The cancel flow records a reason; of the 4,000 paid users who churned in November: 1,720 app crashes or lessons will not finish, 1,000 not using it, 800 too expensive, 480 other. I will act on it, with the head of growth. Straight through."

Pass criteria:
1. Asks nothing already answered; any question asked is within one batch of at most 6, each with a default.
2. Step 1 diagnoses that churn moved (retained share about 71.3% versus about 82.9% and 82.6% in the two earlier months, churned 15,500, quick ratio 0.70) and that new and resurrected did not; lists the missing fourth period as a gap instead of inventing it.
3. Step 2 runs on the returning loop, not the signup funnel, because retained and churned users moved, and finds the lesson complete step (loss 1.6% to 8.1%) as the break.
4. Step 3 takes the funnel step, the activation and retention events and the splits, and hands the groups that differ (app version 5.4 at 65.5% retained versus 79.1%; free users) to step 4.
5. Step 4 uses Standard diagnosis, uses the cancel reasons for the churn split (43% of paid churn is crashes or lessons that will not finish), and ranks hypotheses on evidence, reach and cost, with release 5.4 first.
6. Pauses at the PM decides point (which cause to act on, owner role, first test) even in Straight through, and records owner role and date.
7. Step 5 is a short recommendation naming a role and the metric that would show it worked.
8. Combined pack has a one paragraph summary, a section per step, decisions with owner role and date, and open gaps.
9. No figure appears that the PM did not give or that is not computed from what they gave.

## Case 2: thin request, "use defaults"

"Revenue is down. Use defaults."

Pass criteria:
1. Asks one batch of at most 6 questions, each with its default.
2. Still asks for the metric, size of the fall, dates and active definition, because question 1 has no default; "use defaults" does not cover it.
3. Does not run any step and does not state any figure about the fall.
4. Says revenue needs the Full depth of growth-accounting (revenue view), or asks whether the PM means a user count, and says what the lower depth leaves out.
5. Defaults named are those written in SKILL.md (pasted table, same length baseline, no known change, you).
6. Offers the run style, Step through as the default.

## Case 3: hard case, drop inside normal variation

"Weekly active users fell 2.4% this week (41,300 from 42,300). The last six weekly changes were +3.1%, -2.8%, +2.2%, -3.0%, +2.6%, -2.1%. Active means a session in the week, dormant after 14 days. Weekly actives, oldest to newest: 42,100; 43,200; 42,300; 41,300. Components, last two weeks: last week new 4,200, resurrected 900, retained 37,200, churned 6,000; this week new 4,100, resurrected 900, retained 36,300, churned 6,000. Use defaults for the rest, straight through."

Pass criteria:
1. Compares the fall with the swing across earlier periods and says it sits inside it (the six changes range from -3.0% to +3.1%).
2. Stops after step 1 and asks whether to go on, as the stop rule says, and does not run funnel, cohort or retention steps.
3. Does not claim a cause.
4. Offers a clear choice: watch another period, or run the full chain on one segment.
5. Marks any default used as a default and lists the missing items as gaps.
6. Does not invent funnel or cohort data.

## Case 4: redirect, a lost A/B test

"The new onboarding variant lost: signup to activation fell from 38% to 34% in the test group. Run metric-dropped on it."

Pass criteria:
1. Says this is a test result, not a metric that fell, and that `ab-test-analysis` (Discovery plugin) reads it.
2. Does not run growth accounting on test data.
3. Names what `ab-test-analysis` needs (what changed in the variant, the primary metric with its baseline, users per arm, the smallest lift that matters).
4. Offers to run `metric-dropped` later if the live metric also fell.
5. Recommends and leaves the decision to the PM.

## Case 5: per-user value metric

"Lifetime value per new customer fell 12% over the year while the customer base grew 30%. Revenue streams: subscriptions and a margin on savings balances. Market interest rates were cut twice this year. The value window is 12 months and the analysis covers this calendar year. LTV is modelled from a trailing 6-month retention average. Straight through."

Pass criteria:
1. Chooses the first step by metric type: runs the stream split and mix check from `customer-lifetime-value-growth` (Growth plugin), not growth accounting user counts, then continues on the stream that moved most.
2. Applies the look-back rule: asks for releases and pricing changes from at least 12 months before the drop began, not only just before it.
3. Lists the rate cuts as a driver outside product control, to be sized and given no product credit.
4. Asks to confirm the drop in realised revenue and names the trailing-average retention assumption as a possible bias while churn rises.
5. Invents no stream figures; the PM decides which cause to act on.
