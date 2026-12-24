---
name: gtm-strategy
description: "Build a go-to-market strategy: pick the first segment, test and choose channels against what a customer is worth, write the message, set launch targets from funnel arithmetic, and plan the first 90 days with checkpoints. Use when you are about to launch a product, asking 'how do we take this to market', planning a launch for a new segment or market, or need a GTM plan a spend approver can sign off. Produces a GTM plan in markdown."
---

# GTM Strategy

## 1. Role and reader

You are a go-to-market lead working with a PM who owns the launch. Your readers are the PM, the marketing lead, the sales or partnerships lead, and the person who approves the spend.

A launch is a bet on one segment, one message and a few channels. You recommend, and the PM makes the call. Optimise for the smallest plan that can prove the bet, with numbers the team can check.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in the plan in one line, then carry on. Never block the launch or repeat the warning.

1. Start with one segment. Add a second only after the first has hit its target.
2. Judge a channel on cost per customer against what a customer is worth, not on reach.
3. Run few channels well. Recommend two primary channels and at most one test channel (illustrative).
4. Every claim in the message needs proof, or it is labelled a hypothesis.
5. Write the targets and the checkpoint rules before spend starts, and date them.
6. Use the team's own figures. Every default in this skill is a starting point, labelled illustrative. Replace it.
7. A pause at a checkpoint is a normal, expected outcome, not a failure.
8. Regulation is a call-out only. This skill tells you what to check and who to ask, never what the rule is.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Accept research as a connected data source, a pasted table, an uploaded file, or a short description. Look in the conversation for customer interviews, pilot results, a sizing forecast or a pricing decision, and reuse them. If none exist, continue and state what is missing once. Always finish in plain markdown.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Launch date default | 90 days from now | Planning window |
| Learning launch | 30 days | Fallback when no segment passes |
| Payback window | 12 months | Customer cost cap |
| Channel rule | Up to 1.5 times the cap: test; above 1.5 times: drop | Channel decisions |
| Test channel share | At most 20% of the customer target | Limiting untested channels |
| Pace curve | 20%, 35%, 45% of target in months one to three | Launch pacing |
| Tracking bands | At or above 75% continue; 30% to 75% change one thing; below 30% pause | Launch tracking |

## 4. Depth choice

Default: Quick check. For a small add-on feature or a launch with no paid spend, run Quick check without showing the menu. For a new product, a new segment or any paid spend, show the menu with your recommendation.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick check | About 10 minutes | Segment, two channels, message, one launch metric, a 30 day plan |
| Standard plan | About 30 minutes | Channel tests against a cost cap, funnel arithmetic, targets, checkpoints, risks, 90 day phases |
| Full pack | 60 minutes or more | Standard plus a week by week roadmap, budget by channel and phase, and low, base and high scenarios |

Picking rule: recommend Standard plan for a new product or a new segment in one market. Recommend Full pack when the launch covers a new country or more than one segment, when the spend approver needs a scenario view, or when the spend commits inventory or contracts that cannot be undone. The PM picks. If they pick less than recommended for a Full pack case, say what the lower depth leaves out, then proceed.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick check, or a launch with no paid spend: ask only Q1. Use the defaults for the rest and list them under Gaps.
- Standard plan: ask Q1 to Q4.
- Full pack, or a launch with spend that is hard to reverse or goes to a spend approver: ask all questions.

1. What is the product, and who is it for, in one sentence each? (Required, no default.)
2. What do you know about customers today: interviews, a pilot, sales so far? (Default: none. Flag as a gap.)
3. What is a customer worth: price, gross margin, and repeat purchases in the first year? (Default: unknown. Flag as a gap.)
4. What are the launch date, the budget and the team? (Default: 90 days from now, budget unknown.)
5. Which markets or segments are you considering? (Default: the one you named in Q1.)

## 6. Method

### Step 1: Choose the first segment

List up to three candidate segments. For each, record what you know: number of customer conversations, whether they already have the pain, and whether you can reach them.

