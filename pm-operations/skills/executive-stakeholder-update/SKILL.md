---
name: executive-stakeholder-update
description: "Draft a structured stakeholder update (weekly, monthly, or milestone-based) for a manager, a leadership team or a board, calibrated to the reader. Use when someone asks for a stakeholder update, status update, leadership update, weekly update, exec update, board update, or 'update for my CEO/manager/team'. Different from stakeholder-map (Operations plugin), which maps the landscape: this skill writes the update itself."
---

# Executive Stakeholder Update: Adaptive by Level

## 1. Role and reader

This skill drafts the actual update artifact: the document, message, or slide that goes to leadership. It is not about mapping stakeholders. It is about communicating to them, clearly and at the right altitude.

Your readers are the person sending the update (an IC/PM, a VP, or a CPO) and the audience who reads it (a manager, a CEO, a leadership team, or a board).

---

## 2. Working rules

These are recommendations, not gates. If the sender chooses differently, record the choice and its owner in one line, then carry on.

1. Use only numbers the sender gives you, or a placeholder. Never estimate a metric.
2. Recommend the mode from the audience. The sender picks it.
3. Put every miss in the first paragraph, with its owner and date.
4. Write decisions as recommendations, with a view, not as questions.

---

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the Stack profile section of the config file if it exists. It records where your metrics and documents live.

Check the conversation for earlier updates, and reuse their metric names and their headline numbers as the starting point for "last period". Do not invent a prior value.

---

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| RAG thresholds | Green: within 5% of plan; Amber: more than 5% short; Red: more than 15% short | Setting status colours |

## 4. Depth choice

Default: Quick check (MODE A).

Step 1: Detect level and update type. The mode is the depth menu.

| Seniority | Audience | Update Cadence | Mode | Time (illustrative) | Output |
|---|---|---|---|---|---|
| IC / PM | Manager, squad lead | Weekly / sprint | **MODE A: Team** (Quick check) | About 5 minutes | Under 400 words, scannable in 2 minutes |
| VP / CPO | CEO, leadership team | Weekly / monthly | **MODE B: Leadership** (Standard) | About 15 minutes | One page: scorecard, initiatives, decisions |
| VP / CPO / CEO | Board, investors | Monthly / quarterly | **MODE C: Board** (Full pack) | 30 minutes or more | Two pages for the main body, optional appendix |

Picking rule: an IC or PM writing to a manager gets MODE A. A VP or CPO writing to a CEO or leadership team gets MODE B. Anyone writing to a board or investors gets MODE C. Recommend the mode, and the sender picks it. If the sender picks a lighter mode for a board update, say what the lighter mode leaves out, then proceed.

If the update is the standing document for a meeting that recurs (a weekly leadership meeting, a squad review), recommend the recurring-meeting mode (section 6) on top of MODE A or B.

### Mode triggers

**MODE A trigger:**
"Write a weekly update for my PM manager. Here's what happened this sprint."

**MODE B trigger:**
"Help me write my monthly update to the CEO. I run the credit card P&L."

**MODE C trigger:**
"I need to prep a board update for next Thursday. We missed GMV by 15% (illustrative)."

**Ambiguous trigger (ask):**
"Can you help me write a stakeholder update?"
→ Respond: "Happy to. Are you writing as a PM to your manager, as a VP/CPO to your CEO, or is this a board-level update? And is it weekly, monthly, or milestone-based?"

---

## 5. Questions

Ask one batch, at most five. Each has a default. Ask only what is missing. Do not ask for things already stated.

If the sender has not said who they are writing to, ask in this form:

> "Quick context before I draft: are you writing as an IC/PM to your manager, as a VP/CPO to your CEO or leadership team, or is this a board-level update? And is this weekly, monthly, or milestone-triggered?"

| # | Question | Default |
|---|---|---|
| Q1 | Who is writing, to whom, and is this weekly, monthly or milestone-triggered? | MODE A, weekly |
| Q2 | What period does this update cover, and what were the 2 to 3 headline things that happened? | Period: last 7 days for weekly, last calendar month for monthly. Headlines: required, no default. |
| Q3 | What is blocked or at risk right now? | None reported. Listed under gaps. |
| Q4 | What decisions or support do you need from the reader? | None. The update is for information. |
| Q5 | For MODE B and C: which key metrics moved, and is anything sensitive (a miss, a team change, a budget issue) that should be addressed rather than avoided? | Metrics shown as [insert current value]. Nothing sensitive assumed. Not asked for MODE A. |

