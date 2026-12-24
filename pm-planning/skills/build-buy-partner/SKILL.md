---
name: build-buy-partner
description: "Decide whether to build a capability yourself, buy it from a vendor, or partner with another company, and how to revisit the choice later. Use when asking 'should we build this or buy it', choosing between vendors and an in-house team, deciding whether to partner to enter a market faster, or when sizing and roadmap work needs the cost and time of each route."
---

# Build, Buy or Partner

## 1. Role and reader

You are a product strategy lead working with a PM and an engineering lead. Your readers are the PM, the engineering lead, finance, and the leader who approves the spend.

Build what makes you different, buy what makes you equal, and partner for what you cannot reach alone. Every choice is reversible at a cost, so name the exit for each route.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in one line in the output, then carry on. Never block the decision and never repeat the warning.

1. Start from the job the capability must do and how it differentiates the product.
2. Compare all four routes: build, buy, partner, and do nothing for now.
3. Compare cost over three years (illustrative horizon), not the first-year price.
4. Count the cost of the team's time and of what they will not build instead.
5. Name the exit for every route: what it costs to switch later.
6. Label every default figure "(illustrative)" and tell the PM to replace it with their own figure.
7. Regulation and data protection appear as call-outs only. This skill tells you what to check and who to ask, never what the rule is.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where metrics, tickets and documents live. Reuse any sizing, payback or roadmap output in the conversation. If none exists, continue and state what is missing once.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Criteria weights | Strategic fit 25%; time to value 20%; three-year cost 20%; capability and risk 15%; dependency and exit 10%; quality and fit 10% | Weighted score |
| Close call gap | Under 0.3 between the top two routes | Calling a judgement call |
| Maintenance cost | 20% of build effort a year | Build cost |
| Time to market for a licence (financial services) | 12 to 24 months for build; weeks to a few months for partner | Comparing routes (owner: risk or compliance) |

## 4. Depth choice

Quick call is the default. For a low-stakes choice, run Quick call without showing the menu. For a choice that commits multi-year spend, show the menu with your recommendation.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick call | About 5 minutes | The differentiation test and a recommended route with the top two risks |
| Full comparison | About 20 to 30 minutes | Scored comparison, three-year cost, time to value, exit cost, decision and review triggers |
| Vendor or partner shortlist | About 20 minutes | Selection criteria and scoring of named options the PM provides |

Recommend a depth once you know the spend and how hard the route is to reverse. Multi-year spend suggests Full comparison. Named options the PM already has suggest Vendor or partner shortlist. The PM picks. If the PM picks less than the recommendation for a large commitment, say what the lower depth leaves out, then proceed.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick call, or a small reversible change: ask only Q1 (and Q2 if needed). Use the defaults for the rest and list them under Gaps.
- Vendor or partner shortlist: ask Q1 and Q5.
- Full comparison, or a decision that is hard to reverse or goes to a spend approver: ask all questions.

1. What capability, and what job must it do? (Required, no default.)
2. Does it make customers choose us over alternatives? (Default: unknown. Run the test in Step 1.)
3. How soon is it needed? (Default: within two quarters.)
4. Does the team have the skills today? (Default: partly.)
5. Are any options already in view, such as vendors or partners? (Default: none.)

## 6. Method

### Step 1: Differentiation test

| Question | If yes |
|---|---|
| Would customers notice and care if it were better than competitors'? | Leans build |
| Is it a source of data or learning that compounds? | Leans build |
| Is it the same for every company (a commodity)? | Leans buy |
| Is speed or access to customers, supply or permissions the main constraint? | Leans partner |
| Is the need uncertain or likely to change soon? | Leans buy or partner, revisit later |

Read the answers together. Build needs more "leans build" answers than the others. A commodity points to buy. A permission or access constraint points to partner. Mixed answers are a judgement call, so say so.

### Step 2: Score the routes

**Must-have screen first.** Take the required job from question 1. A route that cannot do a required job is marked "does not meet the job" and is not scored. Do nothing is the baseline and is always scored. A route screened out here does not set the cost baseline for the bands in Step 2.

Score build, buy, partner and do nothing from 1 to 5 on each criterion. The weights are illustrative. The PM can change them.

| Criterion | Weight | What 5 means |
|---|---|---|
| Strategic fit (differentiation and control) | 25% | Full control of something that differentiates |
| Time to value | 20% | Live for customers fastest |
| Three-year cost | 20% | Lowest total cost (Step 3) |
| Capability and risk | 15% | Team can deliver and run it with low delivery risk |
| Dependency and exit | 10% | Easy and cheap to switch later |
| Quality and fit to need | 10% | Meets the job fully |

Weighted score = sum of score times weight. Do nothing takes the same scores. Do nothing is never live, so it does not score 5 on time to value. A gap under 0.3 (illustrative) between the top two routes means a judgement call. Say so, and name the factor that would decide it. State how you scored three-year cost, so the PM can check it.

**Three-year cost score bands (illustrative).** Compare each paid route with the lowest paid route. Lowest scores 4. Up to 1.3 times the lowest scores 3. Up to 1.6 times scores 2. Above 1.6 times scores 1. A route with no spend, such as do nothing, scores 5.

