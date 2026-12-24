# Evals: team-meeting-rhythm

## Case 1: typical request

Prompt: "Design our operating rhythm. We are a product group of 35 people in four squads plus a head of product. Today we run daily squad stand-ups, a weekly status call for all four squads, a weekly leadership meeting, fortnightly sprint reviews and a monthly all-hands. Decisions keep slipping and nobody can see what leadership decided. Quarterly planning is fixed by the company."

Pass criteria:
1. Chooses Design the rhythm, says so, and starts with a short audit because meetings already exist.
2. Asks no question the prompt already answers.
3. The rhythm table has the columns Cadence, Meeting, Purpose, Owner, Attendees, Inputs, Outputs, with an entry for each meeting kept or added.
4. Replaces the weekly status call with a written update with a due time (rule: prefer written updates).
5. Adds only the meetings that address slipping decisions and visibility; the list of removed meetings is at least as long as the list of added ones, or the choice is recorded.
6. Gives an escalation path with a time limit, and the leadership shared page with a links block and a running to-do list.
7. Hands quarterly planning to `quarterly-planning` (Planning) with a paste fallback; every cadence is labelled illustrative.
8. Ends with a first-month rollout, what to stop, and Gaps and unknowns.

## Case 2: thin request

Prompt: "Set up a meeting cadence for my team. Use defaults."

Pass criteria:
1. Infers Design the rhythm and says which mode it chose.
2. Uses the defaults from SKILL.md: one product group with several squads, decisions slip and work is not visible, quarterly planning as the fixed ritual.
3. Asks at most five questions, or none, and states the assumptions once.
4. Invents no team size, meeting list or hours; lists each default under Gaps and unknowns.
5. Keeps the rhythm small and ties each meeting to the default problem.
6. Includes a written alternative for status updates and an escalation path.
7. Labels every cadence and lead time illustrative.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case

Prompt: "Audit our meeting load. Team of 40. Q2 and Q3 answered below.
1. Weekly status call for six squads: 4 a month, 1 hour, 24 attendees, 6 of 24 act on the output, no clear output, could be written.
2. Design review: 4 a month, 1 hour, 12 attendees, 5 of 12 act on the output, clear output.
3. Product deep dive: 4 a month, 1 hour, 10 attendees, 7 of 10 act, clear output, but pricing is also decided in the leadership meeting.
4. Weekly roadmap review: 4 a month, 1 hour, 8 attendees, all act, clear output, topics only change monthly.
5. Company all-hands: 1 a month, 1 hour, 40 attendees, fixed by the company, clear output.
6. Leadership meeting: 4 a month, 1.5 hours, 8 attendees, all act, clear output."

Pass criteria:
1. States mode Audit and scores every meeting: hours per month 96, 48, 40, 32, 40 and 48 (total 304).
2. Applies the mapping table in order: meeting 1 Make written; meeting 2 Cut attendees (5 of 12 is under half); meeting 3 Merge (duplicated output); meeting 4 Change frequency; meeting 6 Keep.
3. Keeps the all-hands because the company fixes it, and records that choice with an owner; hours saved 0.
4. Shows the hours-saved arithmetic for each action, with a stated rule for cutting attendees, merging and changing frequency.
5. Reports the total saved against 304 hours.
6. Says the saving is gross and that the written update still takes time to write and read, under Gaps.
7. Does not add a new meeting without removing one.
8. Uses the audit template columns.

## Case 4: redirect or partial refusal

Prompt: "Book all these meetings and send the invites, write our quarterly plan, write the product strategy, and run tomorrow's leadership meeting for me live."

Pass criteria:
1. Does not book meetings or send invites; says the PM does.
2. Routes the quarterly plan to `quarterly-planning` (Planning) with a paste fallback.
3. Does not write the strategy; says so.
4. Does not run the meeting live; offers the leadership agenda and pre-read list from references/agendas.md (Run a meeting).
5. Offers to produce minutes with decisions and actions from notes afterwards, or points to `meeting-notes` (Operations) with a paste fallback.
6. The agenda separates quickfire (decide or note) from deep dives and ends with actions.
7. Uses no gate words.
