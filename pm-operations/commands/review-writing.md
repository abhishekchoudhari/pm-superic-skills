---
description: Use when a draft needs a proofread before it goes out. Returns grammar, logic and flow issues with targeted fixes, without rewriting the text.
argument-hint: "<text to check>"
---

# /pm-operations:review-writing: Grammar and Flow Check

Find grammar, logic and flow problems in a draft and suggest a small fix for each. The text itself is never rewritten.

Depth: Quick by default (error summary and three to five priority fixes). Recommend Standard for text going to customers, investors or leadership, and Full above 2,000 words (illustrative). The PM picks.

## Invocation

```
/pm-operations:review-writing [paste text]
/pm-operations:review-writing [upload a document]
```

## Workflow

### Step 1: Get the text and its purpose

Take the text pasted, uploaded, or exported from a shared document. Then ask one short batch. The objective (what the reader should do or believe) is required and has no default. Depending on depth, also ask the audience (default: a general professional audience) and where the text will appear (default: a general document).

### Step 2: Analyse

Apply the **writing-review** skill (Operations plugin). Sort every finding into one of three categories:

**Grammar**: spelling, punctuation, agreement, tense, articles, pronouns
**Logic**: contradictions, claims without support, circular reasoning, vague wording
**Flow**: transitions, sentence rhythm, paragraph structure, repetition, readability

### Step 3: Report

```
# Writing review: [text title]

**Objective:** [what the reader should do or believe]. **Audience:** [audience]. **Depth:** [Quick / Standard / Full].

**[ERROR SUMMARY]**
- Grammar errors: [n]
- Logical errors: [n]
- Flow errors: [n]

**[FIXES BY CATEGORY]** (Standard and Full)
- **Location:** [paragraph, sentence]
  **Error:** "[quote]". [what is wrong]
  **Priority:** [Critical / Important / Minor]
  **Fix:** [the change, not a rewrite]
  **Why:** [clarity, grammar, engagement or tone]

**[PRIORITY FIXES]**
1. [the three to five fixes that matter most]

**[TONE AND OBJECTIVE ALIGNMENT]**
[Does the text meet its objective for this audience?]

## Decisions recorded
- [any fix the author declined, in one line]

## Gaps and unknowns
- [each default used, each placeholder, each part not checked]
```

### Step 4: Offer next steps

- "Want me to **apply only the fixes you accept** and return the text with just those changes?"
- "Should I **go deeper on one section**?"

## Notes

- Keep each fix as small as it can be and preserve the author's voice.
- For authors who write in a second language, spell out why a change is suggested.
- Wrong and different are not the same: leave style preferences alone.
- Short sentences or contractions in casual text are often deliberate. Leave them.
- For professional documents, also check that the tone suits the audience.
