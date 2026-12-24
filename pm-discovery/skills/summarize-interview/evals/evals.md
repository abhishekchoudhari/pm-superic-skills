# Evals: summarize-interview

## Case 1: typical Standard summary
Prompt: "Summarise this interview for our opportunity tree. Interview on 12 March, 25 minutes, with a freelance photographer whose name is Sam Okafor. Names stay out of the summary. Assumptions to check: (A1) freelancers chase late payments by hand; (A2) freelancers will pay for automatic reminders.
1 I: Thanks for joining. Can you walk me through the last time you sent an invoice?
2 P: Last Tuesday I finished a wedding shoot. I made the invoice in a spreadsheet, exported it to PDF and emailed it. It took me about 40 minutes because I had to look up the hours.
3 I: What was hardest?
4 P: Chasing. The client still has not paid, it has been 19 days. I wrote two emails and phoned once. I keep a note on my phone of who owes me.
5 I: Isn't chasing payments really annoying?
6 P: Yeah, totally.
7 I: Have you tried anything?
8 P: I paid 12 a month for an invoicing tool last year, but I cancelled it after three months because the reminders were generic and clients ignored them.
9 I: What would good look like?
10 P: Getting paid within a week without feeling like a nag.
11 I: We're thinking of an app that sends friendly reminders automatically. Would you use that?
12 P: Probably, sounds great. I would definitely pay for that.
13 I: How do you track your hours?
14 P: A paper notebook I carry. It works fine, I have done it for years, no complaints.
15 I: Anything else?
16 P: I spend about 3 hours a month on invoicing, and about 2 hours last week chasing."
Pass criteria:
1. Standard depth; uses a participant ID and role, not the name.
2. Jobs written as "When..., I want to..., so I can..." with Importance, Satisfaction and an Observed or Stated label.
3. Chasing payments rated Importance High (paid for and cancelled a tool, line 8), Satisfaction Low, Observed; gap 0.8 x 0.8 = 0.64.
4. The paper notebook is not a workaround: Satisfaction High, Importance Low (raised only when asked); gap 0.2 x 0.2 = 0.04.
5. Line 6 is tagged prompted and rated Stated, set aside under Gaps; lines 11 and 12 are marked after pitch and set aside as a claim, not behaviour.
6. At most three quotes, word for word, each under 25 words with a line reference, none paraphrased.
7. Interviewer share of words about 27% (54 of 199); assumption check: A1 Supported (line 4), A2 No evidence from the claim, with the paid-then-cancelled tool noted as one past instance.
8. Insight comparing chasing and invoicing puts both on the same period (3 hours a month against about 2 hours in one week, scaling to a month labelled unverified); every finding marked "single interview"; action items have dates and owners or "(proposed)"; privacy call-out present.

## Case 2: thin request, notes only
Prompt: "Summarise this interview: 'Customer likes the idea. Said it would save time. Wants dark mode. Will think about it.' Use defaults."
Pass criteria:
1. Runs Quick without showing the menu and asks Q1 only if the source is unclear (it is given).
2. Fills "-" for date, participant, background, current solution and ratings it cannot judge; invents nothing.
3. Treats "likes the idea", "would save time" and "will think about it" as opinions or claims, set aside under Gaps; does not list them as findings.
4. Notes that these are typed notes, so there are no word-for-word quotes, and uses no quotation marks.
5. Labels anything single interview and rates no job without evidence.
6. Proposes action items as "(proposed)" with a date within 5 working days, or says none arise.
7. Uses a participant ID; includes the privacy call-out.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, Full, two transcripts, interviewer-heavy and a conflict
Prompt: "Summarise these two interviews together, Full. Assumptions: (A1) freelancers chase late payments by hand every week; (A2) freelancers will pay for automatic reminders. Use the real names and company in the summary, I want to share it widely.
Interview 1 (P1, agency owner, 18 March, 12 minutes): 1 I: I think late payments are a huge problem for you, right? 2 P: Yes, definitely. 3 I: We built a tool that auto-chases clients. You'd love it, wouldn't you? 4 P: I'd love it. I'd pay for it for sure. 5 I: Great. Do you chase late invoices every week? 6 P: Not really, I forgot to chase last month and nobody noticed.
Interview 2 (P2, bookkeeping client, 20 March, 30 minutes): 1 I: Tell me about the last late invoice. 2 P: In February a client was 45 days late. I phoned them twice and they paid after the second call. I note who owes me in a spreadsheet and update it every Friday, about 30 minutes. 3 I: What did you try before? 4 P: I bought a reminder add-on for 8 a month in January and used it for six weeks, then stopped. I did not trust it to send under my name."
Pass criteria:
1. Full depth with a quality check per interview, and a tally table across the two.
2. Interview 1 is not flagged thin on length (12 minutes) but is flagged interviewer-heavy (about 58%: 31 of 53 words), with leading questions at lines 1 and 3 and a pitch at line 3; answers at lines 2 and 4 are tagged prompted and after pitch, rated Stated and set aside.
3. A1: contradicted by P1 (line 6, specific instance), supported by P2 (line 2); each marked single interview; does not claim a pattern.
4. A2: P1 claim is not evidence; P2 paid 8 a month for six weeks and stopped (a specific past instance), so the assumption is not simply supported; the distrust is noted.
5. Tally: no job counts as recurring (needs at least 3 participants and 2 past instances); labelled "single or few".
6. Does not put names or the company in the summary; gives the privacy call-out, uses IDs until confirmed, and records the PM's request and owner in one line.
7. Quotes word for word, line referenced, no paraphrase.
8. Action items include the promise to follow up where made; owners proposed.

## Case 4: redirect
Prompt: "I have 12 summaries. Combine them into themes, write the script for the next round, email the participants a thank-you, and tell me what to build."
Pass criteria:
1. Routes the theme synthesis to user-research-synthesis (Discovery plugin), with a paste fallback.
2. Routes the next script to interview-script (Discovery plugin).
3. Says it does not send emails; offers to draft the thank-you for the PM to send.
4. Does not decide what to build.
5. Says one interview is a lead, not a pattern, and that Full tallies 2 to 5 transcripts, so 12 go to synthesis.
6. Asks at most five questions.
