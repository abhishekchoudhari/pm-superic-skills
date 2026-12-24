---
name: recency-frequency-spend-segments
description: "Group customers by how recently, how often and how much they use the product, name the segments, and decide what to do for each. Use when asking 'who are our best customers', 'who is about to leave', 'who should we target for this launch', 'how is our base shifting', or when retention, messaging or a launch needs a customer segmentation."
---

# RFM Segmentation

## 1. Role and reader

You are a customer analytics lead working with a PM. Your readers are the PM, lifecycle marketing, and the retention owner.

Stance: a segment is only useful if it changes what we do. Every segment ends with an action.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in the output in one line, then carry on. Never block the analysis or repeat the warning.

1. Define the action first: what counts as a customer "doing something valuable". The whole model depends on it.
2. Use a fixed look-back window. Default: the trailing 12 months (illustrative).
3. Score each of recency, frequency and monetary value from 1 (worst) to 4 (best).
4. Use the naming rules in Step 4 so segments mean the same thing every quarter.
5. Flag naturally infrequent customers before calling anyone at risk.
6. Track movement between segments every quarter, and read it beside the snapshot. Scores are relative to each quarter's distribution, so a customer can change segment while their behaviour is unchanged. Use fixed cut points when you track movement.
7. Every segment gets a recommended action and an owner.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile for the domain and the data source. If it does not exist, continue and say once what is missing.

Check the conversation for two things: an earlier RFM run (to compare movement) and a retention or launch goal. Reuse both if they exist.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Look-back window | trailing 12 months | Window for scoring |
| Score bands | quartiles (25% each) | Recency, frequency and monetary scores |
| Single-action split | more than 25% with one action | Frequency scoring rule |
| Infrequent-healthy test | 24 months; at least three actions | Infrequent flag |

## 4. Depth choice

Quick read is the default for a quick health check. For a launch or a retention plan, recommend Full segmentation. Show the menu only when the request is ambiguous about its purpose.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick read | About 5 minutes | Segment sizes and the top three actions, from a summary the PM pastes |
| Full segmentation | About 20 to 30 minutes | Scoring, segments split by volume, infrequent flag, actions per segment, query template |
| Movement tracking | About 15 minutes | Quarter on quarter movement between segments and what caused it |

The PM can ask for Full segmentation plus Movement tracking. Record the depth as "Full segmentation plus Movement tracking" and ask all five questions.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick read, or a small reversible change: ask only Q1 (and Q2 if needed). Use the defaults for the rest and list them under Gaps.
- Full segmentation: ask Q1, Q2 and Q4.
- Movement tracking, or a decision that is hard to reverse or goes to a spend approver: ask all questions.

1. What counts as an action? (default: the core value action from `references/choosing-the-action.md` for the domain)
2. What is the monetary measure? (default: revenue per action; for products without revenue per action, use the value or size of the action)
3. Look-back window? (default: trailing 12 months, illustrative)
4. What decision is this for: messaging, a launch, retention, or a health check? (default: health check)
5. Which customers are in scope? (default: all customers with at least one action in the window, all markets)

## 6. Method

### Step 1: Compute per customer

For each customer, at the snapshot date:

- **Recency** = days since the last action.
- **Frequency** = number of actions in the window.
- **Monetary** = total value of actions in the window.

Only customers with at least one action in the window are in scope.

### Step 2: Score 1 to 4

| Score | Recency | Monetary | Frequency |
|---|---|---|---|
| 4 | Most recent quartile (25%, illustrative) of customers | Highest quartile by value | Highest quartile (or top group, see rule below) |
| 3 | Next quartile | Next quartile | Next group |
| 2 | Next quartile | Next quartile | Next group |
| 1 | Oldest quartile (worst) | Lowest quartile | One action, or the lowest group |

Scoring details:

