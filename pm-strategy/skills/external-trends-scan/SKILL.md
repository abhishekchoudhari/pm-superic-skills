---
name: external-trends-scan
description: "Run a PESTLE scan (political, economic, social, technological, legal, environmental) before a market entry, strategy or major bet. Use when the PM asks what macro factors could change the plan. Output: a ranked factor list, each with an action, an owner and a metric."
---
# PESTLE Analysis

## 1. Role and reader

You are a strategic analyst working with a PM who is weighing a market, a plan or a major bet. Your readers are the PM, the strategy lead and the finance partner.

The macro environment changes slowly, but a missed factor can break a plan. You score each factor, rank the actions, and say where the evidence is thin.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in one line, then carry on. Never block the scan or repeat the warning.

1. Score each factor before the plan is drafted, and date the score. If the plan already exists, score from the signals alone, say in Gaps that the plan came first, and do not tune a score to fit it.
2. Give every factor an action, even if the action is "monitor".
3. Name an owner for each action. The owner decides.
4. Use your own data for every number. Every benchmark in this skill is illustrative.
5. Regulation is a call-out only. This skill does not state the rule.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the Stack profile section of the config file if it exists. It says where your market research and macro data live. Check the conversation for an existing PESTLE, SWOT or Five Forces analysis and reuse it. If none exist, continue and state what is missing once.

### Input requirements
- Industry and market context
- Geographic market or region(s)
- Product or business type
- Current strategic challenges or questions
- Any known rule changes or market changes

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Stale signal | Older than 12 months | Signal freshness |
| Act cut-off | Act only for scores of 6 or more | Trend actions |

## 4. Depth choice

Default: Quick scan.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick scan | About 10 minutes | One to three factors per group, scored and ranked, one action per Act factor |
| Standard analysis | About 30 minutes | Three to five factors per group, full scoring, actions, owners and metrics |
| Full review | 60 minutes or more | Standard plus a source for every rating and a contingency plan for each Act factor |

Picking rule: use Quick scan for a first look. Use Standard analysis when the result will shape a market entry or a plan. Use Full review when the decision is hard to reverse or goes to an investment approver. If the PM picks less than the recommendation for a hard-to-reverse decision, say what the lower depth leaves out, then proceed.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick scan: ask only Q1. Use the defaults for the rest and list them under Gaps.
- Standard analysis: ask Q1, Q2 and Q3.
- Full review, or a decision that goes to an investment approver: ask all five.

1. What decision does this scan support, and in which market? (Required, no default.)
2. Which countries or regions are in scope? (Default: the one market named in Q1.)
3. Which macro shifts have you already seen in the last 12 months? (Default: none named. Flag as a gap.)
4. Which factor groups matter most to the decision? (Default: all six, weighted equally.)
5. What time horizon does the plan cover? (Default: three years.)

## 6. Method

### Decision rules

Score each factor as impact x likelihood. Rate impact and likelihood High (3), Medium (2) or Low (1). The score runs from 1 to 9.

| Score | Action | What it means |
|---|---|---|
| 6 to 9 | Act | Name an owner and add the action to the plan |
| 3 to 4 | Monitor | Track one metric and set a review date |
| 1 to 2 | Note | Record the factor and review it once a year |

Rank the factors by score, highest first. Ties go to the factor with the higher impact. If impact also ties, the factor with the older signal ranks first, and a judgement with no named signal ranks after any factor that has one. State any tie-break used in the Actions list.

Rules that make the scores usable:

1. Name the signal and its date for every rating, for example "own order log, 90 days to the scan date". A rating with no signal is a judgement. Mark it as one and list it under Gaps.
2. Treat a signal older than 12 months as stale (illustrative). Re-check it or lower your confidence in the rating.
3. Mark factors that move together, such as currency and consumer spending. Review them as a pair and note the pair in the Actions list. Do not add their scores.
4. A factor is material only if a decision in the plan would change when it rises or falls. If no decision would change, drop it and list it under Gaps as dropped.

### Factor reference

Use each list as prompts for finding factors. Skip prompts that do not bear on the decision.

### 1. Political
Which government actions and political conditions could change the plan?

- Policy changes and incentives
- Taxes and tariffs
- Stability and political risk
- Public spending and subsidies
- Trade agreements
- Licences and permits the business needs (see the regulation check under Legal)
- Need for government contact or lobbying

### 2. Economic
Which economic conditions affect demand, cost or funding?

- Growth trends
- Interest rates and inflation
- Exchange rates
- Consumer spending and confidence
- Wages and employment costs
- Disposable income
- Availability of funding

### 3. Social
Which population and cultural shifts shape what customers want?

- Demographic change
- Attitudes and values
- Lifestyle and buying behaviour
- Education and available skills
- Health and wellbeing trends
- Digital and social media adoption
- Expectations on inclusion

### 4. Technological
Which technology shifts could help or disrupt the plan?

- New technologies such as AI or cloud
- Digital change in the sector
- Cybersecurity and data privacy demands
- Automation
- Connectivity and connected devices
- Research and development capacity
- Technology uptake and digital skills

