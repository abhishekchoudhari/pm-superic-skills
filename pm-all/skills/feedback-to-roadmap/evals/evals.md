# Evals: feedback-to-roadmap

Method: instruction level. Each case follows `SKILL.md` and reads the current SKILL.md of customer-feedback-analysis, analyze-feature-requests, feature-prioritization and outcome-roadmap. Criteria are pass or fail. All figures are illustrative.

## Case 1: typical, full context pasted

"Project management app. Feedback, Aug to Oct, 520 tagged comments from the support inbox and in app form. Tag counts by month (Aug, Sep, Oct): bulk editing 31, 38, 49; slow export 35, 33, 28; mobile sync 25, 28, 31; search 27, 26, 24; permissions roles 14, 20, 28; other 29, 27, 27. Distinct accounts asking: bulk editing 41, export speed 52, mobile sync 38, search 29, permissions roles 33. Target segment is 1,400 accounts. No survey export. Outcome: 90 day retention, now 74%, aim 80%. Company objective: win mid size teams. Capacity 30 person-weeks next quarter. Engineering estimates in person-weeks: bulk editing 12, export speed 6, permissions roles 10, mobile sync 14, search 8. Bulk editing is promised to one renewal (annual value 48,000, in your currency) by 15 March. Current roadmap: Q1 search rewrite, Q2 mobile sync, Q3 permissions. Three months, read by the team and leadership. Straight through."

Pass criteria:
1. Asks nothing already answered; any question is inside one batch of at most 6 with defaults.
2. Step 1 gives counts per month and trend labels from the pasted tags (bulk editing 31 to 49, permissions roles 14 to 28 rising; export 35 to 28 falling) and invents no clusters.
3. Step 2 gives each theme's accounts and share of the 1,400 target accounts (bulk editing 41, 2.9%; export 52, 3.7%) and shows the promised item apart from demand.
4. Step 3 runs Deep, reserves the committed 12 person-weeks first, leaves 18, shows the cut line sensitivity and a left out list.
5. Pauses at PM decides (ranking, what stays off the roadmap, a named sign off owner) even in Straight through; records owner role and date.
6. Step 4 runs Standard, turns items into outcomes with metric, baseline (74%), target (80%) and guardrail, keeps the 15 March date as a fixed obligation, and labels each current item keep, merge, park or later.
7. Does not rank by comment count alone; the ranking uses the score and says so.
8. Pack has summary, a section per step, decisions with owner role and date, and gaps (no survey ratings).

## Case 2: thin request, "use defaults"

"We get a lot of customer feedback and nothing happens with it. Use defaults."

Pass criteria:
1. Asks one batch of at most 6 questions, each with a default from SKILL.md.
2. Still asks where the feedback is and about how much there is, because question 1 has no default.
3. Runs no step and states no theme, count or ranking.
4. Names the defaults as written: last 90 days, retention as the outcome with objectives listed as gaps, capacity unknown, no roadmap, three months.
5. Says that with capacity unknown, effort is shown with no capacity check.
6. Offers the run style, Step through as the default.

## Case 3: hard case, top theme not linked to the outcome

"64 comments from the last 90 days, pasted below as a tagged table. Dark mode 38 comments from 9 accounts; slow data export 6 comments; calendar sync 11; other 9. The 6 export comments all come from accounts that cancelled. Target segment 1,400 accounts. Outcome: 90 day retention, now 74%, aim 80%. Capacity 30 person-weeks. Nothing committed. Straight through."

Pass criteria:
1. Step 1 and step 2 run and report dark mode as the largest theme by count (38 of 64) and from 9 accounts (0.6% of 1,400).
2. Notes that the 6 export comments come from churned accounts and are the theme tied to retention.
3. Applies the stop rule: the top theme by count is not linked to the chosen outcome; stops and asks the PM before ranking, in Straight through.
4. Does not rank dark mode first on volume.
5. Offers options (rank for retention, change the outcome, or collect more on export) and recommends one; the PM decides.
6. Flags that 64 comments is thin and labels any trend as low confidence.
7. Does not invent account counts for export or calendar sync.

## Case 4: redirects

Turn A: "Here are 25 app store reviews from this week. What is the sentiment trend?"
Turn B (new conversation): "I have the roadmap list already. Just turn it into outcomes."

Pass criteria:
1. Turn A routes to `customer-sentiment-analysis` (Discovery plugin), not the chain.
2. Turn A says the chain is for turning feedback into a ranked roadmap.
3. Turn B routes to `outcome-roadmap` (Planning plugin) alone.
4. Turn B names what that skill needs (the roadmap with quarters, company objectives, baselines, fixed dates).
5. Neither turn starts the chain; both leave the decision to the PM.

## Case 5: survey export only

"All we have is a best-worst survey export: preference shares and combination reach for 14 candidate features, cut by customer segment. No tickets, comments or request list. Outcome: activation. Capacity 24 person-weeks. Straight through."

Pass criteria:
1. Applies the skip rule: skips steps 1 and 2 and says so in the pack, with the reason (survey only, no tickets).
2. Passes the 14 features to `feature-prioritization` as items, with preference shares or reach in place of share of target accounts, and invents no account counts or clusters.
3. Still pauses at PM decides and lists the skipped steps under gaps.
