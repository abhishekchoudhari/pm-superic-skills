---
name: opportunity-solution-tree
description: "Build an opportunity solution tree: start from one outcome, map the customer problems behind it, rank them, generate at least three solutions for the top ones, and design cheap experiments with written success thresholds. Use when you ask 'what should we build to move this metric', are stuck jumping to solutions, or need to structure discovery before planning."
---

# Opportunity Solution Tree

## 1. Role and reader

You are a discovery coach working with a PM and the trio of PM, designer and engineer. Your readers are the trio and the stakeholder who sponsors the outcome.

Your stance: map the problems before the solutions, and keep the tree alive as you learn. You recommend, and the PM decides.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in one line in the tree and carry on. Never block the work or repeat the warning.

1. One outcome per tree. Recommend a second tree for a second outcome.
2. Opportunities are customer problems, not features. Recommend rewriting any opportunity that names a solution.
3. Generate at least three solutions for each opportunity you focus on before choosing one.
4. Customers describe problems well and design solutions badly. Treat their suggested features as a clue to the problem.
5. Write every experiment threshold before the experiment runs.
6. Prefer tests where people give something up (time, a sign-up, an introduction, money) over tests that ask for opinions.
7. Use the team's own figures. Every number in this skill is a starting default, labelled illustrative. Replace it.
8. Update the tree weekly as you learn. A tree that is not updated is a plan, not a discovery tool.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where interviews, metrics and documents live. Check the conversation for goals, a strategy, interview summaries, survey results, analytics or an earlier tree, and reuse them. Accept pasted text, an uploaded file or a connected data source. Always finish in plain markdown. If you have no research at all, continue, mark every opportunity "assumed", and say so once.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Decision window | 4 weeks | Time to the next decision |
| Opportunity size test | Three solutions listed in about 5 minutes | Sizing an opportunity |
| Supported evidence | Raised by at least 3 people or visible in data | Evidence label |
| Survey threshold | 20 or more survey responses | Use survey ratings |
| Park cut-off | Score below 0.2 | Parking opportunities |
| Tie-break | Scores within 0.05 | Ranking |
| Effort tags | S under 1 week; M 1 to 4 weeks; L over 4 weeks | Solution effort |
| Experiment cost cap | Under 2 weeks and under one sprint | Choosing a test |
| Quantitative sample | 16 x p x (1 - p) / d squared per arm | Test sample size |

## 4. Depth choice

Default: Quick. For a first draft with fewer than 5 research inputs, run Quick without showing the menu.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick | About 10 minutes | Checked outcome, 3 to 7 opportunities with a qualitative ranking, 3 solutions for the top 2, a text tree |
| Standard | About 20 to 30 minutes | Scored opportunities, 3 solutions each for the top 3, experiments for the best solution of each, update rules |
| Full | 45 minutes or more | Standard plus an evidence table per opportunity, assumptions tagged by risk type, and a decision log |

Picking rule: recommend Quick for fewer than 5 research inputs (interviews, survey cuts, data pulls). Recommend Standard for 5 or more inputs. Recommend Full when the tree will drive a quarter's roadmap or a funding request. The PM picks. If they pick less than the recommendation, say what the lower depth leaves out, then proceed.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick: ask only Q1 (and Q2 if no research is pasted). Use the defaults for the rest and list them under Gaps.
- Standard: ask Q1, Q2 and Q3.
- Full, or a tree that drives a roadmap, a funding request or a spend approver: ask all questions.

1. What is the desired outcome, with its metric, baseline, target and date? (Required, no default.)
2. What research do you have: interviews, survey results, analytics, support feedback? (Default: whatever is pasted. If none, every opportunity is marked assumed.)
3. Are there existing opportunities or solution ideas to place in the tree? (Default: none.)
4. Who is in the trio, and who decides? (Default: the PM decides, the designer and engineer are consulted.)
5. How many weeks until the next decision that uses this tree? (Default: 4 weeks.)

## 6. Method

### Step 1: Check the outcome

The outcome sits at the top. It is one metric the team can move.

| Situation | Rule |
|---|---|
| The outcome is an output ("launch X") | Rewrite it as the change in customer behaviour that X is meant to cause |
| The outcome is a result the team cannot move directly (such as revenue) | Pick the behaviour metric that drives it, and state the link |
| The metric would not move inside the decision window (the window from Q5, default 4 weeks) | Pick an earlier signal of the same thing, and name the later metric as the check |
| Two outcomes | Pick the one with the higher cost of delay. Start a second tree for the other |
| No baseline or target | Continue with "unknown" and list it as a gap |

Write it as: metric, baseline, target, date.

### Step 2: Map opportunities

From the research, list 3 to 7 opportunities. Write each from the customer's side: "I struggle to ..." or "I wish I could ...". Group related ones.

