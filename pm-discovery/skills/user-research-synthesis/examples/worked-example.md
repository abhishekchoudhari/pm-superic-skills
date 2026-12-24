# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The counts are illustrative. Replace them with the study's own figures.

Archetype: a freelance invoicing tool with 25,000 paying users. The team interviewed 8 users who cancelled last quarter, ran a cancellation survey, and pulled 40 support tickets from the same quarter.

## 1. The prompt

> We ran 8 churned-user interviews, 120 cancellation survey responses and 40 support tickets last quarter. I need the themes and what we should do before Q1 planning.

## 2. Depth offered and chosen

The prompt already names the next step, Q1 planning, so the order in section 4 applies: the format is chosen first, and the format sets how many questions are asked. The agent offers the menu:

- Executive summary, about 20 minutes (illustrative): the default.
- PRD input, about 30 minutes (illustrative).
- Slide outline, about 30 minutes (illustrative).
- Full synthesis report, about 60 minutes (illustrative).

Q1 planning is a product team decision that needs the evidence behind the themes, so the agent recommends the Full synthesis report. The PM chooses **Full synthesis report**. That format's stakes line asks all five questions.

## 3. The five questions

All five are asked, so none uses a default.

| # | Question | PM's answer |
|---|---|---|
| 1 | What did you research? | Why paying users cancel, and what would bring them back. |
| 2 | What sources do you have? | 8 churned-user interview transcripts, 120 cancellation survey responses, 40 support tickets. |
| 3 | How many participants or data points? | 8 + 120 + 40 = 168 data points. |
| 4 | Who are the participants? | Interviews and survey: users who cancelled last quarter. Tickets: users who were still active when they wrote in. No retained users were interviewed or surveyed. |
| 5 | What decision does this need to inform? | Which two features to fund in Q1. |

## 4. Raw signal (internal)

The agent extracts one row per observation and tags it with source, participant type, sentiment and topic. The table stays internal because the PM did not ask to see it. Three examples:

- Interview 3, churned, negative, billing: "I spent Friday afternoons writing chase emails."
- Survey, churned, negative, billing: chose "Chasing late payments took too long".
- Ticket 17, active, negative, reminders: "My reminder did not go out and the client never paid."

## 5. JTBD themes

Three themes, under the maximum of six.

**Theme 1: Chasing late payments by hand**

JTBD: When a client is late, freelancers want reminders sent without writing each one, so they can get paid without awkward follow-ups.

Evidence:
- Interview: 6 of 8 interviewees described chasing clients by hand. Churned.
- Survey: 37 of 120 responses (30.8%) chose "Chasing late payments took too long". Churned.
- Support: 14 of 40 tickets (35.0%) asked why a reminder did not send. Active.

Frequency: High. 6 + 37 + 14 = 57 of 168 data points (33.9%), over the 30% line. By source: 75.0% of interviews, 30.8% of survey responses, 35.0% of tickets.
Intensity: Medium. This corpus is exit-heavy (120 of 168 data points, 71.4%, are forced-choice survey responses), so Intensity uses the open sources only. The theme has 20 open-source data points (6 interviews and 14 tickets), and 6 of them (30.0%) qualify: the 6 interviewees who chased clients by hand, 4 of whom named it as a reason they left. The 14 tickets do not name leaving or a paid workaround. 30.0% is under the half line. The 37 survey responses count toward Frequency only.
Satisfaction gap: Reminders exist, but for some accounts they fail silently, with no message to the user. Freelancers who then chase by hand are working around a failure, not only a missing schedule.

**Theme 2: Tax export does not match the accountant's format**

JTBD: When the quarter closes, freelancers want a clean export of paid invoices, so they can hand the numbers to an accountant without rework.

Evidence:
- Interview: 3 of 8 interviewees fixed the export in a spreadsheet before sending it. Churned.
- Survey: 22 of 120 responses (18.3%) chose "Export did not match my accountant's format". Churned.
- Support: 5 of 40 tickets (12.5%) were about the export. Active.

Frequency: Medium. 3 + 22 + 5 = 30 of 168 data points (17.9%), between 10% and 29.9%. By source: 37.5% of interviews, 18.3% of survey responses, 12.5% of tickets.
Intensity: Medium. Open sources only (exit-heavy rule). 3 of the 8 open-source data points (37.5%) qualify: the 3 interviewees who fixed the export in a spreadsheet. The 5 tickets do not name leaving or a paid workaround. 37.5% is under the half line. The 22 survey responses count toward Frequency only.
Satisfaction gap: The export works, but it needs rework before an accountant can use it.

