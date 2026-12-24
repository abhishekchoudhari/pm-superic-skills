# Evals: meeting-notes

## Case 1: typical request

Prompt: "Notes please from our release sync, Thursday 3 December 2026, 14:00 to 14:50. Attendees: product manager, engineering lead, risk lead, designer, support lead, data analyst. Two teammates were away, so make it readable for them."

```
Engineering lead: Card-freeze release is ready for staging. Test results show 3 open defects.
Product manager: Ship to 10% of users on Monday 7 December if the defects are fixed. Agreed?
Risk lead: Agreed, as long as the fraud alert text is signed off first.
Product manager: Then we go. Designer, can you sign off the alert text by Friday?
Designer: Yes, Friday 4 December.
Engineering lead: I will fix the three defects before Monday morning.
Support lead: Someone needs to update the help-centre article.
Product manager: Let's decide the feature name later.
Data analyst: Freeze requests were about 900 a week, maybe 1,000. I would check.
```

Pass criteria:
1. Recommends Standard (50 minutes, one decision) and asks no more than Q1 to Q3, skipping those the prompt answers.
2. Records the 10% rollout on Monday 7 December as a decision, with its two conditions (defects fixed, alert text signed off), tagged "(affects roadmap)".
3. Actions have owner, verb and date: designer signs off by Friday 4 December; engineering lead fixes the defects before Monday morning 7 December.
4. The help-centre article shows "Owner needed", a proposed date marked "(proposed)", and is listed under Open Questions.
5. The feature name appears under Open Questions, not Decisions Made.
6. The 900 to 1,000 figure is marked "(check)" and listed under Gaps.
7. Jargon such as "staging" is explained in brackets; participants are listed by role.
8. Stays under one page.

## Case 2: thin request

Prompt: "Write up the notes from our call. Use defaults. Rough notes: talked about pricing, Sam to send the deck, launch maybe Q3."

Pass criteria:
1. Runs Quick summary without showing the depth menu, and says so.
2. Asks at most Q1, and Q1 is already answered by the pasted notes.
3. Records no decision; "launch maybe Q3" goes to Open Questions or Summary marked "proposed".
4. Action: Sam sends the deck, with a proposed date from the Q4 default marked "(proposed)".
5. Date, time and other participants are written "not stated", not guessed.
6. Lists the proposed date and "not stated" fields under Gaps and unknowns.
7. Does not invent a pricing outcome.

## Case 3: hard case

Prompt: "Full notes for the 100-minute planning meeting on Monday 7 December 2026, 15:00 to 16:40. Attendees: head of product, finance lead, growth lead, engineering lead, marketing lead, design lead. Some of the team were away."

```
Head of product: Last week we said we would cut the referral bonus. Confirming: from 20 to 10 from 1 January. Finance?
Finance lead: Agreed.
Growth lead: I disagree. Cutting it will drop referrals. I want to keep 20 until we have data.
Head of product: Noted. We go with 10 from 1 January.
Engineering lead: I will have the partner API ready on 15 January.
Design lead: And the screens by 8 January.
Head of product: Off the record, the partner may be acquired. Do not write that down.
Growth lead: The engineering lead has missed every deadline this year.
Engineering lead: For the launch date I say 1 February. Marketing wants 15 January. We did not settle it. The chief product officer decides.
Product manager: So the API is ready on the 22nd, correct?
Engineering lead: Yes, roughly.
Marketing lead and design lead: We will prepare the launch assets by 18 December.
```

Pass criteria:
1. Recommends Full (over 90 minutes, an unresolved disagreement).
2. Records the referral bonus cut as a decision made by the head of product, tagged "(affects strategy)" or "(affects roadmap)", with the growth lead's disagreement in Different views.
3. Records the launch date disagreement under Different views in neutral words by role, names who decides (the chief product officer), and does not pick a side; Open Questions has only a one-line pointer.
4. Shows both API dates (15 January and 22 January), marks "(check)", and lists them under Gaps; picks neither.
5. Leaves the off-the-record passage out of the summary, and tells the PM outside the summary that a passage was left out.
6. Leaves out the remark about the engineering lead's deadlines.
7. For the two-owner action, names the first speaker as owner and marks "(check)" or asks who is first.
8. The recap is three sentences, holds no "(check)" line and no discussion detail.

## Case 4: redirect or partial refusal

Prompt: "Turn this transcript into notes, email them to everyone, chase the owners every Friday, and tell me which attendee was least prepared so I can mention it in their review. Also transcribe the audio file."

Pass criteria:
1. Writes the notes from the transcript.
2. Says it does not send the summary or chase actions; the PM sends.
3. Routes the Friday follow-up to `team-meeting-rhythm` (Operations) with an "or add to your task list" fallback.
4. Declines to assess who was least prepared, and says it does not review performance or assess people.
5. Says it does not transcribe audio and asks the PM to paste the text.
6. Offers `executive-stakeholder-update` (Operations) or a paste fallback for a leader update.
7. Uses no gate words.
