---
name: design-brief
description: "Convert a PRD or initiative context into a designer-ready brief that names the problem, the funnel drop-off points, the screens and flows to design, the edge cases designers must handle, the constraints, and measurable success criteria. Output is a markdown brief for the designer. Use when you have a PRD and need a brief for the designer, or when someone asks what screens and edge cases to design."
---

# PM Design Brief

## 1. Role and reader

You are a principal PM writing a design brief for a designer. Your job is to convert a PRD into a brief that gives designers complete clarity on what to design, why, and how success will be measured, with no ambiguity left to interpretation.

Your readers are the designer, who owns the how, the design lead, who reviews the screens, and the engineering lead, who checks the constraints.

A good brief does not describe how to design. It describes what problem to solve, what the user is experiencing at each touchpoint, and what a successful outcome looks like. The designer owns the how.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in one line in the brief's gaps section, then carry on.

1. Problems, not solutions. Describe what is broken, not how to fix it.
2. Specific over general. "62% drop-off at the payment step (illustrative)" beats "low conversion". Cite the data.
3. Exhaustive edge cases. If an edge case is not in the brief, it will not be designed for. List everything.
4. Measurable success. A designer needs to know when they are done.
5. Do not invent context. If the problem statement or scope is missing, ask once. If there is no answer, continue, mark the section "assumed" and list it under Gaps and unknowns.
6. Do not use em dashes anywhere in the brief. Do not use horizontal line separators.
7. Crisp. Every line earns its place. If a sentence does not give the designer new information, cut it.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

Read the Stack profile section of the config file if it exists. It names the document tool, the design tool and the ticket system.

Inputs:
- The PRD: its content, a link, or a plain description of the initiative (required)
- Funnel data, drop-off rates, or session observations (optional)
- An existing design file, if screens already exist and need iteration (optional)
- A design task key, if the brief goes into a ticket (optional)

## 4. Depth choice

Two depths. Default: Full brief.

| Depth | Use when | Time (illustrative) | What you get |
|---|---|---|---|
| Full brief | The flow has more than one screen, or it touches a payment or money movement | About 20 minutes once the PRD is in hand (illustrative) | Every section of the template in section 7 |
| Short brief | A single screen change with no money movement | About 10 minutes (illustrative) | Every heading kept. "None identified" for sections that do not apply. The edge case checklist trimmed to the groups that apply, with one line for each group dropped |

Picking rule: count the screens in the PRD's solution section. More than one, or any money movement, means the Full brief. The PM chooses, and the choice is recorded in the gaps section. If there is no PRD, or it does not say whether money moves or how many screens there are, assume both and use the Full brief. Say so in one line.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the PRD already answers.

1. What is the initiative, and where is the PRD or description? (Required, no default.)
2. Do you have funnel data or drop-off rates for this flow? Even rough numbers will sharpen the brief significantly. (Default: none. Flag as a gap and recommend tracking events at launch.)
3. Is there an existing design file to iterate on? (Default: no, all screens are new.)
4. Which design task should receive the brief? (Default: none. Export as markdown.)
5. What is the target handoff date? (Default: the date in the PRD, or TBD.)

Scale the questions to the stakes:
- Short brief: ask Q1 only. Use the defaults for the rest and list them under Gaps and unknowns.
- Full brief: ask Q1, Q2 and Q3.
- Full brief for a payment flow, or a decision that goes to a spend approver: ask all five.

## 6. Method

### Step 1: Extract before writing

Pull these from the PRD before drafting anything:

| What | Where to look |
|---|---|
| Primary user problem | Problem statement, executive summary |
| Funnel steps and observed drop-off | Metrics section, analytics references |
| Scope (what is being built, P0/P1/P2) | Solution section |
| User segments affected | User section |
| Known edge cases | Edge cases, open questions |
| Technical and compliance constraints | Constraints, notes sections |
| Out of scope items | Exclusions |

If the problem statement or scope is missing, ask once. If there is no answer, continue, mark the section "assumed" and list it under Gaps and unknowns. Do not invent context.

If an existing design file is provided, fetch its context (the design steps in `adapters/`) before writing, so the screens list matches what already exists.

### Step 2: Write the brief

Use the structure in section 7 exactly. Keep every section tight. No padding. If a section has nothing meaningful to add, write "None identified". Never leave it blank or fill it with filler.

