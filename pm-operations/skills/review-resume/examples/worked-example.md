# Worked example (illustrative)

The companies, the people and every number in this example are invented. The bullet counts and the 70% target are illustrative. Replace them with your own figures.

Archetype: a product manager with about four years of product work, applying for a senior PM role at a mid-size B2B software company. A posting is supplied.

## 1. The prompt

> Review my resume for this senior PM role. The posting is attached.

## 2. Depth offered and chosen

The role is senior and a posting is supplied. Under the picking rule in section 4, Full review needs the applicant to ask for a posting-tailored pass on check 6 across the whole resume. The applicant has not asked for that, so the agent recommends **Standard review** (about 15 minutes, illustrative). It offers the depth menu:

- Quick review: one line per check and the three highest-impact changes.
- Standard review: all ten checks, direct quotes and suggested edits.
- Full review: Standard, plus a posting-tailored pass on check 6 and suggested edits for the next five weakest bullets.

The applicant picks **Standard review**. Full review is not chosen, so the extra edits for the next five bullets are not produced.

## 3. The questions

| # | Question | Answer |
|---|---|---|
| 1 | Which role and level are you targeting? | Senior Product Manager, B2B platform |
| 2 | Do you have a job posting to tailor to? | Yes, attached (not asked at this depth; the posting was supplied in the prompt) |
| 3 | How many years of full-time product work? | (asked at Standard depth) About four years, starting June 2022 (the first role on the resume), confirmed by the applicant |

Standard review asks Q1 and Q3. Q2 was answered by the prompt, so it was not asked.

## 4. The resume excerpt (invented)

The excerpt below is the input. It has two roles. The current role has six bullets. The previous role has four.

```
Current role: Product Manager, a freight software company, March 2024 to present
- I led the redesign of the onboarding flow for new admin users
- Increased trial-to-paid conversion from 9% to 13% (illustrative) by simplifying setup
- Managed the roadmap for three product lines and worked with engineering and design
- Conducted 25 user interviews and analysed the results with the research lead
- Worked on the reporting module and shipped it in Q3
- Responsible for the pricing page and its copy

Previous role: Associate Product Manager, a billing software company, June 2022 to February 2024
- Cut support contacts about invoices by 22% (illustrative) by adding an invoice status page
- Ran weekly sprint reviews for a team of 8 engineers
- Owned the mobile release checklist
- Built a dashboard for weekly active users
```

Summary line at the top: "Product leader with extensive experience in B2B software, passionate about user-centred design."

## 5. Ten checks, method applied

| # | Check | Evidence from the excerpt | Status |
|---|---|---|---|
| 1 | Professional summary | "passionate about user-centred design" is generic. No scale or outcome | Needs work |
| 2 | Personal pronouns | "I led the redesign" uses "I". Count: 1 bullet with a first-person pronoun | Needs work |
| 3 | Length and bullets | Current role has 6 bullets, which meets the "6 or more" flag. Previous role has 4 | Needs work |
| 4 | XYZ+S bullets | Achievement bullets: 10 in total (6 + 4). Bullets with a measured result and an action: 2 (the 9% to 13% bullet and the 22% bullet). The 25 interviews bullet counts an activity, not a result. 2 of 10 is 20%. Target is about 70% (illustrative), which is 7 bullets. Gap: 5 bullets | Needs work |
| 5 | Email address | Not in the excerpt. Not run | Not run |
| 6 | Job fit | Posting keywords: roadmap, B2B, experimentation (illustrative). "roadmap" appears in the current role. "experimentation" does not appear | Needs work |
| 7 | Product and business skills | Research and conversion bullets show skills. No "Skills" section in the excerpt | Strong |
| 8 | Section order | Summary, then roles. Contact details not in the excerpt | Not run |
| 9 | Early-career elements | About four years of product work. Not applicable | Not applicable |
| 10 | Titles and language | "Product Manager" and "Associate Product Manager" are standard. Verbs mix "Led", "Managed", "Worked on", "Responsible for" | Needs work |

Check 3 arithmetic: 6 bullets in the current role, so the flag applies there. The previous role has 4 bullets, inside the 3 to 5 range.

Check 4 arithmetic: 2 of 10 bullets follow the formula, which is 20%. The target is about 70% (7 of 10). The gap is 5 bullets. The 8 bullets with no measured result are 5 in the current role (6 less 1) and 3 in the previous role (4 less 1).

## 6. Suggested bullet edits

- **Before:** "I led the redesign of the onboarding flow for new admin users"
  **After:** "Led the onboarding redesign for new admin users, cutting setup time from [minutes] to [minutes] (placeholder: the applicant supplies the figures)"
  **Why:** Removes the pronoun and adds the measure a senior reader scans for.

- **Before:** "Responsible for the pricing page and its copy"
  **After:** "Owned the pricing page, raising [metric] by [figure] after [change] (placeholders)"
  **Why:** "Responsible for" describes a duty. The bullet needs an outcome. If no measure exists, drop the bullet (check 3).

- **Before:** "Worked on the reporting module and shipped it in Q3"
  **After:** "Shipped the reporting module in Q3, used by [number] customers (placeholder)"
  **Why:** Gives the release a reach figure, which is the missing measure.

