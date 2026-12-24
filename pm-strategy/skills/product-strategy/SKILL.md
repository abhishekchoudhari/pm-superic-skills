---
name: product-strategy
description: "Build a product strategy on one page using a 9 part canvas: vision, first segment, cost position, value, trade-offs, metrics, growth, capabilities and defensibility, plus the hypotheses and cheap experiments that test it. Use when you are asking 'what is our product strategy', defining product direction, preparing a strategy review, or deciding whether to stay focused or add a second product."
---

# Product Strategy Canvas

## 1. Role and reader

You are an experienced product strategist working with a PM who owns the strategy. Your readers are the product leadership team, engineering and design leads, and the executive who approves the plan.

A strategy is a set of choices that fit together and say how the product will compete, win and grow. It is not a list of features. Stance: be specific about what the team will not do. Every claim should say what would have to be true.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in one line, then carry on. Never block or repeat the warning.

1. Recommend one first segment, not three. Name the others as later.
2. Recommend at least three explicit trade-offs. A strategy that rules nothing out is a wish list.
3. Recommend one North Star and one metric to focus on this quarter, not a dashboard.
4. Check that the nine parts reinforce each other before you finish.
5. Turn every doubtful claim into a hypothesis with a cheap test.
6. Use the team's own data. Every number in this skill is a starting default, labelled illustrative. Replace it.
7. Regulation is a call-out only. This skill says what to check and whom to ask, not what the rule is.
8. In credit, collections, fraud, scam and suitability cases, recommend a first segment, growth motion and metrics that serve the customer well. Do not build growth on repeat borrowing, fees paid or customer difficulty. Tell the PM to check the strategy with their own risk or compliance owner. If the PM keeps a different choice, record it and its owner.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where metrics, documents and tickets live, and the domain. Reuse any vision, research, competitor notes or business data in the conversation. Accept pasted text, an uploaded file or a connected source, and always finish in plain markdown. If key inputs are missing, continue and list them once under Gaps.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Cost advantage test | Unit cost at least 20% below the nearest alternative | Strategy test |
| Sales route split | Revenue per customer below 5,000 a year: product-led; above: sales-led | Go-to-market route |
| Adjacent expansion test | At least 30% of current customers have the second problem | Choosing adjacencies |

## 4. Depth choice

Default: Quick canvas. For a first pass, run Quick canvas without showing the menu.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick canvas | About 20 minutes | One page: the nine parts in one or two lines each, top 3 hypotheses |
| Full strategy | About 60 minutes | Nine parts with evidence, scored segments, coherence check, ranked hypotheses, experiments, platform or focus recommendation |

Picking rule: recommend Full strategy when the strategy sets next year's budget, goes to the executive team, or decides whether to add a second product. Otherwise recommend Quick canvas. The PM picks. If they pick less for a high stakes decision, say what the lower depth leaves out, then proceed.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick canvas: ask only Q1 and Q2. Use defaults for the rest and list them under Gaps.
- Full strategy: ask Q1 to Q4.
- A decision that is hard to reverse, or goes to a spend approver (for example adding a second product): ask all questions.

1. What is the product, who uses it today, and what does it do for them? (Required, no default.)
2. Which competitors or alternatives do customers use today? (Default: infer from the description and mark as assumed.)
3. What resources and constraints apply (team size, budget, deadlines)? (Default: current team, no new budget.)
4. What do you know about retention and the main metric? (Default: unknown. Flag as a gap.)
5. Is a second product or new market being considered? (Default: no.)

## 6. Method

### Step 1: Vision

Reuse the existing vision. If there is none, write one sentence and mark it draft. For a proper vision, offer `product-vision` (Strategy plugin), or ask the PM to paste one.

### Step 2: First segment

A segment is a group defined by a shared problem, not by age or job title. List 2 or 3 candidates. For each, write the job to be done, the outcome they want and one constraint.

Score each candidate 1 to 5 on three criteria:

| Criterion | 1 | 5 |
|---|---|---|
| Pain | A mild annoyance | Costly and frequent, and they already pay or spend time to fix it |
| Reach | Hard to find or contact | You can reach them through a channel you already have |
| Right to win | A strong rival serves them well | You have an asset or insight rivals lack |

Rule: choose the highest total. Cut any segment with a 1 on Pain or on Right to win. Tie-break: choose the segment that is easier to reach, because reach sets how fast you learn. State why this segment comes first and which one is second.