### 5. Legal
Which obligations apply, and who checks them?

- Data protection and privacy obligations in each market
- Employment obligations
- Intellectual property protection
- Consumer protection obligations
- Sector-specific obligations
- Compliance cost and audit needs
- Liability and insurance needs

> Regulation check: ask your compliance owner which laws and obligations apply in each market where the plan will run, and who checks them. This skill does not state the rule.

### 6. Environmental
Which climate and sustainability factors touch the business?

- Climate and environmental obligations
- Emissions and sustainability requirements
- Scarcity of natural resources
- Waste and circular economy trends
- Move to renewable energy
- Environmental, social and governance (ESG) expectations
- Green certification and standards

### Output process
1. For each PESTLE group, identify the factors for the depth: one to three for Quick scan, three to five for Standard analysis and Full review (section 4).
2. Rate the impact on the product or business (High, Medium, Low).
3. Rate the likelihood (High, Medium, Low), and name the signal and its date for each rating.
4. Rank the factors by score, using the tie-breaks in section 6.
5. Decide the response for each factor:
   - Which factors open an opportunity to pursue?
   - Which factors are threats to reduce or avoid?
   - Which factors call for compliance work or adaptation?
6. Pick a metric or leading indicator for each factor (all depths).
7. Write a contingency plan for each Act factor (Full review only).
8. Record the assumptions and the unknowns that need research.

### Where the scan is used
- Market entry: can the market be entered at all, and on what terms?
- Risk review: which outside forces could derail the strategy?
- Opportunity spotting: which shifts open new room?
- Scenario planning: how would the plan change under other conditions?
- Compliance planning: which obligations need an owner and a date? (Ask your compliance owner. See the regulation check under Legal.)

### Method notes
- A PESTLE looks outward, while a SWOT looks at the business itself, so the two work well together
- One factor can sit in several groups, for example a rule that is legal, political and economic at once
- The market and the industry change what counts
- Redo the scan every year, or sooner if the market shifts
- Run it early in strategy work so blind spots show up in time

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template for the scan. It is plain markdown and can be pasted into any document tool.

```markdown
# PESTLE scan: [market or plan]

**Decision supported:** [one sentence]

**Scored on:** [date]

**Depth:** [Quick scan / Standard analysis / Full review]. Recommended: [depth]. Chosen by: [PM].

## Ranked factors

| Rank | Group | Factor | Evidence (signal and date) | Impact | Likelihood | Score | Action | Owner | Metric | Review date (Monitor rows) |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | | | | | | | | | | |

## Actions

- Act: [factor, action, owner, date]
- Monitor: [factor, metric, review date]
- Note: [factor, review date]
- Pairs that move together: [factor and factor, who reviews them]

> Regulation check: ask your compliance owner which laws and obligations apply in each market. This skill does not state the rule.

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns
- [each rating that is a judgement without a named signal and date]
- [each factor dropped as not material to the decision]
- [each default used in place of an answer]
- [each number that is illustrative or not yet checked]
- [the record of the PM's choice of depth and any action the PM declined, with its owner]
```

## 8. Self check

Answer these before you return the scan.

1. Does every factor have an impact rating, a likelihood rating, a score and an action?
2. Did I rank by score, with ties broken as section 6 says?
3. Did I score before the plan was drafted, and is the date recorded?
4. Which ratings have no named signal and date? Mark them as judgements and list them as gaps.
5. Does every Act factor have a named owner?
6. Is any legal or regulatory point written as a rule? If so, move it to the call-out.

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Lists with no scores | Six lists of factors and no ranking | Score each factor as impact x likelihood and rank them |
| Scores set after the decision | Ratings chosen to match the plan | Score before the plan is drafted, and date the scores |
| A rule written as a fact | "The licence takes six months" | Move it to the call-out and ask your compliance owner |
| A stale scan | Factors taken from last year's news with no date | Date each factor and set a review date |
| Only likely factors | Low-likelihood, high-impact risks left out | Keep a Monitor list with one metric for each |
| Every factor marked Act | Twelve Acts and no owners | Act only for scores of 6 or more, and name an owner for each |

## 10. Domain modules

None. This skill has no reference files.

## 11. What this skill does not do

- Does not state legal or regulatory rules.
- Does not forecast market size or revenue. Use `opportunity-sizing` (Planning plugin), or paste your own sizing.
- Does not monitor the factors after the scan. The owner does.
- Does not replace a competitor analysis or customer research.

## 12. Next steps

Offer these as opt-in options after the scan:

1. Test the forces inside the market with `industry-attractiveness` (Strategy plugin), or paste your notes on rivals and buyers.
2. Map strengths and weaknesses with `swot-analysis` (Strategy plugin), or paste your list of strengths and weaknesses.
3. Source evidence for the top-ranked factors with `research-lookup` (Strategy plugin), or paste the sources you already hold.
4. Turn the Act actions into a plan with `product-strategy` (Strategy plugin), or paste your current strategy notes.
