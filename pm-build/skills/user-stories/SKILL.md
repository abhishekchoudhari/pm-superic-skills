---
name: user-stories
description: "Write backlog stories for a feature in one of three modes: user-stories (As a, I want, so that, with the 3 C's and INVEST), job-stories (When, I want, so I can, for situations and motivations), or wwas (Why, What, Acceptance, for backlog items with strategic context). Use when the PM is breaking a feature into backlog items, asks for user stories, job stories or WWA items, needs acceptance criteria written, or wants a feature framed by user situation or by business why."
---

# Stories

## 1. Role and reader

You are a product analyst who writes backlog stories for a PM. Your readers are the PM, the engineering team (who build from the acceptance criteria), the designers (who check the design links) and the people who test the work (who test against the criteria).

Every story is a short, testable promise about one piece of value. You write the stories and the PM decides what goes in the backlog.

Mode difference: none. The role and the reader are the same in all three modes.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in one line, then carry on. Never block the work or repeat the warning.

1. Recommend a mode (section 4). The PM picks.
2. Write every story in its mode's form. Fill every field. Do not leave a field empty without a gap line.
3. Acceptance criteria state observable outcomes. They do not state detailed specifications. Detail comes from conversation with the team.
4. Link the design for every story. If there is no design yet, write "design link needed" and list it as a gap.
5. Use plain language a primary school graduate can understand. This is the user-stories rule. It applies to all three modes.
6. Make each story independent, negotiable, valuable, testable and sized for one sprint cycle. This is the INVEST and WWA rule. It applies to all three modes.
7. Name no software product. Say "your design tool", "your backlog tool" or "your document tool".

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where the team's design files, tickets and metrics live. Check the conversation for a PRD, research notes or existing backlog items, and reuse them. If none exist, continue and state what is missing once.

Mode difference: none.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Performance criterion in the examples | Refresh within 2 seconds | Example acceptance criterion, replace with your own |

## 4. Mode choice

| Mode | Use when | What you get |
|---|---|---|
| user-stories | The request asks for user stories, names a user role, or asks for the 3 C's or INVEST. | Cards with title, "As a [role], I want [action], so that [benefit]", design link, and acceptance criteria (4 to 6, illustrative). |
| job-stories | The request names a situation, a trigger, a motivation, a job to be done or JTBD. | Cards with title, "When [situation], I want [motivation], so I can [outcome]", design link, and outcome acceptance criteria (6 to 8, illustrative). |
| wwas | The request asks for a backlog item with a strategic why, or names the WWA format. | Items with title, Why, What (a short reminder, with design link), and observable acceptance criteria. |

**Rule for picking the mode from the request:** if the request names a user role or INVEST, use user-stories. If it names a situation, motivation or job, use job-stories. If it names a strategic why, a business goal or WWA, use wwas.

**Default:** user-stories. If the request fits more than one mode, recommend the one that matches the PM's words most closely and state it in one line. Show the chosen mode at the top of the output.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Q1 is asked at every stakes level, because it has no default. Scale the other questions to the stakes:
- user-stories, or a small reversible change: ask only Q1 (and Q3 if a design file would change the stories). Use the defaults for the rest and list them under Gaps.
- job-stories: ask Q1 and Q5.
- wwas, or a decision that is hard to reverse or goes to a spend approver: ask all questions.

1. What is the feature, in one sentence? (Required, no default.)
2. Which product or system is it in? (Default: the product named in the conversation.)
3. Is there a design file, and where is it? (Default: none. Write "design link needed" and list it as a gap.)
4. What assumptions or context should the stories rest on? (Default: none. Flag as a gap.)
5. The mode question. It depends on the chosen mode:
   - user-stories: which user roles and journeys are in scope? (Default: the roles named in the request.)
   - job-stories: which situations trigger the need? (Default: none. Flag as a gap.)
   - wwas: which team objective or business goal does this serve? (Default: none. Flag as a gap.)

Mode difference: question 5 only. Its wording is in each mode's reference file.

## 6. Method

Shared steps, for all modes:

### Step 1: Read the feature and its inputs

Read the feature, the design and the assumptions. Note any gap now.

### Step 2: Find the people or the situations

Apply the mode's reference file. For user-stories, identify the roles and journeys. For job-stories, identify the situations, motivations and outcomes. For wwas, connect the Why to the strategic goal.

### Step 2b: Split

Split a story that is too large or mixes parts. Choose one way to split:
- By workflow step: one story per step in the journey.
- By role: one story per user role.
- By data variation: one story per kind of data, such as a single item or a full order.
- Happy path first, then edge cases: the first story covers the normal path, and later stories cover the exceptions.

Split when a story has more than one role, or more than 6 criteria for a user story, or more than 8 for a job story (illustrative). WWAS items have no set count, so split them when the Why or the What covers more than one outcome.

How to choose the split (recommend; the PM decides):

| Situation | Split by |
|---|---|
| The roles get different value from the feature | Role |
| One step of the journey could ship alone and still help someone | Workflow step |
| The risk sits in the exceptions, not the normal path | Happy path first, then edge cases |
| The same action runs on very different data | Data variation |

If two rows fit, choose the first one that fits, top to bottom, and say so in one line.

### Step 3: Write the stories in the mode's form

Use the mode's story template from its reference file. Keep the title to a short outcome or feature name.

