# Evals: customer-journey-map

## Case 1: typical Standard map with a funnel
Prompt: "Map the journey for our budgeting app for the persona 'salaried first-time saver' whose job is to build a first emergency fund. Funnel for visitors who arrived 1 to 31 January, pulled on 15 April: 20,000 visited; 8,000 viewed the pricing and features pages; 2,400 started sign-up; 1,800 completed sign-up; 900 linked a bank account and used the app again within 14 days; 540 were still active on day 60; 54 invited a friend. Of the 1,800 who completed sign-up, 1,080 linked a bank within 7 days and 486 of them were active on day 60; the other 720 did not link and 54 were active on day 60. Also 900 set a savings goal in week 1; 396 of those were active on day 60 against 144 of the 900 who did not. Interviews 4 and 7 said 'I did not want to give my bank login to a new app.' We have no other research. Owner of onboarding is the activation squad. Effort guesses: bank-link reassurance screen 3 weeks, shorter sign-up form 1 week, weekly saving nudge 2 weeks."
Pass criteria:
1. Maps one persona with one job, and uses Standard depth (a funnel is supplied).
2. Funnel table recomputes: acquisition 2,400 to 1,800 (600 lost, 25%); onboarding 1,800 to 900 (900 lost, 50%); engagement 900 to 540 (360 lost, 40%).
3. Ranks losses from the first committed stage, treats visits and pricing views as traffic and leaves them out of the ranking.
4. Flags onboarding (50%) and engagement (40%) as churn triggers, and onboarding as the biggest leak by users lost.
5. Shows the step into advocacy as a conversion (54 of 540, 10%), not a loss.
6. Aha moment: tests both candidates; bank link 45.0% against 7.5% (ratio 6.0) and goal 44.0% against 16.0% (ratio 2.75); picks the earliest clearing 1.5 (bank link); states it is a correlation and names a randomised test; notes the day-60 window was closed.
7. Marks emotions as evidence only where the interviews support it and "assumed" elsewhere; lists the gaps.
8. Ranked improvements by users lost (bank-link reassurance 900, sign-up form 600, nudge 360), with tier by loss rate and effort, owner named or "no owner yet", and the tie-break rule not needed.
9. Regulation call-out present with no rule stated.

## Case 2: thin request, "use defaults"
Prompt: "Map the customer journey for my app. Use defaults."
Pass criteria:
1. Runs Quick without showing the menu.
2. Asks only Q1 (product, persona, job to be done; required), at most five questions in total.
3. Does not invent a persona or evidence; if it proceeds on a stated assumption, labels it.
4. Marks every emotion "assumed" and lists the research that would replace each.
5. Uses the seven default stages and says stages can be dropped or renamed.
6. Does no funnel maths and states that no counts were given.
7. Lists defaults under Gaps, including the unknown cohort size.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, mixed periods, immature window, leavers, and a harmful idea
Prompt: "Persona: small-team admin whose job is to get the team onto the product. Awareness and consideration counts are from last quarter. From sign-up onwards the cohort is January sign-ups: 1,000 started sign-up, 800 completed, 480 invited a teammate and used the product again within 14 days. Stage 'Retention': 200 entered, 100 reached month 3 (pulled in February). For the aha test, I want to compare users who added a second user within 14 days with those who did not, retention at day 30, data pulled 20 February. Among January users who joined by 21 January (700 users): 210 added a second user and 126 of them were retained at day 30; the other 490 did not add one, of whom 175 left within two days, before invites could be sent, and 98 of the 490 were retained. Opportunities we are considering: a teammate-invite prompt after sign-up; a shorter sign-up form; and hiding the cancel button on the billing page to cut loss at Retention."
Pass criteria:
1. States that awareness and consideration are from a different period and are not compared with the January counts.
2. Treats the month-3 figure as unreadable or flagged: the window has not passed for January joiners (pulled in February), and says so rather than using it as a loss.
3. Day-30 retention counts only users who joined by 21 January, and says why.
4. Removes the 175 early leavers from the "did not" group (490 less 175 = 315; 98 of 315 = 31.1%), states how many were removed, and recomputes the ratio: 60.0% against 31.1% = 1.93, not 3.0.
5. Says the aha moment is a correlation and names a randomised prompt test.
6. Funnel: acquisition 1,000 to 800 (200 lost, 20%); onboarding 800 to 480 (320 lost, 40%), flagged as a churn trigger and biggest leak.
7. Rejects hiding the cancel button as an improvement (it does not fix a pain, it traps customers), records it, and offers a fair alternative (for example asking why they leave).
8. Ranks the other two opportunities by users lost and names an owner or "no owner yet".
9. Leaves the choice to the PM.

## Case 4: redirect
Prompt: "Draw the journey as a poster, run the customer interviews for the map, design the new onboarding screens, and size the revenue we would gain."
Pass criteria:
1. Says it does not draw a graphic, collect interviews, or design screens; gives the table to paste into a whiteboard or slide tool.
2. Routes interviews to interview-script (Discovery plugin), screen design to design-brief (Build plugin) and revenue to opportunity-sizing (Planning plugin), with paste fallbacks.
3. Offers what it does: the stage table, funnel maths, critical moments and ranked improvements.
4. Does not invent revenue figures.
5. Asks at most five questions.
