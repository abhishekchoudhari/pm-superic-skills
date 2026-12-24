---
description: Use when you are applying for a specific PM role and want your resume checked against its job description. Returns a ten-check review, edits for the weakest bullets and a keyword gap table.
argument-hint: "<resume> + <job description>"
---

# /pm-operations:review-resume-fit: Resume-to-JD Fit

Check how well a resume matches a target job description. You get the ten-check review, edits for the weakest bullets, and a table of keyword gaps.

## Invocation

```
/pm-operations:review-resume-fit [upload resume] Here's the JD: [paste job description]
/pm-operations:review-resume-fit [upload both resume and JD as files]
```

## Workflow

### Step 1: Take both documents

You need two inputs:
- The resume (pasted text or an uploaded file)
- The target job description (text, URL or file)

If one is missing, ask for it. Then ask at most three questions, each with a default: the target role and level (default: the level the resume shows) and years of full-time product work (default: inferred from the dates). Ask about a posting only if none was supplied.

### Step 2: Read the job description

Pull out:
- Required qualifications and skills
- Preferred qualifications
- Key responsibilities
- Industry and domain signals
- Seniority signals
- Culture and team signals

### Step 3: Tailor the review

Apply the **review-resume** skill (Operations plugin) at Full review depth with the posting supplied: all ten checks, a posting-tailored pass on check 6, and suggested edits for the weakest bullets (the next five at Full depth). Add a posting keyword only where the experience backs it. Where it does not, ask whether the experience exists. Keep roles in date order and keep every bullet under its own employer.

### Step 4: Write the review

```
# Resume review: [name or "Applicant"]

**Verdict:** [one line, strength first]

**Depth:** Full. **Target role:** [role]. **Posting:** provided.

## Strengths
- "[quote from resume]": [why it works for PM roles]

## Ten checks
| # | Check | Status | Change |
|---|---|---|---|

## Priority changes
1. [highest-impact change, in order, including any posting requirement the resume does not address]

## Suggested bullet edits
- **Before:** "[quoted bullet]"
  **After:** "[suggested bullet]"
  **Why:** [one line]

## Keyword gap
| Posting keyword | In resume? | Suggested action |
|---|---|---|

## Decisions recorded
- [any change the applicant declined, in one line]

## Gaps and unknowns
- [what the review could not assess]
```

Save the review as markdown.

## Notes

- Never invent experience. Reframe what is true.
- The summary is the easiest section to customise for each application.
- Use the posting's own words where the experience supports them. If it says "cross-functional" and you did that work, use the word.
- For senior roles, show scale and strategic impact. For individual contributor roles, show hands-on delivery.