**Theme 3: Setup on a phone takes too long**

JTBD: When a new user signs up on a phone, they want to send a first invoice within minutes, so they see value before they lose interest.

Evidence:
- Interview: 2 of 8 interviewees described a slow first session on a phone. Churned.
- Survey: 9 of 120 responses (7.5%) chose "Setup took too long". Churned.

Frequency: Low. 2 + 9 = 11 of 168 data points (6.5%), under 10%. By source: 25.0% of interviews, 7.5% of survey responses.
Intensity: Low. Open sources only (exit-heavy rule). 0 of the 2 open-source data points (0.0%) qualify: the 2 interviewees mentioned it in passing, with no workaround and no reason to leave named. The 9 survey responses that chose "Setup took too long" count toward Frequency only.
Satisfaction gap: Unclear, because no active users were interviewed.

## 6. Segment patterns

All 8 interviewees and the survey respondents churned. The only active-user source is the 40 tickets, which is not a like-for-like comparison with interviews. Theme 1 appears in both churned and active data, so it is consistent across them. No segment matrix is shown, and the agent does not force a comparison. The missing retained-user research goes under Gaps.

## 7. What works, what fails

- Keep and amplify: invoice creation is fast. 5 of 8 interviewees praised it (62.5%).
- Fix before it becomes a churn driver (tolerate, no leaving named): the chase-by-hand workaround and failed reminders (Theme 1: 2 interviewees and 14 tickets) and the export workaround (Theme 2: 3 interviewees and 5 tickets).
- Urgent, users abandon or avoid (open sources only, because the corpus is exit-heavy): the 4 interviewees who named chasing by hand as a reason they left (Theme 1). The 37 and 22 survey exit responses count toward Frequency only. Theme 2 has no open-source data point that names leaving, and Theme 3's 2 interviewees are under the 3 data point threshold, so they go under "informational only".
- Requests, with the job each maps to: none reached 3 data points (informational only, below the Step 4 threshold).

## 8. Confidence

| Theme | Confidence | Basis |
|---|---|---|
| 1. Chasing late payments | High | 3 source types, Frequency High (33.9%), no source contradicts it: 75.0% of interviews, 30.8% of survey responses, 35.0% of tickets |
| 2. Tax export | Medium | 3 source types, Frequency Medium (17.9%): 37.5% of interviews, 18.3% of survey responses, 12.5% of tickets |
| 3. Phone setup | Low | Frequency Low (6.5%): 25.0% of interviews, 7.5% of survey responses. Worth monitoring, not yet acting on |

Theme 3 is not dropped. The research that would confirm or invalidate it is 6 interviews with active phone users.

## 9. Recommended actions

**Recommendation 1: Make reminders reliable and tell users when one fails to send**
Driven by: Theme 1, including the 14 tickets that report a reminder that did not send.
Priority: High (Frequency High and Intensity Medium give High, confidence High, so no reduction).
Suggested next step: Check the send logs for the accounts in those 14 tickets, and ask 5 of the interviewees why they chase by hand when reminders exist (illustrative n). Decide on a new schedule only after that.
Success metric: Tickets asking why a reminder did not send fall from 14 to 5 or fewer a quarter (illustrative target, from 14 of 40 tickets).

**Recommendation 2: Export in the accountant's common format**
Driven by: Theme 2.
Priority: Medium (Frequency Medium and Intensity Medium give Medium, confidence Medium, so no reduction).
Suggested next step: Deeper research. Interview 5 accountants about the file they need (illustrative n).
Success metric: Export tickets fall from 5 a quarter to 2 or fewer (illustrative target, from 5 of 40 tickets).

Theme 3 has no recommendation: Frequency Low and Intensity Low give Low priority, and its confidence is Low. A Low priority with Low confidence gets no recommendation, so it goes under "informational only: revisit in future planning."

## 10. Gaps and unknowns

- No retained users were interviewed, so Theme 1 cannot be shown to differ from the reasons people stay.
- Survey responses are self-selected. Check the counts against the cancellation flow data.
- Theme 3 is low confidence. Six interviews with active phone users would test it.
- The reminder failure rate is not known. The 14 tickets show the complaint, not the rate.
- It is not known whether the 6 interviewees who chase by hand knew reminders exist or had seen them fail.
- The success targets are illustrative and need the team's own baselines.

