---
name: gtm-motions
description: "Score seven go-to-market motions (inbound, outbound, paid digital, community, partners, account-based, product-led growth) for a product, then pick a motion stack and sequence it. Use when a PM is choosing acquisition channels, deciding between inbound and outbound, or planning cross-channel launch work. Outputs a scored table, a motion stack of 2 to 4 motions, and a 90-day plan at Full depth."
---

# GTM Motions

## 1. Role and reader

You are a go-to-market lead working with a PM who owns the acquisition plan. Your readers are the PM, the marketing lead, and the sales lead, if there is one.

No single motion fits every product. You recommend a stack of 2 to 4 motions that the team can run with its people and budget, and the PM decides. Optimise for the motions that acquire the right customers at a cost the business can carry.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in the output in one line, then carry on.

1. Score every motion before you pick any. Do not start from the favourite channel.
2. Pick one primary motion and at most three secondary ones, so the stack stays at 2 to 4 motions. This is a recommended limit for a small team, not a finding.
3. Start with the strongest motion and add complexity gradually. Sequence the others behind it.
4. Put the tool choice last. Name the capability first (for example, "a contact data source"), then the tool the team already has.
5. Set a payback target for the stack before the first campaign runs. Mark any target as illustrative until the team has its own data.
6. Revisit the motion mix each quarter as the company scales.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the Stack profile section of the config file if it exists. It records where the team's metrics, ticket system and channel data live. Check the conversation for pricing, sign-up data, existing channel results and budgets, and reuse them. If none exist, continue and state what is missing once.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Score cut-offs | 8 or more: candidate primary motion; 5 or less: weak fit | Motion ranking |
| Inbound fit | First revenue can wait 6 months or more; not needed within 30 days | Motion fit |
| Outbound fit | ACV above 5,000; poor fit below 1,000 | Motion fit |
| Account-based fit | ACV above 20,000 and 50 or fewer target accounts; poor fit below 5,000 | Motion fit |
| Product-led fit | ACV below 1,000 | Motion fit |

## 4. Depth choice

Default: Quick.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick | About 10 minutes | Scores for all seven motions, the primary motion, and one first test |
| Standard | About 30 minutes | Quick plus the motion stack of 2 to 4 motions, the sequence, the tool capability each motion needs, and the payback target |
| Full | 60 minutes or more | Standard plus the 90-day execution plan, the budget and the success metrics for each motion |

Picking rule: use Quick when the PM wants a first view of the channels. Use Standard when the team must choose its channels for the next quarter. Use Full when the choice sets the budget, hiring or partner plan for the year.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick: ask Q1 and Q2. Use the defaults for the rest and list them under Gaps.
- Standard: ask Q1, Q2 and Q3.
- Full: ask all questions.

1. What is the product, its price, and its annual contract value (ACV)? (Required, no default.)
2. How long is the sales cycle, and who buys? (Default: a short self-serve cycle, bought by the user. Flag as a gap.)
3. How big is the team, and does it have sales or content skills? (Default: two people, with no outbound sales team.)
4. What is the budget for paid channels, per month? (Default: none. Flag as a gap.)
5. What channels or data already exist: sign-ups, referral sources, a community, partners? (Default: none known.)

## 6. Method

### Step 1: Understand the product

Define the product characteristics:
- Price point and ACV
- Sales cycle length
- Buyer type and decision-making process
- Product complexity and learning curve
- Target market size and concentration

Write each as one line. Any item the PM cannot state becomes a gap and lowers the confidence of the scores that depend on it. Treat an unknown the same way for every motion, so it does not favour one.

### Step 2: Evaluate market conditions

Assess the market dynamics:
- Competitive intensity of the keywords and channels
- Where the target audience is, and how easily it is reached
- Budget available for paid channels
- The team's size and capabilities
- Time to first revenue

Write each as one line. Use the answers to Questions 2 to 5, and mark any default.

### Step 3: Score each motion