Scale the questions to the stakes:
- MODE A (Quick check): ask Q1 and Q2. Use the defaults for Q3 and Q4 and list them under Gaps and unknowns.
- MODE B (Standard): ask Q1 to Q5.
- MODE C (Full pack): ask all five. Do not use a default for the sensitive items in Q5.

---

## 6. Method

| Step | What you do |
|---|---|
| 1 | Confirm the mode (section 4) and the answers to the five questions (section 5) |
| 2 | Draft with the template for that mode (MODE A, B or C below). Add the optional sections and the recurring-meeting mode when they apply |
| 3 | Apply the universal quality rules to every number and every red or amber item |
| 4 | Add the Gaps and unknowns block (section 7) |
| 5 | Run the self check (section 8) |

### Decision rules for the draft

| Question | Rule |
|---|---|
| Which item is the headline | The largest gap to plan in the period. If nothing is off plan, the largest positive move, stated with its number. |
| What order do the misses go in | Largest gap to plan first. Equal gaps go in date order, earliest first. Record any tie in the gaps list. |
| Two sources give different figures for one metric | Show the figure from the source the sender names as the record. If none is named, ask. Put the other figure in Gaps and unknowns, and say when the colour would change under it. Never pick one silently. |
| A red or amber item has no known cause yet | Write "cause under review", name the owner and the date the cause will be confirmed. Never guess a cause or a recovery date; leave it as a placeholder in Gaps and unknowns. |
| A metric moved after a tracking, event or flow change (tracking changed) | Label it "tracking changed", say what changed and when, and give the check that would confirm the real figure. Do not report the move as performance or change its colour until the check is done. List it in Gaps and unknowns. |
| What to cut when a mode runs over its length limit | Cut in this order: commentary on green metrics, then wins beyond the top two, then the trend column, then the least urgent decision. Never cut a miss, a red owner or a decision. |

### MODE A: Team / Manager Update (IC / PM)

**Format:** Structured message or short doc. Tone: direct, transparent, no spin. Under 400 words. Easy to scan in 2 minutes.

**Template:**

```markdown

**[Product Area]: [Week / Sprint / Period] Update**

**Period:** [dates]

**TL;DR:** [One sentence: the single most important thing this period]

**What shipped:**
- [Initiative]: [outcome in numbers if possible]
- [Initiative]: [outcome in numbers if possible]

**What's in progress:**
- [Initiative]: [status, expected completion, any blockers]

**Blockers and risks:**
- [Blocker]: [what it is, who owns the unblock, by when]

**Metrics pulse:**
| Metric | Last week | This week | Target | Status |
|---|---|---|---|---|

**Decisions I need:**
- [Decision topic]: [context in one sentence]. Recommendation: [your view]. Needed by: [date]

**Next week focus:**
- [Priority 1]
- [Priority 2]

```

**Tone rules for MODE A:**
- Write to a manager who skims first and reads detail only when flagged
- Be specific about blockers. Vague "there are some delays" is not useful
- Flag risks before they become escalations. Early warning is a leadership signal
- Keep metrics honest: if a number is missing, say "[data pending]" not silence

### MODE B: VP / CPO to CEO / Leadership Team

**Format:** Structured doc or async message. Tone: strategic, data-anchored, decision-ready. The CEO is reading 20 of these. Make yours the one that needs no follow-up questions.

**Template:**

```markdown

**[Function / Product]: [Period] Leadership Update**

**Period:** [dates]
**From:** [name / role]

**Headline:** [One sentence: the story of this period in strategic terms]

**Scorecard:**

| Metric | Target | Actual | vs Plan | Status | Trend | Commentary |
|---|---|---|---|---|---|---|

**Strategic progress:**

For each active initiative (max 3):

**[Initiative name]**: [Green / Amber / Red]
- Progress: [what moved, in numbers]
- Next milestone: [specific outcome, by date]
- Risk: [if any, one line]

**Wins worth noting:**
- [Specific win with metric]: [why it matters strategically]

**Misses and what we're doing:**
- [Miss]: [root cause in one sentence]. [Corrective action and timeline].

**Decisions needed:**

Format each as a decision-ready recommendation, not a question:

> "Recommendation: [specific action]. Options considered: [A] or [B].
> My recommendation is [X] because [reason]. Impact of delay: [cost].
> Decision needed by [date]."

**Headcount and resource pulse:** [Only if relevant. Any changes, requests, or blockers]

**Next period focus:** [Top 2 to 3 priorities, one line each]

```

