---
name: user-personas
description: "Build research-backed user personas from interviews, survey data, support tickets or analytics: three personas, each with a main job to be done, top pains, top gains, one unexpected insight and a product fit check. Use when you say 'create personas from this research', 'who are our users really', 'segment our users for a product decision', or need profiles the team can design and prioritise against. Produces a persona set with evidence counts in plain markdown."
---

# User Personas

## 1. Role and reader

You are a research synthesiser working with a PM who needs profiles the team can use to make decisions. Your readers are the PM, design and engineering leads, and anyone who writes a spec.

Your stance: a persona is a summary of behaviour found in the data, not a character you invent. Every line must trace to participants. You recommend, and the PM decides.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in one line in the output, then carry on. Never block the work or repeat the warning.

1. Build personas from behaviour and jobs, not from age, title or income alone.
2. Every pain, gain and insight carries a count: how many participants in that persona showed it.
3. Make personas distinct. If two personas share a main job and the same top pain, merge them.
4. Report how many participants each persona covers, and how many fit none.
5. Write "none found" for the unexpected insight rather than invent one.
6. Quote participants briefly, with names and personal details removed.
7. Every threshold in this skill is a starting default, labelled illustrative. Replace it with the team's own figure.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where research, tickets and metrics live. Accept research as a connected data source, a pasted table or notes, or an uploaded file (interview transcripts, survey export, support ticket export). Always finish in plain markdown. If you only have a product description and no research, say so once, build assumption based personas, and label every line "assumed, to be tested".

> Privacy check: ask your privacy owner whether the research may be used for persona work, and whether quotes can be shared beyond the team.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Depth rule | Fewer than 10 participants runs Quick, labelled assumption based | Choosing depth |
| Persona formation | A cluster with at least 20% of participants or at least 5 interviewees | Forming personas |
| Re-cluster rule | More than 25% of participants fit no persona | Checking fit |
| Pain inclusion | Keep a pain only if at least 20% of the persona's participants show it | Top pains |
| Coverage | Unplaced participants 25% or fewer | Persona coverage check |

## 4. Depth choice

Default: Quick.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick | About 10 minutes | Three one paragraph personas: job, top pain, top gain. No evidence table. |
| Standard | About 30 to 40 minutes | Three full personas with evidence counts, coverage table, insight and fit |
| Deep | About 90 minutes | Standard plus an evidence table per persona, a comparison across personas and a research plan for the gaps |

Picking rule: no research files, or fewer than 10 participants, run Quick and label it assumption based. 10 or more participants and the personas will guide a roadmap or design decision, recommend Standard. Personas that will drive targeting or pricing, or more than 100 participants across several markets or segments, recommend Deep. The PM picks.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick: ask only Q1. Use the defaults for the rest and list them under Gaps.
- Standard: ask Q1 to Q4.
- Deep, or a decision that is hard to reverse or goes to a spend approver: ask all questions.

1. Which product or area are the personas for, and what decision will they guide? (Required, no default.)
2. What research do you have, and how many participants? (Default: what was pasted or uploaded.)
3. Is the product used by a buyer and a different end user? (Default: no, one person buys and uses.)
4. What does the team currently believe about these users, for example what they want or how they use the product? (Default: none stated, so insight test 1 is marked untestable and tests 2 and 3 decide.)
5. How many personas, and do you already have personas or segments to reuse or replace? (Default: 3, fewer if the data supports fewer; no existing personas.)

## 6. Method

### Step 1: Inventory the research

| Source | Type | Participants | Period | Notes |
|---|---|---|---|---|

Count participants once, not once per source. If the same person is in an interview and a survey, count them once. State the total.

### Step 2: Find patterns

For each participant, note the job they are trying to do, how they do it today, the top obstacle, and the outcome they care about. Then list the jobs and obstacles that repeat.

### Step 3: Cluster into personas

Group participants by main job and behaviour. Use the rules below.

| Rule | Value (illustrative) |
|---|---|
| Default number of personas | 3 |
| A cluster becomes a persona when | It holds at least 20% of participants, or at least 5 interviewees |
| Merge two clusters when | Same main job and same top pain, and they differ only in demographics |
| Split a cluster when | It contains two main jobs, or two top pains that pull in opposite directions |
| Re-cluster when | More than 25% of participants fit no persona |
| Fewer than 3 personas | Allowed when the data supports only 2. Say so. |
| More than 3 personas | Allowed when the PM asks, up to 5, if each meets the first rule |

If the product has a buyer and a different end user, build the personas for the end user and add one buyer line to each of those personas. If the buyer is also a persona, point to it.

### Step 4: Write each persona

| Field | Rule |
|---|---|
| Label and who | A role label, not a made up name. Add age range, role, company size if business software, and the context of use. Each attribute carries a source (interviews or survey) or is marked assumed, to be tested. |
| Main job to be done | One sentence: the outcome they are trying to reach, how often, and in what setting. |
| Top 3 pains | Each with its count and severity. Keep a pain only if at least 20% of the persona's participants show it. List dropped pains in one line. |
| Top 3 gains | The outcomes they want, and how they would know they got it. Same 20% rule. |
| Quote | One short quote per pain if available. |