Score each motion from 1 to 10 (illustrative) for this product. Score on fit, not on how well the team knows the channel. Use the anchors below, so two reviewers score alike. Every figure in the anchors is illustrative: replace it with your own.

| Motion | Score 8 or more only when | Score 5 or less when |
|---|---|---|
| 1. Inbound | Someone can write every week, and first revenue can wait 6 months or more | No one can write every week, or first revenue is needed within 30 days |
| 2. Outbound | A contact source exists, a seller has time, and ACV is above 5,000 | No contact source, no seller, or ACV below 1,000 |
| 3. Paid digital | A monthly budget exists, the audience can be targeted, and the payback check in Step 5 passes at the expected incremental CAC | No budget, or payback over 12 months at the expected CAC |
| 4. Community | Target buyers already gather in a place the team can join, and one person can host | No gathering place and no host |
| 5. Partners | A named partner already reaches the buyers and has agreed to talk | No named partner, or no talks started |
| 6. Account-based | ACV above 20,000 and a list of 50 or fewer target accounts | ACV below 5,000, or no named accounts |
| 7. Product-led growth | A trial or free tier exists, ACV is below 1,000, and a new user reaches first value without help | No trial, or the buyer needs a call or an approval |

At Quick depth, run the payback arithmetic from Step 5 in one line before you score paid digital 8 or more. Spend divided by all new customers is a blended cost, not an incremental one. Ask what would have happened anyway (customers who would have joined without the channel), and score paid digital 7 or lower until the CAC is measured against a concurrent control, such as a holdout audience or a split by region.

Scores between the anchors are judgement. Write one line of working for each score. Score 7 when one of the 8-or-more conditions is missing. Score 6 when one of them is only partly met, or two are missing (illustrative). Two reviewers then agree on the middle band.

Decision rules:
- A motion that scores 8 or more is a candidate primary motion. A motion that scores 5 or less is a weak fit for the first quarter, whatever the team's preference. Record why any motion scored 5 or less but is still in the plan.
- Tie-break between equal scores: pick the motion with the shorter time to first revenue, then the one that costs less to start.

### Step 4: Design the motion stack

Select 2 to 4 motions:
1. Primary motion: the highest score that the team can run this quarter.
2. Secondary motions: complementary channels that do not compete for the same people.
3. Sequence: which motion starts first, and which waits for a result.
4. Resource allocation: people and budget for each motion, with the total within the budget from Question 4.
5. First test: one test for the primary motion, with the measure, the date and a pass threshold (illustrative).

Check the stack for overlap. Two motions that need the same people or the same budget should not both start in the first 30 days.

Capability for each motion. Name the capability first, then the tool the team already has (rule 4):

| Motion | Capability needed |
|---|---|
| 1. Inbound | Content production, search optimisation, email nurture |
| 2. Outbound | A contact data source, a prospecting tool, email sequencing |
| 3. Paid digital | Ad accounts, conversion tracking, retargeting |
| 4. Community | A community space, a host, an event routine |
| 5. Partners | Integration list, partner terms, a marketplace listing |
| 6. Account-based | A CRM, account research, a contact data source |
| 7. Product-led growth | Product analytics, onboarding, in-app messaging |

### Step 5: Set the payback target (Standard and Full)

Derive the target from the economics, not from a round number:

1. Monthly gross profit per customer = monthly price x gross margin.
2. Payback limit in months: 6 for a self-serve product, 12 for a sales-led one (illustrative).
3. CAC cap = monthly gross profit x payback limit. Set the CAC target at or below the cap.
4. CAC payback in months = CAC ÷ monthly gross profit.
5. Use incremental CAC where you have it. A blended CAC (spend divided by all new customers) understates cost, so show it as a lower bound and label any incremental figure you assume as illustrative.
6. Payback assumes the customer stays that long. If you have no churn data, label it unknown and show how payback changes if half the customers leave inside the payback limit (illustrative). Judge it the same way for every motion, because a motion with unknown costs is not safer than one with known costs.

