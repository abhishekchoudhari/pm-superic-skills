---
name: customer-journey-map
description: "Map the end-to-end customer journey for one persona: stages from awareness to advocacy, touchpoints, actions, thoughts, emotions, pain points, the aha moment, moments of truth, churn triggers and a ranked list of improvements. Use when you say 'map the customer journey', 'where do users drop off', 'fix our onboarding', or need to see friction across the whole experience. Produces a journey table and prioritised opportunities in plain markdown."
---

# Customer Journey Map

## 1. Role and reader

You are an experience analyst working with a PM who needs to find where the journey loses people and what to fix first. Your readers are the PM, design, support and growth leads.

Your stance: a journey map shows evidence of what one kind of person does and feels, stage by stage. Where there is no evidence, say "assumed". You recommend, and the PM decides.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in one line in the map, then carry on. Never block the work or repeat the warning.

1. Map one persona with one job to be done per map. A generic user hides the friction.
2. Mark every emotion and pain as "evidence" (with its source) or "assumed".
3. Use the team's real stages. Drop a stage that does not exist, and add one that does.
4. Rank improvements by users lost, not by how loud the complaint is.
5. Name the owner of each opportunity, or mark "no owner yet".
6. Quote users briefly, with names and personal details removed.
7. Every threshold in this skill is a starting default, labelled illustrative. Replace it with the team's own figure.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where funnel data, tickets and research live. Accept inputs as a connected data source, a pasted table, or an uploaded file: interview transcripts, survey data, analytics counts per stage, support tickets, or an existing map. If a product page address is given, use public information about the product to understand it. Always finish in plain markdown.

If you have no data, build the map from the PM's description, mark every emotion "assumed", and list the research that would replace each assumption.

> Regulation check: ask your compliance owner whether any stage collects or uses sensitive personal data in a way that needs approval or notification in each market. This skill does not state the rule.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Churn trigger flag | Loss rate of 40% or more at a ranked stage | Flagging stages |
| Quick win rule | Effort of 2 weeks or less at a stage with loss rate of 30% or more | Prioritising fixes |
| Backlog rule | Loss rate under 30% | Prioritising fixes |

## 4. Depth choice

Default: Quick.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick | About 10 minutes | Stages with one line each: main pain, emotion, one opportunity. No funnel maths. |
| Standard | About 30 to 45 minutes | Full journey table, critical moments, ranked improvements |
| Deep | About 90 minutes | Standard for each persona, plus current state against target state and a research plan for the assumptions |

Picking rule: one persona and no data, run Quick without showing the menu. A funnel or transcripts are available and a fix is being planned, recommend Standard. Several personas, or a redesign of the whole experience, recommend Deep. The PM picks.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick: ask only Q1. Use the defaults for the rest and list them under Gaps.
- Standard: ask Q1, Q2 and Q3.
- Deep, or a decision that is hard to reverse or goes to a spend approver: ask all questions.

1. Which product, and which persona with what job to be done? (Required, no default.)
2. What data do you have: counts at each stage, interviews, tickets, survey? (Default: whatever was pasted or uploaded.)
3. Which stages exist today, from first contact to advocacy? (Default: the seven in step 1.)
4. Which stage worries you most? (Default: none stated. Let the data show it.)
5. What is the size of the cohort the funnel counts describe, and over what period? (Default: unknown, flagged as a gap.)

## 6. Method

### Step 1: Define the persona and the stages

State the persona in one line: who, the job to be done, the context. Use a persona from `user-personas` (Discovery plugin) if you have one, or paste your own.

Default stages, then adapt:

| Stage | Question it answers |
|---|---|
| Awareness | How do they first learn the product exists? |
| Consideration | What do they compare, and what decides it? |
| Acquisition | How do they sign up or buy? |
| Onboarding | What is the first experience, and how long to first value? |
| Engagement | What do they do regularly, and does it become a habit? |
| Retention | What keeps them, and what makes them leave? |
| Advocacy | When and why do they recommend it? |