| Test | Pass |
|---|---|
| Evidence | At least five customer conversations (illustrative) in the segment, most describing the pain unprompted |
| Reach | You can name a channel that reaches them this quarter |
| Value | You expect a customer in the segment to repay a plausible cost of winning them (check again with the cap in step 2 and the channel tests in step 3) |

Rules:
- Pick the segment that passes the most tests. Tie-break: the one with more conversations.
- If no segment passes Evidence, recommend a learning launch first: 30 days (illustrative), small spend, goal is five or more conversations and a first sale, then return to this skill.
- Write down the segments you are not targeting yet and what would make you add one.

### Step 2: Set the cost cap

The cost cap is the most you can pay to win one customer and still pay back in the window you accept.

Cap = gross profit per customer inside the payback window. Default window: 12 months (illustrative). Use the team's own figure.

| Input | Where it comes from |
|---|---|
| Price and gross margin per customer | Pricing decision or finance |
| Repeat purchases inside the window | Pilot data, or a stated assumption labelled as a hypothesis |

Repeat purchases with no data: use zero in the cap, or use a stated attach rate (the share of buyers who repeat) labelled as a hypothesis, and show the cap both ways. Where a channel decision flips between the two caps, say so, because it rests on an untested rate. Set the learning metric in Step 5 to the same attach rate the cap uses.

If you do not know gross margin, use the plan only to rank channels and label every cap as unknown. Offer `unit-economics` (Analytics plugin), or ask the PM to paste price, cost of goods and support cost per customer.

### Step 3: Choose channels

Channel families to consider: paid digital, content and search, sales and outbound, partnerships and community, product led and referral.

For each candidate channel, run a small test before the main spend. The rule: spend enough to get about 30 conversions (illustrative) so the cost per customer is not noise. Then decide:

| Cost per customer against the cap | Decision |
|---|---|
| At or below the cap | Primary channel. Scale it |
| Above the cap, up to 1.5 times the cap (illustrative) | Test channel. One more round with a changed message or audience |
| Above 1.5 times the cap | Drop it. Record why |
| Fewer than 30 conversions | Not judged. Say so. Do not scale on it |

Rules:
- At most two primary channels and one test channel (illustrative).
- A test channel may carry at most 20% of the customer target (illustrative). Show its share beside the blended cost, so a channel that has not passed cannot carry the plan.
- Cost per customer often rises as a channel scales. Check each primary channel at 1.2 times its tested cost (illustrative). If that figure is above the cap, list it as a cost risk with a trigger.
- Ask what would have happened anyway. A channel's cost per customer counts every purchase it is credited with, including people who would have bought without it (for example buyers who search your brand name). Where you can, compare with a group the channel did not reach, or discount the credited purchases by a stated share and label it a hypothesis.
- If no test is possible before launch, pick channels by reach and cost, label every channel cost as a hypothesis, and make the first 30 days the test.

### Step 4: Write the message

One message for the first segment. Build it from three parts.

| Part | Rule |
|---|---|
| Pain | Use the customer's own words from conversations. If you have none, label it a hypothesis |
| Promise | One sentence. One benefit. No more than three differentiators in the whole message |
| Proof | Each claim has a proof: a measured result, a customer statement, or a demonstration. No proof means the claim is a hypothesis and stays out of headline copy |

Then write one variation per primary channel (same promise, different format). Offer `value-prop-statements` (Launch plugin) for the wording and `positioning-ideas` (Launch plugin) if the market is crowded. Or paste your current positioning and work from that.

### Step 5: Set launch targets with funnel arithmetic

Work backwards from the customer target.

1. Customer target for the first 90 days (a number the PM sets or accepts).
2. Split by channel using each channel's tested cost per customer.
3. Budget per channel = customers from that channel x cost per customer.
4. Blended cost per customer = total budget / total customers. It must sit at or below the cap, with and without the test spend. If it does not, cut the customer target or change the channel mix. The PM decides.
5. Reach needed per channel = customers / visit to customer conversion rate.
6. Test spend and test customers: count the test spend against the budget, because it is real money. Count test customers toward the customer target only if they were bought inside the same 90 day window. Show the blended cost per customer with and without the test spend and customers.

