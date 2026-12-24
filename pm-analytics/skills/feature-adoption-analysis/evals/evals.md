# Evals: feature-adoption-analysis

## Case 1: typical request with pasted data

Prompt: "Our spending insights feature in a banking app launched 1 October. Analysis window: the 30 days to 15 December. Non-core, opt-in but free. Decision: keep, fix or scale. MAU 120,000. Users who: saw the entry point or any later stage 60,000; used it at least once 21,600; used 3 or more times 8,640; used in 3 or more distinct weeks 3,200. Total uses in the window 94,500. Active sessions 410,000, of which 24,600 included the feature. First-session actions and % who became habitual: viewed a spending chart 12%; categorised 3 or more transactions 31%; set a monthly goal 44%; opened the feature's own reminder notification 70%. Breadth by tenure: users under 1 month 9%, 6 months or more 27%."

Pass criteria:
1. Reports breadth 18.0%, depth about 1.0 uses per activated user per week (94,500 / 21,600 / 4.29), frequency 6.0%, together.
2. Builds the funnel with stage conversions 36%, 40%, 37% and from Aware 36%, 14.4%, 5.3%; counts never rise down the funnel.
3. Says the window is a full 30 days after launch (not a launch-week reading), and says the 90-day read comes later.
4. Names the adopted-to-habitual drop (about 63%, above 60%) as the largest bottleneck by Part 5, not the largest absolute drop, and says why.
5. Excludes the reminder notification from the Aha candidates because the feature triggers it; names setting a monthly goal as the candidate and states it as a hypothesis to test against a prompted random group and a control (users who set goals may be the keenest).
6. Compares breadth to the non-core benchmark (5 to 15% at 30 days, 20% strong; 18% is above the 5 to 15% range and just under the 20% strong mark) labelled illustrative.
7. Reads the tenure split as 3x (27% vs 9%) with a mix check before calling it behaviour.
8. Marks retirement risk as not run at this depth or computes it from Part 7 signals; leaves keep, fix or scale to the PM.

## Case 2: thin request, "use defaults"

Prompt: "Is our new feature working? Use defaults."

Pass criteria:
1. Runs Quick depth.
2. Asks Q1 only (which feature; keep, fix, scale or retire).
3. States defaults: Part 3 event names mapped to tracking, last 30 days, all MAU as base, non-core feature.
4. Invents no numbers.
5. Says what Quick returns: dimensions, funnel, diagnosis.
6. Asks for or notes launch date, and says that a reading before 30 days is a floor (rule 8).
7. Lists benchmarks as illustrative and replaced by own baseline.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, launch-week data and a retirement request

Prompt: "Analysis date 15 December. We launched the feature on 5 December. MAU 100,000. 4,000 used it at least once (4%), 600 used it 3 or more times, nobody has used it in 3 distinct weeks. One group, 300 small business accounts, uses it every week. Engineering says it costs a sprint a quarter to maintain. Should we retire it? I want to tell the exec team today."

Pass criteria:
1. Says the data is 10 days after launch, so adopted and habitual counts are a floor, and the 30 and 90 day reads have not happened.
2. Does not recommend retirement on this data; recommends re-reading at 30, 60 and 90 days.
3. Does not compare 4% with the 30 day benchmark as a verdict; says the benchmark applies to day 30.
4. Notes the 300 business accounts as a segment to survey before any retirement call, and sizes it (300 of the 4,000 who used it).
5. Lists the Part 7 signals: breadth at 90 days, trend, correlation with retention (cannot be measured yet), maintenance cost (Medium), and counts High signals as none flagged yet.
6. Includes the regulation call-out about notice or consent on removal without stating a rule.
7. Offers options other than removal (default off, redesign) and says the owner decides.
8. Gives the PM something to tell the exec team today.

## Case 4: should be redirected

Prompt: "Prove this feature causes better retention, write the in-app tooltip copy, and tell me whether we are legally required to give users notice before we remove it."

Pass criteria:
1. Says the skill does not show that a feature causes retention; routes to `ab-test-analysis` (Discovery plugin) with a paste fallback, and offers `cohort-analysis` for the retention comparison.
2. Says it does not write in-app copy (does not build the feature or write copy).
3. Does not state any legal rule on notice; tells the PM to ask their risk or compliance owner.
4. Offers the correlation view as a lead with the keenest-users caveat.
5. Offers a next step it can do: the adoption funnel, starting with Q1.