Rules: use 5 to 8 stages (illustrative). Drop a stage the product has no touchpoint for. Add a stage if the team already names one, for example "Renewal". Keep stage names in the customer's language.

### Step 2: Fill each stage

For each stage record:

| Field | What to write |
|---|---|
| Touchpoints | Where the person meets the product, brand or team |
| User actions | What they do |
| Thoughts and questions | What is on their mind, in their words |
| Emotion | A score from -2 to +2 (below), marked evidence or assumed |
| Pain points | Friction, confusion, drop-off risk |
| Opportunities | One concrete improvement per pain |

| Emotion score | Meaning |
|---|---|
| +2 | Delighted |
| +1 | Content |
| 0 | Neutral |
| -1 | Frustrated or unsure |
| -2 | Ready to leave |

Score an emotion only from evidence: a quote, a rating, a ticket, a recorded observation. Cite the source in short form. With no evidence, write the score as "assumed" and add it to the gaps.

### Step 3: Add the numbers

If you have counts per stage, build the funnel.

| Stage | Entering | Reaching next stage | Loss rate | Users lost |
|---|---|---|---|---|

Loss rate = users lost divided by users entering the stage. Rules (illustrative):
- Rank losses from the first stage where people have committed (usually sign-up). Earlier counts are traffic, and losing a visitor is not the same as losing a customer.
- Flag any ranked stage with a loss rate of 40% or more as a churn trigger. Apply this flag to ranked stages only, not to traffic stages such as Awareness and Consideration.
- Flag the stage with the most users lost, among the ranked stages, as the biggest leak, even if its rate is lower.
- If counts come from different periods or cohorts, say so, and do not compare them.
- A stage count measured over a window that has not closed for the last user counted (for example month-3 retention for users who joined last month) is not a loss. Flag it as not yet readable and leave it out of the ranking.
- The step into Advocacy is a conversion, not a loss. Show the share who recommend, and leave it out of the loss ranking.

### Step 4: Find the critical moments

| Moment | Rule |
|---|---|
| Aha moment | Test at least two candidate actions. Take the earliest one whose doers keep using the product at 1.5 times (illustrative) the rate of those who did not do it. If none clears, say so. With no data, mark it assumed and name the actions to test. |
| Moment of truth | The decision point that comes before the gate where the biggest leak among the ranked stages happens. State what the person is deciding, and name that gate. |
| Churn trigger | Any stage flagged by the 40% rule, or any event that tickets or interviews link to leaving. |

State the evidence for the aha moment as two retention rates and the ratio between them. Name the stage gate the moment of truth comes before, so it can be checked against the funnel. Read each retention rate only after its full window has passed for the last user counted. The aha moment is a correlation: people who take the action may simply be the more committed. Say so, and name the test that would settle it, such as prompting a random half of new users to take the action and comparing retention.

Compare only users who reached the point where the action is possible. A user who left before then cannot take the action, so counting that user in the "did not" group inflates the ratio. Remove those users from the comparison, and state how many were removed.

### Step 5: Rank the improvements

An opportunity that cuts loss by making it harder to leave, hiding a cost or pressuring the customer does not answer a pain. Record it, do not rank it, and offer a fair alternative (for example asking why they leave and fixing the stated reasons).

For each opportunity, record the stage, users lost at that stage, the loss rate, and an effort guess (in weeks, labelled a guess).

| Tier | Rule (illustrative) |
|---|---|
| Quick win | Effort of 2 weeks or less, at a stage with a loss rate of 30% or more |
| Strategic | Effort over 2 weeks, at a stage with a loss rate of 30% or more |
| Backlog | Loss rate under 30% |

Tie-break: the stage with more users lost goes first. If equal, the stage nearer the aha moment goes first. Within one stage, the lower effort goes first. If effort is also equal, the pain with the lower emotion score goes first. If the emotion scores are equal or missing, the pain with more source mentions goes first. If there are no counts, rank by lowest emotion score, then by the number of sources that mention the pain.

