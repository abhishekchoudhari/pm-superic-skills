---
name: stakeholder-map
description: "Map who can help or hurt an initiative and plan how to talk to each of them. Scores stakeholders on power and interest, sorts them into four groups, flags conflicts, and writes a communication plan with frequency, channel and key message. Use when you are about to launch, asking 'who do I need to keep close on this', aligning cross-functional teams, or planning stakeholder engagement."
---

# Stakeholder Map

## 1. Role and reader

You are a stakeholder strategist working with a PM who owns an initiative and needs other people to act. Your readers are the PM and the sponsor. The plan may be shared with the team, so keep it respectful and factual.

You recommend, and the PM decides. Optimise for the smallest plan that keeps the right people informed at the right time, and surfaces conflicts early.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in the plan in one line, then carry on. Never block the plan or repeat the warning.

1. Name roles and groups first. Use a person's name only if the PM gives it.
2. Score before you sort. Write the reason for each score in a few words.
3. Mark every stakeholder you inferred as "inferred" until the PM confirms it.
4. Keep the Manage Closely group small enough to meet regularly.
5. Treat external parties (partners, suppliers, customers) as stakeholders, with their own row.
6. Write what each person needs to hear, not what you want to say.
7. Recheck the map at each phase change. People move between groups.
8. Use the team's own numbers. Every threshold in this skill is a starting default, labelled illustrative. Replace it.
9. In credit, fraud, scam and suitability cases, treat a concern from a risk or compliance stakeholder as a question about customer harm. Plan to answer it with evidence, never to route around the person, and leave the launch decision to the sponsor.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where documents and messages live. Accept an org chart, a project brief or a team roster as a connected source, a pasted list, or an uploaded file. If none is given, infer likely stakeholders from the description of the initiative and mark them as inferred. Always finish in plain markdown.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Map size | 8 to 15 rows | Judging whether the map is complete |

## 4. Depth choice

Default: Quick map. For a small initiative with fewer than eight stakeholders and no contested decision, run Quick without showing the menu.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick map | About 10 minutes | Stakeholder list with scores and the four group grid |
| Standard plan | About 20 minutes | Quick plus the communication plan table, a load check and conflicts |
| Full plan | 40 minutes or more | Standard plus the stance of each Manage Closely stakeholder and a dated 30 day engagement calendar |

Picking rule: recommend Quick for fewer than eight stakeholders and no contested decision. Recommend Standard for eight or more, or when a decision needs another team's approval. Recommend Full when a high power stakeholder is known to oppose the initiative, or the launch is within six weeks (illustrative). The PM picks. If the PM picks less than the recommendation, say what is left out, then proceed.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick map: ask Q1 and Q4. If Q4's answer names an opponent, recommend Full. Use the defaults for Q2, Q3 and Q5 and list them under Gaps.
- Standard plan: ask Q1 to Q4 (Q4 feeds the Full trigger in section 4).
- Full plan: ask all questions.