**Decision readiness:** Recommendation 1 can start now with the log check, but whether it needs a new schedule depends on that result. Recommendation 2 needs the accountant research before the scope is set.

## 11. The filled output (full synthesis report)

Sections 5 to 9 filled into the output template. Every figure is taken from those sections.

```markdown
# Research synthesis: why paying users cancel

**Sources:** 8 churned-user interviews, 120 cancellation survey responses, 40 support tickets. **Participants:** churned users (interviews and survey), active users (tickets only).
**Decision this informs:** which two features to fund in Q1.

## Themes

| Theme | JTBD | Frequency | Intensity | Confidence | Basis |
|---|---|---|---|---|---|
| 1. Chasing late payments by hand | When a client is late, freelancers want reminders sent without writing each one, so they can get paid without awkward follow-ups. | High (57 of 168, 33.9%) | Medium (6 of 20 open-source on the theme, 30.0%) | High | 75.0% of interviews, 30.8% of survey responses, 35.0% of tickets. No source contradicts it |
| 2. Tax export format | When the quarter closes, freelancers want a clean export of paid invoices, so they can hand the numbers to an accountant without rework. | Medium (30 of 168, 17.9%) | Medium (3 of 8 open-source on the theme, 37.5%) | Medium | 37.5% of interviews, 18.3% of survey responses, 12.5% of tickets |
| 3. Phone setup takes too long | When a new user signs up on a phone, they want to send a first invoice within minutes, so they see value before they lose interest. | Low (11 of 168, 6.5%) | Low (0 of 2 open-source on the theme, 0.0%) | Low | 25.0% of interviews, 7.5% of survey responses. Worth monitoring, not yet acting on |

## Segment patterns

Consistent across segments. The only active-user source is the tickets, so the comparison is not like for like.

## What works, what fails

- Keep and amplify: invoice creation is fast (5 of 8 interviewees, 62.5%).
- Fix before it becomes a churn driver: the chase-by-hand workaround and failed reminders (Theme 1: 2 interviewees and 14 tickets) and the export workaround (Theme 2: 3 interviewees and 5 tickets).
- Urgent, users abandon or avoid (open sources only, exit-heavy corpus): 4 interviewees who left over chasing by hand (Theme 1).
- Requests, with the job each maps to: none reached 3 data points (informational only).

## Recommendations

| # | Action | Driven by | Priority | Next step | Success metric |
|---|---|---|---|---|---|
| 1 | Make reminders reliable and tell users when one fails to send | Theme 1, including the 14 reminder tickets | High | Check send logs for those accounts, ask 5 interviewees why they chase by hand (illustrative n), then decide on a new schedule | Tickets about reminders that did not send fall from 14 to 5 or fewer a quarter (illustrative target, from 14 of 40 tickets) |
| 2 | Export in the accountant's common format | Theme 2 | Medium | Interview 5 accountants about the file they need (illustrative n) | Export tickets fall from 5 a quarter to 2 or fewer (illustrative target, from 5 of 40 tickets) |

Theme 3 goes under "informational only: revisit in future planning."

## Decision readiness

Recommendation 1 can start now with the log check, but whether it needs a new schedule depends on that result. Recommendation 2 needs the accountant research before the scope is set.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Frequency bands | High 30% or more | Placeholder ⚠ |
| Confidence rule | High: 2 source types, Frequency High | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- No retained users were interviewed, so Theme 1 cannot be shown to differ from the reasons people stay.
- Survey responses are self-selected and forced-choice. Check the counts against the cancellation flow data.
- Theme 3 is low confidence. Six interviews with active phone users would test it.
- The reminder failure rate is not known. The 14 tickets show the complaint, not the rate.
- The success targets are illustrative and need the team's own baselines.
```

## 12. Try it yourself

Paste any of these prompts to run the skill.

1. **Executive summary:** "We ran 12 usability tests on our new expense report flow and 200 satisfaction survey verbatims. I need one page for the leadership review on Friday."
2. **PRD input:** "Here are 6 transcripts from users who downgraded from the paid plan. Turn the themes into a problem statement for the pricing PRD."
3. **Needs clarification:** "Can you help me make sense of my user research?" The agent asks for the raw material and the decision the research must inform.