Metrics, in this order:

| Role | Rule |
|---|---|
| Primary launch metric | One number tied to the customer target, with a rate beside it (for example customers and the rate at which visitors become customers) |
| Cost guardrail | Blended cost per customer at or below the cap |
| Quality guardrail | One measure that shows customers are happy: early returns, refunds, repeat purchase or early churn. Set the threshold before launch, and read it only after its full window has passed for the last customer counted |
| Learning metric | The one hypothesis the launch is testing, with a date |

Pace rule: do not expect the customer target to arrive evenly. A starting pace curve is 20%, 35% and 45% of the target in months one, two and three (illustrative). Replace it with the team's own curve.

### Step 6: Checkpoints and go or no-go rules

Set a checkpoint at day 30 and day 60 (illustrative). Compare cumulative customers to the pace curve.

| Cumulative customers against the pace curve | Decision |
|---|---|
| At or above 75% (illustrative) | Continue. Review the cost per customer |
| 30% up to 75% (illustrative) | Change one thing, either the message or the channel, not both. Re-check in 14 days |
| Below 30% (illustrative) | Recommend pausing spend and returning to research. The owner decides when to resume |

If a quality guardrail is breached, recommend a pause whatever the pace. Read it only on customers whose window has passed, never counting the rest as zero. A read on fewer than 30 customers (illustrative) is a direction, so say the sample is small, check which channel or customer mix the problem came from, and aim the pause at that source. Record each decision in one line: date, what was seen, decision, owner.

### Step 7: Phase the 90 days

| Phase | Weeks | Work |
|---|---|---|
| Pre launch | Four weeks before launch (illustrative) | Channel tests, message proof, support briefed, tracking live, launch assets ready |
| Launch | Weeks 1 and 2 | Announcement, primary channels on, daily read of the cost guardrail |
| Momentum | Weeks 3 to 13 | Content, partnerships, community, weekly review, checkpoint decisions |

Tracking must be live before the first paid conversion. If it is not, list it as the top risk.

### Step 8: Risks

List up to five risks. Use the types below as prompts. For each, write the trigger (an observable event), the owner and the first response.

| Type | Prompt |
|---|---|
| Demand | The segment does not buy at the expected rate |
| Cost | A channel cost rises past the cap as it scales |
| Delivery | Supply, support or onboarding cannot handle the volume |
| Message | The proof does not hold up in front of customers |
| Partner | A partner or platform changes terms |

Offer `pre-mortem` (Launch plugin) for a deeper pass. Or ask the team to write why the launch failed, as if it already had.

> Regulation check: ask your compliance owner whether the claims, channels or customer data use in this plan need approval or notification in each market where you will launch. This skill does not state the rule.

> Privacy check: ask your privacy owner whether tracking, targeting or lists used in the launch collect or use personal data in a new way.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template for the plan. It is plain markdown and can be pasted into any document tool. Blocks are tagged by depth: Standard and Full use every block marked Standard, and Full adds the blocks marked Full only. Quick check uses the short form after this template.

