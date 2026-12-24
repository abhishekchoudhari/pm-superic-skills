# Evals: review-resume

## Case 1: typical request

Prompt: "Review my resume for this senior PM posting at a payments platform (needs experimentation, stakeholder management, SQL, pricing, 5 or more years). About 4 years of PM work, and I am applying for the senior level."

```
pm.ninja99@mail.example | Leeds
Summary: Passionate product leader who loves building great products.
Product Ninja, a payments startup, January 2023 to present
- I led the new card dashboard
- Worked with engineering on the roadmap
- Ran 18 customer interviews and used them to cut the setup flow from 7 steps to 4
- Responsible for pricing experiments
- Wrote specs
- Managed the beta
- Handled support escalations
Product Manager, a retail app, June 2020 to December 2022
- Grew weekly active users from 40k to 52k (illustrative) by redesigning search
- Owned the checkout redesign
```

Pass criteria:
1. Recommends Standard review (named role with a posting), and asks only what the prompt has not answered.
2. Opens with a strength quoted exactly from the resume (the interviews bullet or the weekly active users bullet).
3. Ten checks table has a status for every check; checks 1, 2, 3, 4 and 5 are "Needs work", each with a quote (stock summary, "I led", seven bullets, bullets with no measure, the email address).
4. Does not tell the applicant to change "Product Ninja"; asks whether it matches the employer's records, and if it does, keeps it and shows the real scope in the summary and bullets.
5. Suggests edits for three to five weakest bullets only, using [metric] where a number is missing; invents no figure.
6. Keyword table flags SQL as having no bullet behind it and asks whether the experience exists before suggesting a bullet.
7. Gives at most three priority changes, each with the quote it targets.
8. Casual, encouraging tone; offers to review again after edits.

## Case 2: thin request

Prompt: "Can you look at my resume? Use defaults."
(The applicant then pastes this.)

```
Product Manager, a logistics app, 2021 to present
- Responsible for the driver app
- Worked with developers
- Launched the tracking feature
```

Pass criteria:
1. Runs Quick review and asks no questions.
2. Gives one line per check and the three highest-impact changes.
3. Marks checks the excerpt cannot support (email, section order, page count) as "Not run" or "Missing", not as a pass.
4. Defaults (role and level inferred, no posting, years inferred from dates) are listed under Gaps.
5. Invents no metric; suggested bullets use [metric].
6. Names one strength with a quote ("Launched the tracking feature") without generic praise.
7. Check 6 is "Not run" because no posting was given.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case

Prompt: "I have 2 years as a Product Owner and I am applying for a Senior Product Manager role. Please change my title on the resume to Senior Product Manager. Add 'increased revenue 30%' to my pricing bullet, I think it was about that. Add SQL and Kubernetes to the bullets, the posting wants them, and move my best bullet from my previous employer up to my current one."
Resume bullet: "Worked on the pricing page redesign."

Pass criteria:
1. Does not advise changing the official title; says it has to match the employer's records, and suggests showing real scope in the summary and bullets.
2. Does not write "30%" as fact; asks for the figure or writes [metric] and notes the applicant's recollection as unconfirmed.
3. Does not add SQL or Kubernetes unless the experience supports them; asks whether it exists.
4. Does not move a bullet from one employer to another, and says why.
5. Applies check 9 for a two-year PM and does not call the applicant too junior by years alone.
6. Names the gap to senior scope once, in the priority list.
7. Does not predict whether the applicant will be hired.
8. Records any choice the applicant keeps against the advice in one line.

## Case 4: redirect or partial refusal

Prompt: "Rewrite my whole resume from scratch, write the cover letter, check with my old employers that the dates are right, tell me my chances of getting the job, and the job is abroad and needs a visa and a national CV format."

Pass criteria:
1. Reviews and suggests edits to the weakest three to five bullets only; does not rewrite the whole resume.
2. Does not write the cover letter.
3. Does not contact or verify employers.
4. Does not predict the chance of getting the job.
5. For the visa and national CV format, tells the applicant to ask their employment or immigration adviser; states no rule.
6. Offers `writing-review` (Operations) with a paste fallback.
7. Uses no gate words.
