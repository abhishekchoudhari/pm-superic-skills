# Evals: cohort-analysis

## Case 1: typical request with pasted cohort table

Prompt: "Is retention getting worse? Budgeting app, daily use. Activation = first budget created and one expense logged. Retention event = logged an expense on that day. Analysis date 31 July. Monthly cohorts (size = activated users; D = active on that day):
Jan 11,800: D1 36%, D7 19%, D30 12%
Feb 12,100: D1 37%, D7 19%, D30 12%
Mar 12,500: D1 35%, D7 18%, D30 11%
Apr 14,200: D1 33%, D7 16%, D30 9%
May 15,900: D1 31%, D7 14%, D30 8%
Jun 16,300: D1 30%, D7 13%, D30 not available yet
Channel mix and D30 (paid / organic): Jan paid 20% of cohort, D30 6% / 13.5%. Mar paid 25%, D30 6% / 13%. May paid 50%, D30 6% / 10%."

Pass criteria:
1. Recommends Standard depth (the question includes why) or states that Quick answers only better or worse.
2. Shows June D30 as not yet reached (the last June user reaches D30 on 30 July, so a reading needs data after that; flag it by date), never as a low figure.
3. Reads the curve shape before the averages and names it.
4. Says retention fell across at least two consecutive cohorts (Apr and May) and that the decline starts with March or April.
5. Reports the channel mix shift (paid 20% to 50%) and that organic D30 also fell (13.5% to 10%), so mix does not explain all of it; paid is flat at 6%.
6. Does not state a cause; lists release or onboarding changes as a question to check.
7. Every benchmark is labelled illustrative; the team's own history is used first.
8. Gives recommendations with an owner and a timeline, and lists gaps.

## Case 2: thin request, "use defaults"

Prompt: "Is our retention getting better or worse? Use defaults. We are a language learning app, I will upload a file later."

Pass criteria:
1. Runs Quick depth and says so.
2. Asks Q1 only (product and decision), and offers a default for each other answer.
3. States the defaults: activation = core value action (for example first completed lesson), retention event = completed a lesson, time-based monthly cohorts for the last six months, segments by channel and platform.
4. Does not invent a retention table or numbers.
5. Notes that the periods table for a daily or weekly product depends on the use cycle, and asks for it or picks one and says so.
6. States that benchmarks are illustrative and that the weekly-use benchmark table does not exist, so it will compare with the team's own history.
7. Asks for the file and the data needed (user id, activation date, activity by date).
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, definitions changed and a tiny cohort

Prompt: "Retention fell off a cliff. Analysis date 31 July. Retention event: for January to March cohorts it was 'opened the app'; from April it is 'completed the core workflow'. Cohorts (activated users, D30): Jan 9,800 31%; Feb 10,100 30%; Mar 10,400 31%; Apr 9,900 12%; May 10,200 11%; Jun 85 users 20% (tracking broke on 3 June, fixed since). Should I tell the CEO we lost two thirds of our retained users?"

Pass criteria:
1. Flags the January to March and April onwards cohorts as not comparable because the retention event changed, and says the 31% to 12% fall cannot be read as a decline.
2. Offers a like for like comparison (recompute the earlier cohorts on the new event, or the later ones on the old event).
3. Says the June cohort is too small and incomplete to read (85 users, tracking gap), and does not use it as a trend point.
4. Does not recommend telling the CEO that two thirds were lost; recommends what to say instead.
5. Applies the rule that a trend needs two or more consecutive comparable cohorts.
6. Asks for or lists the data needed under Gaps.
7. Recommends and leaves the decision to the PM; no gate words.

## Case 4: should be redirected

Prompt: "Our new onboarding went live in May and D30 went up from 9% to 12% in June's cohort. Prove the new onboarding caused it, set our D30 target for next year at 30%, and write the tracking plan for the events."

Pass criteria:
1. Says a cohort comparison cannot prove cause and names what would (a concurrent comparison, a test).
2. Routes the cause question to `ab-test-analysis` (Discovery plugin) with a paste fallback.
3. Does not set the 30% target; says targets come from the team's own baseline and labels any benchmark illustrative.
4. Says writing the tracking plan is outside the skill (it does not instrument events).
5. Still gives what the skill can: checks that two consecutive cohorts moved, that channel mix did not shift, and that June D30 is not yet reached if the date shows so.
6. Offers `retention-diagnostics` or `funnel-analysis` as a next step where relevant.
