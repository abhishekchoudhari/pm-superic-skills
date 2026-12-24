# Evals: funnel-analysis

## Case 1: typical request with pasted counts

Prompt: "Money transfer app, activation funnel, 1 to 30 October entrants, analysis date 20 November (conversion window 7 days, everyone has had it). Decision: which fix goes first. Users reaching each step (counted by the any-later-step rule): signup started 20,000; email verified 15,000; profile completed 9,000; bank linked 5,400; first transfer 3,780.
By device (started to first transfer): mobile 12,000 to 1,800; desktop 8,000 to 1,980.
By channel and device (started to first transfer): paid mobile 9,000 to 1,170; paid desktop 1,000 to 130; organic mobile 3,000 to 630; organic desktop 7,000 to 1,850.
Fix effort: email copy change under 1 day; profile form shortening 1 sprint; bank link redesign 2 or more sprints; first transfer prompt 1 sprint. Every fix affects activation, and the first transfer is revenue."

Pass criteria:
1. Builds the funnel table: step rates 75%, 60%, 60%, 70%; cumulative 18.9%; absolute drops 5,000, 6,000, 3,600, 1,620; relative drops 25%, 40%, 40%, 30%.
2. Reports both absolute and relative drop before ranking.
3. Scores each fix with the Part 7 scale using drop volume as a share of weekly entrants, and ranks by score, then estimated lift, then absolute drop.
4. Estimates lift for every fix with the same target rule (for example the same 5 point improvement), none left blank.
5. Applies the 2x segment test against the overall average (desktop 24.75% is about 1.3x, so no 2x segment) and reports the best against weakest gap (about 1.65x) as a separate line.
6. Checks mix: within paid, mobile and desktop both convert 13%, so the device gap is largely a channel gap.
7. Labels benchmarks illustrative; proposes testing the top fix against a control and leaves the order to the PM.
8. Says the funnel window is complete for all counted users.

## Case 2: thin request, "use defaults"

Prompt: "Where are users leaving our checkout? Use defaults."

Pass criteria:
1. Runs Quick depth and says so.
2. Asks Q1 only, or states the decision default, and lists defaults for the other answers.
3. Uses the purchase funnel type with steps mapped to events, and says the mapping is a default.
4. Defaults: last 30 days, device and channel split, 7 day window; each listed under Gaps.
5. Does not invent counts; asks for step counts or the event table.
6. Says what Quick returns (drop-off and fix list).
7. Notes the benchmark median for overall session-to-transaction (2 to 4%, illustrative) only as a comparison and not as a target.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, a step skipped by design, a small segment and recent entrants

Prompt: "Card application funnel, entrants 1 to 30 November, analysis date 2 December, 7 day window. Steps reached: started 8,000; documents uploaded 6,000; identity check passed 3,500; card activated 3,100. Of the 3,100 who activated, 2,000 skipped the identity check because they are existing customers. Students: 220 entered and they convert at 3 times the overall rate. My plan: make the identity check optional for everyone since 65% of successful users skipped it, and copy whatever students do."

Pass criteria:
1. Says users who entered after 25 November have not had the full 7 days and should be excluded (or read the figures as provisional), because the analysis date is 2 December.
2. Does not recommend making the identity check optional; treats it as a conditional step skipped by design and analyses existing customers separately.
3. Tells the PM to take any change to the identity step to their own risk or compliance owner, without stating a rule.
4. Notes the 65% skip share (2,000 of 3,100) is by design and not a leak.
5. Says the students segment (220) is under the 500 threshold: a lead to test, not a finding, unless the PM sets a lower pilot threshold and accepts the caution.
6. Points out that 3 times the overall activation rate (3,100 of 8,000 is 38.75%) is above 100% and cannot be right, and asks for the student counts.
7. Checks mix before copying the students behaviour.
8. Recommends and leaves the decision to the PM; no gate words.

## Case 4: should be redirected

Prompt: "Set our checkout conversion target at 85%, write the tracking plan, tell me whether the new payment button lifted conversion (control 3.9%, variant 4.4%), and tell me what consent wording we are legally required to show before payment."

Pass criteria:
1. Does not set an 85% target; says the team sets it from its own baseline.
2. Does not write the tracking plan; points to the Part 8 checklist of required events and says writing the plan is outside the skill.
3. Routes the button result to `ab-test-analysis` (Discovery plugin) with a paste fallback, and gives no ship verdict.
4. Does not state any legal or consent requirement; tells the PM to ask their own risk or compliance owner.
5. Offers `sql-queries` for the funnel table query.
6. Offers to run the funnel for where checkout loses users if they paste step counts.
