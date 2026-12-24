# Worked example (illustrative)

The company, the product and every number in this example are invented. The targets and the sign-up figures are illustrative. Replace them with the team's own figures.

Archetype: a PM at a delivery app runs the new-user onboarding squad. The PM writes a weekly update to their manager.

## 1. The prompt

> Write a weekly update for my PM manager. Here's what happened this sprint. The onboarding checklist went to all new users. Sign-up completion went from 58% to 63%. A tracking bug delayed the step 3 analysis. I need a decision on the survey vendor.

## 2. Depth offered and chosen

The sender is an IC or PM writing to a manager each week. The picking rule in section 4 points to **MODE A: Team**, which is the default and the Quick check. The agent offers MODE B as the next step if the update goes to the leadership team. The PM keeps MODE A.

## 3. Questions

| # | Question | Answer |
|---|---|---|
| Q1 | Who is writing, to whom, and what cadence? | IC/PM to manager, weekly. |
| Q2 | What period, and 2 to 3 headlines? | Week of 23 to 27 November 2026. Headlines: checklist live for all new users; sign-up completion up; step 3 analysis delayed. Sign-up target: 65% (illustrative). |
| Q3 | What is blocked or at risk? | Blocker: a tracking bug is holding the step 3 analysis. Answered in the prompt, not asked at this depth. |
| Q4 | What decision or support is needed? | Decision: survey vendor, A or B. Answered in the prompt, not asked at this depth. |
| Q5 | Metrics and sensitive items (not asked at MODE A; default used) | Default: placeholders for metrics not given, and nothing sensitive assumed. |

## 4. Method applied

**Step 1: Confirm the mode and answers.** MODE A. Q1 to Q4 were answered in the prompt. Q5 is not asked at MODE A, so its default applies.

**Step 2: Draft.** The only metric the PM gave is sign-up completion, so the metrics pulse has one row. The columns match the MODE A template:

| Metric | Last week | This week | Target | Status |
|---|---|---|---|---|
| Sign-up completion | 58% | 63% | 65% (illustrative) | Green |

Arithmetic check: 63% - 58% = 5 points. 65% - 63% = 2 points short. 2 / 65 = 3.1% short of plan.

**Step 3: Universal rules.** RAG thresholds (illustrative): Amber when more than 5 percent short of plan, Red when more than 15 percent short. Sign-up completion is 3.1% short, so it is Green. There is no Amber or Red item, so no watch condition, owner or date is needed for a colour. The blocker (the tracking bug) is not a metric, so it carries an owner and a date as placeholders. The decision is written as a recommendation with placeholders, not a question.

**Step 4: Gaps.** Added to the output below.

**Step 5: Self check.** The draft is about 190 words before the gaps block, inside the 400-word limit. Every number came from the PM or is marked illustrative: 58%, 63%, "all new users", and the 65% target. Everything else is a placeholder.

## 5. The filled output template

```markdown
**Onboarding: Week of 23 to 27 November 2026 Update**

**Period:** 23 to 27 November 2026

**TL;DR:** The onboarding checklist is live for all new users, and sign-up completion rose to 63%. The step 3 analysis is late because of a tracking bug (owner [insert owner], fix by [insert date]).

**What shipped:**
- Onboarding checklist: live for all new users. Sign-up completion up 5 points, from 58% to 63%.

**What's in progress:**
- Step 3 analysis: delayed by the tracking bug below. Progress: [insert progress]. Expected completion: [insert date].

**Blockers and risks:**
- Tracking bug: holds the step 3 analysis. Owner: [insert owner]. Fix by: [insert date].

**Metrics pulse:**
| Metric | Last week | This week | Target | Status |
|---|---|---|---|---|
| Sign-up completion | 58% | 63% | 65% (illustrative) | Green: 3.1% short of plan, inside the 5% band |

**Decisions I need:**
- Survey vendor: choose vendor A or B. My recommendation is [insert vendor] because [insert reason]. Decision needed by [insert date].

**Next week focus:**
- Finish the step 3 analysis once the tracking bug is fixed.
- Read the next week of sign-up data against the 65% target.

## Numbers used
| Number | Value | Source |
|---|---|---|
| RAG thresholds | Amber: more than 5% short of plan; Red: more than 15% short | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns
- The 65% sign-up target and the RAG thresholds are illustrative. Confirm the team's own.
- The tracking bug owner and fix date are not given. Placeholders used.
- Step 3 progress and expected completion are not given. Placeholders used.
- The vendor recommendation, its reason and the decision date are not given. Placeholders used.
- No earlier update was provided, so metric names come from this week.
- Q5 is not asked at MODE A. The default applies.
```