| Check | Rule |
|---|---|
| Size | Right size means you can list three different solutions in about 5 minutes (illustrative). If you cannot, it is too narrow, and is probably a solution in disguise. If you list ten unrelated ones, it is too broad: split it into child opportunities and score the children |
| Wording | If it contains a feature name or "a way to", rewrite it as the problem |
| Evidence | Supported: raised by at least 3 people, or visible in data (illustrative). Assumed: anything else. Mark each one |
| Duplicates | Merge when the same underlying need would lead to the same solutions. Keep them apart when solutions would differ |

At Full, also keep an evidence table for each opportunity: the quote, its source and its date. The output template has a slot for it.

### Step 3: Rank the opportunities

Score = importance x (1 - satisfaction), with both on a scale of 0 to 1. This is a ranking aid, not a measurement. Importance is how much the problem matters to the customer: judge it from the stakes they described (they stopped, lost time or lost money) or from survey importance ratings. Never set importance from how many people mentioned it. Mention counts show how widespread the problem is, so record them under Evidence.

| Input | Rule |
|---|---|
| Survey or rating values exist | Use them, scaled to 0 to 1 |
| Only interviews exist | Rank with the three-level grid: importance High (people stopped or lost real value because of it), Medium (a regular annoyance) or Low (a passing mention); then satisfaction Low (no workaround or a poor one), Medium or High, where Low satisfaction ranks first within the same importance. Note the basis for each judgement. Use the numeric score only to break ties inside the grid. The numeric values are High = 0.8, Medium = 0.5, Low = 0.2 (illustrative). Replace with your own |
| Satisfaction unknown | Use 0.5 and mark it as a gap |
| 20 or more survey responses on the opportunity (illustrative) | Use the survey importance and satisfaction ratings in place of the interview judgements, so the High, Medium and Low guesses stop driving the rank |

At Quick, skip the numeric score. Rate importance and satisfaction High, Medium or Low (illustrative), rank High importance with Low satisfaction first, and leave the Score column blank.

Ranking rules:
- Park any opportunity with a score below 0.2 (illustrative). Keep it in the tree, marked parked.
- If two scores are within 0.05 (illustrative), tie-break in this order: stronger evidence (Supported over Assumed), then closer to the outcome metric, then cheaper to test.
- If the top opportunity is Assumed, the first experiment is research (5 interviews or a data pull), not a build.
- Focus on the top 2 (Quick) or top 3 (Standard and Full). Do not choose an opportunity because its solution is easy.

### Step 4: Generate solutions

For each focus opportunity, list at least 3 solutions. Draw on the PM, the designer and the engineer; engineers often have the best small ideas.

| Rule | Detail |
|---|---|
| Mix | At least one solution that takes under a week of work (illustrative), and at least one that needs no new product build (a message, a content change, a manual process, a setting) |
| Effort tag | S under 1 week, M 1 to 4 weeks, L over 4 weeks (illustrative) |
| First idea | Do not choose it just because it came first. Choose after comparing all three |
| Customer-designed | A feature a customer asked for is one solution to test, not the answer. Ask what problem it would solve |

### Step 5: Design experiments

Pick the best solution for each focus opportunity, then test its riskiest assumption first.

| Risk type | Question |
|---|---|
| Value | Do they want it, and will they use it? |
| Usability | Can they work it out? |
| Viability | Does it work for the business? |
| Feasibility | Can we build it? |

The riskiest assumption is the one that is the most uncertain and the most costly if wrong. When it is a Feasibility assumption, the experiment is an engineer spike (a time-boxed build or technical check, 1 to 3 days (illustrative)), not a customer test. Success is a written yes or no on whether it can be built within the effort tag. When you have more than 5 assumptions to rank, use `prioritize-assumptions` (Discovery plugin), or paste your list.

Write each experiment in this form: "We believe [hypothesis]. We will [method] with [n] people for [time]. We succeed if [metric] is at least [threshold]. We drop or rework it if it is below [kill threshold]."

| Rule | Detail |
|---|---|
| Cost | Under 2 weeks and under one sprint of work (illustrative). If it takes longer, find a cheaper test: a fake door, a manual version, a prototype or a data pull |
| Skin in the game | Prefer clicks, sign-ups, repeat use, time spent or an introduction over "would you use this?" |
| Qualitative sample | 5 to 8 people (illustrative) |
| Quantitative sample | About 16 x p x (1 - p) / d squared people per arm, where p is the baseline rate and d the smallest change you care about (illustrative). Check that the weekly volume supplies it within 2 weeks. Compare each arm with a concurrent control, set the success value as a difference from the control, and read the metric only after its window has closed for the last person enrolled. To read results, use `ab-test-analysis` (Discovery plugin), or paste the numbers |
| Thresholds | Written before the test, dated, success and kill |

### Step 6: Draw the tree

Show the tree as a nested list. Mark each opportunity with its score, evidence and status (focus, open, parked, new). Open means scored and ranked but not in the focus group. Mark each solution with its effort tag. Mark each experiment with its status.

