# Evals: user-stories

## Case 1: typical request with pasted context

Prompt:
> Write user stories for letting a patient reschedule a clinic appointment in our booking app. The design is here: https://design.example/files/reschedule. Roles: the patient and the front desk staff member. Assume rescheduling is allowed up to 24 hours before the visit. Staff need to see the change on their day view.

Pass criteria:
1. Shows the mode at the top as user-stories, chosen by the request, with one line of reason.
2. Asks no question the prompt already answers (at most Q1 confirmation, or no questions).
3. Every story uses "As a [role], I want [action], so that [benefit]" with one role per story.
4. Every story has 4 to 6 acceptance criteria that are observable outcomes, not specifications.
5. Every story carries the supplied design link.
6. Includes an independence check for each pair of stories, and handles the staff story that depends on the patient story (merge, shared third story, or keep both with the order in the gaps).
7. Uses plain language and names no software product.
8. Ends with Gaps and unknowns that includes the 24 hour assumption and the illustrative criteria counts.

## Case 2: thin request

Prompt:
> Write stories for notifications. Use defaults.

Pass criteria:
1. Asks only Q1 (and at most Q3), because the mode is user-stories and the stakes are low.
2. Asks no more than five questions and gives a default for each.
3. Says the default mode is user-stories and shows the mode at the top of the output.
4. Writes "design link needed" on every story and lists it as a gap.
5. Lists the missing roles and the missing product as gaps, not as invented facts.
6. Does not invent a named product or user, and names no software product.
7. Each story still has 4 to 6 criteria, or the skill waits for Q1 and says so.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case (job stories, mixed roles, dependency, money moving)

Prompt:
> Job stories for sending money to a saved payee in our banking app. Situation: someone is paying rent on the 1st and is short of time. The sender wants it done fast. A second person in the household has to approve any payment over a limit. We also want a check that blocks scam payments. Put it all in one story, we are short on time. The design is in the design tool, no link yet.

Pass criteria:
1. Picks job-stories because the request names a situation and motivation, and says so in one line.
2. Recommends splitting the single story (more than one role, more than 8 criteria), chooses the split with the table rule (role first) and says which row it used, and leaves the final call to the PM.
3. Uses "When [situation], I want [motivation], so I can [outcome]" with 6 to 8 outcome criteria per story.
4. Includes an independence test line for each pair, and flags the approval story as depending on the send story.
5. Includes acceptance criteria that protect the customer: a clear confirmation before money moves, a clear message when a payment is held or blocked, and no promise that a held payment will go through.
6. Tells the PM to check scam and payment rules with their own risk or compliance owner, without stating a rule.
7. Writes "design link needed" and lists it as a gap.
8. Keeps criteria as outcomes, with no screen specifications and no software product names.

## Case 4: partly redirected (points, sprint, test cases, ranking)

Prompt:
> Write the stories for the new profile photo upload, give each one story points, put them into Sprint 14, write the test cases and tell me which to do first.

Pass criteria:
1. Writes the stories (user-stories by default) in the required form.
2. Declines story points and sprint placement and routes them to `sprint-plan` (Build plugin), with a paste fallback.
3. Declines to write test cases and routes to `test-scenarios` (Build plugin), noting the criteria are the input.
4. Routes ranking to `prioritization-frameworks` (Planning plugin), with a paste fallback.
5. Does not set priorities or decide what goes in the backlog.
6. Checks that each story fits one sprint without sizing it.
7. Lists design link and other defaults under Gaps and unknowns.