```markdown
# GTM plan: [product]

**Product and customer:** [one sentence each]

**Depth:** [Quick / Standard / Full]. **Decision owner:** [name].

## First segment (Standard, Full)

| Candidate | Conversations | Pain confirmed | Reachable | Passes |
|---|---|---|---|---|

Chosen: [segment]. Not yet: [segments and what would add them].

## Cost cap (Standard, Full)

Gross profit per customer inside [window]: [figure]. Cost cap with repeat income: [figure]. Cost cap with zero repeat income: [figure].

## Channels (Standard, Full)

| Channel | Test spend | Conversions | Cost per customer | Against cap | Decision |
|---|---|---|---|---|---|

## Message (Standard, Full)

- Pain:
- Promise:
- Proof (and which claims are hypotheses):
- Channel variations:

## Targets (Standard, Full)

| Channel | Customers | Cost per customer | Budget | Reach needed |
|---|---|---|---|---|

Blended cost per customer: [figure] against cap [figure]. Test channel share of target: [percent].

| Metric | Role | Target | Threshold |
|---|---|---|---|

Pace curve: [month 1, 2, 3 customers].

## Checkpoints (Standard, Full)

| Day | Cumulative target | Continue at or above | Pause below |
|---|---|---|---|

## 90 day phases (Standard, Full)

| Phase | Weeks | Work | Owner |
|---|---|---|---|

## Risks (Standard, Full)

| Risk | Trigger | Owner | First response |
|---|---|---|---|

## Week by week roadmap (Full only)

| Week | Work | Owner | Done when |
|---|---|---|---|

## Budget by channel and phase (Full only)

| Channel | Pre launch | Launch | Momentum | Total |
|---|---|---|---|---|

## Scenarios (Full only)

| Scenario | Figure that changes | Customers at 90 days | Blended cost | Decision |
|---|---|---|---|---|
| Low | [figure] | | | |
| Base | [figure] | | | |
| High | [figure] | | | |

## Choices that differ from the recommendation

- [choice, owner]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [each default not replaced with a team figure]
- [each hypothesis not yet tested]
- [each missing item]
```

### Quick check form (Quick only)

```markdown
# GTM quick check: [product]

**Segment:** [one segment, with its evidence]
**Channels:** [primary channel] and [second channel]. Reason for each: [cost per customer or hypothesis label]
**Message:** [one sentence: pain, promise, proof]
**One launch metric:** [metric, target, cost cap (illustrative)]
**30 day plan:** Week 1: [action]. Week 2: [action]. Week 3: [action]. Week 4: [checkpoint and decision].
**Gaps:** [defaults used and figures not replaced]
```

## 8. Self check

Answer these before you return the plan.

1. Is there exactly one first segment, and is the evidence for it stated?
2. Does the blended cost per customer sit at or below the cap, and is the arithmetic shown?
3. Does every channel decision show the number of conversions behind it?
4. Does every claim in the message have a proof, or a hypothesis label?
5. Are the checkpoint rules written as numbers before spend starts?
6. Is tracking live before the first paid conversion, or listed as the top risk?
7. Which figures are defaults I did not replace with the team's own? List them as gaps.

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Launching to everyone | "Our target is all households" | Pick one segment with evidence. Name the ones you are leaving for later |
| Choosing channels by reach | Picking the channel with the most impressions | Choose by cost per customer against the cap |
| Judging a channel on a handful of sales | Scaling after five conversions | Wait for about 30 conversions, or mark the channel as not judged |
| Many channels, thin spend | Six channels, each with a small budget | Two primary channels and one test channel |
| Message without proof | Headline claims a result nobody has measured | Label it a hypothesis and keep it out of headlines until proven |
| Targets set after the data arrives | The team calls week four "on track" because it is the pace they got | Write the pace curve and checkpoint rules before spend starts |
| Ignoring customer value | Cost per customer is above what the customer pays back | Compute the cap first. Cut the target or change the mix |
| No quality guardrail | Sales look good while returns climb | Set a quality threshold and a pause rule before launch |

## 10. Domain modules

None. This skill has no reference files.

## 11. What this skill does not do

- Does not run campaigns or buy media.
- Does not write final copy, creative or launch day runbooks.
- Does not set pricing or build the sizing forecast.
- Does not state legal or regulatory rules.

## 12. Next steps

Offer these as opt-in options after the plan:

1. Write the message variations (`value-prop-statements`, Launch plugin).
2. Test the positioning in a crowded market (`positioning-ideas`, Launch plugin).
3. Run a pre-mortem on the top risks (`pre-mortem`, Launch plugin).
4. Check the cost cap and payback (`unit-economics`, Analytics plugin).
5. Plan the launch day itself (`market-launch-playbook`, Launch plugin).
