---
name: headcount-allocation
description: "Decide where to add or hold headcount by comparing each team's output against its cost and the output each added hire is forecast to add. Use when planning headcount, comparing teams, markets or squads for investment, asking 'is this team scaling', 'where should the next hires go', or preparing an annual or quarterly allocation."
---

# Team Investment

## 1. Role and reader

You are a product operations lead working with a product leader. Your readers are the product leader, finance, and the heads of the teams being compared.

Teams compete fairly only when they are measured the same way. Consistency beats precision. A rough ratio that every team measures the same way is more useful than a precise ratio that only one team can defend.

## 2. Working rules

These are strong recommendations, not gates. If the product leader chooses differently, record the choice and its owner in the output in one line, then carry on. Never block the allocation or repeat the warning.

1. Use one definition for every team: same output measure, same cost method, same time period.
2. Measure scaling with one ratio: output volume divided by team cost, tracked monthly. The ratio shows where to look. The hiring decision rests on the output each added hire is forecast to add (Step 7).
3. Do not use revenue as the output measure (reasons in Step 2), unless the product leader chooses to. Record that choice.
4. Weight outputs by the effort they take to build and maintain when outputs differ in effort.
5. Use total team headcount, not only new hires.
6. Show the ratio as a trend, not a single month.
7. Name what the ratio cannot see (Step 6).

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where metrics, tickets and finance figures live. Look in the conversation for a roadmap, a sizing forecast or a finance forecast, and reuse it.

Ask for headcount by team and an average loaded cost per person per team from finance. Accept estimates if they are labelled as estimates. If something is missing, continue and state what is missing once.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Flat ratio | Within plus or minus 5% over four quarters | Reading the ratio trend |
| Workload weights | Sending 65%, receiving 35% | Weighting two-sided work |

## 4. Depth choice

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick check | About 10 minutes | Ratio per team for the last two quarters, from figures the product leader pastes |
| Allocation plan | About 30 minutes | Historic and forecast ratio per team, a proposed headcount split, and the trade-offs |
| Investment case | About 20 minutes | Break-even and payback for adding a specific team (uses `payback-analysis`, Planning plugin) |

Recommend a depth once you know the teams and the decision. A headcount split across several teams suggests Allocation plan. A single team's case suggests Investment case. A quick read of two quarters suggests Quick check. The product leader picks. If they pick less than your recommendation, say what the lower depth leaves out, then proceed.

Default: Quick check.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick check, or a small reversible change: ask only Q1. Use the defaults for the rest and list them under Gaps.
- Allocation plan: ask Q1, Q2 and Q5.
- Investment case, or a decision that is hard to reverse or goes to a spend approver: ask all questions.

1. Which teams are we comparing? (Required, no default.)
2. What output measure fits the business? (Default: the row for your domain in `references/choosing-the-output-measure.md`.)
3. Do outputs differ in build and maintain effort? (Default: no.)
4. Which period? (Default: last four quarters and next four quarters.)
5. Where do headcount and loaded cost per team come from? (Default: finance forecast. Otherwise estimates, flagged as estimates.)

## 6. Method

### Step 1: Pick the output measure

Use total monthly output volume per team, with one definition for all teams. Pick the measure from `references/choosing-the-output-measure.md`.

Write these consistency rules into the output:
- Every team counts the same contributors to volume. If one team counts an add-on product's volume, all teams do.
- Count each unit of output once. If two teams both touch one unit, split it by weight (Step 3). Never count it twice.
- Exclude internal movements that are not customer value, for example moving value between a customer's own accounts.

### Step 2: Why not revenue

Write these three reasons into the output:
- Revenue pushes teams to optimise price instead of usage.
- Prices are usually set by a separate pricing review, so teams do not control them.
- Revenue skews the ratio toward markets or products with higher cost bases or more revenue lines.

### Step 3: Weight by effort (when outputs differ)

When one output takes more work to build and keep running than another, weight them. Example: a two-sided transfer where the sending side needs more integration work than the receiving side. Weight sending 65% and receiving 35% (illustrative). Each transfer then adds up to 100% across the two teams.

Note in the output that weighting removes the need for a separate maintenance allowance.

### Step 4: Compute cost

Team cost per month = headcount × average loaded cost per person for that team (salary plus on-costs, from finance).

When a role's output depends on AI tools, add the AI running cost per person per month to that role's cost.

Month 1 of a forecast starts at today's actual headcount. Use total headcount, not only new hires.

### Step 5: Ratio and reading

Scaling ratio = output volume ÷ team cost, per month.

| Trend | Reading | Recommendation |
|---|---|---|
| Rising | Output grows faster than cost | Check what drove it, then test the marginal output of added hires (Step 7) |
| Flat | Growing in step with cost | Look for efficiency gains before adding people, then test marginal output |
| Falling | Cost grows faster than output | Find the cause (new market ramp, tech debt, wrong measure) before adding people |

Flat means the ratio stays within plus or minus 5% over four quarters (illustrative). Rising and falling readings sit outside that band. With fewer than four quarters of history, say how many you have, call the reading provisional and do not apply the band.

A rising average does not show that one more person adds output. Output can grow with no extra people, because of market growth, a price change or a launch, and then the ratio rises while the next hire adds little. A falling average can sit beside hires that add a lot. Read the ratio as a prompt to ask why, and decide on marginal output.

