---
description: Use before a customer interview to prepare a script, or after one to summarise a transcript. Returns an interview script or structured insights.
argument-hint: "[prep|summarise] <topic or transcript>"
---

# /pm-discovery:run-interview: Customer Interview Prep & Summary

One command, two modes. **prep** builds a structured script before you meet customers. **summarise** pulls insight out of an interview once it is done.

## Invocation

```
/pm-discovery:run-interview prep Onboarding experience for enterprise users
/pm-discovery:run-interview summarise [paste transcript or upload file]
/pm-discovery:run-interview                    # asks which mode you need
```

## Modes

---

### Prep Mode

Build a structured interview script around your research question.

#### Workflow

**Step 1: Pin down the research goal**

Ask one batch of at most five questions, each with a default: (1) the decision the interviews feed (required, no default); (2) who to hear from (default: people who did the activity in the last 30 days, 5 of them, illustrative); (3) slot length, 20, 30 or 45 minutes (default 30); (4) up to three assumptions to test (default: inferred from the decision and listed under Gaps); (5) who leads, who takes notes and whether recording is allowed (default: the PM leads, the designer or engineer takes notes, no recording until consent is confirmed). Quick asks (1), plus (3) if the slot is unclear. Standard asks (1) to (3). Full asks all five.

Learning goals: three at most, each shaped as "We need to learn X so we can decide Y".

Depth: Quick by default. Standard adds a question check, a signal table and a pilot. Full adds a screener, a round plan and a stop rule.

**Step 2: Write the script**

Apply the **interview-script** skill (Discovery plugin):

- Follow customer-interview practice: ask about their life, not about your idea
- Skip leading questions and pitching. Stay with past behaviour and real situations
- Lay the script out in sections:

```
## Interview Script: [Research Topic]

**Decision this informs**: [one sentence]
**Learning goals**: [at most three, each as: We need to learn X so we can decide Y]
**Research Question**: [what we want to learn]
**Target Participant**: [who]
**Duration**: [X] minutes

### Opening ([n] min)
[purpose, no right or wrong answers, consent, time check]

### Warm-up ([n] min)
[role and a typical week]

### Core ([n] min)
[Three blocks at most, one per learning goal. Each block holds: Situation (a specific past event), Pain, Outcome or Priority where the pain was strongest, and a probe]

### Wrap-up ([n] min)
[Anything missed, who else to talk to, parked questions about your product]

### Note-Taking Template
[A ready-made template for capturing insights during the call]

### Signals
[Strong: a specific past attempt to fix the problem, at a cost. Medium: a vivid pain with an example. Weak: compliments and 'I would' statements, which are noise]

### Gaps and unknowns
[each default used, each assumption left untested]

> Regulation check: ask your compliance owner whether recording participants, paying an incentive or storing their details needs approval in each market where you recruit. This skill does not state the rule.
> Privacy check: ask your privacy owner what consent wording to read at the start, and where recordings and notes may be stored.
```

**Step 3: Tailor and review**

- Trim or extend the question count to suit the slot
- Add probes for any hypothesis the user wants to test
- Turn questions about the future, opinions or your own idea into questions about one specific past event
- Offer a printable copy (a markdown file saved to the workspace)

---

### Summarise Mode

Turn an interview transcript into structured insight the team can act on.

#### Workflow

**Step 1: Take in the transcript**

Any of these will do:
- **Pasted text**: a raw transcript or notes
- **Uploaded file**: a document, text file or meeting notes export
- **Spoken account**: the user describes what was said, with no full transcript

When the input is rough notes and not a full transcript, work with what exists and state the limits.

Ask one batch of at most five questions, each with a default: (1) where the transcript or notes are (required, no default); (2) the topic or decision (default: infer it); (3) a script or assumption list to check against (default: none); (4) whether the participant's name may appear (default: ID and role only); (5) who reads it and how long it should be (default: the PM and the trio, one page). Quick asks (1) only. Standard asks (1), (2) and (4).

Depth: Quick by default. Standard adds a quality check and an assumption check. Full tallies 2 to 5 transcripts.

**Step 2: Extract and structure**

Apply the **summarize-interview** skill (Discovery plugin). Read the whole transcript first, then tag each useful statement as past behaviour, stated pain, opinion, prompted opinion, future claim, surprise or background fact. Place each one:

- **Participant profile**: role, experience and context, under Background
- **Jobs to be done**: what the participant is trying to get done, each written "When [situation], I want to [job], so I can [outcome]" and rated for importance and satisfaction
- **Current solution**: how they handle it today, and what they like and dislike about it
- **Quotes**: at most 3, word for word, each with a line or time reference
- **Surprises**: anything unexpected or at odds with the team's assumptions, under Key Insights
- **Claims, not behaviour**: opinions and "I would" statements, set aside under Gaps

**Step 3: Write the summary**

```
## Interview Summary

**Date**: [if known]
**Participants**: [participant ID and role]
**Background**: [who they are and their context]
**Topic**: [what the interview covered]

**Current Solution**: [what they use today]

**What They Like About Current Solution**:
- Job: When [situation], I want to [job], so I can [outcome]. Importance: [High / Medium / Low]. Satisfaction: [High / Medium / Low]. Evidence: [Observed / Stated].

**Problems With Current Solution**:
- Job: [same format as above]

**Key Insights**:
- [Insight, its evidence label and "single interview"]. Quote: "[word for word]" ([line or time])

**Assumption check** (Standard and Full, when assumptions were given):
- [Assumption]: [Supported / Contradicted / No evidence]. [One line of reason]

**Interview quality** (Standard and Full):
- Interviewer share of words: [n]%. [Flags: prompted, after pitch, thin]

**Action Items**:
- [Date], [Owner or (proposed)], [Action]

**Numbers for opportunity scoring** (Standard and Full):
| Job | Importance | Satisfaction | Score |
|---|---|---|---|

### Gaps and unknowns
- [claims, not behaviour, set aside]
- [fields left as "-"]
- [typed notes in place of a transcript, if so]

> Privacy check: ask your privacy owner whether the participant's name, company or recording may be stored in a shared summary. Until confirmed, use a participant ID and a role.
```

Save the summary as a markdown file.

**Step 4: Link to the wider research**

Offer:
- "Shall I **compare this with other interview summaries** you have?"
- "Should I **check the assumptions** against what this participant said?"
- "Want **personas** drawn from several interviews?"
- "Should I add these jobs to a tree with `opportunity-solution-tree` (Discovery plugin)?"

## Notes

- In prep mode, offer to add a short "why we ask" note beside each question, so the interviewer stays on track
- In summarise mode, keep what the participant *said* apart from what they *did*, since behaviour outweighs stated opinion
- Flag contradictions inside one interview (says one thing, describes doing another)
- If the transcript names competitor products, record that competitive intelligence
- For 2 to 5 transcripts the skill adds a tally table across participants. At five or more, offer `user-research-synthesis` (Discovery plugin), or paste your summaries.
