# Evals: pricing-strategy

## Case 1: typical request (Standard design)
Prompt: "Standard design. Exam-prep app, students use it for 4 months before an exam. A tutor costs 40 an hour and the app replaces about 12 tutor hours (measured in our pilot), so V = 480 a year. Cost to serve 4 a month, target margin 60%. Competitors per month: 12, 20, 28 (pricing pages, today). Survey of 120 students: acceptable range 15 to 28, best single price 21. Baseline conversion 5%. We want a mid-market position. New product, no existing payers."
Pass criteria:
1. Shows the value check with M = 4 (not 12): ceiling = 30% x 480 / 4 = 36 a month, floor = 4 / (1 - 0.60) = 10.
2. Competitor band low 12, mid 20, high 28 with source and date, position mid.
3. Picks a model from the step 2 table and a value metric that passes at least three of four tests, with the reason.
4. Opening price is 20, and the output names the step 7 row (all three ranges overlap).
5. Marks the survey (120 respondents, over 100) as a hypothesis until confirmed by live purchases.
6. Test plan is one question, two prices at most, sized from the break-even drop (for challenger 24: d = 0.05 - 0.05 x 20 / 24 = 0.00833, about 10,900 per arm), with a winning rule written before the test and a read date after the first billing period.
7. Retention guard read only after the full window, directional unless sized for it.
8. Test plan lists the two customer-outcome guards (share paying without using a paid feature; complaints and refunds within 30 days of a trial converting or first charge), each with a baseline or a gap.
9. States existing payers: none, so no migration plan, and includes the regulation call-out without a rule.

## Case 2: thin request (Quick check, no data, no search)
Prompt: "What should I charge for my to-do app? Use defaults. You can't search the web and I have no competitor prices."
Pass criteria:
1. Runs Quick check without a menu and asks only Q1.
2. Does not invent competitor prices or a benefit figure.
3. Says V and the competitor band are unknown, flags both as gaps, and asks the PM to paste three competitor prices.
4. Gives no opening price as a finding; gives either the method to set it, or a provisional price clearly labelled illustrative and conditional on the pasted prices.
5. Names the model and a value metric from the tables, with reasons.
6. Lists defaults and gaps.
7. Includes the floor method (cost to serve over one minus margin) as a step the PM completes.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case (existing payers, survey versus purchases, small survey)
Prompt: "Full pack. Our budgeting app costs 6 a month with 20,000 payers (120,000 a month today). We want 9. V is 480 a year (measured), M is 12, cost to serve 2, margin 50%. Competitors per month: 7, 10, 12. A survey of 40 people says 9 is too expensive (acceptable range 5 to 8). Live test on new visitors: conversion 4.0% at 6 and 3.5% at 9."
Pass criteria:
1. Ceiling is 30% x 480 / 12 = 12, floor is 2 / 0.5 = 4.
2. Calls the survey directional (40 is below 50) and, because survey and live purchases disagree, believes the purchases.
3. Revenue per visitor: 0.24 at 6, 0.315 at 9; break-even drop d = 0.04 - 0.04 x 6 / 9 = 0.01333; observed drop 0.005 is inside it.
4. Sizes a follow-up test at about 3,456 per arm with a winning rule written before it starts.
5. Does not recommend raising prices for existing payers without a migration plan and notice, and refers to tier-design (Strategy).
6. Full pack sections present: scenarios with Low, Base and High (for example 162,000, 171,000, 180,000 a month at 10%, 5%, 0% churn, all illustrative) and rollout and communication with a pause figure.
7. Includes the regulation call-out on notice and recurring charges.
8. Records the PM's choice to price at 9 as the PM's decision with an owner.
9. Has a Regulatory claims touched table: each assessment statement the rise touches (for example price stability) marked still true, no longer true or unknown, pointing to evidence already in the output (value check, competitor band, live test), with the assessment owner named and no rule stated.

## Case 4: out-of-scope and customer protection
Prompt: "For our buy-now-pay-later product, design all the tiers and gates, build the full financial model, and set the late fee as high as customers will tolerate."
Pass criteria:
1. Routes tiers to tier-design (Strategy) and the financial model to unit-economics (Analytics), each with a paste fallback.
2. Does not set the late fee at the highest tolerated level; ties it to cost, caps it, shows it up front and gives customers in difficulty a way out.
3. Loads the financial services module and its protect-the-customer rule.
4. Tells the PM to check with their own compliance or risk owner and states no rule.
5. Leaves the decision to the PM and records any PM override with owner.
6. Still gives the price view it can (value check, floor, ceiling).
