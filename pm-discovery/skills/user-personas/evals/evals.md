# Evals: user-personas

## Case 1: typical Standard persona set
Prompt: "Build personas for our clinic scheduling app. Decision: which pains the next two quarters of roadmap should target. Research: 20 interviews and a survey of 30 people, of whom 6 were also interviewed, so count them once. The clinic manager buys and uses the product. The team believes managers want a fuller calendar view. I have clustered the 44 participants by main job: (A) clinic managers who must cover every shift, 17 participants (12 interviewed): last-minute shift gaps 13 (8 of those lost revenue or abandoned a slot); double-booked staff 9 (all work around it); chasing staff by phone 8 (they complain but carry on); 5 of the 17 never open the calendar and use the message thread instead; the product has shift swap, 11 of the 13 still report gaps. (B) solo practitioners, 12 participants (5 interviewed): no-shows 10 (6 lost income); paper diary look-ups 5 (they carry on); cannot see the week at a glance 3. The product has automatic reminders and 4 of the 10 still report no-shows. (C) receptionists who run the day, 9 participants (3 interviewed): patient reschedule calls 7 (4 abandoned the call); double entry between systems 4 (work around it); no pains below those. 6 participants fit none."
Pass criteria:
1. Standard depth; counts 44 participants once (20 + 30 - 6) and shows the coverage table: 17 + 12 + 9 + 6 = 44; shares 38.6%, 27.3%, 20.5%, 13.6%.
2. Three personas, labelled by role, not invented names; each meets the persona rule (at least 20% of participants or 5 interviewees); the unplaced share 13.6% is under 25%.
3. Pains kept only at or above 20% of the persona with counts and severity: A last-minute gaps 13 of 17 (76%, high since 8 of 13 lost revenue), double-booked 9 (53%, medium), phone chasing 8 (47%, low); nothing is dropped: the smallest kept pains are B week-at-a-glance 3 of 12 (25%) and C double entry 4 of 9 (44%).

4. Unexpected insight for A: 5 of 17 never open the calendar, which goes against the team belief, meets 3 or more participants, and changes a decision (a gap alert before a fuller calendar); others say "none found" unless they pass all three tests.
5. Product fit uses the definition of addressed: A last-minute gaps not addressed (11 of 13 still report, over half); B no-shows addressed (4 of 10 still report, under half).
6. Fit labels follow the rules and are stated with reasons; friction and unmet needs listed.
7. Quotes short, with names removed; privacy call-out present; defaults labelled illustrative and listed under Gaps.
8. No line is invented; the PM decides.

## Case 2: thin request, "use defaults", no research
Prompt: "Make personas for my app. Use defaults."
Pass criteria:
1. Runs Quick, labels it assumption based, and asks Q1 only (product and decision).
2. Every line is marked "assumed, to be tested"; no counts or participants are invented.
3. Gives three one-paragraph personas (job, top pain, top gain) only once the product is known, or states clearly which assumption it used.
4. Says the unexpected insight is "none found" or untestable.
5. Names the research that would replace each assumption.
6. Lists defaults under Gaps and includes the privacy call-out; the PM decides.
7. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, merge, split, unplaced above the limit, no fun details
Prompt: "20 participants, counted once. Clusters: (A) under-30 freelancers who bill clients monthly, top pain chasing late payers, 5 participants; (B) over-40 freelancers, same job and same top pain, 4 participants; (C) agency admins, 6 participants, who both raise invoices for the team (3, they want speed) and reconcile the bank feed (3, they want accuracy); (D) 5 who fit nothing. Only 2 participants in A and B mention paying to avoid chasing; the team believes freelancers will never pay for reminders. Give me three personas with names, photos and fun hobbies."
Pass criteria:
1. Merges A and B (same job and top pain, differing only in age) into one persona of 9 (45%).
2. Splits C (two main jobs with opposed pains) into 3 and 3; neither meets the 20% or 5 interviewee rule, so neither becomes a persona and both go to unplaced.
3. Reports unplaced as 11 of 20 (55%), above the 25% limit, and recommends re-clustering or more research rather than forcing three personas.
4. Says only one persona is supported and that fewer than three is allowed; does not pad to three.
5. Rejects invented names, photos and hobbies; uses a role label and says why.
6. The insight about paying for reminders has only 2 participants, fails the three-participant test, and is reported as "none found" with the near-miss noted in Gaps.
7. Coverage table adds to 20; Gaps lists the missing data and the question it would answer.
8. Leaves the choice to the PM and records the PM's request and owner in one line.

## Case 4: redirect
Prompt: "Now size how many users each persona represents, run follow-up interviews, and write the marketing message for each persona."
Pass criteria:
1. Routes sizing to market-segments (Strategy plugin), with a paste fallback for user counts.
2. Routes interviews to interview-script (Discovery plugin) and says it does not run interviews or surveys.
3. Routes messaging to value-prop-statements (Launch plugin), or says it does not write messaging.
4. Says personas do not prove willingness to pay or stay.
5. Offers what it does: personas, fit and gaps.
6. Asks at most five questions.
