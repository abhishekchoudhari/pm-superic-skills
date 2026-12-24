# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The count of questions is the only figure, and it is worked out from the notes below.

Archetype: a field-service scheduling tool adds route planning for technicians. The PRD has eight sections, so the next numbers are 9 and 10.

## 1. The prompt

> Here is the PRD link for technician route planning. The walkthrough notes are below. Process them and update the PRD.

The notes are a bullet list of nine questions, with answers where the session gave them. Tech and design were present.

## 2. Depth offered and chosen

The agent counts the questions after extraction (step 1 of the method). There are nine. The picking rule says the full pass starts above 10 questions, so the agent recommends the **Quick pass**. The PRD does not go to a spend approver. The PM accepts the Quick pass.

## 3. The five questions

The Quick pass asks Q1 and Q2 and uses the defaults for the rest.

| # | Question | PM's answer |
|---|---|---|
| 1 | Which PRD? | The link to the route planning PRD. |
| 2 | The walkthrough notes | Pasted bullet list, nine items. |
| 3 | Which teams were present? | (not asked at this depth; default used): "tech and stakeholders". The notes name tech and design, so the agent uses "tech and design" instead. |
| 4 | Update the PRD after the review, or only show the summary? | (not asked at this depth; default used): show the summary and wait for a yes. |
| 5 | Who owns unresolved items if the notes name no owner? | (not asked at this depth; default used). The notes name no owner for items 2, 4, 7 and 8, so the default applies: items 2 and 8 are technical and go to the tech hand-off list, item 4 is a sign-off question and goes to the PM, and item 7 is a data retention question and goes to the data owner, whom the PM names. |

## 4. Method applied

### Step 1: Extract questions

| # | Question as raised (from the notes) | Answer given | Status | Owner |
|---|---|---|---|---|
| 1 | "Why can't technicians reorder the route themselves?" | Reordering needs the optimiser's fixed start and end. Moved to the next phase. | Resolved | |
| 2 | "What happens if a technician's phone loses signal mid-route?" | No answer given. | Unresolved | Tech |
| 3 | "Does the 30-minute window include travel time?" | Yes, travel time is included. | Resolved | |
| 4 | "Who signs off the change to the response time target?" | No one named. | Unresolved | PM |
| 5 | "Can a dispatcher override a route?" | Yes, with a reason code. | Resolved | |
| 6 | "How do we measure on-time arrival?" | From the arrival timestamp on the job, not GPS. | Resolved | |
| 7 | "How long do we keep GPS traces?" | No answer given. Owner not named. | Unresolved | Data (the PM names the owner) |
| 8 | "Which team owns the offline cache?" | No answer given. | Unresolved | Tech |
| 9 | "Why not reuse the existing dispatch screen?" | The dispatch screen is too dense for a phone. | Resolved | |

Count: resolved items 1, 3, 5, 6 and 9 make 5. Unresolved items 2, 4, 7 and 8 make 4 (item 4 for the PM, item 7 for the data owner, items 2 and 8 tech hand-off). Total 9. No item needed splitting or merging, and every answer is stated in the notes with no objection recorded, so the classification rules in Step 1 give the statuses above.

Item 7 is a data question. The agent adds the call-out and does not state a rule: "Regulation check: ask your compliance owner what retention rule applies to location traces in each market where the tool is used. This skill does not state the rule."

### Step 2: Preview

The agent shows the preview, with the two tech-owned items listed under "Hand-off to tech design". The PM corrects nothing.

### Step 3: Update the PRD

The last section in the PRD is 8. No Open Questions table exists and two unresolved items are not tech-owned (item 4 for the PM, item 7 for the data owner), so the agent creates section 9 for them. Stakeholder Q&A becomes section 10. The two tech-owned items stay out of the PRD and go on the hand-off list.

## 5. The updated sections

```markdown
## 9. Open Questions

| Question | Owner | Deadline |
|---|---|---|
| Who signs off the change to the response time target? | PM | TBD |
| How long do we keep GPS traces? | Data (the PM names the owner) | TBD |

## 10. Stakeholder Q&A

Questions raised during the PRD walkthrough with tech and design.

**Q1. Why can't technicians reorder the route themselves?**

Reordering needs the optimiser's fixed start and end, so it moved to the next phase.

**Q2. Does the 30-minute window include travel time?**

Yes, the 30-minute window includes travel time. Reasoning not given in the notes.

**Q3. Can a dispatcher override a route?**

Yes, a dispatcher can override a route, and must give a reason code. Reasoning not given in the notes.

**Q4. How do we measure on-time arrival?**

On-time arrival is measured from the arrival timestamp on the job, not from GPS. Reasoning not given in the notes.

**Q5. Why not reuse the existing dispatch screen?**

The existing dispatch screen is too dense for a phone, so it is not reused.
```

Hand-off to tech design (not added to the PRD):

- What happens if a technician's phone loses signal mid-route?
- Which team owns the offline cache?

## Numbers used
| Number | Value | Source |
|---|---|---|
| Quick pass limit | 10 or fewer questions | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## 6. Gaps and unknowns

- Quick pass chosen. The PM accepted it. Owner: PM.
- Default owner for item 7 (data, by the routing table) used because the notes named no owner. The PM names the data owner. The retention rule is for that owner to confirm.
- Default owner for item 4 (PM) used. The PM to confirm the sign-off owner.
- The PRD has no link to the design file. Not in scope for this update.
- No answer for items 2, 4, 7 and 8. Items 4 and 7 stay Open in the PRD table. Items 2 and 8 go to engineering on the hand-off list, with the PM to pass them on.
- The notes name no deadline for items 4 and 7, so the deadline is TBD.

## 7. Full pass fragment (14 questions, three topics)

The full pass is recommended when the notes hold more than 10 questions. This fragment shows the grouping and the combined counts only. It is not a full run.

| Topic (who raised or must answer) | Questions | Resolved | Unresolved | Where the unresolved items go |
|---|---|---|---|---|
| Product (PM and design) | 5 | 3 | 2 | Open Questions table, owner PM |
| Tech | 6 | 2 | 4 | Tech hand-off list |
| Data and legal | 3 | 0 | 3 | Named data or compliance owner. Owner not named in the notes, so the PM names one |

Combined counts: 3 + 2 + 0 = 5 resolved. 2 + 4 + 3 = 9 unresolved, made up of 5 for the Open Questions table (2 product, 3 data and legal) and 4 tech hand-off. 5 + 9 = 14 total questions.

Summary line: 5 resolved · 9 unresolved (5 for the Open Questions table, 4 tech hand-off) · 14 total questions extracted.

> Regulation check: ask your compliance owner which rule applies to the three data and legal questions. This skill does not state the rule.

## 8. Try it yourself

Paste any of these prompts to run the skill.

1. **Quick pass, few questions:** "Here is the PRD link and six lines of notes from the review with the mobile team. Update the PRD."
2. **Full pass, many questions:** "Here is the PRD link and a 40-minute transcript from the steering review. It holds about 25 questions. The PRD goes to the spend approver. Process it."
3. **Notes with no answers:** "Here are rough notes from the review. Almost every item is a question with no answer. Process them and update the PRD, and do not invent answers."
