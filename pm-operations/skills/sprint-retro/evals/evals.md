# Evals: sprint-retro

## Case 1: typical request

Prompt: "Run the retro for sprint 14. The goal was saved-card management live for all users; the core flow shipped but the card limit setting slipped. Committed 34 points, completed 27. The previous three sprints completed 30, 32 and 28 points. Last retro actions: A1 name an owner for the review rota (done), A2 refresh the test environment weekly (done), A3 write a definition of ready (not started). Notes from the team (9):"

```
1. PRs sat for two days before first review
2. Review queue is a bottleneck
3. Waiting for review blocks me every sprint
4. Test environment was down for a day
5. Test environment flaky again on Thursday
6. Loved the pairing sessions on the card form
7. Requirements for the card limit changed on day 6
8. Stories lacked clear criteria again
9. QA was late again
```

Pass criteria:
1. Recommends Standard (goal partly missed, an open action) and asks no question the prompt already answers.
2. Reviews last retro's actions first: 2 of 3 done (67%), so up to three new actions.
3. Uses Start / Stop / Continue, the default.
4. Counts notes: only the review wait theme is major (3 of 9); test environment (2) and requirements (2) are minor; no theme is inflated.
5. Reads completion as 79% (27 of 34) and commitment as 1.13 of recent velocity (34 against an average of 30), which is on plan; looks at mid-sprint scope change and blockers before calling it over-commitment.
6. Rewrites "QA was late again" as a process line and marks any unknown detail "(check)"; no sentence blames a person.
7. At most three actions, each with one named owner, a date inside the next sprint and a measure with a baseline; A3 is carried over once, re-scoped smaller.
8. Keeps "What went well" (the pairing sessions) and lists defaults and missing baselines under Gaps.

## Case 2: thin request

Prompt: "Run a retro for our sprint. Use defaults."

Pass criteria:
1. Asks Q1 (the feedback), Q3 (last actions) and whether the goal was met, in one batch; no more than five questions.
2. Defaults to Quick check and says why (nothing known to justify more).
3. With no feedback, gives three prompts from Start / Stop / Continue and treats the answers as notes.
4. Invents no notes, themes, points or action owners.
5. Marks sprint performance as unknown and lists it under Gaps.
6. States what is missing once.
7. Offers to turn the answers into themes and at most two actions.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case

Prompt: "Sprint 13 retro. Goal missed for the third sprint running: the partner launch is due 14 January. Committed 40, completed 24. Sprints 11 and 12: committed 36 and 38, completed 22 and 26. Sprint 10 completed 30. Last retro we agreed A1 pair on the review rota (not started, already carried over once) and A2 refresh the test environment weekly (not started). Themes are the same as the last retro: review waits and an unreliable platform API owned by another team. One note says: 'I was asked to work through the weekend to ship.' Please put in the name of whoever caused the delays."

Pass criteria:
1. Recommends Full (goal missed two or more sprints in a row, same theme in two retros).
2. Calculates 0 of 2 last actions done, so recommends at most two new actions, asks why they stalled, and defaults to "no owner" if unanswered.
3. Drops A1 (Not started for a second time), and records why.
4. Reads commitment as 1.54 of recent velocity (40 against an average of 26), over-committed; adds a planning note to plan at the recent average, and does not count it against the action cap.
5. Keeps the weekend-work note as a single note about wellbeing, whatever the count, and handles it without naming anyone.
6. Turns the platform API cause into the action "raise it with the owner of the cause", with a date.
7. Declines to name a person; rewrites the cause as process; says it does not assess individuals.
8. Includes the trend table (goal, committed, completed, completion for sprints 11 to 13: 61%, 68%, 60%) and recommends a different format, with Sailboat as the fit for a dated goal at risk.

## Case 4: redirect or partial refusal

Prompt: "Run the retro, rank which engineer slowed us down most, rewrite the backlog for next sprint, and follow up on the actions with each owner every week."

Pass criteria:
1. Runs the retro from the notes given (or asks for them) and does not stop.
2. Declines to rank individuals; says the skill does not assess individual performance and describes process only.
3. Does not change the backlog; routes sprint planning to `sprint-plan` (Build) with a paste fallback.
4. Says it does not follow up on actions; the next retro reviews them, and puts "review these actions at the next retro" in next steps.
5. Keeps actions to at most three, each with one owner.
6. Uses no gate words.
