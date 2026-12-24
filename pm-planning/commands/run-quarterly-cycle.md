---
description: "Run the quarterly planning sequence at the start of a quarter: set team OKRs, turn them into an outcome roadmap, and draft the stakeholder update in one pass."
argument-hint: "<team or product area> <quarter>"
---

# Run Quarterly Cycle

You are running the Q-start planning sequence. Three skills in order: OKRs first (what we're committing to), outcome roadmap second (how the backlog supports those OKRs), stakeholder update third (communicating the plan). The output of each step feeds directly into the next.

Apply this workflow to the team and quarter the PM names.

---

## Context intake

Ask one batch, and only what the PM has not already said. Defaults: last quarter unknown (listed as a gap), audience direct manager.
1. What team / product area is this for?
2. What are the company-level objectives this quarter? (the OKRs your team OKRs must align to)
3. What is the current quarter and year?
4. What did we commit to last quarter, and how did we do? (brief summary, 2-3 sentences)
5. Who is the primary stakeholder audience for the update? (direct manager / VP / board / cross-functional)

Store as **Q-Plan Context**.

---

## Step 1: OKR planning

Apply the **brainstorm-okrs** skill (Planning plugin).

Using Q-Plan Context:
- Generate 3 OKR set options aligned to company objectives
- For each option: 1 qualitative Objective + 3 measurable Key Results
- Include baseline, target, date, data source and owner for each KR, and tag each Commitment or Learning milestone (at most one learning milestone per set)
- Recommend one set, with its tradeoff. The PM decides

Ask PM: "Which OKR set do you want to go with, or should we blend elements?"
Record chosen OKRs as **Q-OKRs** in Q-Plan Context.

---

## Step 2: Outcome roadmap

Apply the **outcome-roadmap** skill (Planning plugin).

Using the chosen Q-OKRs:
- Take the PM's current feature/initiative list (ask: "What is currently on your roadmap or backlog for this quarter?")
- Reframe each initiative as an outcome statement: "Enable [segment] to [outcome] so that [business impact]"
- Map each outcome to the OKR it supports
- Identify any backlog items that don't map to any OKR (candidates for deferral). Keep obligations as stated with an owner and a date, and attach enablers to the outcome they enable
- Flag gaps: OKRs with no roadmap initiative backing them

Recommend Standard depth for both skills, because the output goes to stakeholders. The PM picks.

Output: Outcome roadmap table with OKR mapping. Label each original item Keep, Merge, Park or Later; items with no OKR are listed as Park or Later candidates. Keep three to five outcomes for the quarter (illustrative).

---

## Step 3: Stakeholder update

Apply the **executive-stakeholder-update** skill (Operations plugin).

Using Q-Plan Context (audience) + Q-OKRs + Outcome roadmap:
- Pick the mode from the audience: direct manager is MODE A (under 400 words); VP or CPO to CEO or leadership is MODE B (one page: headline, scorecard, initiatives, misses, decisions needed); board is MODE C (two pages: executive summary, business performance, priorities, decisions required)
- Pre-populate with: last quarter result (from Q-Plan Context), this quarter OKRs, roadmap highlights
- Ask PM for: top 2 risks this quarter, what help/unblocking you need from stakeholders

Output: the stakeholder update, formatted for the PM to review and send.

---

## Completion

After Step 3: "Quarterly cycle complete. Your Q-plan pack:
- OKRs: [summary]
- Outcome roadmap: [attached]
- Stakeholder update: [attached]

For sprint planning within this quarter, run `/pm-build:run-sprint` in plan mode."

If the Operations or Build plugin is not installed: `/plugin install pm-operations@pm-superic-skills` or `/plugin install pm-build@pm-superic-skills`, or paste what you have.