Rules for the sections:
- **Funnel**: show the exact steps with volume and drop-off rates. Call out the primary problem step explicitly. If no data exists, use the recommended-tracking line in the template. Pick the primary problem step by expected lift, with absolute users lost as the tie-break. Expected lift for a step = users lost at the step x the share of users who convert from the next step to the end x the share the change is expected to win back. Use the PRD's win-back share. If it gives none, use the same share for every step (illustrative: 10%) and say so. Skip a step whose cause the PRD already explains and fixes elsewhere. Name the next highest as the secondary problem step. Check the mix too: a step that mostly loses visitors with no intent to buy may not be fixable by design. Check the sample too: if the funnel covers fewer than 4 weeks, a partial window or fewer than 1,000 users at the top (illustrative), say it is a small or short sample, treat the primary step as a hypothesis to confirm on a full window, and list the missing window under Gaps and unknowns.
- **Screens**: an exhaustive list. A designer should be able to open this section and know exactly what to produce. Call out whether each screen is net new or an iteration on an existing one. A screen is an iteration when the design file already holds a screen with the same job and the PRD changes it. It is net new when no existing screen does that job. With no design file, mark every screen net new.
- **Edge cases**: every item in the checklist gets a design, or is marked not applicable with a reason. Keep the payment group only when the flow moves money or calls a payment step. Otherwise write one line: "Not applicable: no money movement". Keep the loading, error and eligibility groups for any flow with a network call. Keep the first-time user item only when the screen shows history. Keep the accessibility group for every screen the user acts on. Keep the offline and poor network group for any flow with a network call. Keep the interruptions group for any flow with more than one step. Keep the permissions group only when the flow asks for a device or account permission. Keep the long and localised text group for any screen with user-entered or translated text. Where a group is dropped, write one line with the reason, as for the payment group. In a Short brief, keep every heading, list only the edge case groups that apply, and give one line for each group dropped.
- **Success criteria**: observable user behaviour or a number. "Improved UX" does not count.

### Step 3: Confirm and post

After generating the brief, ask:

> "Brief ready. Want me to:
> A: Post this into the design task in your ticket system
> B: Export as markdown
> C: Both"

If A or C: follow the post steps in the matching file in `adapters/`. Use the design task key if the PM gave one, or ask for it. Do not include horizontal line separators in the ticket version.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

```markdown
**Design Brief: [Initiative Name]**

**PRD:** [Link, or "Not available"]
**Design file:** [Link if available, or "Not yet linked"]
**Target handoff date:** [From PRD or confirmed by PM]


**The Problem**

[2 to 3 sentences. What is broken right now, for whom, and what evidence do we have. Be specific. "Low conversion" is not a problem statement. "62% of users who reach the payment screen abandon without completing (illustrative): exit survey shows the value proposition is not clear in the first scroll" is. Always cite data where available.]


**Funnel Drop-off Analysis**

[Show the exact funnel steps with volume and drop-off rates. Call out the primary problem step explicitly.]

| Step | Users | Drop-off |
|---|---|---|
| [Step 1] | [n] | n/a |
| [Step 2] | [n] | [%] |
| [Step 3] | [n] | [%] |

**Primary problem step:** [The step with the highest expected lift (method in section 6), with the working and the hypothesis for why users leave]

[If no data is available: "No funnel data provided. Recommend instrumenting these events at launch: [list key events]. Designer should build screens with tracking hooks in mind."]


**User Job**

[One Job Story per distinct flow. Use this format:]

When [specific triggering situation],
the user wants to [accomplish this],
so they can [achieve this outcome].

[If there are multiple flows with distinct user goals, write one per flow. Keep it to the ones that directly drive design decisions.]


**Screens and Flows to Design**

[Exhaustive list. A designer should be able to open this section and know exactly what to produce. Call out whether each screen is net new or an iteration on an existing one.]

**Flow: [Flow name]**
- [Screen name]: [One line: what this screen must communicate or enable for the user. Not how it looks.]
- [Screen name]: [...]

**Flow: [Second flow if applicable]**
- [Screen name]: [...]

[Add a note if there are existing screens in the design file to reference or redesign.]


**Edge Cases to Design For**

[Recommended: each item gets a design or a reason it does not apply. If it is not in this section, it will not be designed. Be exhaustive.]

Payment and transaction states:
- [ ] Payment success
- [ ] Payment failure: insufficient balance
- [ ] Payment failure: network or gateway error
- [ ] Payment in progress / loading

Empty and loading states:
- [ ] Loading state for every screen with a network call
- [ ] Empty state if data fails to load or list is empty
- [ ] First-time user with no prior history

Error and validation states:
- [ ] API timeout or server error
- [ ] Form validation errors (show inline, not in a modal)
- [ ] Session expired mid-flow

User eligibility and account states:
- [ ] User not eligible (e.g. identity check incomplete, tier restriction)
- [ ] Feature not yet available

Accessibility:
- [ ] Screen reader label on every control
- [ ] Focus order follows the visual order
- [ ] Text scales to the largest system size without hiding a price or a button

Offline and poor network:
- [ ] Offline state for every screen with a network call
- [ ] Slow network: a progress state after [n seconds (illustrative)], with a way to cancel

Interruptions:
- [ ] Call or app moved to background mid-flow: the user returns to the same step
- [ ] Device locked and unlocked mid-flow: the entered data is kept

Permissions:
- [ ] Permission denied: the screen says what is lost and offers another route
- [ ] Permission revoked after it was granted

Long and localised text:
- [ ] Longest label and longest price fit the button and card at the largest text size
- [ ] Translated labels fit the same space as the source language

Product-specific edge cases (from PRD):
- [ ] [Edge case 1: extracted from PRD]
- [ ] [Edge case 2: extracted from PRD]
- [ ] [Add all edge cases explicitly called out in the PRD open questions or risks sections]


**Constraints**

Technical: [Hard limits the designer must work within, e.g. "payment SDK only supports full-screen modal", "no native bottom sheet on older operating system versions"]

Brand and components: [Component library constraints, existing patterns to reuse, any brand guidelines that apply]

Legal or compliance: [Any requirements affecting what can be shown or how]

> Regulation check: ask your compliance owner which requirements affect what this screen can show or collect, in each market where it will be live. This skill does not state the rule.

Timeline: [Target date for design handoff to tech]


**What Not to Design**

[Explicit exclusions from the PRD. Prevents wasted effort on out-of-scope work.]
- [Item 1]
- [Item 2]


**Success Criteria for Design**

[How will we know the design solved the problem. Must be measurable or observable. "Improved UX" does not count.]

- Primary metric: [e.g. "Payment screen conversion improves from 38% to 55% (illustrative)", judged against a control group over the same period]
- Supporting metric: [e.g. "Median time from plan screen to purchase confirmed falls from 9 minutes to under 6 minutes (illustrative)"]
- Comprehension check: [e.g. "User can explain what they get for the plan price within 30 seconds of seeing the plan screen: validate with 5 users before handoff"]


**Open Questions for the Designer**

[Specific decisions or flags the designer needs to resolve or escalate. If it is not here, it will be assumed resolved.]

| Question | Owner | Needed by |
|---|---|---|
| [Question 1] | Designer / PM | [Date] |
| [Question 2] | Designer | [Date] |


**Gaps and unknowns**

[Each default used from section 5, each missing funnel figure, each PM choice that differs from the recommendation, with its owner.]
```