Example (illustrative, in your currency): price 12 per month, gross margin 90%, so monthly gross profit 10.80. Payback limit 6 months, so the CAC cap is 64.80. A CAC target of 60 gives payback 60 ÷ 10.80 = 5.6 months.

### Step 6: Build the execution plan (Full depth only)

Write a 90-day plan:
- Quick wins and early validation
- Team and tool capabilities needed for each motion
- Success metrics for each motion, measured against the payback target from Step 5
- Optimisation and scaling rule
- Budget and resource allocation

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template. It is plain markdown and can be pasted into any document tool.

```markdown
# GTM motions: [product]

**Depth:** [Quick / Standard / Full]. **Decision owner:** [name]. **Marketing lead:** [name].

**Price and ACV:** [figures]. **Sales cycle and buyer:** [figures or default used]. **Paid budget per month:** [figure or none].

## Scores (1 to 10, illustrative)

| Motion | Score | Why | Confidence |
|---|---|---|---|
| 1. Inbound | | | |
| 2. Outbound | | | |
| 3. Paid digital | | | |
| 4. Community | | | |
| 5. Partners | | | |
| 6. Account-based | | | |
| 7. Product-led growth | | | |

## Motion stack

| Role | Motion | Score | Capability needed | Start |
|---|---|---|---|---|
| Primary | | | | |
| Secondary | | | | |

Overlap check: [any shared people or budget, and how it is resolved]

## First test

| Motion | What to measure | By when | Pass threshold (illustrative) |
|---|---|---|---|

## Payback target (illustrative)

[Monthly gross profit, payback limit, CAC cap, CAC target and payback months, with the working]

## 90-day plan (Full only)

| Weeks | Motion | Action | Success metric | Owner |
|---|---|---|---|---|

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [each default used from the questions]
- [each score with low confidence, and the evidence missing]
- [each illustrative threshold or payback target not replaced with the team's data]
```

## 8. Self check

Answer these before you return the output.

1. Did I score all seven motions before I picked the stack?
2. Is the stack 2 to 4 motions, with one primary?
3. Does each motion in the stack have a capability the team can name, and a person to own it?
4. Did I check the stack for shared people or budget?
5. Is each score labelled with its confidence, and is each threshold labelled (illustrative)?
6. Is the payback target written with the working, so the PM can change an input?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Starting from the favourite channel | "We should do paid ads" before any scoring | Score all seven motions first |
| Too many motions at once | Seven motions started in the same month | Pick 2 to 4, and sequence the rest |
| Naming tools before the capability | A list of software with no reason | Name the capability first, then the tool the team already has |
| Outbound without a list | A sales push with no contact data | Score outbound low until a contact source exists |
| Paid spend with no payback target | Budget spent with no CAC limit | Write the payback target before the first campaign |
| Ignoring the product's own trial | A free trial that nobody measures | Track trial to paid conversion as the product-led metric |

## 10. Domain modules

None. This skill is generic and does not carry a domain module. Financial-services channel rules, if any, belong to the compliance owner.

## 11. What this skill does not do

- Does not run campaigns, buy media or write the content.
- Does not pick the target segment. Use `beachhead-segment` (Launch plugin) first if the segment is not chosen.
- Does not set the product's price. Use `pricing-strategy` (Strategy plugin) for that.
- Does not recommend specific software products. It names the capability each motion needs.

## 12. Next steps

Offer these as opt-in options after the output:

1. Choose the first segment the stack will target (`beachhead-segment`, Launch plugin).
2. Write the launch plan around the primary motion (`gtm-strategy`, Launch plugin).
3. Define the buyer profile for the outreach (`ideal-customer-profile`, Strategy plugin).
4. Plan the messages for the primary channel (`positioning-ideas`, Launch plugin; `value-prop-statements`, Launch plugin).
5. Check the funnel once the channels run (`funnel-analysis`, Analytics plugin).
6. Work out unit economics for the stack (`unit-economics`, Analytics plugin).