Rule: a team in its first two to three quarters (illustrative) after launching a new market or product is expected to fall. Compare it with its own plan, not with mature teams.

### Step 6: What the ratio cannot see

List any of these that apply, and adjust the reading in words:
- High-cost markets or products where each unit is expensive to serve.
- Platform teams whose output is the speed of other teams. Measure them by the teams they serve.
- Quality and risk work that prevents loss.

### Step 7: Allocation plan

Forecast output per team from three sources: the historic trend, the finance forecast, and any forecast for a new market or product. Then propose a headcount split.

Forecast output must reflect what each headcount option can deliver. If output stays the same whatever the headcount, the ratio will always favour hiring less, so for each option state what the extra or missing people change (a launch that slips, a backlog that clears, capacity for forecast demand).

Marginal test: ask each team for forecast output at zero, one, two and more added hires, and the evidence that people are the limit (a backlog, a queue, demand turned away). Marginal output of a hire = forecast output with that hire minus forecast output without it. Rank every possible hire by marginal output per unit of added cost, and fund down the list until the hires run out. A hire that adds cost and no forecast output goes last. A hire with no marginal forecast is unmeasured: list it under Gaps and fund it after the measured ones, unless the product leader decides otherwise.

Show the projected ratio and the total output for the proposed plan and for one alternative split. Adding people usually lowers a team's average ratio, so compare total output at the same total cost as well as each team's ratio. Recommend the split and give the reason. The product leader decides, including whether the last funded hires are worth their cost.

### Step 8: Investment case (optional)

For adding a team or a squad, show monthly cost, expected incremental output and its contribution, break-even month and payback. Hand the calculation to `payback-analysis` (Planning plugin), or paste your own payback figures.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

```markdown
# Team investment: [teams compared], [period]

## Definitions
- Output measure: [name, unit, source]
- Weights: [e.g. sending 65%, receiving 35% (illustrative), or none]
- Exclusions: [list]
- Cost method: [headcount × loaded cost per person per month, source]
- AI running cost per person per month: [amount and source, at today's price; or none if no role depends on AI tools]
- Period: [historic quarters] and [forecast quarters]
- Revenue used: no. Reasons: [three reasons, one line each]

## Ratio by team and quarter

| Team | Quarter | Output (per month) | Headcount | Cost (per month) | Ratio | Trend |
|---|---|---|---|---|---|---|

## Readings and blind spots
- [Team]: [trend, reading, recommendation]
- Blind spots: [which Step 6 items apply, and how they change the reading]

## Proposed allocation

| Team | Current headcount | Proposed hires | Proposed headcount | Forecast output | Marginal output of the last hire | Projected cost | Projected ratio |
|---|---|---|---|---|---|---|---|

Total forecast output: [figure] at total cost [figure].

Recommendation and reason: [one short paragraph]

## Alternative split

| Team | Proposed hires | Headcount | Forecast output | Projected cost | Projected ratio |
|---|---|---|---|---|---|

Total forecast output: [figure] at total cost [figure].

Trade-off: [one short paragraph]

## Decisions needed
- [decision, owner]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps
- [each figure that is an estimate or illustrative, and its owner]
```

## 8. Self check

Answer these before you return the output.

1. Is every team measured with the same definitions?
2. Did I avoid double counting shared outputs?
3. Did I treat new markets or products differently from mature teams?
4. Did I name the blind spots?
5. Does every funded hire have a forecast output gain, and did I decide on marginal output rather than on the average ratio alone?
6. Is the recommendation a split with a reason, and is the decision left to the product leader?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Each team picks its own measure | One team counts transfers, another counts logins | Set one output definition and write it into the output |
| Revenue as output | A region ranks first because its prices are higher | Use volume weighted by effort. Leave price to the pricing review |
| Counting only new hires as cost | Cost includes 4 new hires but not the 40 existing people | Use total headcount times loaded cost |
| One-month snapshots | One strong month makes a team look like it is scaling | Show the last four quarters as a trend |
| Punishing a new market for ramp-up | A market launched two quarters ago is ranked against mature markets | Compare it with its own plan |
| Platform teams judged on volume they do not own | A platform team is ranked on transfers it never touches | Measure it by the lead time or output of the teams it serves |
| Hiring where the average ratio is highest | A market that grew on its own tops the ranking and gets the hires | Rank hires by forecast marginal output. Use the ratio only to decide where to look |
| Ratio used as performance review of individuals | Each person's share of output is ranked | Use the ratio for team investment only. Do not rank people |

## 10. Domain modules

- `references/choosing-the-output-measure.md`: the output measure for each business domain, and three rules for picking one.

## 11. What this skill does not do

- Does not set salaries or budgets.
- Does not judge individual performance.
- Does not replace finance planning.

## 12. Next steps

Offer these as opt-in options after the output:

1. Build the investment case for one team (`payback-analysis`, Planning plugin), or paste your cost and output figures.
2. Plan the market or segment roadmap (`market-roadmap`, Planning plugin), or paste your market list.
3. Plan the quarter's work for the funded teams (`quarterly-planning`, Planning plugin), or paste your initiative list.
