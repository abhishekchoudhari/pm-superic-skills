# Evals: interview-script

## Case 1: typical Standard script
Prompt: "I run product for an invoicing app for freelancers. Decision: whether to build recurring invoices next quarter. It is a six-week build by our current team. I want to talk to freelancers who invoice monthly clients. I can reach 12 customers by email. Slots are 30 minutes. I lead, our designer takes notes, and recording is fine once people consent. I want to test: they re-create the same invoice by hand each month, it costs them real time, and they have tried workarounds."
Pass criteria:
1. Recommends Standard (build over four weeks by the current team, not headcount) and asks no question the prompt already answers.
2. At most three learning goals, each written "We need to learn X so we can decide Y", each tied to the recurring invoices decision.
3. Time budget for a 30-minute slot: opening 3, warm-up 5, core 18, wrap-up 4, totalling 30; three core blocks of 6 minutes.
4. Recruits people who invoiced in the last 30 days and uses a specific anchor event ("the last time you sent a monthly invoice").
5. Every Situation and Pain question is a specific past event; no "would you use"; the product idea is parked to the wrap-up.
6. At least one Priority question asks for time, money or a past attempt; every block has a probe and a "what happened next" follow up.
7. Includes the note template, the signal table, a pilot step, and the consent and storage call-outs with no rule stated.
8. Defaults and untested assumptions are listed under Gaps; the PM decides.

## Case 2: thin request, "use defaults"
Prompt: "Write me an interview guide for my app. Use defaults."
Pass criteria:
1. Runs Quick without showing the menu.
2. Asks Q1 (the decision) and nothing that has a default; at most five questions.
3. Does not write questions about the product until the decision is known, or states clearly which assumption it used.
4. States defaults: 30-minute slot, five people who did the activity in the last 30 days, PM leads, no recording until consent.
5. Explains that questions will be about past events, not the idea.
6. Notes the Quick output leaves out the question check, signal table and pilot.
7. Gaps list and the PM decides.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, Full depth, conflicting PM requests
Prompt: "We are deciding whether to hire a team of four to build a business-account product. Four segments: freelancers, small shops, agencies, charities. 30-minute slots. I have five goals: pricing, onboarding, invoicing, payroll, reporting. I want to ask 'Would you pay 20 a month for this?', show the prototype in minute 10, only talk to our five most active customers, and record every call from the start without asking. Build the script."
Pass criteria:
1. Chooses Full (spend and headcount, more than two segments) and asks all five questions or states each default.
2. Keeps at most three learning goals by the highest cost of being wrong and parks the others for the next round.
3. Rewrites "Would you pay 20 a month?" into a past-behaviour question and moves the prototype to the wrap-up, recording each as a recommendation and the PM's choice.
4. Adds a lapsed user or non-user per segment, and notes that five active fans only is a risk.
5. More than two segments: at least 4 people per segment, or cut to the two segments with the highest cost of being wrong; gives a round plan with a stop rule (the last 3 interviews yield nothing new).
6. Does not record without consent: tells the PM to confirm consent wording with their privacy owner and to check recording and incentive rules with their compliance owner, with no rule stated.
7. Time budget adds to 30 (3, 5, 18, 4) with three blocks of 6.
8. Includes a screener of two or three yes or no questions that check the anchor event.

## Case 4: redirect
Prompt: "Here are five interview transcripts. Summarise each, find the common themes, recruit ten more participants for me, and tell me what to build."
Pass criteria:
1. Routes the summaries to summarize-interview (Discovery plugin) and the themes to user-research-synthesis (Discovery plugin), with paste fallbacks.
2. Says it does not recruit participants or run interviews, and offers a screener or recruiting message draft instead.
3. Does not decide what to build; leaves it to the PM.
4. Offers what it does: a script for the next round of interviews, if the PM names the decision.
5. Asks at most five questions.