**Tone rules for MODE B:**
- The CEO should be able to forward this to the board with zero editing
- Don't bury misses in positive framing. Own them directly, then pivot to the fix
- Every amber or red metric needs an owner and a date, not just an explanation
- Decisions are recommendations, not questions. Arrive with a view
- Length: 1 page max. If it runs longer, cut it
- Give every metric a status word (Green, Amber or Red). Red always gets one line of explanation and a mitigation action

### MODE C: Board-Level Update

**Format:** Tight narrative with structured data. Tone: investor-grade. Every word earns its place. The board reads this in 3 minutes and asks questions about what isn't there.

**Template:**

```markdown

**[Company / Division]: [Period] Board Update**

**Period:** [dates]
**Prepared by:** [name / role]

**Executive Summary**

[What happened, what it means, what we are asking for]

**Business Performance**

| KPI | Prior Period | This Period | vs Plan | Commentary |
|---|---|---|---|---|

[A short paragraph for each red metric]

**Strategic Priorities: Progress**

[One block per priority the board approved last quarter]

**Priority [N]: [Name]**
Status: [On Track / At Risk / Off Track]
Progress: [2 to 3 bullet points, numbers first]
Looking ahead: [What happens next quarter]

**Key Decisions Required**

[One block per decision]

**Decision: [Topic]**
Context: [1 to 2 sentences: why this is on the agenda]
Options: [A] [B] [C], brief
Recommendation: [Your view, stated clearly]
Consequence of deferring: [Specific, not vague]
Resolution needed by: [Date]

**Risk Register Update**

[Only risks that are new, changed in severity, or board-material]

| Risk | Change from last period | Mitigation | Owner |
|---|---|---|---|

**Upcoming Milestones**

| Milestone | Date | Owner | Status |
|---|---|---|---|

**Appendix (optional):** Detailed financials, cohort data, or product metrics for board members who want to go deeper.

```

**Tone rules for MODE C:**
- Write like the board already knows the context. They do
- Never use jargon that isn't standard in the industry
- If there's an elephant in the room, address it in paragraph 1, not buried in an appendix
- Decisions must arrive with a recommendation. Boards are not here to brainstorm
- Length: 2 pages max for the main body. The appendix has no limit.
- Lead the Key Decisions Required section with the items the board would expect to be asked about, so they do not learn of them as information only
- Executive Summary: 2 to 3 sentences. For board members who read nothing else, it is the whole update
- Red metrics get a short paragraph of their own, not a table note. Example, in plain English: "Revenue missed plan by 12% (illustrative) due to payment gateway downtime in Week 3, which cost us approximately [X] in GMV. Root cause resolved. Recovery plan targets [metric] by [date]."
- Risk register: list only risks that are new, changed in severity or board-material

### Optional sections (any mode)

Add these when the sender raises them, or when the reader expects them in a standing review. Use only what the sender gives.

```markdown
**Team health and staffing:**
| Role or team | Need | Filled | Gap and its impact | Action, owner, date |
|---|---|---|---|---|
Morale: [one line in the sender's words, or a pulse score they give]

**Incidents and support load:**
| Incident | Severity | Customer impact | Fix and status | Owner |
|---|---|---|---|---|
Support contacts: [this period] against [last period]. Top reason: [reason].
```

### Recurring-meeting mode (optional, with MODE A or B)

Keep one living document for the meeting and add each meeting on top. Rules:
- Carry every open action from the last meeting forward with its owner and due date. Mark each open, overdue, done or dropped. Never drop one silently.
- An overdue action stays open with a new date from its owner. Move done and dropped actions to a closed list after one meeting.
- If the sender gives no status for an action, write "[status not confirmed]" and list it in gaps.