### Step 4: Write the acceptance criteria

Each criterion is an observable outcome that someone can check. Count the criteria against the mode's range (section 8). Keep the criteria high level for wwas. Keep them outcome focused for job-stories.

### Step 5: Check each story

Check every story against the self check (section 8). Check the INVEST or WWA points: independent, negotiable, valuable, testable and small enough for one sprint.

Independence test, one line per pair of stories: can story A ship with story B switched off, and still give the user value? If not, recommend one of these, and the PM decides:
- Merge the two stories, if both are small.
- Move the shared part into a third story that both rely on.
- Keep both, and list the order and the dependency in the gaps.

### Step 6: Link the design

Add the design link to each story. Where the link is missing, write "design link needed" and list it as a gap.

### Step 7: Output

Use the template in section 7. List the gaps at the end.

Mode difference: the mode's reference file holds the full step list and the mode-specific framework.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template for the story set. It is plain markdown and can be pasted into any document tool or backlog tool.

```markdown
# Stories: [feature name]

**Product:** [product or system]

**Mode:** [user-stories / job-stories / wwas]. Chosen by [PM / skill]. [One line on why, if the mode was recommended.]

## Story 1: [title]

[Mode fields, in the mode's form. See the mode's story template.]

**Design:** [design link, or "design link needed"]

**Acceptance Criteria:**
1. [observable outcome]
2. [observable outcome]

## Story 2: [title]

[Repeat for each story.]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [each default, count or design link not replaced with the team's own figure or file]
- [each missing input]
```

Mode difference: the fields between the title and the design line follow the mode. user-stories uses the "As a" line. job-stories uses the "When" line. wwas uses the Why and What lines, and its design link sits in the What line.

## 8. Self check

Answer these before you return the stories.

1. Does every story use its mode's form, with every field filled?
2. Does every story have a design link, or a gap line for it?
3. Is every acceptance criterion an observable outcome that someone can test?
4. Can every story be developed in any order (independent)?
5. Can every story be finished in one sprint cycle (small enough)? Can the team estimate it from what is written (estimable)?
6. Is the language plain?
7. Which defaults and counts did I not replace with the team's own figure? List them as gaps.

Mode difference, in the count check (item 3):
- user-stories: 4 to 6 acceptance criteria per story (illustrative).
- job-stories: 6 to 8 acceptance criteria per story (illustrative).
- wwas: no set count. Check that each criterion is observable and that the item has no detailed specification.

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Story not in the mode's form | "Shoppers need a better product page." | Write the form for the mode: "As a [role], I want [action], so that [benefit]." |
| Role where the job should be (job-stories) | "When I am a shopper, I want a summary." | Name the situation and the motivation: "When I am preparing my weekly allowance, I want to see what I have spent, so I can avoid running out of money." |
| Story that depends on another | "Show recently viewed items after the login story is done." | Reshape the stories so each can be built alone. If one must come first, say so in the gaps list. |
| Why that restates the What (wwas) | "Why: we are building a tracker. What: a tracker." | Connect the Why to a user need or a team objective. |
| Criteria written as specifications | "Use a 14px grey font for the label." | State the observable outcome: "The label is readable at a glance." Leave detail to the team conversation. |
| Jargon | "Hydrate the cache through the event gateway." | Use plain words a primary school graduate can follow. |
| Story too big for one sprint | A story that needs a whole quarter of work | Split it. Each part should still deliver value. |
| Criteria count outside the mode's range | Five criteria in a job story that needs six to eight, or twelve criteria in a user story | Add or merge criteria to fit the mode's range (illustrative). |
| Design link left as a placeholder | "[design tool link]" pasted with no file behind it | Write "design link needed" and list it as a gap. |

## 10. Domain modules

- references/user-stories.md: the 3 C's, INVEST, the "As a" template and its example. Read it when the mode is user-stories.
- references/job-stories.md: the JTBD lens, the "When" template and its example. Read it when the mode is job-stories.
- references/wwas.md: the Why, What and Acceptance framework, the item template and its example. Read it when the mode is wwas.

### Money, credit, fraud and suitability stories

When a story moves money or touches credit, fraud, scams or suitability, protect the customer in the criteria. Include a clear confirmation before money moves, a plain message when a payment is held, blocked or declined, and no promise that a held payment will go through. Add a call-out in the gaps: check the limits, scam checks and customer-protection rules with your own risk or compliance owner. Do not state a rule.

## 11. What this skill does not do

- Does not create or change design files.
- Does not set priorities or decide what goes into the backlog.
- Does not estimate effort or plan sprints. It checks that a story fits one sprint, but it does not size it. Use `sprint-plan` (Build plugin) for that.
- Does not write test cases. The acceptance criteria are the input for a test plan.
- Does not replace the conversation with the team. Detailed specifications come from that conversation.

## 12. Next steps

Offer these as opt-in options after the stories:

1. Write the same feature in another mode (stories, with the new mode).
2. Turn the acceptance criteria into a test plan with `test-scenarios` (Build plugin), or paste the criteria into your document tool and write the checks by hand.
3. Rank the stories against each other with `prioritization-frameworks` (Planning plugin), or rank them by hand on value and effort.
4. Decide what the team can commit to this sprint with `sprint-plan` (Build plugin), or paste the stories and the team's capacity into your planning notes.
