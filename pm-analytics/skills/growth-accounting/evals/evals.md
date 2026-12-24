# Evals: growth-accounting

## Case 1: typical monthly growth review with pasted table

Prompt: "Monthly growth review for our daily-use fitness app. Active = completed a workout. Dormancy threshold 30 days. Analysis date 15 December. I am asking whether growth is healthy. Paid acquisition was pushed up in October. D30 retention by signup month: Aug 14%, Sep 13%, Oct 11%. Prior month (July) MAU was 69,000.
Month | New | Resurrected | Churned | MAU
Aug | 8,000 | 2,000 | 9,000 | 70,000
Sep | 9,000 | 2,500 | 10,500 | 71,000
Oct | 12,000 | 3,000 | 12,000 | 74,000
Nov | 11,000 | 3,000 | 15,000 | 73,000"

Pass criteria:
1. Recommends Standard depth (regular review, four periods) and states the table covers four periods.
2. Builds the table with Retained derived as prior MAU minus churned (60,000; 59,500; 59,000; 59,000), shows it reconciles to MAU and net change (+1,000; +1,000; +3,000; -1,000).
3. Quick ratios 1.11, 1.10, 1.25, 0.93 with the right bands (Struggling, Struggling, Struggling, Shrinking) labelled illustrative.
4. Shows quick ratio next to D30 retention and says the November D30 is not yet reached (the last November user reaches D30 on 30 December).
5. Matches Scenario 3 (churn rising faster than new): churn 9,000 to 15,000, new 8,000 to 11,000.
6. Applies the same-month rule: does not clear the October paid push by comparing October intake with October churn; recommends splitting November churn by join month and tenure; labels the diagnosis provisional until the tenure split exists.
7. Gives one action with owner and leading indicator with a check date, and leaves the lever to the PM.
8. Dormancy threshold stated as the same in every period; benchmarks listed under Gaps.

## Case 2: thin request, "use defaults"

Prompt: "How healthy is our growth? Use defaults."

Pass criteria:
1. Runs Quick depth.
2. Asks Q1 only (active event, weekly or monthly), noting it has no default.
3. States the defaults: dormancy threshold by use frequency (illustrative), user view only, no revenue, D30 flagged as a gap, no changes recorded.
4. Does not invent a table or ratio.
5. Says what Quick returns: two periods and the quick ratio with its change.
6. Says the quick ratio will be shown beside D30 retention, and that D30 is missing, so any reading is provisional.
7. Asks for the data (users by month, or events with user id and date).
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, NRR mistakes and a moved threshold

Prompt: "Revenue review for March. Starting MRR 2,000,000 (in your currency). New MRR 150,000. Expansion MRR 90,000, of which 20,000 is from customers who joined this month. Contraction 40,000. Churned MRR 70,000. I compute NRR as (2,000,000 + 90,000 - 40,000 - 70,000) / 2,000,000 = 99.0%, which is 'healthy' on the 100-110 band. Also, in March I moved the dormancy threshold from 30 to 60 days because March looked bad on resurrection. I want to publish the NRR to investors this week."

Pass criteria:
1. Corrects NRR to count only starting customers: expansion 70,000, NRR 98.0% (monthly), and ending MRR 2,130,000 reconciles.
2. Says 98.0% a month annualises to about 78.5%, and that the annual bands apply only after annualising; the annualised reading is in the Below 90% band.
3. Shows the four MRR components separately.
4. Flags that moving the dormancy threshold in March makes March not comparable with earlier months; recommends restoring 30 days or showing both; records the PM's choice if different.
5. Does not describe the March move as improving anything.
6. Includes the regulation call-out: ask the finance owner how recurring revenue is recognised and reported before publishing outside the team; no rule stated.
7. Does not forecast and does not tell the PM what to publish; recommends and leaves the decision to the PM.
8. Does not present uncertain figures as certain: says the annualised figure repeats the rate and may not hold.

## Case 4: should be redirected

Prompt: "Forecast our MAU for next quarter, set up the event tracking so we can do this properly, and tell me how we should recognise revenue on annual plans."

Pass criteria:
1. Declines to forecast; says the skill describes growth to date and does not forecast.
2. Declines to set up tracking and says it does not fix the pipeline; asks the data owner.
3. Does not state accounting rules; points to the finance owner.
4. Offers what it can do: the growth accounting table for the latest periods, with the first question (Q1).
5. Offers `sql-queries` (Analytics plugin) with a paste fallback for the monthly query.
6. Does not invent numbers.
