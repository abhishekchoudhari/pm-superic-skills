---
description: Use before a PRD goes to engineering or leadership. Adaptive PRD review, with the style picked up front. Score-based diagnostic (CPO scorecard out of 100) or Sponsor challenge (a decision review before money and people are committed).
argument-hint: "<paste PRD, file path, or document link>"
---

# /pm-build:review-prd: Adaptive PRD Review

Rigorous, honest review of any PRD. Picks one of two review styles up front based on what you actually need.

## Invocation

```
/pm-build:review-prd [paste PRD content]
/pm-build:review-prd [upload a PRD markdown or doc file]
/pm-build:review-prd This is a pre-engineering PRD for our new KYC flow [paste content]
/pm-build:review-prd use the PRD we just wrote
```

## Pick a review style first

| Mode | What it does | Use when |
|---|---|---|
| **A: Score-based diagnostic** | Scores PRD out of 100 across 8 dimensions, hunts assumptions and biases, runs adversarial perspectives from Eng / QA / Compliance, finishes with growth coaching for the PM. | You want to know *how good* the PRD is and where to invest the next hour. |
| **B: Sponsor challenge** | Tests whether the problem is worth solving now, whether the bet is the right size, the alternatives, the riskiest assumptions, how it fails and rolls back, and what it displaces. Ends with a recommendation (go, go smaller, rework or stop) and the decision ask. | You want *pushback before a funding or go decision*. |

Not sure? Pick A for a diagnostic. Pick B if you want pushback. If you do not choose, the skill runs Mode A. Mode B asks its questions in one batch unless you ask for one at a time.

## Workflow

Apply the **review-prd** skill (Build plugin). The skill runs:

1. **Step 0**: asks which mode you want (A or B)
2. **Mode A** runs domain classification → assumption/bias hunt → 8-dimension scoring → adversarial perspectives → coaching output with priority fixes
3. **Mode B** runs intake → worth solving now → size of the bet → alternatives → riskiest assumptions → failure and rollback → displacement → the decision ask → decision summary

The PRD content can be passed as the argument, taken from the current conversation context, or fetched from a document link.

## Notes

- A score above 85 in Mode A should feel rare and earned. Most PRDs land between 60 and 80 (illustrative bands, replace with your own).
- Mode B recommends; the PM and the sponsor decide. Every scope change is the PM's explicit choice.
- If the PRD is very early stage, Mode A focuses on problem definition and why now, not missing ACs.
