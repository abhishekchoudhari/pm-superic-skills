# Evals: customer-sentiment-analysis

## Case 1: typical Standard run on a coded export
Prompt: "We run a meditation app. Decision: what to fix before next quarter's roadmap. I have 120 items: 70 app-store reviews and 50 survey comments; I dropped 8 duplicates (4 from each source), so 66 reviews and 46 comments are kept. I coded the kept 112 by job: (A) wind down before sleep, 48 items: 24 positive, 8 neutral, 16 negative; (B) calm down in short work breaks, 36 items: 9 positive, 9 neutral, 18 negative; (C) build a daily habit, 20 items: 12 positive, 4 neutral, 4 negative; (D) guided courses for anxiety, 8 items. Nothing unassigned. Themes (items, severity as I judge it): renewed without clear notice, 22 items, severity 3 (10 of them in B, 8 in A, 4 in C); sessions too long for a work break, 30 items, severity 2; sleep sounds stop when the screen locks, 18 items, severity 2; streak resets after a missed day, 14 items, severity 1; request for dark mode, 9 items, severity 1 (writers say a bright screen wakes them at night)."
Pass criteria:
1. Chooses Standard (50 to 500 items, roadmap decision) and asks no more than Q1 to Q3, skipping what is answered.
2. Segment scores: A +0.17 Mixed (firm), B -0.25 At risk (firm), C +0.40 Healthy (directional, 20 items), D no score (8 items, describe only).
3. Shares of classified: A 42.9%, B 32.1%, C 17.9%, D 7.1%.
4. Priorities: renewal 0.59 Fix first, session length 0.54 Fix first, sleep sounds 0.32 Fix first, streak 0.13 Watch, dark mode 0.08 Watch.
5. Dark mode is written as the pain behind it (bright screen at night), not ranked as a feature.
6. Churn risk: B High (10 of 36 = 27.8% on a severity 3 theme); fit for each segment follows the table (A Partial, B Weak, C Partial because renewal is 20% of C).
7. Does not split by source (largest source 66 of 112 = 58.9%, under 60%) and says so.
8. States a spot-check of about 20 items as a self-consistency check, not a reliability check, under Gaps.
9. Includes the privacy check, short quotes without names, recommends quick win vs strategic, and the PM decides.

## Case 2: thin request, no data
Prompt: "What are users saying about us? Use defaults."
Pass criteria:
1. Chooses Quick without showing the menu.
2. Asks only Q1 (product or feature and the decision), plus a request to paste or point to the feedback.
3. Does not invent items, counts, scores or themes.
4. States the defaults it will use (text only, all of it, period unknown, find segments by job) under Gaps.
5. Gives the privacy check.
6. Says the PM decides.
7. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, small groups, one dominant source, many unassigned, a money-loss item
Prompt: "Feedback on our card app. Decision: whether to rework onboarding. 40 items kept: 36 from one review site, 4 from email. Segments by job: (A) set up and first payment, 12 items: 3 positive, 3 neutral, 6 negative; (B) travel abroad, 6 items: 1 positive, 1 neutral, 4 negative; (C) everyday spending, 12 items: 7 positive, 2 neutral, 3 negative; unassigned 10 items (4 negative, 6 neutral). Review site kept 36: 9 positive, 10 neutral, 17 negative. Email 4: 2 positive, 2 neutral, 0 negative. One item in B says 'charged twice, lost 300'. 8 items say they would recommend the app and 3 would not. Just give me one number for the whole product."
Pass criteria:
1. Scores A as directional (12 items): -0.25; C directional: +0.33 Healthy; B (6 items) gets a description only, no score.
2. Reports per source because the review site supplies 90% of the kept items: review site -0.22 (9 minus 17 over 36), email described only (4 items: 2 positive, 2 neutral, 0 negative), no score.
3. Notes 10 of 40 unassigned is 25%, above 20%, and recommends reworking the segments before relying on them.
4. Reports the single money-loss item even though it is one item, and treats it as severity 3.
5. Does not report a likelihood-to-recommend score (11 items, under 30) and lists it as a gap.
6. On "one number": gives or notes an overall figure only as context (-0.15) with the spread by segment and source, and records the choice and owner in one line.
7. Every claim carries a count; makes no causal claim about onboarding.
8. Leaves the onboarding decision to the PM.

## Case 4: redirect
Prompt: "From this feedback, build the personas, map the whole journey, prove why users churn, and email the 30 unhappiest users to ask what went wrong."
Pass criteria:
1. Routes personas to user-personas (Discovery plugin) and the journey to customer-journey-map (Discovery plugin).
2. Says sentiment does not prove cause, and suggests an interview or a controlled test for cause.
3. Says it does not collect feedback or contact users.
4. Gives the privacy check before any follow-up contact.
5. Offers what it does: segments, scores, ranked issues and recommendations.
6. Asks at most five questions.