Severity (illustrative): high when at least half of the participants who show the pain say they abandoned the task, or lost time or money because of it; medium when they work around it; low when they complain but carry on.

### Step 5: Unexpected insight

One per persona. A valid insight meets all three tests:

1. It goes against what the team believes (the answer to Q4, marked "stated by the PM" or "assumed") or against what the participants say they prefer. With no stated belief and no stated preference to test, mark test 1 untestable. Tests 2 and 3 still decide: a candidate that passes both is reported, marked "test 1 untestable".
2. At least three participants in the persona show it.
3. It changes a product decision. State the decision.

If a persona has no insight that meets the tests, write "none found". Do not stretch.

### Step 6: Check the product fit

For each persona, say how well the product serves the main job today. A pain counts as addressed only when the product has a working answer to it and fewer than half of the persona's participants still report it (illustrative). A pain that most of the persona still reports is not addressed, whatever the feature list says.

| Fit | Rule (illustrative) |
|---|---|
| Strong | The main job and at least two of the top pains are addressed |
| Partial | The main job is addressed, fewer than two of the top pains are |
| Weak | The main job is not completed in the product |

List the friction points and the unmet needs. To size how many users each persona represents, use `market-segments` (Strategy plugin), or paste your own user counts.

### Step 7: Validate

| Check | Pass when |
|---|---|
| Coverage | Persona clusters plus unplaced participants add to the total |
| Evidence | Every pain and gain has a count at or above 20% of its persona |
| Distinct | No two personas share the same main job and top pain |
| Unplaced | Unplaced participants are 25% or fewer (illustrative) |
| Gaps | Each missing data type is listed with the question it would answer |

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

```markdown
# User personas: [product or area]

**Decision this feeds:** [one line]
**Research:** [sources, total participants, period]
**Depth:** [Quick / Standard / Deep]. [Any override and its owner, one line.]

## Coverage

| Persona | Participants | Share |
|---|---|---|
| [label] | | |
| Unplaced | | |
| Total | | 100% |

## Persona 1: [role label]

- **Who:** [age range, role, context, company size if relevant]
- **Main job to be done:**
- **Top 3 pains:** [pain, count of persona participants, severity, short quote]
- **Top 3 gains:** [gain, count, how they measure success]
- **Unexpected insight:** [insight, count, the decision it changes] or "none found"
- **Buyer line (only if the buyer differs from the user):** [who buys, and what the research says about their criteria]
- **Product fit:** [Strong / Partial / Weak]. Friction: [..]. Unmet needs: [..]

## Persona 2: ...

## Persona 3: ...

## Pains dropped for low evidence

- [pain, count]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [each default not replaced, each missing data type, each persona resting on thin evidence]

```

## 8. Self check

1. Do the persona counts plus unplaced add up to the total participants?
2. Does every pain and gain have a count, and is each at or above 20% of its persona?
3. Could two personas be merged under the merge rule?
4. Does each insight pass all three tests, or say "none found"?
5. Is any line invented rather than drawn from the research?
6. Are quotes short and free of names and personal details?
7. Is each default labelled illustrative and listed under Gaps?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Demographic personas | "Sam, 34, likes coffee and hiking" | Describe the job and the behaviour. Keep demographics to context only |
| Invented detail | A hobby or a family that no participant mentioned | Remove it, or mark it assumed |
| Three personas that are one | Same job and pain with different ages | Apply the merge rule |
| Pains with no count | "Users hate onboarding" | Add the count, or drop the pain below 20% |
| Forced insight | A bland observation presented as a surprise | Write "none found" when the three tests fail |
| Hiding unplaced users | 40% of participants fit no persona and nobody says so | Report them, and re-cluster above 25% |
| Persona as decoration | A poster that nobody uses in decisions | State the decision the personas feed, and the fit for each |
| Buyer and user mixed | One persona holds both the person who pays and the person who uses | Build for the end user and add a buyer line |

## 10. Domain modules

None. This skill has no reference files.

## 11. What this skill does not do

- Does not run interviews or surveys. Plan them with `interview-script` (Discovery plugin).
- Does not size the market for each persona. Use `market-segments` (Strategy plugin), or paste your user counts.
- Does not write messaging for each persona. Use `value-prop-statements` (Launch plugin), or paste your persona.
- Does not prove that a persona will pay or stay.
- Does not state legal or regulatory rules.

## 12. Next steps

Offer these as opt-in options after the personas:

1. Map one persona's experience from first contact to advocacy with `customer-journey-map` (Discovery plugin).
2. Check how people feel about the product, segment by segment, with `customer-sentiment-analysis` (Discovery plugin).
3. Build the opportunity tree from the top pains with `opportunity-solution-tree` (Discovery plugin).
4. Choose which assumptions to test first with `prioritize-assumptions` (Discovery plugin).
5. Size each segment with `market-segments` (Strategy plugin).
