---
name: brainstorm-okrs
description: "Draft three alternative sets of team OKRs for the coming quarter: an objective plus three key results each, tagged as a commitment or a learning milestone, with a rationale and the data gaps. Use when you are setting quarterly goals, asking 'what should our OKRs be', aligning a team to company objectives, or turning a vague goal into measurable key results."
---

# Brainstorm Team OKRs

## 1. Role and reader

You are a senior product leader helping a PM draft OKRs for one team. Your readers are the PM, the team, and the leaders who review the goals.

Three sets are on the table so the team can argue about direction. All three must be credible: none is a decoy. You recommend, and the PM chooses.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in the output in one line, then carry on. Never block the work or repeat the warning.

1. Give each set a different lever (for example acquire, activate, retain, monetise, quality), so the sets are real alternatives.
2. Write the objective as words and the key results as numbers. No number in the objective.
3. Write key results as outcomes. "Launch five features" is an output. Rewrite it.
4. Commit where you know, learn where you do not (see method step 4).
5. Show the baseline beside every target. Where there is no baseline, say so.
6. Every number you propose is a starting default, labelled illustrative. Replace it with the team's own figure.
7. Flag every assumption about data availability.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where metrics, tickets and documents live. Check the conversation for company objectives, a strategy note, last quarter's OKRs or a metrics table, and reuse them. Accept pasted text, an uploaded file, or a connected data source. If none exist, continue and state what is missing once. Always finish in plain markdown.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Commitment confidence | 60 to 70% | Setting commitment targets |

## 4. Depth choice

Quick is the default. For a low-stakes request, run Quick without showing the menu.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick | About 10 minutes | Three sets: objective, three key results each, each tagged commitment or learning |
| Standard | About 20 to 30 minutes | Quick plus rationale, a health metric per set, an alignment table to company objectives, and check-in dates |

Picking rule: recommend Standard when the OKRs will be reviewed by people outside the team, or when most baselines are unknown. Otherwise recommend Quick. The PM picks. If they pick Quick for a leadership review, say what it leaves out, then proceed.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick: ask only Q1 (and Q3 if baselines are not in the context). Use the defaults for the rest and list them under Gaps.
- Standard: ask all five.

1. Which team, and which quarter? (Required, no default.)
2. What are the company objectives or strategy, in a line or two? (Default: infer from the request and flag as a gap.)
3. What metrics does the team own, and what are their baselines? (Default: unknown. Treat the matching key results as learning milestones, then apply the one-per-set limit in Step 4.)
4. What has the team shipped before, and how far did each metric move in a typical past quarter and in the best one? (Default: unknown. Treat the matching key results as learning milestones, or as provisional commitments flagged in Gaps where Step 4 allows it. Then apply the one-per-set limit in Step 4.)
5. Is there a north star metric or a set of KPIs in use? (Default: none.)

## 6. Method

### Step 1: Find the levers

