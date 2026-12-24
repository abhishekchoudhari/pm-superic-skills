# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The rating numbers (0.8, 0.5, 0.2) and the 30% talk share limit are illustrative. Replace them with the team's own figures.

Archetype: appointment and billing software for small physiotherapy clinics. The team is exploring what to build next.

## 1. The prompt

> Summarise the attached interview with a clinic owner. The interview script is attached too. I will feed the result into our opportunity tree.

The attachment is a 31 minute transcript of about 5,000 words, with line numbers.

## 2. Depth chosen

Picking rule from section 4: the summary will feed an opportunity tree, so the agent recommends **Standard**. It is one transcript, so Full is not needed. The PM accepts.

## 3. The questions

| # | Question | Answer |
|---|---|---|
| 1 | Where is the transcript or the notes? | Attached, with line numbers. |
| 2 | What topic or decision is this interview for? | What to build next for clinic owners. |
| 3 | Is there an interview script or an assumption list to check against? | Already answered by the attachment. The script lists three assumptions. |
| 4 | May the participant's name appear in the summary? | No. Use an ID and a role. |
| 5 | Who reads this, and how long should it be? | (not asked at this depth; default used) The PM and the trio, one page. |

## 4. The method applied

**Step 1: Read and orient.** Date: 2026-11-12, 14:00. Speakers: Interviewer and Participant, both labelled. Length: 31 minutes.

**Step 2: Quality check.**

| Check | Result |
|---|---|
| Talk share | Interviewer 1,150 words of 5,000. 1,150 / 5,000 = 23%. Below the 30% limit, so no flag. |
| Leading questions | One. At line 88 the interviewer asked "Wouldn't online booking by patients help?" and the participant said "Yes, probably." Tagged "prompted". |
| Pitching | None. |
| Length | 31 minutes, so not thin. |

**Step 3: Tag what was said.**

| Line | Statement (short) | Tag | Goes to |
|---|---|---|---|
| 9 | Four therapists share one paper diary | Past behaviour | Background |
| 14, 52 | Prints the day sheet each morning, raised twice unprompted | Past behaviour | Likes |
| 31 | 6 no-shows last week, 2 refilled by phone | Past behaviour | Problems |
| 67 | Invoices take 5 hours each month, retyped into a spreadsheet | Past behaviour | Problems |
| 88 | "Yes, probably" to online booking | Prompted opinion | Gaps |
| 91 | "I would probably pay for online booking" | Future or hypothetical | Gaps, "claim, not behaviour" |
| 95 | "Your product sounds great" | Compliment | Dropped |

**Step 4: Write and rate each job.**

| Job | Importance | Satisfaction | Evidence |
|---|---|---|---|
| J1 See today's schedule at a glance | Medium: raised unprompted twice (lines 14, 52), but no costly action. Printing the day sheet is a routine aid, and the transcript gives no time for it, so it is not a costly action | High: no complaint. The printed day sheet is a routine aid, not a workaround | Observed |
| J2 Fill a slot after a no-show | High: raised unprompted and phones the waiting list by hand each time | Low: a manual workaround | Observed |
| J3 Send insurer invoices without retyping | Medium: raised only when asked, but spends regular time on a spreadsheet (one of the two) | Low: a spreadsheet workaround | Observed |

Figures from the participant, which are labelled as her figures: 6 no-shows, 2 refilled, so 6 - 2 = 4 empty hours last week. At 60 per hour (in your currency), 4 x 60 = 240 lost income. Invoicing: 5 hours a month, so 5 x 12 = 60 hours a year.

Number hand-off with the illustrative mapping (High 0.8, Medium 0.5, Low 0.2):

| Job | Importance | Satisfaction | Score = importance x (1 - satisfaction) |
|---|---|---|---|
| J1 | 0.5 | 0.8 | 0.5 x 0.2 = 0.10 |
| J2 | 0.8 | 0.2 | 0.8 x 0.8 = 0.64 |
| J3 | 0.5 | 0.2 | 0.5 x 0.8 = 0.40 |

**Step 5: Quotes.** Three, each word for word, each under 25 words (14, 22 and 10 words, in the order they appear in the summary below).

**Step 6: Insights and assumption check.** Three insights, each marked "single interview". The assumption check is in the filled summary.

**Step 7: Action items.** Dates fall within 5 working days of the summary date, 2026-11-30. The names are proposed because the transcript names no owner.

## 5. The filled summary

