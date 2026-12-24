---
description: Use when you want feedback on a PM resume before applying. Returns a review against ten checks with a status for each, the priority changes with suggested wording and missing elements.
argument-hint: "<resume as text or file>"
---

# /pm-operations:review-resume: PM Resume Review

Review a product management resume against ten checks. You get a status for each check, the changes that matter most, and suggested wording for the weakest bullets.

Depth: Quick review by default (one line per check and the three highest-impact changes). Recommend Standard when you name a target role, and Full when a posting is supplied and the role is senior or competitive. The PM picks.

## Invocation

```
/pm-operations:review-resume [paste resume text]
/pm-operations:review-resume [upload resume PDF or DOCX]
```

## Workflow

### Step 1: Take the resume

Use pasted text or an uploaded PDF or DOCX, and read all of it.

Quick asks no questions and lists the defaults under Gaps. Standard asks the target role and level, and years of full-time product work. Full also asks whether a job posting exists.

### Step 2: Run the ten checks

Apply the **review-resume** skill (Operations plugin):

1. **Professional summary**: 2 to 3 lines, specific, no stock phrases
2. **Personal pronouns**: none (I, me, my, we, he, she)
3. **Length and bullets**: 1 to 2 pages and 3 to 5 bullets per job (illustrative). For 0 to 3 years of experience (illustrative), one page is fine.
4. **XYZ+S bullets**: achievement, measure, action and specific context
5. **Email address**: professional
6. **Job fit**: tailored to the posting, when one is given
7. **Product and business skills**: shown inside bullets, not only in a skills list
8. **Section order**: contact, summary, employment, education, certifications, skills
9. **Early-career elements**: coursework, internships and projects for 0 to 3 years of product work (illustrative)
10. **Titles and language**: standard titles as they appear in employer records, consistent verbs

### Step 3: Write the review

```
# Resume review: [name or "Applicant"]

**Verdict:** [one line, strength first]

**Depth:** [Quick / Standard / Full]. **Target role:** [role, or "general PM"]. **Posting:** [provided / none].

## Strengths
- "[quote from resume]": [why it works for PM roles]

## Ten checks
| # | Check | Status | Change |
|---|---|---|---|
| 1 | Professional summary | [Strong / Needs work / Missing] | [one line] |
| 2 | Personal pronouns | [Strong / Needs work / Missing] | [one line] |
| 3 | Length and bullets | [Strong / Needs work / Missing] | [one line] |
| 4 | XYZ+S bullets | [Strong / Needs work / Missing] | [one line] |
| 5 | Email address | [Strong / Needs work / Missing / Not run] | [one line] |
| 6 | Job fit | [Strong / Needs work / Missing / Not run] | [one line] |
| 7 | Product and business skills | [Strong / Needs work / Missing] | [one line] |
| 8 | Section order | [Strong / Needs work / Missing / Not run] | [one line] |
| 9 | Early-career elements | [Strong / Needs work / Missing / Not applicable] | [one line] |
| 10 | Titles and language | [Strong / Needs work / Missing] | [one line] |

## Priority changes
1. [highest-impact change, with the quote it targets]
2. [next change]
3. [next change]

## Suggested bullet edits
- **Before:** "[quoted bullet]"
  **After:** "[suggested bullet, with [metric] where a number is missing]"
  **Why:** [one line, PM relevance]

## Keyword gap (Standard and Full, when a posting is given)
| Posting keyword | In resume? | Suggested action |
|---|---|---|

## Decisions recorded
- [edit kept or declined by the applicant, in one line]

## Gaps and unknowns
- [each default used, each missing metric, each check not run]
```

### Step 4: Offer next steps

- "Want me to **tailor this resume** to a specific job description (`/pm-operations:review-resume-fit`)?"
- "Should I **suggest XYZ+S wording** for more of the weak bullets?"
- "Want me to **review it again** after your edits and compare the ten statuses with the first pass?"
- "Should I **proofread the edited bullets** (`writing-review`, Operations plugin)?"

## Notes

- Be specific. "Add metrics" is vague. "Change 'improved onboarding' to 'cut onboarding drop-off from [x] to [y] (illustrative: use your own figures)'" is something you can act on.
- Strong PM resumes show outcomes more than outputs.
- Use a posting's keywords only where your experience backs them.
- Levels read differently: an APM shows potential, a Senior PM shows impact, and Director and above show scale.
- Keep official job titles as the employer records them. Show the real scope in the summary and bullets.