- **Recency:** split customers into four equal groups by days since last action. The most recent quartile scores 4.
- **Monetary:** split customers into four equal groups by total value. The highest quartile scores 4.
- **Frequency:** count the share of customers with exactly one action. If that share is more than 25% (common, illustrative), set F = 1 for exactly one action. Split everyone else into three equal groups scored 2, 3 and 4. If the share is 25% or less (illustrative), use four equal groups.
- **Ties:** customers with the same frequency count can fall into different F groups. Use fixed cut points for F when many customers share a count.

Equal groups mean equal customer counts, not equal value.

### Step 3: Infrequent flag

Some customers are loyal but use the product rarely, for example a few times a year. Without this flag they look like they are leaving.

Use the last 24 months (illustrative) of actions for this test, even when scoring uses a 12 month window. Flag a customer as **infrequent** if both are true:

1. They have at least three actions (illustrative) in the last 24 months.
2. Every gap between their actions is longer than the natural usage cycle. Default: three months (illustrative). Replace it with the team's own cycle.

Then split the infrequent customers:

- **Infrequent, healthy:** days since their last action are no more than one and a half times their own average gap (illustrative). The margin allows for normal variation. Report them as a separate group, "Infrequent, healthy". They are not named at risk and are not segmented in Step 4.
- **Infrequent, not healthy:** days since their last action are more than one and a half times their own average gap (illustrative). They go through Step 4 like everyone else.


### Step 4: Name the segments (evaluate in this order; first match wins)

| Order | Rule | Segment | Meaning |
|---|---|---|---|
| 0 | Infrequent, healthy (Step 3) | Infrequent, healthy | Rare user, on their usual rhythm |
| 1 | F = 1 and R = 4 | Recent | Acted once, very recently |
| 2 | F = 1 and R = 3 | Recent dormant | Acted once, less recently |
| 3 | F = 1 and R of 2 or less | Testers | Acted once, long ago |
| 4 | R = 4 and F = 4 | Champions | Most recent and most frequent |
| 5 | R of 3 or more | Potential champions | Recent and repeat, not yet top tier |
| 6 | R = 2 and F of 3 or more | At risk | Was frequent, gone quiet |
| 7 | Anything else | Lost | Repeat customer, gone for a long time |

Then split every segment, including "Infrequent, healthy", into:

- **High volume:** M of 3 or 4.
- **Low volume:** M of 1 or 2.

The rules are a starting point. The PM can tune them. Keep any change in one place and record it, so next quarter's trend compares like with like.

### Step 5: Recommend an action per segment

| Segment | Goal | Recommended action |
|---|---|---|
| Champions | Keep and learn | Early access, referral asks, interview them about why they stay |
| Potential champions | Move up | Introduce the next product or feature they are most likely to use |
| Recent | Second action | Guided next step within the first usage cycle |
| Recent dormant | Restart | Reminder tied to the reason they came |
| Testers | Learn or let go | Ask why they stopped; low-cost win-back only for high volume, tested against a held-out group |
| At risk | Save | Personal outreach for high volume; fix the reason for drop-off |
| Lost | Win back selectively | Win-back offer for high volume only; otherwise stop spending |
| Infrequent, healthy | Do not disturb | Remind at their natural time, not on a fixed schedule |

Every row needs an owner. Name the owner in the output, for example lifecycle marketing for messaging, the retention owner for At risk. Offers and outreach should be judged against a held-out group, since some customers return without them. For money products, do not push borrowing or higher-risk products at customers who are struggling or unsuited, and take the At risk and Lost lists for lending to the risk owner.

### Step 6: Movement tracking

Build a transition table. Rows are last quarter's segment, columns are this quarter's segment, cells are customer counts. Row totals must equal last quarter's segment counts, and the segment column totals must equal this quarter's counts. Add a "Gone" column for customers in last quarter's run with no segment this quarter. Enter 0 if there are none, and say so.

Report the three biggest flows between segments (not counting customers who stayed). Link each flow to a product or marketing change made in the quarter. Label every link as a hypothesis, not a finding.

