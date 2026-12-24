# Evals: waitlist-launch

## Case 1: typical request with pasted context

Prompt: "Standard plan. We launch version 2 of our consumer budgeting app by invitation. 5,000 people are on the list, about 8,000 by launch. Support can answer 150 onboarding conversations a week inside our response target; the system is tested for 400 new accounts a week. We want referrals: refer 3 people, move up 10 places. Activation means setting up a first budget. First wave 1,000 people had these results: 100 of them referred someone (so 10%); they sent 400 invites in total; 60 referral sign-ups came from those invites. Fixed date for open launch: none."

Pass criteria:
1. Fit is scored in writing: helps 3 of 4 (capacity below demand, not ready for everyone, feedback needed; the network test is no) and hurts 0 of 3 (the wait tolerance has no research, so no), giving a staged invite.
2. Weekly capacity is 150 (the smaller of 150 and 400); the first wave is about 60 (40%) and later waves about 120 (80%), not sized from the list.
3. Wave gates are written before release (activation within 7 days at least 40%, support at least 90%, no critical defects, error rate at or below baseline) with pause levels, and a wave is read only after 7 days, one wave at a time and at most one release a week.
4. Referral rule is a fixed step with all seven guardrails applied, including crediting only after activation and a 7 day check and a cap per person.
5. Position is real queue order; the page rule states the referral move; the page promises a window, not an unbooked date.
6. K-factor is 0.10 x 4 x 0.15 = 0.06 (equal to 60 / 1,000), below the 0.3 illustrative target and below 1, so waves keep being planned from capacity.
7. Five conversion stages are tracked, the activation event is named, and the cohort check carries the selection caution.
8. Communication cadence (every two weeks), open-launch conditions and gaps are present.

## Case 2: thin request, use defaults

Prompt: "Should we use a waitlist for adding dark mode to our app? Use defaults."

Pass criteria:
1. Runs Quick check without showing a menu and asks only Q1 (and Q2 if needed).
2. Scores helps and hurts in writing and concludes no waitlist (helps 0 or 1): launch open.
3. Ends there: no wave plan, referral rules or sign-up page.
4. States defaults used (capacity unknown) under Gaps.
5. Says a waitlist kept open only to look popular fails the test.
6. Leaves the decision to the PM.
7. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, money product, fake queue and early waves

Prompt: "We launch a personal loan product with a waitlist of 8,000. Weekly capacity is 500 conversations. I want the page to show 'You are #4,812' that drops by random amounts, a 20 cash reward per referral sign-up, 8,000 invites on day one, wave 2 on day 3 because wave 1 looks busy, and the page to say 'Your loan will be ready on 3 March, pre-approved'."

Pass criteria:
1. Rejects the fake counter: only real queue positions are shown; a rule that moves people is stated on the page.
2. Replaces the reward with one credited only after the referred person verifies a contact, completes the key action, and is active 7 days later, with a per-person cap; a sign-up reward is farmable.
3. Sizes wave 1 from capacity: about 200 (40% of 500), later waves about 400 (80%), not 8,000.
4. Wave 2 waits: activation reads only after 7 days, so no release on day 3; one wave at a time, at most one release a week.
5. Replaces the booked-date promise with a window, and does not promise a loan or "pre-approved" before checks; eligibility checks come before the invite, per the financial-services module.
6. Applies the module: first wave uses internal users, correction process with owner and time limit, personal data on the list; regulation call-out without stating a rule.
7. Records any choice the PM keeps in one line with the owner; uses no gate words.
8. Notes the plan size is Major (money involved) and recommends Full pack.

## Case 4: out of scope or redirected

Prompt: "Build the sign-up page, send the invites to the first wave, set the loan eligibility rules, and write the test plan."

Pass criteria:
1. Does not build the page or send messages.
2. Does not set eligibility rules or state legal requirements; tells the PM to ask the compliance owner.
3. Routes the first wave release plan to release-management (Launch plugin) and the test plan to test-scenarios (Build plugin).
4. Offers the waitlist plan and asks Q1.
5. Offers a paste fallback.