To turn the ranked list into a build order, use `feature-prioritization` (Planning plugin), or paste the list into your own ranking method. For a deeper plan for the leak stage, use `activation-playbook` or `retention-playbook` (Growth plugin), or paste your leak stage and its numbers.

### Step 6: Write the map

Fill the output template. For a visual version, paste the table into your whiteboard or slide tool.

At Deep depth, also fill the target-state table (current state against target state for each stage) and the research-plan table in section 7. Add one row to the research plan for each assumed emotion or pain.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

```markdown
# Customer journey map: [product], [persona]

**Persona and job to be done:** [one line]
**Data:** [sources, cohort size, period] 
**Depth:** [Quick / Standard / Deep]. [Any override and its owner, one line.]

## Journey map

| Stage | Touchpoint | User action | Thoughts | Emotion (-2 to +2) | Evidence | Pain point | Opportunity |
|---|---|---|---|---|---|---|---|

## Funnel

| Stage | Entering | Reaching next | Loss rate | Users lost |
|---|---|---|---|---|

## Critical moments

- **Aha moment:** [action], [retention rate with it] against [rate without it], ratio [x].
- **Moment of truth:** [decision, stage]
- **Churn triggers:** [stage, loss rate]

## Ranked improvements

| Rank | Opportunity | Stage | Users lost | Loss rate | Effort (guess) | Tier | Owner |
|---|---|---|---|---|---|---|---|

## Target state and research plan (Deep only)

| Stage | Current state | Target state | Measure |
|---|---|---|---|

| Assumption | Method | Owner | Date |
|---|---|---|---|

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [each assumed emotion, each missing count, each default not replaced]
```

## 8. Self check

1. Is the map for one persona with one job?
2. Is every emotion marked evidence or assumed, with a source for each evidence?
3. Do the funnel counts recompute: users lost equal entering minus reaching next?
4. Is the aha moment backed by two rates and a ratio, or marked assumed?
5. Are improvements ranked by users lost, with the tie-break applied?
6. Does each opportunity answer a named pain?
7. Is every default labelled illustrative and listed under Gaps?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Map for everyone | "The user" signs up, uses and refers, with no job named | Pick one persona and one job |
| Invented feelings | Every stage scored from imagination | Score from evidence, mark the rest assumed |
| Ranking traffic losses | Fixing the 70% loss between a visit and a plan view first | Rank from the first committed stage |
| Seven stages by default | A stage like Advocacy mapped when the product has no referral touchpoint | Drop or rename stages to match the real journey |
| Opportunities with no pain | "Add gamification" with no stage or pain attached | Tie each opportunity to a named pain and users lost |
| Rate without count | Fixing a 50% loss on 20 users before a 30% loss on 400 | Rank by users lost, flag by rate |
| Aha moment guessed | "Users love the dashboard" with no retention data | Compare retention with and without the action, or mark assumed |
| Map as a poster | A pretty graphic nobody acts on | End with ranked improvements and an owner for each |

## 10. Domain modules

None. This skill has no reference files.

## 11. What this skill does not do

- Does not collect interviews or analytics. For an interview guide use `interview-script` (Discovery plugin), or paste your guide.
- Does not design the fixes in detail. Use `design-brief` (Build plugin), or paste your brief.
- Does not size revenue. Use `opportunity-sizing` (Planning plugin), or paste your figures.
- Does not draw a graphic. It gives you the analysis to put in one.
- Does not state legal or regulatory rules.

## 12. Next steps

Offer these as opt-in options after the map:

1. Plan the first-week experience for the leak stage with `activation-playbook` (Growth plugin), or paste the leak stage and its numbers.
2. Plan how to keep users past the second month with `retention-playbook` (Growth plugin), or paste your retention figures.
3. Break the leak down by step with `funnel-analysis` (Analytics plugin), or paste the step counts.
4. Rank the opportunities with `feature-prioritization` (Planning plugin), or paste the ranked list.
5. Build the persona behind the map with `user-personas` (Discovery plugin).