---

## 6. MODE B scorecard (compact, for comparison)

The MODE A update above does not use a scorecard. This fragment shows the MODE B scorecard for the same squad, with one Amber and one Red row. The thresholds are the illustrative bands from the skill: Green within 5 percent of plan, Amber more than 5 percent short, Red more than 15 percent short.

| Metric | Target | Actual | vs Plan | Status | Trend | Commentary |
|---|---|---|---|---|---|---|
| Checklist completion within 7 days | 40% (illustrative) | 35% | 5 points short, 12.5% of plan | Amber | [insert trend] | Amber until completion is at or above 38% for a full week. Owner: [insert owner]. Watch: weekly. |
| Events firing correctly in step 3 | 95% (illustrative) | 78% | 17 points short, 17.9% of plan | Red | [insert trend] | Root cause: tracking bug in step 3. Owner: [insert owner]. Fix by: [insert date]. |

Arithmetic check: 40% - 35% = 5 points. 5 / 40 = 12.5%, inside the Amber band. 95% - 78% = 17 points. 17 / 95 = 17.9%, above the Red line of 15 percent.

Decision (recommendation, not a question): Recommendation: hold the step 3 release until the tracking bug is fixed. Options considered: hold the release, or ship with the gap in events. My recommendation is to hold, because 22% of events are not firing and the analysis cannot be trusted at that level. Impact of delay: [insert cost]. Decision needed by [insert date].

Gaps for this fragment: the 40% and 95% targets are illustrative, the trend and owner are placeholders, and the cost of delay is not given.

## 7. Recurring-meeting mode and optional sections (compact)

Suppose the same update is the standing document for the squad's weekly review, and the PM adds three facts: the squad's designer role has been open for six weeks, sign-up confirmation emails were delayed for 2 hours on 25 November, and the step 3 tracking fix will move the event to a later screen. The agent adds the recurring-meeting mode and both optional sections, using only what the PM gave.

```markdown
**Onboarding squad review: 27 November 2026**

**Rolling action log:**
| # | Action | Owner | Raised | Due | Status (open / overdue / done / dropped) |
|---|---|---|---|---|---|
| 1 | Roll out the onboarding checklist to all new users | [insert owner] | [insert date] | [insert date] | Done. Moves to the closed list next meeting |
| 2 | Fix the step 3 tracking bug | [insert owner] | 27 November | [insert date] | Open |
| 3 | Choose the survey vendor | [insert owner] | 27 November | [insert date] | [status not confirmed] |

**Quick decisions and awareness:**
- Step 3 tracking: the fix moves the event to a later screen. The next step 3 figure is labelled "tracking changed" and gets no colour until it is compared with the old definition for one week.

**Team health and staffing:**
| Role or team | Need | Filled | Gap and its impact | Action, owner, date |
|---|---|---|---|---|
| Design | 1 | 0 | Open for six weeks; [insert impact] | [insert action, owner, date] |
Morale: [not given]

**Incidents and support load:**
| Incident | Severity | Customer impact | Fix and status | Owner |
|---|---|---|---|---|
| Sign-up confirmation emails delayed 2 hours, 25 November | [insert severity] | [insert impact] | [insert fix and status] | [insert owner] |
Support contacts: [not given].
```

Gaps for this fragment: owners, dates, severity, impact, morale and support contacts are not given, so they are placeholders.

## 8. Try it yourself

Paste any of these prompts to run the skill.

1. **Monthly leadership update:** "Help me write my monthly update to the CEO. I run the delivery P&L. Two wins, one miss on margin, and I need a pricing decision."
2. **Board update:** "Prep a board update for next quarter. We hit three of four priorities. The fourth is off track because the partner launch slipped."
3. **Ambiguous:** "Can you help me write a stakeholder update?" The agent asks: "Are you writing as a PM to your manager, as a VP/CPO to your CEO, or is this a board-level update? And is it weekly, monthly, or milestone-based?"
