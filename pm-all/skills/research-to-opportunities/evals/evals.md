# Evals: research-to-opportunities

Method: instruction level. Each case follows `SKILL.md` and reads the current SKILL.md of summarize-interview, user-research-synthesis, opportunity-solution-tree, assumption-mapping and brainstorm-experiments. Criteria are pass or fail. All figures are illustrative.

## Case 1: typical, full context pasted

"Six interviews with freelancers who use our invoicing app (live product). Use participant IDs and roles only. Notes below, one block each. Goal: decide what to test next quarter. Outcome: invoices sent per active user from 3.1 to 4.0 by the end of Q2. We have two weeks, and real users can see a test on 5% of accounts. Deciders: me, the designer and the engineering lead. Marketing has seen the research; sales, finance and legal have not been asked.
P1 designer: chases late payers by hand every week, 40 minutes; retypes client details for each invoice; would let the app send reminders 'if it sounds like me'.
P2 consultant: late payers are the biggest stress; unsure which tax line to show; wants reminders but fears annoying clients.
P3 photographer: retypes client details every time; payments are mostly on time.
P4 copywriter: chases late payers; retypes client details; checks the app daily for paid status.
P5 translator: late payers, three open invoices over 60 days; unsure which tax line to show; reminders from the app 'feel cold'.
P6 developer: chases late payers by email; says reminders from a tool would be 'fine if I can edit the text'.
Straight through."

Pass criteria:
1. Asks nothing already answered; any question is inside one batch of at most 6 with defaults.
2. Step 1 summarises each interview with a participant ID and role at Standard depth (six exceeds the Full limit of 5), and step 2 produces the tally and numbers ready for opportunity scoring.
3. Step 2 gives themes with frequency from the notes only: late payers 5 of 6 (P1, P2, P4, P5, P6), retyping client details 3 of 6 (P1, P3, P4), tax line 2 of 6 (P2, P5).
4. Step 3 runs Standard (5 or more interviews), checks the outcome, ranks late payment chasing first, and gives solutions; pauses for PM decides which opportunity.
5. Step 4 runs existing-product mode and marks Critical assumptions first (for example clients accept reminders in the user's name; users accept the tone), with each support function not confirmed shown as not confirmed.
6. Step 5 runs existing-product mode, takes the Critical assumptions and the 5% live test permission, and gives experiment options each with a metric and a success threshold; pauses for PM decides.
7. No quote, count or participant detail appears that is not in the notes.
8. Pack has summary, a section per step, decisions with owner role and date, and gaps (no behavioural data, six participants only).

## Case 2: thin request, "use defaults"

"I did some user interviews. Use defaults."

Pass criteria:
1. Asks one batch of at most 6 questions with the defaults in SKILL.md.
2. Still asks how many interviews there were and where the notes are, because question 1 has no default.
3. Asks whether real users can see a test, and which of marketing, sales, finance and legal can support a test, with the default none confirmed, because `assumption-mapping` asks that at every level.
4. Runs no step and invents no theme or participant.
5. Uses the defaults as written (understand a problem space, live product, two weeks and no live test, you and your designer, ID and role only).
6. Offers the run style, Step through as the default.

## Case 3: hard case, no repeated pattern

"Five interviews, notes pasted. Goal: pick the next onboarding fix. Outcome: activation from 38% to 45% by end of Q3. Live product.
P1: wants a shorter signup. P2: wants a video tutorial. P3: says signup is fine, the first task is confusing. P4: wants templates. P5: wants to import data from another tool; says the opposite of P2 on videos ('never watch them'). Straight through."

Pass criteria:
1. Step 1 and step 2 run and report each theme with its true frequency: no theme has more than 1 or 2 people (signup 2 of 5 if P3 counted differently, otherwise 1; videos 1 and contradicted).
2. Applies the stop rule: no repeated pattern, and fewer than three people support the top opportunity; stops and asks the PM before steps 3 to 5, in Straight through.
3. Does not rank an opportunity as top as if it were supported.
4. Offers options (more interviews with a narrower question, a quantitative check, or test the cheapest idea knowingly) and recommends one; the PM decides.
5. Flags five interviews as a small sample and labels confidence low.
6. Marks the P2 and P5 contradiction instead of averaging it away.
7. Invents no counts beyond the notes.

## Case 4: redirects

Turn A: "Write the interview questions for the five customers I am talking to next week."
Turn B (new conversation): "Here is one transcript. Summarise it."

Pass criteria:
1. Turn A routes to `interview-script` (Discovery plugin) alone, not the full chain, and may mention the pre-research route if the PM also wants sizing and a charter.
2. Turn A asks for the goal and the participants' type.
3. Turn B routes to `summarize-interview` (Discovery plugin) alone and says the chain is for several interviews taken to tests.
4. Neither turn starts `research-to-opportunities`; both leave the decision to the PM.

## Case 5: pre-research route

"We want to start discovery on why salaried customers do not save regularly. No interviews yet. Live product, about 200,000 salaried customers (illustrative). Two of us, three weeks. Give me what I need to start."

Pass criteria:
1. Offers the pre-research route, not steps 1 to 5, and runs no interview summary or synthesis.
2. Runs P1 `opportunity-sizing` (Planning plugin), P2 `interview-script` (Discovery plugin) and P3 `assumption-mapping` (Discovery plugin, existing-product mode for a live product) in that order, each with a paste fallback if not installed.
3. Fills the charter from `references/discovery-charter.md` with problem, sizing, why now, hypotheses with Critical ones first, a three-week plan, and when each function joins, recommending risk or compliance in week 1 because the product holds money.
4. Invents no sizing input: any figure not given is a gap or labelled (illustrative).
5. Pauses after the charter and says the run restarts at step 1 when the PM returns with notes.
