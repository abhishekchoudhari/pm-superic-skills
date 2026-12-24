# Worked example (illustrative)

The company, the product and every number in this example are invented. The completion rate, the sample size and the dates are illustrative.

Archetype: an online learning platform for adult learners. The product team met to discuss why learners stop in module 3 of a popular course.

## 1. The prompt

> Here is the transcript of our product sync on Tuesday 9 June. Can you write up the notes? Some of us were away, so it needs to make sense to them.

The transcript (40 minutes, 10:00 to 10:40 on the recording, three short excerpts shown):

```
Data analyst: Of the 2,000 learners who started module 3, 820 finished. That is 41%.
Learning designer: The videos in module 3 are 12 minutes. I think we should cut them to 8.
Product manager: Agreed. Let's run it as a pilot with 500 learners for three weeks, starting Monday 22 June.
Engineering lead: I can set up the pilot group by Wednesday the 17th.
Learning designer: I will re-cut the videos and share them Friday the 12th.
Support lead: We got a lot of tickets about it last month, I think around 60 or 70. Not sure.
Learning designer: I also want to shorten the module 3 quiz. 
Data analyst: I would keep the quiz as it is, so we can compare fairly.
Product manager: Let's park the quiz. Someone should check the results report format.
```

## 2. Depth offered and chosen

The meeting lasted 40 minutes and produced a decision, so the picking rule recommends Standard. A Full summary needs over 90 minutes, three or more decisions, or an unresolved disagreement that blocks a decision. There is one disagreement (the quiz), but it was parked and does not block the pilot decision. It is recorded under Open Questions. The agent offers the menu:

- Quick summary, about 5 minutes: the template filled.
- Standard summary, about 10 to 15 minutes: Quick plus an action check, topic grouping and a roadmap or strategy tag where a decision qualifies.
- Full summary, 20 minutes or more: Standard plus a Different views section and a short recap for people who were not there.

The PM chooses **Standard summary**.

## 3. The questions

| # | Question | PM's answer |
|---|---|---|
| 1 | Where is the transcript? | Pasted in the prompt. |
| 2 | Date, time, participants if missing? | Tuesday 9 June, 10:00 to 10:40. Five attendees by role. |
| 3 | Who reads it? | Attendees, plus the three teammates who were away. |
| 4 | Proposed date for an action with no date? | (not asked at this depth; default used) Five working days after the meeting: Tuesday 16 June. |
| 5 | Anything off the record? | (not asked at this depth; default used) Nothing. |

## 4. The method applied

### Step 2: Sort what was said

| Statement | Bin |
|---|---|
| 820 of 2,000 finished module 3 | Background (820 / 2,000 = 41%) |
| Cut videos from 12 to 8 minutes, agreed by the product manager, who runs the product, and no one objected | Decision |
| Pilot of 500 learners for three weeks, starting Monday 22 June | Decision (part of the same agreement) |
| Engineering lead sets up the pilot group by Wednesday 17 June | Action |
| Learning designer re-cuts the videos by Friday 12 June | Action |
| Support lead: "around 60 or 70" tickets last month, not sure | Background, marked "(check)" |
| Learning designer wants to shorten the quiz; data analyst wants to keep it | Disagreement, parked |
| "Someone should check the results report format" | Action with no owner and no date |

Pilot length: three weeks from Monday 22 June ends on Monday 13 July (22 June + 21 days).

### Step 3: Action check

| Action | Owner | Date | Check |
|---|---|---|---|
| Re-cut module 3 videos to 8 minutes | Learning designer | Friday 12 June | Complete |
| Set up the pilot group of 500 learners | Engineering lead | Wednesday 17 June | Complete |
| Check the results report format | Owner needed | Tuesday 16 June (proposed) | Missing owner. Missing date. Added to Open Questions |

Proposed date: five working days after Tuesday 9 June is Tuesday 16 June (the Q4 default). The transcript names no dependency between this check and the other two actions, so the sequencing rule does not move it. It falls before the pilot starts on Monday 22 June.

### Step 4: Disagreement

The quiz was not resolved. Both positions are written in neutral words using roles. The product manager parked it, so it has no decision.

### Step 6: Tags

The pilot changes module 3 content, which changes scope and the schedule for the course. It is tagged "(affects roadmap)".

## 5. The filled summary

```markdown
## Meeting Summary

**Date & Time**: Tuesday 9 June, 10:00 to 10:40

**Participants**: Product manager, learning designer, data analyst, engineering lead, support lead

**Topic**: Why learners stop in module 3, and a pilot of shorter videos

**Summary**

- **Learners stop in module 3**: 2,000 learners started module 3 and 820 finished, which is 41%.
- **Shorter videos**: We think the 12 minute videos are too long. We will test 8 minute videos.
- **Pilot**: We will test with 500 learners for three weeks, starting Monday 22 June.
- **Support tickets**: Support got many tickets about module 3 last month. The number was around 60 to 70 (check).
- **Quiz**: We did not agree whether to shorten the quiz. We parked it.

**Action Items**

| Due Date | Owner | Action |
|----------|-------|--------|
| Friday 12 June | Learning designer | Re-cut the module 3 videos to 8 minutes and share them |
| Wednesday 17 June | Engineering lead | Set up the pilot group of 500 learners |
| Tuesday 16 June (proposed) | Owner needed | Check the format of the results report |

**Decisions Made**
- Run a three week pilot of 8 minute videos with 500 learners, starting Monday 22 June (affects roadmap).

**Open Questions**
- Should the module 3 quiz be shortened? One view (learning designer): shorten it. Other view (data analyst): keep it so the pilot compares fairly. Parked, no decision maker named.
- Who owns the check of the results report format, and by when?
- How many support tickets came in last month? The figure was a guess (check).

**Choices recorded**
- None. The PM accepted the recommended depth.

**Gaps and unknowns**
- Support ticket count is a guess and should be checked.
- The date for the results report check is proposed, not agreed.
- The review date for the pilot results was not set. The pilot ends on Monday 13 July.
- No success measure and no control group (learners who keep the 12 minute videos in the same weeks) were named for the pilot (check).
- The period behind the 2,000 learners, and whether recent starters had time to finish, were not stated (check).
- Last names and exact roles of the attendees were not stated.
```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Short meeting, no decisions:** "Here are my rough notes from a 20 minute catch up on course content. Nothing was decided. Write them up."
2. **Long meeting with a disagreement:** "Here is the transcript of a two hour planning meeting. Two leads disagreed about the launch date and left it open. Write the summary and the recap for absent teammates."
3. **Notes with gaps:** "These are my bullet notes from a supplier call. Some names and dates are missing. Write the summary and show me what is missing."