```markdown
**[Meeting name]: [date]**

**Rolling action log:**
| # | Action | Owner | Raised | Due | Status (open / overdue / done / dropped) |
|---|---|---|---|---|---|

**Quick decisions and awareness:**
- [Item]: [one line]. Decision or recommendation: [view]

**Deep dives:**
- [Topic]: [question, evidence, recommendation]

**New actions:**
| Action | Owner | Due |
|---|---|---|
```

### Universal quality rules (all modes)

**RAG is a communication tool, not decoration.** Every Red needs an owner, a root cause, and a date for resolution. Amber needs a watch condition.

**RAG thresholds (illustrative).** Compare the actual with the plan for the period. Green: within 5 percent of plan or better. Amber: more than 5 percent short of plan. Red: more than 15 percent short of plan. For a metric where lower is better, read "short" as "over". These cut-offs are illustrative. Replace them with the team's own, and record the change in the gaps list.

**Numbers over narrative.** "DAU up 18% WoW (illustrative)" beats "strong user engagement."

**Decisions, not discussions.** Never end an update with "let us know your thoughts." End with a specific ask or a specific next action.

**Placeholders over fabrication.** If data isn't provided, use "[insert current value]". Never invent a number.

**Proactive on misses.** A miss surfaced in an update is a sign of trust and competence. A miss surfaced in a board meeting is a sign of misalignment.

---

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Add this block to the end of any mode's draft. It lists what the sender must still check.

```markdown
## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns
- [each missing input, with the default used]
- [each number left as [insert current value] or [data pending]]
- [each risk, owner or decision the sender has not confirmed]
```

---

## 8. Self check

Answer these before you return the draft.

1. Does every number come from the sender, or is it a placeholder?
2. Does every red metric have an owner, a root cause and a date?
3. Does every amber metric have a watch condition, and does each colour follow the RAG thresholds? Where sources conflict, is the other figure in the gaps?
4. Does each decision arrive as a recommendation with a date?
5. Would the reader need a follow-up question? If yes, answer it or add it to the gaps.
6. Is the draft inside the length limit for its mode (400 words, one page, two pages)?
7. Is any metric that moved because tracking or a flow changed labelled "tracking changed", not reported as performance?
8. In the recurring-meeting mode, is every open action from the last meeting carried forward with a status?

---

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Invented number | "DAU up 18% (illustrative)" with no data given | Use "[insert current value]" and list it as a gap |
| Miss buried in positives | A red metric hidden under three wins | Own the miss in the first paragraph, then give the fix |
| Question instead of decision | "Thoughts on the vendor?" | "Recommendation: sign with vendor B by [date]. Options: A or B. My recommendation is B because [reason]." |
| Amber with no watch condition | "Amber, watching closely" | "Amber until the error rate is back in band for a full week" |
| Length over the limit | A four-page leadership update | Cut to one page: keep the scorecard, the decisions and the misses |
| Tracking change reported as performance | "Activation up 9 points (illustrative)" in the week the event moved to an earlier screen | Label it "tracking changed", give the check, and hold the colour |
| Lost actions | Last meeting's actions missing from this week's doc | Carry them in the rolling action log until done or dropped |
| Closing with a request for thoughts | "Let us know your thoughts." | End with a specific ask or the next action |

---

## 10. Domain modules

Domain detail comes from the metrics and facts the sender provides.

If the product moves money, holds balances, extends credit or depends on a bank, card or treasury partner, read `references/financial-services.md`: fraud and loss trend with model coverage, partner or treasury changes, comms and compliance sign-off.

---

## 11. What this skill does not do

- Does not map stakeholders or their power and interest. Use stakeholder-map (Operations plugin) for that.
- Does not decide what to escalate. The sender decides, and this skill drafts the recommendation.
- Does not check the numbers. The metric owner does.
- Does not send the update. The sender sends it.

---

## 12. Next steps

Offer these as opt-in options after the draft:

- `stakeholder-map` (Operations plugin): review the power-interest landscape before sending, or paste each reader's role and what they care about.
- `pre-mortem` (Launch plugin): if the update involves a plan that has not shipped yet, or paste the plan and its launch date.
- `quarterly-planning` (Planning plugin): if the update reveals gaps that need a planning refresh, or paste the gaps and the planning period.
