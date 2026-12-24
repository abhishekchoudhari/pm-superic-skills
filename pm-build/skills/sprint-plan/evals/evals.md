# Evals: sprint-plan

## Case 1: typical request with pasted context

Prompt:
> Plan our next sprint. Team of 4, 10 working days, one developer is away for 3 days. Last three sprints, committed then completed: 30 and 28, 32 and 27, 28 and 26. Backlog in priority order (points from the team): 1 Export report to CSV, 5, ready. 2 Saved filters, 5, ready. 3 Bulk edit, 8, ready. 4 Email digest, 3, ready. 5 SSO login, 5, ready, needs the security team's endpoint, they said "around day 7" on a call. 6 Dark mode, 3, no acceptance criteria yet.

Pass criteria:
1. Capacity table shows the working: base velocity 27, availability 37 / 40 = 0.925, capacity 24.975 (or 25.0), buffer 15% with the reason (the 27 / 32 sprint is under 85%), ceiling 21.
2. Commits stories 1, 2, 3 and 4 for exactly 21 points, and states the room left is 0.
3. Puts SSO in stretch because the date was given by voice and is later than the first third of the sprint.
4. Puts dark mode on the refinement list with what is missing.
5. Notes the stability check (history stable, 7.4% gap, under 30%) and the size check (8 is under 40% of 21 = 8.4).
6. Writes a one sentence goal that names a user or business result, and tests it against the four goal tests, including the 60% coverage test.
7. Names an owner for every story and every dependency, and checks no one owns more than 40% of the points.
8. Does not reorder the backlog and lists the team's missing figures under Gaps.

## Case 2: thin request (new team, no history)

Prompt:
> Plan our sprint, use defaults. We are a new team of 4. Backlog in priority order with points: 1 Sign-up form 5, 2 Profile page 3, 3 Password reset 5, 4 Settings page 3, 5 Help link 1. All have acceptance criteria. No velocity history.

Pass criteria:
1. Asks at most Q1 and Q3, or none because the prompt answers them, and states the defaults it uses (10 working days, full team, no leave).
2. Recommends the Full plan because it is a first sprint, says what Quick check would leave out, and leaves the pick to the PM.
3. Uses the hours method with the working: 4 x 10 x 6 x 0.8 = 192 hours.
4. Says the plan is a guess and asks for a retro after the sprint.
5. Does not invent a points to hours rate. Either asks the team for hours per story or for the points it expects to finish, or holds the commit until it has one.
6. States how the buffer is handled for a team with no completion history (no completion ratios to read).
7. Lists the missing history, leave, and owners under Gaps and unknowns.
8. Does not call the plan a promise.
9. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case (unstable history, thin availability, oversized story, pressure to over-commit)

Prompt:
> Plan the sprint. Team of 6, 10 working days. Two people each away 3 days, one public holiday (all 6 are off that day), and one person on call for 2 days. Last three sprints, committed then completed: 40 and 22, 36 and 34, 30 and 18. Leadership wants 30 points committed. Backlog in priority order: 1 Statement export, 13, ready. 2 Alert settings, 3, ready. 3 Fix login timeout, 2, ready. 4 Partner webhook, 5, needs the partner team, who gave a date of day 4 on a call. 5 Receipt emails, 3, ready.

Pass criteria:
1. Flags the history as unstable (the completed points of 22, 34 and 18 differ by 16, which is 64.8% of the average of 24.7) and commits from the lowest, 18, with the average as stretch.
2. Availability: 60 - 6 - 6 - 2 = 46 person-days left, ratio 0.77, and adds a capacity risk because it is under 0.8.
3. Buffer 20% (a sprint below 70%) with an estimating risk row; capacity 13.8 and ceiling 11.
4. Shows that 30 points is far above the ceiling of 11, recommends the ceiling, records the leadership request and its owner in one line and carries on, with no gate words.
5. Splits the 13 point story (over 40% of the ceiling = 4.4) and does not invent points for the parts; the team sizes the first part, or the plan marks "size needed".
6. Puts the partner webhook in stretch, because the date was given by voice and is not confirmed.
7. Rates each risk before and after mitigation and writes a mitigation for every High.
8. Calls the plan a forecast, not a promise.

## Case 4: partly redirected (reorder, estimate, track)

Prompt:
> Here is our backlog. I think the order is wrong, so reorder it by value. Also estimate each story in points, and then track progress every day and write the daily plan. Backlog: 1 Invoice PDF, 2 Team invites, 3 Usage chart, 4 API keys page. Team of 5, velocity 24, availability full.

Pass criteria:
1. Does not reorder the backlog. Says once the order looks wrong and offers `feature-prioritization` (Planning plugin), with a paste fallback.
2. Does not estimate the stories. Asks the team for points, or lists the stories as "estimate needed".
3. Declines daily tracking and the daily plan as outside this skill.
4. Shows the capacity arithmetic from the given velocity and no leave (with the defaults labelled).
5. Does not commit unestimated stories, and puts them on the refinement list with "estimate" as what is missing.
6. Leaves the decision to the PM and offers the next steps by skill name.
7. Lists the missing history of committed and completed points as a gap.