- **Summary before:** "Product leader with extensive experience in B2B software, passionate about user-centred design."
  **Summary after:** "Product Manager with four years in B2B software. Increased trial-to-paid conversion from 9% to 13% (illustrative) by simplifying setup."
  **Why:** Replaces a generic claim with the strongest number the applicant has, using the resume's own wording.

## 7. Output

```markdown
# Resume review: Applicant

**Verdict:** Strong product and research bullets; the metrics and the posting keywords need work.

**Depth:** Standard. **Target role:** Senior Product Manager, B2B platform. **Posting:** provided.

## Strengths
- "Conducted 25 user interviews and analysed the results with the research lead": shows research as a skill in a bullet, which the posting values.

## Ten checks
| # | Check | Status | Change |
|---|---|---|---|
| 1 | Professional summary | Needs work | Replace "passionate about user-centred design" with the 9% to 13% result |
| 2 | Personal pronouns | Needs work | Remove "I" from the onboarding bullet |
| 3 | Length and bullets | Needs work | Current role has 6 bullets; drop the pricing bullet if no measure exists, to reach 5 |
| 4 | XYZ+S bullets | Needs work | 2 of 10 bullets follow the formula; target 7 of 10; gap 5 |
| 5 | Email address | Not run | No contact details in the excerpt |
| 6 | Job fit | Needs work | Add experimentation evidence if the applicant has it |
| 7 | Product and business skills | Strong | Research and conversion bullets already show it |
| 8 | Section order | Not run | Contact details not in the excerpt |
| 9 | Early-career elements | Not applicable | About four years of product work |
| 10 | Titles and language | Needs work | Use one verb pattern: Led, Shipped, Owned |

## Priority changes
1. Add the conversion result to the summary (the 9% to 13% figure, illustrative).
2. Add a measured result to at least 5 of the 8 bullets that have none (the target needs 7 of 10): start with the onboarding, pricing and reporting bullets.
3. Test the posting keyword "experimentation" against the applicant's experience. Add a bullet only if it is true.

## Suggested bullet edits
- **Before:** "I led the redesign of the onboarding flow for new admin users"
  **After:** "Led the onboarding redesign for new admin users, cutting setup time from [minutes] to [minutes] (placeholder: the applicant supplies the figures)"
  **Why:** Removes the pronoun and adds the measure a senior reader scans for.
- **Before:** "Responsible for the pricing page and its copy"
  **After:** "Owned the pricing page, raising [metric] by [figure] after [change] (placeholders)"
  **Why:** "Responsible for" describes a duty. The bullet needs an outcome. If no measure exists, drop the bullet (check 3).
- **Before:** "Worked on the reporting module and shipped it in Q3"
  **After:** "Shipped the reporting module in Q3, used by [number] customers (placeholder)"
  **Why:** Gives the release a reach figure, which is the missing measure.
- **Summary before:** "Product leader with extensive experience in B2B software, passionate about user-centred design."
  **Summary after:** "Product Manager with four years in B2B software. Increased trial-to-paid conversion from 9% to 13% (illustrative) by simplifying setup."
  **Why:** Replaces a generic claim with the strongest number the applicant has, using the resume's own wording.

## Keyword gap

| Posting keyword | In resume? | Suggested action |
|---|---|---|
| Roadmap | Yes, in the current role ("Managed the roadmap for three product lines") | Keep. Add a result to that bullet |
| B2B | Yes, in the summary | Keep |
| Experimentation | No | Ask whether the experience exists. If it does, add a bullet in the role where it happened. If not, leave it out |

## Decisions recorded
- The applicant kept the summary edit and chose to keep the pricing bullet until a measure is found. Recorded as the applicant's choice.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Bullets per job | Flag 6 or more | Placeholder ⚠ |
| Achievement bullets | About 70% | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns
- Q3 answer is about four years from June 2022, confirmed by the applicant.
- The 70% target is illustrative. The applicant may choose another target.
- Metrics for the onboarding, pricing and reporting bullets are placeholders. The applicant supplies them.
- The 9% to 13% conversion figure and the 22% figure are illustrative in this example.
- Contact details and section order were not in the excerpt. Checks 5 and 8 were not run.
- Posting keyword "experimentation" is not in the resume. Whether the experience exists is unknown.
```

## 8. Self check, applied

1. Every quote in the output matches the excerpt. Yes.
2. Every number in the suggested bullets is either from the excerpt or a placeholder. The 9% to 13% figure comes from the excerpt and is marked illustrative. Yes.
3. No achievement was invented. The "[number] customers" and the other placeholders are left blank. Yes.
4. The priority list has three items, which fits Standard. Yes.
5. Each status rests on a quote or a missing item. Checks 5 and 8 are marked not run. Yes.
6. The tone is casual and encouraging, and the verdict opens with the strength. Yes.

## 9. Try it yourself

Paste any of these prompts to run the skill.

1. **Quick review:** "Give me a quick read on my resume. I am not applying anywhere yet."
2. **Standard review with a posting:** "Review my resume against this posting for a Principal PM role. Here is the posting and my resume."
3. **Full review for a senior role:** "Run a full review of my resume for a Director of Product role, with a posting-tailored pass on check 6. Here is the posting and my resume."