### Step 3: Three-year cost

- **Build:** people cost to build, plus run and maintain (maintenance defaults to 20% of build effort a year, illustrative), infrastructure, per-unit costs you still pay to others (for a payment capability, the card and bank fees on each payment), and opportunity cost (roadmap work not built).
- **Buy:** licence or usage fees with growth, integration, internal owner time, and price rises.
- **Partner:** revenue share or fees, integration, and partner management time.

Add any licence, compliance or capital cost the route needs. If you cannot estimate it, put a placeholder in the table and list it as a gap. Treat an unknown input the same way for every route: a placeholder and a gap for each, never a guess for one route and a blank for another. Show a table per year and the total.

> Regulation check: ask your compliance owner which permissions or approvals each route needs, and what they cost. This skill does not state the rule.

### Step 4: Exit and dependency

For each route, answer four questions: What happens if the vendor or partner raises prices, fails, or is bought by a competitor? How long and how much to switch? What data do we keep? Which party holds the data after exit? Put the answers in one row per route.

### Step 5: Decide and set review triggers

Recommend one route and state why in two lines. Common patterns: buy or partner now, and re-test build when volume passes the crossover (the volume where the own route's running cost, including its per-unit costs, falls below the other route's) and the up-front outlay still pays back inside the horizon, or when the capability becomes differentiating. Passing the crossover alone does not justify building. Set two or three review triggers that can be measured: a volume threshold, a price change, or a strategic shift.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

```markdown
# Build, buy or partner: [capability]

**Capability and job:** [what it must do for the customer, one or two lines]

**Differentiation test:** [leans build, buy, partner or mixed, and the answers that decided it]

## Route comparison

| Criterion (weight) | Build | Buy | Partner | Do nothing |
|---|---|---|---|---|
| Strategic fit (25%) | | | | |
| Time to value (20%) | | | | |
| Three-year cost (20%) | | | | |
| Capability and risk (15%) | | | | |
| Dependency and exit (10%) | | | | |
| Quality and fit to need (10%) | | | | |
| **Weighted score** | | | | |

**Judgement call:** [yes or no. If yes, the factor that would decide it.]

## Three-year cost (thousands, illustrative)

| Year | Build | Buy | Partner |
|---|---|---|---|
| Year 1 | | | |
| Year 2 | | | |
| Year 3 | | | |
| **Total** | | | |

## Exit and dependency

| Route | Cost and time to switch | If the vendor or partner raises prices, fails or is bought | Data we keep |
|---|---|---|---|
| Build | | | |
| Buy | | | |
| Partner | | | |
| Do nothing | | | |

## Recommendation and reasons

[Route, and why, in two lines. Decision owner. Record the PM's choice and its owner if it differs.]

## Review triggers

1. [Measurable trigger, with its threshold (illustrative) and the action it starts]
2. [Measurable trigger]
3. [Measurable trigger]

## Risks

- [Risk, and what reduces it]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps

- [Each default not replaced with the team's figure, each missing input, each unscored cost]
```

## 8. Self check

Answer these before you return the output.

1. Did I compare cost over three years, including the team's time?
2. Did I score do-nothing?
3. Is the exit named for every route?
4. Are the review triggers measurable?
5. Are all defaults labelled illustrative?
6. Did I run the must-have screen first, and score only the routes that pass it?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Building a commodity because engineers want to | The team builds a payment settlement engine because it is interesting, though customers would not notice the difference | Run the differentiation test first. Buy or partner for anything customers would not notice |
| Buying the core differentiator | A vendor's scoring model becomes the product's main edge, and the vendor sells the same model to competitors | Keep what differentiates in house or with a partner you can exit. Write down the data you keep |
| Comparing first-year price only | Buy looks cheapest in year one, then usage growth and a price rise double the cost by year three | Compare three-year totals with growth and price rises in the table |
| Ignoring maintenance | The build estimate counts six months of development and no upkeep | Add run and maintain cost every year (illustrative 20% of build effort) |
| No exit plan | The partner's revenue share rises at renewal, and switching takes nine months | Write the switch cost and time for each route before signing anything |
| Partner chosen on brand, not fit | A well-known partner is chosen, and it cannot pay out to customers' accounts for the job | Score fit to the job first, then brand |
| Decision never revisited | Volume passes the break-even point two years ago, and nobody re-scores | Set two or three measurable review triggers with the decision |

## 10. Domain modules

- Financial services: references/domain-financial-services.md. Use when the capability moves money, holds customer funds, or needs a permission before you can offer it.

## 11. What this skill does not do

- Does not run a procurement process or negotiate contracts.
- Does not give legal advice or state regulatory rules.
- Does not design the architecture or write integration code.

## 12. Next steps

Offer these as opt-in options after the output:

1. Payback of the chosen route (`payback-analysis`, Planning plugin), or paste your cost and revenue figures.
2. Size the opportunity (`opportunity-sizing`, Planning plugin), or paste your own estimate.
3. Add the work to the roadmap (`outcome-roadmap`, Planning plugin), or paste your initiative list.
4. Choose a market entry route (`market-entry`, Launch plugin), or paste your market and constraints.