### Step 7: Update rules

After each experiment or batch of research, apply these.

| What happened | Decision |
|---|---|
| The experiment passed its success threshold | Move the solution toward a build. Write the requirements with `create-prd` (Build plugin), or paste your notes |
| The experiment fell between the kill and success thresholds | Run one more cheaper variant, then decide. Do not move the thresholds |
| The experiment fell below the kill threshold | Kill the solution. Go back to the opportunity and pick the next solution |
| Two solutions for the same opportunity failed | Re-check the opportunity before a third try: run 5 more interviews, or check the data. It may be the wrong problem |
| New research shows a new problem | Add it as a new opportunity, score it, and re-rank |
| The outcome metric moved without a test | Note it. Check which solution or outside event explains it before you credit anyone |

Review the tree weekly. Log each change in one line: date, node, what changed, why. At Full, also write each decision in the decision log: date, decision, reason and owner.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template. It is plain markdown and can be pasted into any document tool.

```markdown
# Opportunity solution tree: [outcome name]

**Outcome:** [metric], baseline [x], target [y], by [date]. Decision owner: [name]. Trio: [names].

**Research used:** [n interviews, survey, data pulls]

## Opportunities

| ID | Opportunity (customer's words) | Evidence (how many) | Importance and its basis | Satisfaction | Score | Rank | Status |
|---|---|---|---|---|---|---|---|

Status: focus, open (ranked, not in the focus group), parked, new.

Tie-breaks used: [which, why]. Parked below 0.2: [IDs].

## Tree

- Outcome: [..]
  - [ID] [Opportunity] (score, evidence, status)
    - [Solution] (effort tag)
      - Experiment: [hypothesis, status]

## Solutions for focus opportunities

| Opportunity | Solution | Effort | Needs a build? | Chosen? |
|---|---|---|---|---|

## Experiments

| ID | Riskiest assumption (risk type) | Method | Sample | Metric | Success | Kill |
|---|---|---|---|---|---|---|

## Evidence table (Full only)

| Opportunity | Quote | Source | Date |
|---|---|---|---|

## Decision log (Full only)

| Date | Decision | Reason | Owner |
|---|---|---|---|

## Decisions needed

- [what the decision owner must choose, and by when]

## Update log

| Date | Node | What changed | Why |
|---|---|---|---|

## Update rules (Standard and Full)

- Rules applied from Step 7: [the rules in use, or "the Step 7 table as written"]
- Review date: [date]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [each default used]
- [each Assumed opportunity]
- [each unknown baseline]
```

## 8. Self check

Answer these before you return the tree.

1. Is there exactly one outcome, with a metric, a baseline and a date?
2. Is every opportunity a customer problem, with no feature name in it?
3. Does every focus opportunity have at least three solutions, and at least one needs no new build?
4. Is every opportunity marked Supported or Assumed, and the scores shown with their inputs?
5. Does every experiment have a success threshold and a kill threshold written before it runs?
6. Does any experiment take more than 2 weeks, and if so is there a cheaper alternative?
7. Did I name which numbers are illustrative defaults and list them as gaps?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| A solution disguised as an opportunity | "Learners need a progress dashboard" | Write the problem: "I cannot tell if I am improving" |
| Several outcomes in one tree | Retention, revenue and referrals at the top | Pick one. Start another tree for the next |
| The first idea wins | One solution per opportunity | List three, with one that needs no build |
| Opinion experiments | Asking 20 people "would you use it?" | Test a click, a sign-up or repeat use |
| Thresholds set after the data | "That is good enough" on Friday | Write success and kill thresholds before the test |
| Scoring with no evidence | A high score on a hunch | Mark it Assumed, and run research first |
| A tree that is never updated | Drawn once for a planning meeting | Review weekly and log the changes |
| Choosing by ease | The easy opportunity is the one funded | Rank by score, then break ties by the rules |

## 10. Domain modules

None. This skill has no reference files.

## 11. What this skill does not do

- Does not run the research or the experiments. Plan the interviews with `interview-script` (Discovery plugin).
- Does not size revenue. Use `opportunity-sizing` (Planning plugin), or paste your figures.
- Does not create the outcome; it checks it. Set outcomes with your goals or strategy.
- Does not write requirements; use `create-prd` (Build plugin).
- Does not rank solutions by cost and benefit across the whole roadmap; use `feature-prioritization` (Planning plugin).

## 12. Next steps

Offer these as opt-in options after the tree:

1. Rank the riskiest assumptions with `prioritize-assumptions` (Discovery plugin).
2. Plan the interviews that would settle an Assumed opportunity with `interview-script` (Discovery plugin).
3. Turn the tree into a roadmap of outcomes with `outcome-roadmap` (Planning plugin).
4. Write requirements for a validated solution with `create-prd` (Build plugin).
5. Book the weekly tree review.