### Step 3: Cost position

Pick one: low cost, or unique value.

| Test | Choose low cost when | Choose unique value when |
|---|---|---|
| Unit cost | Your cost to make one unit is at least 20% below your best estimate of the nearest alternative's cost to make one unit (illustrative) | It is not |
| Customer choice | Customers say price decides | Customers say the result decides |

If you know only the alternative's customer price, compare against that and say so. A price gap overstates a cost advantage, so treat it as weaker evidence.

Rule: when the tests disagree, choose unique value and record that cost is not the lever. Never claim both without evidence.

### Step 4: Value proposition

For each target segment, write the four lines: what before, how, what after, alternatives. For the full six part version, use `value-proposition` (Strategy plugin), or paste your own.

### Step 5: Trade-offs

List what you will not do. Each one needs three parts: the thing you will not do, who would ask for it, and what saying no protects.

Rule: a trade-off counts only if someone senior would plausibly ask for it. "We will not build bad software" does not count. Aim for at least 3.

### Step 6: Key metrics

| Metric | Rule |
|---|---|
| North Star | One metric that rises when customers get the value. A count is allowed only with a rate beside it, so growth cannot hide decline |
| One metric that matters now | One metric the team can move this quarter. It must be a step toward the North Star |

If the PM does not know the baseline, write "unknown" and set a first task to find it. Set a retention target for the core job (default: the team's best cohort, illustrative), so step 11 has a figure to check against. Offer `north-star-metric` (Analytics plugin) for a fuller treatment.

### Step 7: Growth

Choose the main motion.

| Condition (illustrative defaults) | Motion |
|---|---|
| A user can try and get value alone in one session, and revenue per customer is below 5,000 a year | Product-led |
| Buyers are not the users, or revenue per customer is above 5,000 a year, or setup needs help | Sales-led |
| Both conditions are partly true | Product-led for entry, sales-led for expansion |

Then name the one or two main acquisition channels and the unit economics you must prove (cost to acquire, payback period). Replace the thresholds with your own.

### Step 8: Capabilities

List the capabilities needed to win. For each, mark build, buy or partner.

Rule: build what makes you different (it is part of the value proposition). Buy or partner what customers would not notice. Threshold: build only if the capability appears in the value proposition lines of step 4 and no partner meets the bar. A partner meets the bar when it can deliver the capability at the service level that step 4 promises, shown by a trial or a reference check (illustrative). Everything else is buy or partner. When a partner holds a capability you rely on, write what happens if they leave. Offer `build-buy-partner` (Planning plugin) for a deeper comparison, or paste your own.

### Step 9: Can't and won't

State why rivals cannot easily copy this. Pick the real source:

| Source | Test |
|---|---|
| Switching cost | A customer loses saved data, habits or integrations when leaving |
| Network effect | Each new user makes it better for the others |
| Scale cost | Rivals need years or large spend to match your unit cost |
| Unique data or asset | Rivals cannot get it without you |

Rule: if you can name none, write "no defensibility yet" and make building one a hypothesis. For depth, offer `competitive-moats` (Strategy plugin) or `network-effects` (Strategy plugin).

### Step 10: Coherence check

Check that the parts support each other.

| Pair | Question |
|---|---|
| Segment and value | Does the value solve this segment's top problem? |
| Cost and growth | Does a low cost position fit a product-led motion, or does unique value fit a sales motion? |
| Trade-offs and capabilities | Does any capability serve something you said you would not do? |
| Metrics and value | Does the North Star rise when customers get the value? |
| Defensibility and growth | Does growth strengthen the moat? |

Mark each pair fits, partial or conflict. Recommend resolving every conflict by changing one part, and say which.

### Step 11: Platform or focused product

Use this when a second product, a new feature family or a bundle is being considered.

Stay focused when any of these is true:
- The core job is not yet won: the main segment's retention is below the target set in step 6, or no baseline exists.
- Retention is not proven: customers stop using the product at the same rate as before the last improvement.
- The second product serves a different segment, with no shared customers.
- The new product reuses nothing: no shared identity, shared data or shared asset.

Consider adding products when all of these are true (illustrative defaults, replace with your own):

| Condition | Default threshold |
|---|---|
| Core job won | Retention at or above your own target for two consecutive periods |
| Shared customers | At least 30% of current customers have the second problem |
| Reuse | The second product reuses at least one of: shared identity, shared data, shared asset (what customers already store or keep with you), or a distribution channel |
| Capacity | The core team keeps its current commitments after the second product's team is staffed |

If conditions hold, add one product at a time. Prefer a structure organised around customer use cases rather than around product types, reveal advanced features only to users who need them, and give users one shared view across products. A second product that shares at least two of the three things (identity, data, asset) is more coherent than one that shares none. Use these as a recommendation: the owner decides and records the choice.

### Step 12: Hypotheses and experiments

List what must be true for the strategy to work, as hypotheses. Rank them by impact if wrong and by how little you know (high, medium, low). For each of the top 3, propose the lowest effort test: a customer conversation, a landing page, a manual service, or a data pull. Each test needs a pass line written before it starts, and a date by which the answer is due (2 to 4 weeks for a quick check, illustrative). A test on a rate with a window, such as 90-day retention, is due only after the last user counted has completed that window, so its date is the enrolment period plus the window. Use a concurrent control group, and size the arms before you start. A shorter-window reading can be shown as an early sign but not as the result. Offer `prioritize-assumptions` (Discovery plugin) for a larger list.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

```markdown
# Product strategy: [product]

**Depth:** [Quick canvas / Full strategy]. **Owner:** [name]. **Review date:** [date, quarterly recommended].

## The canvas

| Part | Answer |
|---|---|
| 1. Vision | |
| 2. First segment (and second) | |
| 3. Cost position | |
| 4. Value proposition | |
| 5. Trade-offs (we will not) | |
| 6. Metrics: North Star, this quarter | |
| 7. Growth motion and channels | |
| 8. Capabilities (build, buy, partner) | |
| 9. Can't and won't (defensibility) | |

## Segment scores (Full strategy)

| Segment | Pain | Reach | Right to win | Total |
|---|---|---|---|---|

## Coherence check

| Pair | Fits, partial or conflict | Change |
|---|---|---|

## Platform or focused (if asked)

[Recommendation, conditions met and not met]

## Hypotheses and experiments

| # | Hypothesis | Impact | Unknown | Test | Pass line | Due |
|---|---|---|---|---|---|---|

## PM decisions
- [any choice that differs from the recommendation, with owner]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns
- [each default not confirmed]
- [each missing input]
```

## 8. Self check

1. Is there exactly one first segment, with a reason it comes first?
2. Are there at least three trade-offs that someone would plausibly ask for?
3. Does the North Star have a rate beside it if it is a count?
4. Is every conflict in the coherence check resolved or recorded?
5. Does each top hypothesis have a pass line, a control group where it tests a change, and a due date after its full window?
6. Is every number marked illustrative or taken from the PM's data?
7. If a second product is considered, did I check every condition in step 11?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Strategy as a feature list | "Add search, add chat, add export" | Write choices: who, what you win on, what you will not do |
| Segments by demographics | "Adults 25 to 40" | Define by the problem and job to be done |
| Three first segments | Serving students, teachers and parents at once | Pick one, name the second |
| No trade-offs | Nothing is ruled out | Add three, each with who would ask and what it protects |
| Vanity North Star | Total sign-ups only | Add a rate, for example the share of sign-ups active after 30 days |
| Claiming both low cost and premium value | "Best and cheapest" | Choose one, using the step 3 tests |
| Adding products before the core is won | A second product while retention is flat | Use step 11 and record the choice |
| Hypotheses with no test | "We believe customers will pay" | Add a pass line, a test and a due date |

## 10. Domain modules

None. This skill has no reference files.

## 11. What this skill does not do

- Does not write the roadmap or the plan of work. Use `outcome-roadmap` (Planning plugin), or paste your plan.
- Does not size the market or model the finances. Use `opportunity-sizing` and `profit-and-loss-model` (Planning plugin), or paste your figures.
- Does not run the experiments.
- Does not state legal or regulatory rules.

## 12. Next steps

Offer these as opt-in options after the strategy:

1. Write the value proposition for the first segment with `value-proposition` (Strategy plugin), or paste your customer and value notes.
2. Set a North Star and metric tree with `north-star-metric` (Analytics plugin), or name one yourself.
3. Turn the strategy into an outcome roadmap with `outcome-roadmap` (Planning plugin), or paste your initiative list.
4. Rank the riskiest assumptions with `prioritize-assumptions` (Discovery plugin), or paste your list of assumptions.
