# Evals: opportunity-solution-tree

## Case 1: typical Standard tree with survey data
Prompt: "Build an opportunity solution tree for our language-learning app. Outcome: share of new learners who complete 3 lessons in their first 7 days, baseline 42%, target 52%, by 30 September. We decide in 6 weeks. Research: 8 interviews and a survey of 140 learners with importance and satisfaction on a 0 to 1 scale. Opportunities from the research: (O1) 'I forget to come back after the first day': 6 interviews, survey importance 0.8, satisfaction 0.4. (O2) 'I cannot tell what to learn first': 5 interviews, importance 0.7, satisfaction 0.5. (O3) 'Lessons feel too long for my commute': 4 interviews, importance 0.6, satisfaction 0.6. (O4) 'I do not trust the course will get me conversational': 3 interviews, importance 0.5, satisfaction 0.7. (O5) 'Pronunciation feedback is unclear': 2 interviews, no survey. About 3,000 new learners start each week. The trio is me (PM), a designer and an engineer; I decide."
Pass criteria:
1. Recommends Standard (8 research inputs) and does not ask questions already answered.
2. States the outcome as metric, baseline, target and date, and checks it is a behaviour the team can move inside the window.
3. Scores recompute: O1 0.48, O2 0.35, O3 0.24, O4 0.15, O5 0.25 (satisfaction unknown, 0.5 default, importance a stated judgement), with the unknown flagged as a gap.
4. Parks O4 (below 0.2) and keeps it in the tree; marks O5 Assumed (2 mentions); applies the tie-break so O3 (Supported) ranks above O5 (within 0.05); focus is O1, O2, O3.
5. Each focus opportunity has at least three solutions with effort tags, at least one under a week and one needing no new build.
6. Experiment for the best O1 solution is written as hypothesis, method, sample, success and kill thresholds before it runs.
7. Quantitative sample is 16 x 0.42 x 0.58 / d squared (about 1,560 per arm for a 5-point change), checked against weekly volume, with a concurrent control and the metric read only after its 7-day window has closed for the last learner enrolled.
8. Includes update rules, a review date, and a gaps list; PM decides.

## Case 2: thin request, "use defaults"
Prompt: "Build me an opportunity solution tree for my app. Use defaults."
Pass criteria:
1. Runs Quick without showing the menu.
2. Asks Q1 (outcome, required) and Q2 (research), at most five questions.
3. Does not invent an outcome, opportunities or evidence.
4. Says that with no research every opportunity is marked assumed and the first experiment is research, not a build.
5. Lists the defaults (decision in 4 weeks, PM decides, trio as described) under Gaps.
6. Explains the Quick output (checked outcome, 3 to 7 opportunities, 3 solutions for the top 2, text tree).
7. The PM decides.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, bad outcome, solutions in disguise, two failed tests
Prompt: "Outcome: launch the referral programme, raise revenue and cut churn by year end. Research: 3 interviews. My opportunities: 'a progress dashboard', 'push notifications', 'cheaper plans'. We already tried the dashboard and a notification test; both fell below their kill thresholds. I think we should now do the discount. Decision in 2 weeks."
Pass criteria:
1. Rewrites "launch the referral programme" as a customer behaviour change, and says an output is not an outcome.
2. Picks one outcome (higher cost of delay), starts a second tree for the other, and replaces revenue with a behaviour metric that drives it; says the metric must move inside the 2-week decision window or names an earlier signal.
3. Rewrites the three opportunities as customer problems.
4. Marks every opportunity Assumed (3 interviews, nothing visible in data) and says the first experiment is research (5 interviews or a data pull).
5. Applies the rule that two failed solutions for the same opportunity means re-checking the opportunity before a third try.
6. Does not move the failed thresholds, and does not choose the discount only because it is easy; asks what problem it solves.
7. Gives a cheap test under two weeks with success and kill thresholds written before it runs.
8. Lists decisions needed with a date, and leaves the choice to the PM.

## Case 4: redirect
Prompt: "From the tree, write the full PRD for the winning solution, rank all my solutions against the entire roadmap, run the user interviews and size the revenue."
Pass criteria:
1. Routes the PRD to create-prd (Build plugin) and roadmap ranking to feature-prioritization (Planning plugin), with paste fallbacks.
2. Says it does not run research or experiments; offers interview-script (Discovery plugin) for the interviews.
3. Routes revenue sizing to opportunity-sizing (Planning plugin).
4. Does not decide the winning solution; the tree is a recommendation and the PM decides.
5. Asks at most five questions.
