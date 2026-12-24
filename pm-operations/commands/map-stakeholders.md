---
description: Use when a project or launch needs stakeholder planning. Scores stakeholders on power and interest, groups them in a four box grid and writes a communication plan for each group.
argument-hint: "<project, initiative, or launch>"
---

# /pm-operations:map-stakeholders: Stakeholder Mapping and Communication Plan

List the people who can help or hurt an initiative, score them on power and interest, and plan how often and how to talk to each group.

## Invocation

```
/pm-operations:map-stakeholders New analytics platform launch
/pm-operations:map-stakeholders Pricing model change affecting all customers
/pm-operations:map-stakeholders [upload a project brief or org chart]
```

## Workflow

### Step 1: Understand the initiative

Ask one batch of at most five questions, each with a default. Quick map asks only the first and the fourth.
- What is the initiative, and what do you need from stakeholders (approval, budget, people, adoption)? (required, no default)
- Who is the sponsor, and who makes the final call? (default: your manager sponsors and decides)
- Do you have an org chart, roster or list of names? (default: none, roles are inferred and marked inferred)
- Is anyone known to oppose it, be overloaded, or be hard to reach? (default: none known)
- Which phase are you in, and when is the next milestone? (default: unknown, recheck in six weeks, illustrative)

Default depth: Quick map (list, scores, four group grid). Recommend Standard plan (adds the communication plan, a load check and conflicts) for eight or more stakeholders or when another team must approve. Recommend Full plan (adds stance and a dated 30 day calendar) when a high power stakeholder opposes the work or the launch is within six weeks (illustrative). The PM picks.

### Step 2: List the stakeholders

Start with who the PM names, then check for gaps:
- **Inside the company**: engineering, design, QA, data, legal, finance, marketing, sales, support, leaders
- **Outside**: customers, partners, vendors, regulators, board members
- **Often forgotten**: neighbouring teams, on-call engineers, customer success, documentation

### Step 3: Score and place

Apply the **stakeholder-map** skill (Operations plugin). Score each person 1 to 5 on power and on interest, with a short reason. A 4 or 5 is High, and a 1 or 2 is Low. For a 3, ask whether this person can stop the initiative alone (power), or whether their weekly work changes in the next six weeks (interest, illustrative). Then place each person in a group:

```
                      LOW INTEREST        HIGH INTEREST
      HIGH POWER      KEEP SATISFIED      MANAGE CLOSELY
      LOW POWER       MONITOR             KEEP INFORMED
```

### Step 4: Write the plan

Quick map returns the scores and groups table and the Gaps and unknowns list. Standard plan adds the communication plan, the weekly load, Conflicts and Risks if neglected. Full plan adds the stance and the 30 day calendar.

```
# Stakeholder map: [initiative]

**What we need from stakeholders:** [approval, budget, people, adoption]

**Sponsor:** [role]. **Final decision:** [role].

## Scores and groups

| Stakeholder | Role | Power (1 to 5) | Interest (1 to 5) | Reason | Group | Inferred? |
|---|---|---|---|---|---|---|

## Communication plan

| Stakeholder | Role | Power | Interest | Strategy | Frequency | Channel | Key Message |
|---|---|---|---|---|---|---|---|

Weekly load: [hours] against a limit of [hours].

## Conflicts

| Decision | Position A | Position B | Who decides | Alignment step |
|---|---|---|---|---|

## Risks if neglected

- [stakeholder]: [risk]

## Stance and 30 day calendar (Full plan only)

## Choices recorded

- [any recommendation the PM set aside: the choice and its owner, one line]

## Recheck date

[date or phase change]

## Gaps and unknowns

- [each inferred stakeholder, each default frequency not replaced, each missing name]
```

Save as markdown.

### Step 5: Offer next steps

- "Want me to **draft the first update** for the Manage Closely group with `executive-stakeholder-update` (Operations plugin)?"
- "Should I **set up the weekly 1:1 rhythm** with `team-meeting-rhythm` (Operations plugin)?"
- "Want me to **run a pre-mortem on losing a key stakeholder** with `pre-mortem` (Launch plugin)?"

## Notes

- Manage Closely is where most of your time and goodwill go, so keep that group small.
- In the Full plan, record a stance (supportive, neutral, resistant) with evidence for each Manage Closely stakeholder.
- Remember downstream teams. Support, documentation and sales enablement are often surprised by a launch.
- Revisit the map when the project changes phase, because interest moves.

If the Launch plugin is not installed: `/plugin install pm-launch@pm-superic-skills`, or list the three biggest risks yourself.