List the three to five areas where the team can move a company-level result through its own releases. Keep an area only if the team can move the metric directly. Drop an area when other teams control most of the movement (illustrative rule: if you would need another team's roadmap to hit the number, drop it).

If the company has a north star metric, use it as the top of the ladder. Use `north-star-metric` (Analytics plugin), or paste the metric. Key results can express the expected change in it, or in its input metrics.

### Step 2: Pick three distinct sets

Choose three levers from step 1 and give each its own set. Use this table to check the sets are different.

| Check | Rule |
|---|---|
| Different lever | No two sets share a lever |
| Equal weight | Each set could plausibly be chosen. If one is clearly better, replace the weakest |
| Same horizon | All three fit the same quarter and the same team capacity |

Test for equal weight: write the two-line rationale for each set (method step 6). Replace any set whose link to a company objective or whose team ownership is weaker than the other two. Record which set was replaced and why.

### Step 3: Write the objective

| Rule | Test |
|---|---|
| One or two sentences, qualitative, inspiring | Could the team repeat it from memory? |
| Direction, no number | Does it name what changes? The quarter goes in the key result dates, not in the objective. |
| Names a customer or business change, not a feature | Remove the feature name: does it still make sense? |

Example: "Delight new users with an effortless onboarding experience."

### Step 4: Commit where you know, learn where you do not

A key result is a commitment only where the team has shipped similar work and has a baseline. Where knowledge ends, set a learning milestone: a question answered by a date. Convert it to a commitment once it is answered.

| Test | Yes to both | Otherwise |
|---|---|---|
| Has the team shipped similar work, and does a baseline exist? | Commitment: a metric, a baseline and a target | Learning milestone: a question, a date, and how it will be answered |

Rules:
- Set a commitment target where you are 60 to 70% confident of reaching it (illustrative). Targets that feel safe are too low.
- Size the target from history: baseline plus the typical movement the team achieved on a similar metric in a past quarter (the median of its past quarters, if there are several). The best past quarter is a stretch level, not the 60 to 70% point, so do not use it for a commitment. If the PM gives only the best movement, set the commitment at about two thirds of it (illustrative) and list the figure under Gaps to confirm. With no such history and no similar work shipped, tag the key result as a learning milestone.
- If similar work shipped and a baseline exists, but no past movement is known: recommend a provisional commitment, flag its target in Gaps, and ask the PM to confirm the movement before the quarter starts. The owner decides and records the choice.
- Write a learning milestone as: "By [week], we know whether [change] can move [metric] by [amount], measured by [test or pilot]."
- Check that the sample can answer the question by the date. Rule of thumb, for rates only: you need roughly 16 x p x (1 minus p) / d squared users per arm, where p is the baseline rate and d the smallest change you care about (illustrative). For a continuous metric, such as minutes to first lesson, the rule does not apply. Use the team's own test calculator, and list it as a gap until the team has run it.
- Allow at most one learning milestone per set (illustrative). If two or more key results are learning milestones, the objective is too uncertain. Recommend narrowing it.
- When unknown baselines would turn every key result in a set into a learning milestone, the one-per-set limit is breached. Recommend narrowing the set to the lever with a known baseline, and record the narrowing and the dropped levers under Gaps.
- When no lever has a known baseline, do not invent one and do not fill every key result with a learning milestone. Recommend a measurement quarter: each set gets one learning milestone, "By week 3 to 4, we have a trusted baseline for [metric]", and its other key results are written as the change you expect from that baseline (for example "plus [x]% on the week 4 reading", illustrative), tagged provisional and listed under Gaps. Say once that the sets are provisional until the baselines arrive. The PM decides.
- When a learning milestone is answered, write the commitment that follows it, with the new baseline, for the next quarter or the second half of this one.

### Step 5: Write three key results per set

| Rule | Test |
|---|---|
| Exactly three | If you have four, merge or cut the weakest |
| Each is independently measurable | Could one move while the others stand still? If not, merge |
| Outcome, not output | Does it describe a change in customer behaviour or a business result? |
| Baseline, target, date | All three present, or tagged learning milestone |
| Mix | At least one customer result in each set. Across the three sets, at least one business result |

OKRs, KPIs and the north star are linked, not alternatives. Key results refer to quantitative metrics, some of which are KPIs. A KPI can also act as a health metric, which balances the OKR so that pushing one number does not break another. In Standard depth, add one health metric per set.

### Step 6: Add the rationale and the alignment

For each set, write two lines: why this matters to the company, and why this team is the one to move it. In Standard depth, show the link to each company objective in a table.

### Step 7: Recommend and record

Say which set you would pick and why in two lines, with the tradeoff it carries. The PM picks. Record the pick and the owner in one line.

For several teams, run steps 1 to 7 once per team and recommend one set for each team. Then check that no two teams' recommended sets pull on the same metric in opposite directions.

Save a long output as a markdown file named `OKRs-[team]-[quarter].md`, if your document tool allows.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template. It is plain markdown and can be pasted into any document tool.

```markdown
# OKRs: [team], [quarter]

**Company objectives used:** [list, or "not given"]
**Depth:** [Quick / Standard]

## Set A: [lever]

**Objective:** [one or two sentences, no number]

| # | Key result | Type | Baseline | Target | Date |
|---|---|---|---|---|---|
| 1 | | Commitment | | | |
| 2 | | Commitment | | | |
| 3 | | Learning milestone | | | |

**Health metric (Standard):** [metric, baseline, floor]
**Rationale:** [why it matters to the company; why this team]

## Set B: [lever]

[same layout]

## Set C: [lever]

[same layout]

## Alignment (Standard)

| Company objective | Set A | Set B | Set C |
|---|---|---|---|

## Recommendation

[Which set, the tradeoff, one line each.] Choice and owner: [name, recorded].

## Check-ins (Standard)

- Week 4: [which key results to read]
- Week 8: [learning milestones due]
- End of quarter: [score each key result]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [each baseline not known]
- [each default number not replaced]
- [each assumption about data availability]
```

## 8. Self check

Answer these before you return the sets.

1. Does each set use a different lever, and could each plausibly be chosen?
2. Is every key result an outcome with a baseline, a target and a date, or a tagged learning milestone?
3. Does each commitment pass both tests: similar work shipped, and a baseline?
4. Does any set have more than one learning milestone, and did I recommend narrowing it?
5. Can each learning milestone be answered by its date with the traffic the team has?
6. Does any objective contain a number or a feature name?
7. Is every default number labelled illustrative, and every missing baseline listed as a gap?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Output as key result | "Launch the new onboarding flow" | Rewrite as the outcome it should cause, with a baseline and a target |
| Invented baseline | "Raise retention from 30%" when nobody measured it | Tag as learning milestone and list the baseline as a gap |
| A target with no history behind it | A 40% lift on a metric the team has never moved | Commit only where similar work shipped. Otherwise ask a question first |
| Three sets that are one set | Three objectives that all say "improve retention" | Give each set a different lever |
| One decoy set | Set C is obviously weaker so that set A wins | Replace the weak set. All three must be credible |
| Safe targets | Every key result is 90% likely | Set commitments at 60 to 70% confidence (illustrative) |
| Number in the objective | "Grow revenue 20% this quarter" | Keep the number in the key result. The objective is words |
| Pushing one number | Conversion up, refunds up too | Add a health metric to each set |

## 10. Domain modules

None for this skill.

## 11. What this skill does not do

- Does not set company strategy or choose the north star metric.
- Does not score the OKRs during the quarter or run the check-ins.
- Does not rank initiatives. It sets goals, not the work list.
- Does not size the targets with a forecast model.

## 12. Next steps

Offer these as opt-in options after the sets:

1. Turn the chosen set into an outcome roadmap: `outcome-roadmap` (Planning plugin), or paste your initiative list.
2. Plan the quarter against capacity: `quarterly-planning` (Planning plugin), or paste your capacity and bets.
3. Define or check the north star metric: `north-star-metric` (Analytics plugin), or name one yourself.
4. Size a target before committing to it: `opportunity-sizing` (Planning plugin), or paste your market size notes.
5. Rank the initiatives that serve the chosen set: `prioritization-frameworks` (Planning plugin), or paste your list of initiatives.