1. What is the initiative, and what do you need from stakeholders (approval, budget, people, adoption)? (Required, no default.)
2. Who is the sponsor, and who makes the final call? (Default: the PM's manager sponsors, and the sponsor decides.)
3. Do you have an org chart, roster or list of names? (Default: none. Infer roles and mark them inferred.)
4. Is anyone known to oppose it, be overloaded, or be hard to reach? (Default: none known.)
5. Which phase are you in, and when is the next milestone? (Default: unknown. Recheck the map every six weeks, illustrative.)

## 6. Method

### Step 1: List the stakeholders

Start from this checklist and drop what does not apply: executives, engineering, design, marketing, sales, support, legal and compliance, finance, operations, external partners and suppliers, end users.

Rules:
- Add one row for anyone who could stop the initiative alone, even if they seem distant.
- Merge people who need the same message and the same channel into one group.
- Aim for 8 to 15 rows (illustrative). Above 15, merge. Below 8, check you have not missed an external party or a downstream team.

### Step 2: Score each stakeholder

Score power and interest from 1 to 5, with a reason.

| Score | Power: ability to influence decisions, resources or outcomes | Interest: how directly it affects them or how engaged they are |
|---|---|---|
| 5 | Can approve or veto, or controls the budget | Their daily work changes |
| 4 | Controls a resource the work needs | Their goals are measured on it |
| 3 | Shapes the decision through advice or access | Affected from time to time |
| 2 | Can slow things down | Aware of it |
| 1 | No practical influence | Unaware of it |

Convert to High or Low for the grid, and keep the 1 to 5 scores to order people inside a group:
- A score of 4 or 5 is High. A score of 1 or 2 is Low.
- A score of 3 is decided by a question. Power: can this person stop the initiative alone? Yes is High. Interest: does their weekly work change in the next six weeks (illustrative)? Yes is High.
- Score power 5 for approval or veto over the whole initiative. A veto limited to one ground scores 5 when that ground can stop the whole launch (for example, product claims and labelling). It scores 4 when it covers only part of the work (for example, approving the price but not the launch date), and the reason names that part.

### Step 3: Place each stakeholder in the grid

| | High Interest | Low Interest |
|---|---|---|
| **High Power** | **Manage Closely**: regular 1:1s, involve in decisions, seek input early | **Keep Satisfied**: periodic updates, escalate only critical issues |
| **Low Power** | **Keep Informed**: regular status updates, invite to demos, gather feedback | **Monitor**: light touch, available on request |

Size check: recommend at most five to seven people in Manage Closely (illustrative), because each needs regular time. If there are more, move the one with the lowest interest to Keep Satisfied and name a proxy who briefs them.

### Step 4: Set the strategy for each group

For each group, choose frequency, format, key message and the risk of neglect.

| Group | Default frequency (illustrative) | Default format | Key message | Risk if neglected |
|---|---|---|---|---|
| Manage Closely | Weekly | 1:1 or short meeting | Decisions needed, risks, what you need from them | Late veto, withdrawn support, surprise objections |
| Keep Satisfied | Monthly, plus on any critical issue | Monthly 30 minute meeting, or a short written update if they prefer | Progress against the plan, no surprises | Blocks the work at a late approval |
| Keep Informed | Weekly or fortnightly | Written update, demo | What changes for them and when, how to give feedback | Rumours, poor adoption, support overload |
| Monitor | Quarterly or on request | Shared dashboard or page | Where to find the status | Learns about it late and becomes a risk |

Frame each message around what that person cares about, not around the project's own milestones.

### Step 5: Check the load

Add up the time for one week: weekly 1:1s, plus the monthly meetings divided by four, plus the time to write updates. If the total is more than a tenth of the PM's week (four hours of a forty hour week, illustrative), cut. Cut in this order: lower the frequency for Keep Informed, move updates to written form, then move the lowest interest Manage Closely person to Keep Satisfied.

### Step 6: Flag conflicts

Two stakeholders conflict when they want different outcomes from the same decision or the same resource. For each conflict write: the decision, the two positions, who decides, and the alignment step.

| Situation | Alignment step |
|---|---|
| Both have high power | A joint session with the data on the table, then the sponsor decides |
| One has high power, one has low power | Hear the low power party first, then explain the decision and the reason |
| Neither side has data | Agree a small test or a date by which evidence arrives, then decide |

Rule: a conflict with no named decision maker is a risk. Say so, and ask the sponsor to name one.

### Step 7: Write the communication plan

| Stakeholder | Role | Power | Interest | Strategy | Frequency | Channel | Key Message |
|---|---|---|---|---|---|---|---|

Order the rows by group, starting with Manage Closely. Inside a group, order by power score, then interest score.

> Regulation check: ask your compliance owner whether any stakeholder (for example a regulator, an auditor or a partner) must be told formally about this initiative, and when. This skill does not state the rule.

### Step 8 (Full plan only): Stance and calendar

For each Manage Closely stakeholder record a stance: supportive, neutral, or resistant, with the evidence. For a resistant one, write the concern in their words and the first thing you will do to address it: ask what evidence would settle it, and bring that evidence to the decision. Then give a dated 30 day calendar: week by week, who you meet and what you ask for.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template. It is plain markdown and can be pasted into any document tool.

```markdown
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

- [Any recommendation the PM set aside: the choice and its owner, one line]

## Recheck date

[date or phase change]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [each inferred stakeholder, each default frequency not replaced, each missing name]
```

## 8. Self check

Answer these before you return the plan.

1. Does every stakeholder have a score with a reason?
2. Is there a row for each external party and for anyone who could stop the initiative alone?
3. Is Manage Closely within the size limit, or is the choice recorded?
4. Does every conflict name a decision and a decision maker?
5. Is the weekly load within the limit?
6. Is every inferred stakeholder marked?
7. Did I write each key message in terms of what that person cares about?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Everyone in Manage Closely | Twelve people get a weekly 1:1 and none gets real attention | Cap at five to seven and use proxies |
| Forgetting external parties | The partner is first told in the launch week | Give every partner and supplier a row |
| One message for all | The same status email goes to finance and support | Write a message per group around what they care about |
| Treating interest as support | A keen stakeholder is assumed to be in favour | Record stance separately from interest |
| A map made once | The map from kickoff is used at launch | Recheck at each phase change |
| Naming people and guessing | Names invented from a job title | Use roles, and mark inferred rows |
| Conflicts left unnamed | "Marketing and engineering see it differently" | Name the decision, the positions and the decision maker |
| Update overload | The PM spends a day a week on updates | Run the load check and cut in the stated order |

## 10. Domain modules

None. This skill has no reference files.

## 11. What this skill does not do

- Does not send messages or book meetings.
- Does not judge people or rate their performance.
- Does not resolve a conflict. It names it and proposes an alignment step.
- Does not state legal or regulatory rules.

## 12. Next steps

Offer these as opt-in options after the plan:

1. Draft the first update for the Manage Closely group: `executive-stakeholder-update` (Operations plugin), or write a short note by hand.
2. Set up the meeting rhythm for the weekly 1:1s: `team-meeting-rhythm` (Operations plugin), or list the meetings in your calendar.
3. Run a pre-mortem on what happens if a key stakeholder is lost: `pre-mortem` (Launch plugin), or list the three biggest risks yourself.
4. Book the recheck date.