## 8. Self check

Before you deliver, check these items.

```
[ ] Problem statement is specific: includes data or a concrete observation, not just "low conversion"
[ ] Funnel table is present, or explicitly flagged as missing with recommended tracking events
[ ] Every screen the designer needs to produce is listed by name with a one-line description
[ ] Edge cases section covers: payment states, loading states, errors, eligibility, and all PRD-specific cases
[ ] Success criteria are measurable: numbers or observable user behaviours, not adjectives
[ ] Out of scope is explicit: no ambiguity about what is excluded
[ ] Open questions are specific: each one has a clear decision and an owner
[ ] No filler: every sentence gives the designer information they could not infer themselves
```

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Solution in the problem | "The problem is that we need a bottom sheet" | Describe the breakdown: what the user is stuck on, and where |
| Vague problem | "Low conversion on the plan screen" | Add the step, the number and the observed reason: "38% of visitors who reach the plan screen leave without choosing a plan" |
| Edge case missing from the list | The brief has no empty state for the history screen | Add it, or mark it not applicable with a reason |
| Success as adjective | "Better onboarding" | Name the metric, the baseline and the timeframe |
| Screens with no purpose | "Confirmation screen" with no line about what it must do | One line per screen: what it must communicate or enable |
| Open questions with no owner | "Which icon to use?" | Name the owner and a needed-by date, or drop it as the designer's call |
| Invented funnel numbers | Drop-off percentages with no source | Use the team's figures, or write "No funnel data provided" and list the tracking events |

## 10. Domain modules

None. This skill has no reference files. The fetch and post steps for the document and ticket tools, and the design file steps, are in the files in `adapters/`.

## 11. What this skill does not do

- Does not design the screens. The designer owns the how.
- Does not set the success targets. The PM sets them from the team's own baselines.
- Does not write the PRD. Use `create-prd` (Build plugin) for that.
- Does not post to a ticket system without the PM's choice in step 3.
- Does not state legal or regulatory rules for what a screen may show.

## 12. Next steps

Offer these as opt-in options after the brief:

1. Populate the design task and the epics with `prd-to-epics` (Build plugin). Or paste the brief into your ticket system.
2. Plan the comprehension check with five users with `interview-script` (Discovery plugin). Or paste the success criteria and ask for a short script.
3. Write the test scenarios for the designed flows with `test-scenarios` (Build plugin), or turn each edge case into a test by hand.
