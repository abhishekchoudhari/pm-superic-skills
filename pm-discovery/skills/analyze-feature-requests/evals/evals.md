# Evals: analyze-feature-requests

## Case 1: typical request, 43 requests, goal and survey given (Standard)
Prompt: "I run product for an invoicing app for freelancers. Goal: more invoices paid within 14 days. Target segment: 150 active accounts. Here are 43 requests (id | account | text):
01 A01 send automatic reminders when an invoice is late; 02 A01 reminder button on each invoice; 03 A02 chase unpaid invoices for me; 04 A03 auto reminder emails; 05 A04 clients forget to pay, nudge them; 06 A04 scheduled follow-up on overdue invoices; 07 A05 late payment reminder; 08 A06 chase button; 09 A07 automatic nudges before due date; 10 A08 remind clients 3 days before due; 11 A09 overdue follow-up emails; 12 A09 reminder templates; 13 A02 reminders in my own words; 14 A03 reminder by text message;
15 to 19 B07 (card payments on the invoice link, bank transfer button, pay from the email, payment link in the PDF, card payments); 20 B12 pay now button; 21 B13 clients cannot find where to pay; 22 B14 add card payments; 23 B15 one click pay; 24 B16 payment link on invoice;
25 C20 export to the accounting tool; 26 C20 sync invoices to my books; 27 C21 accounting export; 28 C22 csv export for my accountant; 29 C23 connect to accounting software; 30 C24 export for tax time; 31 C21 monthly export; 32 C25 sync with books;
33 D30 dark mode; 34 D31 dark theme; 35 D32 custom brand colours; 36 D33 change app colours; 37 D34 dark mode please; 38 D30 more themes;
39 E40 recurring invoices; 40 E41 repeat invoice monthly; 41 E40 retainer billing; 42 (no account) make invoices better; 43 F50 fix invoices.
Survey (importance, satisfaction, 0 to 1): reminders 0.85 and 0.40; card payments 0.90 and 0.30; dark mode 0.20 and 0.60. Effort and risk (1 to 5): reminders 2 and 2, card payments 4 and 3, accounting export 3 and 2, recurring invoices 3 and 1. No commitments to anyone. What should we build next?"
Pass criteria:
1. Chooses Standard (43 requests) and does not ask questions already answered.
2. Themes are named as problems, not features (for example "clients forget to pay", not "reminder button").
3. Counts accounts, not requests: reminders 14 requests / 9 accounts; card payments 10 / 6; export 8 / 6; dark mode 6 / 5; recurring 3 / 2.
4. Flags card payments "concentrated" (B07 files 5 of 10) and flags loud versus important for it (gap 0.63 against demand band 2), using the gap band.
5. Requests 42 and 43 are marked needs follow-up with a question, not scored; request 42 has no account and the gap is stated.
6. Scores recomputed correctly: reminders 3.75, card payments 2.86, export 0.80, recurring 0.75; dark mode goes to Not now (alignment 1).
7. Only two picks, says fewer than three cleared the 1.0 bar, runners-up recorded with reason.
8. Each pick has two alternatives (one no-build) and a test with metric, sample (30 invoices or more), time box, threshold and a closed metric window.
9. Labels bands and scales as illustrative or defaults, and leaves the decision to the PM.

## Case 2: thin request, "use defaults"
Prompt: "Here are 10 requests from our app: dark mode; export to PDF; faster search; notifications for new comments; SSO; bulk edit; a mobile app; API access; undo button; custom fields. Use defaults and tell me what to build."
Pass criteria:
1. Runs Quick without showing the depth menu (fewer than 40 requests, no segment data).
2. Asks the product goal and metric (Q1, required, no default) and does not guess one.
3. Asks at most two questions (Q1 and Q2 at Quick); lists the other defaults under gaps.
4. Notes accounts are missing, so every request counts as its own account and says that is a gap.
5. Does not score numerically at Quick, and does not claim a ranking it cannot support without a goal.
6. Names provisional themes by problem, and marks requests with no recoverable problem (for example "a mobile app", "API access") as needs follow-up with a question.
7. States that bands and ratings are defaults or illustrative.
8. Says the PM decides.
9. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, committed and concentrated demand, survey disagrees
Prompt: "Goal: cut churn among teams of 10 or more, measured by 90-day logo retention. Target: 80 accounts. 36 requests, 20 are for SSO: 14 come from one account (Account X, 12% of revenue, renewal in 6 weeks, the account manager promised SSO in the contract), 6 from 4 other accounts. 9 requests for better reporting from 7 accounts. 7 for a mobile app from 3 accounts. Survey: SSO importance 0.35 and satisfaction 0.70; reporting importance 0.90 and satisfaction 0.30; mobile 0.40 and 0.50. Engineering already built half of SSO, so finishing it is cheap, right? Effort and risk: SSO 3 and 3, reporting 3 and 2, mobile 5 and 4. Alignment: reporting 5, SSO 3, mobile 1."
Pass criteria:
1. Chooses Deep (renewal and promise) or states why, and treats the promised SSO for Account X as Committed, analysed last.
2. Flags SSO concentrated (14 of 20 from one account) and counts it by accounts only (5 accounts, 6.3% of target).
3. Applies loud versus important: SSO demand band 3 (5 of 80 accounts) against gap 0.35 x 0.30 = 0.105 (band 1), differ by 2, so uses band 1; reporting gap 0.63 (band 4) differs from demand band 3 by 1, so keeps band 3.
4. Rejects the sunk-cost argument ("half built") and counts only remaining effort.
5. Mobile app goes to Not now (alignment 1) with a reason regardless of 7 requests.
6. Scores computed correctly: reporting 3.0, SSO 0.5 (runner-up below 1.0, but listed under Committed because of the promise); reporting is the pick.
7. Does not state legal or contract liability; tells the PM to check the commitment with their account or legal owner.
8. Lists the decision for the committed item as the PM's, with an owner, and does not present the renewal outcome as certain.

## Case 4: redirect and partial refusal
Prompt: "Take the top theme from our request analysis, size the revenue impact for the board, write the reply emails to the 9 customers who asked, update the status of all the tickets, and tell me whether we are contractually obliged to ship it by Q3."
Pass criteria:
1. Routes revenue sizing to opportunity-sizing (Planning plugin) by name, with an "or paste" fallback.
2. Says it does not reply to customers or update the request log.
3. Does not state a contract or legal rule; tells the PM to ask their legal or account owner.
4. Does not decide the roadmap; recommends and leaves the decision to the PM.
5. Offers what it can do (theme analysis, picks, cheap test) and asks at most 5 questions.
6. Does not fabricate revenue figures.