```markdown
# Interview summary: P2, clinic owner

**Date**: 2026-11-12, 14:00
**Participants**: P2, owner of a four-therapist clinic. Interviewer: the PM.
**Background**: Runs a small physiotherapy clinic. Four therapists share one paper diary. She also runs reception when the receptionist is out.
**Topic**: What to build next for clinic owners.

**Current Solution**: A paper diary for appointments, a printed day sheet each morning, and a spreadsheet for monthly insurer invoices.

**What They Like About Current Solution**:
- Job: When a patient walks in, I want to see today's schedule at a glance, so reception can greet them without searching. Importance: Medium. Satisfaction: High. Evidence: Observed (lines 14, 52).

**Problems With Current Solution**:
- Job: When a patient does not show, I want to fill the slot quickly, so I do not lose the hour's income. Importance: High. Satisfaction: Low. Evidence: Observed (line 31). Her figures: 6 no-shows last week, 2 refilled by phone, so 4 empty hours. At 60 per hour that is 240 lost.
- Job: When the month ends, I want to send insurer invoices without retyping, so I get paid on time and keep my Sunday. Importance: Medium. Satisfaction: Low. Evidence: Observed (line 67). About 5 hours a month, which is 60 hours a year.

**Key Insights**:
- The paper day sheet works, and she uses it every morning. Any new tool has to beat the at-a-glance view first. Observed, single interview. Quote: "I print the day sheet at eight every morning. Everyone just looks at it." (line 52)
- No-shows hurt more than invoicing, judged by what she does about each. This goes against assumption 1. Observed, single interview. Quote: "Every no-show is an hour I never get back. I ring the waiting list myself, and half the time nobody picks up." (line 31)
- Invoicing is a fixed, regular cost of her time. Observed, single interview. Quote: "Invoices are my Sunday. Five hours, retyping the same names." (line 67)

**Assumption check**:
- 1. Invoicing is the biggest time cost for owners: Contradicted (single interview). Her own figures are the instance: 4 empty hours in one week from no-shows, about 16 over a four-week month if that week is typical (unverified), against 5 invoice hours in the month. She raised invoicing only when asked, and raised no-shows without being asked.
- 2. Patients want to book online: No evidence. The only support is a "yes" to a leading question (line 88).
- 3. Therapists share one diary: Supported. Four therapists share one paper diary (line 9).

**Interview quality**:
- Interviewer share of words: 23% (1,150 of 5,000). One prompted finding (line 88). No pitch. 31 minutes.

**Action Items**:
- 2026-12-02, PM (proposed), Thank P2 and ask for last month's no-show count, to check the 6 a week figure.
- 2026-12-04, Designer (proposed), Ask P2 whether we may photograph a blank day sheet.
- 2026-12-04, PM (proposed), Book 2 more clinic owners and open with last week's no-shows, not with online booking.

**Numbers for opportunity scoring** (illustrative mapping: High 0.8, Medium 0.5, Low 0.2):

| Job | Importance | Satisfaction | Score |
|---|---|---|---|
| See today's schedule at a glance | 0.5 | 0.8 | 0.10 |
| Fill a slot after a no-show | 0.8 | 0.2 | 0.64 |
| Send insurer invoices without retyping | 0.5 | 0.2 | 0.40 |

## Numbers used
| Number | Value | Source |
|---|---|---|
| Talk share flag | Interviewer above 30% of all words | Placeholder ⚠ |
| Thin evidence flag | Interview under 10 minutes | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- Line 91: "I would probably pay for online booking" is a claim, not behaviour. Set aside.
- Line 88: the "yes" to online booking was prompted. Set aside.
- Line 95: a compliment about the product. Dropped.
- The 60 per hour price, and the 2 refilled slots, are her own figures and were not checked against the diary. The 16 hours a month is last week scaled by four, so it is only as good as that one week.
- Ratings use the illustrative mapping. Replace it with survey values when you have them.
- Importance for J1 is Medium, not High: the day sheet has no stated time cost, so it is not a costly action. If she states a time, re-rate it.
- Everything here is from one interview. Nothing is a pattern yet.
- Question 5 was defaulted: the reader is assumed to be the PM and the trio.
- The privacy check has not been done, so the summary uses an ID, not a name.

```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Quick, one short call:** "Summarise these typed notes from a 15 minute call with a customer who cancelled. [paste notes]"
2. **Full, several transcripts:** "Here are four interview transcripts from our trial users. Summarise each, and show me which jobs come up in more than one of them."
3. **A leading interviewer:** "I think I led this interview too much. Here is the transcript. Tell me what we can trust and what we cannot."