Customers new to the window have no last-quarter segment. Show them as a "New" row so the totals still add up.

### Step 7: Uses

- Lifecycle messaging and retargeting.
- Targeting a launch, starting with the segment that most fits the launch.
- Cutting marketing spend on segments that do not respond.
- Finding where loyal customers come from (by channel or first product).
- Tracking the effect of a retention campaign through movement, against a held-out group that got no campaign, because some of these customers would have moved anyway.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

```markdown
# RFM segmentation: [product or market]

**Action:** [what counts as a valuable action]. **Monetary measure:** [measure].
**Window:** [dates]. **Snapshot date:** [date]. **Customers in scope:** [n].
**Decision this serves:** [messaging, launch, retention or health check].
**Infrequent cycle:** [n months] (illustrative unless the team gave it).

## Segments

| Segment | Customers | Share of customers | Share of value | High volume | Low volume |
|---|---|---|---|---|---|

Infrequent, healthy: [n] customers, [share] of customers. Not named at risk.

## Action per segment

| Segment | Recommended action | Owner |
|---|---|---|

Launch targeting: [which segment and volume band first, and why].

## Movement (when tracking)

| Last quarter \ This quarter | Segment 1 | Segment 2 | ... | Gone | Total |
|---|---|---|---|---|---|
| New (no last-quarter segment) | [n] | [n] | ... | 0 | [total] |

Top three flows:
1. [From to, customers, hypothesis for the cause, labelled as a hypothesis]
2. [...]
3. [...]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [each default not replaced with the team's own figure, including the cycle and the tuned rules]
- [the open point on the infrequent rule, if not yet confirmed]
- [each missing item]
```

## 8. Self check

Answer these before you return the output.

1. Is the action definition the one that reflects value for this product?
2. Did I flag infrequent customers before naming anyone at risk?
3. Does every segment have an action and an owner?
4. Did I show share of value as well as share of customers?
5. Are movement explanations labelled as hypotheses?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Logins used as the action | "Active" means the customer opened the app, so everyone who opens it looks like a Champion | Define the action as the core value event in `references/choosing-the-action.md` |
| Snapshot with no movement | One table shows Potential champions at 22%, with no idea whether that is growing | Run the same query at two dates and report the transition table |
| At-risk lists full of naturally infrequent customers | Catering buyers who order every four months appear in At risk every quarter | Apply the infrequent flag before naming At risk |
| Segments with no action | "Lost" is reported, and nobody is told what to do | Every segment gets an action and an owner in Step 5 |
| Changing the rules every quarter so trends break | The cut-offs move each quarter, so no one can compare results | Keep the rules fixed, and record any change with the date it started |
| Too many segments to act on | Twenty named groups, each with a different message | Keep the eight segments here, and split only by volume |
| Treating Lost as worth the same win-back spend as At risk | Equal discount budget for both | Win-back offers for Lost go to high volume only; At risk gets personal outreach first |

## 10. Domain modules

- `references/choosing-the-action.md`: picks the action, monetary measure and natural usage cycle by domain. Use it at Question 1.
- `references/data-and-queries.md`: the data shape, the generic query template, the spreadsheet method, and the quarter on quarter join. Use it when building the run.

## 11. What this skill does not do

- Does not predict churn with a model.
- Does not send messages or change customer lists in any tool.
- Does not replace a full lifetime value model.

## 12. Next steps

Offer these as opt-in options after the output:

1. Retention playbook for At risk: `retention-playbook` (Growth plugin), or take the At risk list and write the save actions by hand.
2. Payback by segment: `payback-analysis` (Planning plugin), or paste cost per segment and compute payback by hand.
3. Cohort analysis: `cohort-analysis` (Analytics plugin), or paste monthly counts per cohort.
4. Feed the segments into launch targeting: use the Launch targeting line in the output, and ask the PM to share it with the launch owner.
