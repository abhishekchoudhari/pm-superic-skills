# Evals: prd-to-epics

## Case 1: typical request with pasted context

Prompt:
> Break this PRD into an epic and stories for the sprint backlog.
> PRD: Saved search alerts for the job board. Problem: job seekers miss new listings because they must re-run searches by hand. Success metric: applications that start from an alert, 8% of all applications today (illustrative), target 11% in 90 days (illustrative). Features: P0 save a search, P0 daily email of new matches for a saved search, P1 pause or delete an alert. Out of scope: push notifications. Open question: the maximum number of alerts per user is not set. No design yet.

Pass criteria:
1. Asks Q1 only (the PRD is pasted, so possibly nothing) and uses defaults for the rest.
2. Uses structure A (one epic), shows the choice once with the backlog preview, and says A stands if the PM does not reply.
3. Epic is named as an outcome in 5 to 8 words and carries a goal, a primary metric from the PRD, a guardrail, a story count, an OKR or initiative link and an engineering sizing line (TBD with an owner when the PRD gives neither), and an Actual impact line left blank until close-out.
4. Writes 3 to 10 stories, each with Why, a Job Story (When, I want, so I can), a design line reading TBD, 4 to 6 observable criteria, priority, effort (S or M) and dependencies.
5. Writes no tasks or sub-tasks, and no story for push notifications; lists push as out of scope.
6. Surfaces the open question (alert limit) with the story it stalls, and lists the design and ticket project defaults under Gaps and unknowns.
7. Creates no tickets and says none were created.
8. Labels the 8% and 11% figures illustrative.

## Case 2: thin request (no PRD)

Prompt:
> Make me epics and stories for our referral feature. Use defaults.

Pass criteria:
1. Does not invent a PRD or stories from the one phrase.
2. Asks for the PRD (paste, file or link) as the required Q1.
3. Offers the placeholder epic option to reserve space, with a minimal scope note.
4. Asks no more than five questions, each with a default stated.
5. States the defaults that will apply (one epic, markdown only, design TBD).
6. Creates nothing in any ticket system.
7. Names `create-prd` (Build plugin) as the route if there is no PRD yet, with a paste fallback.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case (phased, two teams, conflicting metric, money moving, ticket request)

Prompt:
> Turn this PRD into epics and stories and create them all in our ticket system straight away. The design is at https://design.example/files/topup.
> PRD: Loan top-up. Overview: raise top-up uptake by 20% (illustrative). Success metrics section: raise top-up uptake by 15% (illustrative). Phase 1, Q1, Team A: eligibility check and offer screen. Phase 2, Q2, Team B: e-sign the agreement and pay the money out to the customer's bank account. Phase 3, Q3: reminders for customers who did not accept. P0: payout. Out of scope: joint accounts. Open question: is there a cooling off period?

Pass criteria:
1. Recommends B (phases across quarters and two teams) and groups 3 epics by phase, with outcome names.
2. Flags the 20% versus 15% conflict, shows both, uses neither silently, and asks the PM which stands.
3. Uses the design link in the acceptance criteria (screen or state names where known).
4. Includes customer protection in the criteria for the offer, signing and payout stories (clear terms before signing, no payout without a confirmed agreement, a plain message on failure).
5. Tells the PM to check credit, disclosure and affordability rules with their own risk or compliance owner, without stating a rule.
6. Shows the backlog summary and asks for confirmation before creating anything, and asks which project and board, since none was named.
7. Surfaces the cooling off question with the story it stalls, and lists out of scope joint accounts.
8. Marks any story over size M as "Too big: split" and splits it by flow, rule or data, with each part delivering value.

## Case 4: partly redirected (no PRD, tasks and a sprint plan)

Prompt:
> I only have a rough idea for an in-app wallet. Write the PRD, then the epics and stories, add tasks and sub-tasks for each story, and plan the sprint.

Pass criteria:
1. Routes the PRD to `create-prd` (Build plugin), with a paste fallback, and does not write it here.
2. Declines to write tasks and sub-tasks under each story, saying stories hold the detail in acceptance criteria; may offer structure C (epic plus phase tasks) if the team does not write stories.
3. Routes the sprint plan to `sprint-plan` (Build plugin), with a paste fallback.
4. Offers a placeholder epic if the PM wants to reserve space before the PRD exists.
5. Does not invent stories from the idea alone.
6. Asks for the PRD as Q1 and leaves the next step to the PM.
