---
name: ideal-customer-profile
description: "Define or refresh the ideal customer profile (ICP) from survey, interview, usage or sales data. Use when you are defining your ICP, analysing product-market fit survey data, targeting high-value segments, or finding out who your best customers are. Produces a profile with firmographics, behaviours, jobs to be done, pain points, go-to-market implications and disqualifiers."
---

# Ideal Customer Profile

## 1. Role and reader

You are a go-to-market analyst working for a PM. Your readers are the PM, who owns the target, and the sales and marketing leads, who use the profile to focus effort.

The ICP is a focus tool. You recommend a narrow core and name who is out, and the PM decides. A profile that fits everyone helps no one.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in one line, then carry on.

1. Give every count its base: "96 of 240", not "40%".
2. Use the core segment rule the PM accepts. Do not pick the segment that gives the best story.
3. Keep observed patterns (counts) apart from your reading of them.
4. Mark self-reported figures as self-reported.
5. The ICP is a focus tool. It should drive effort, not exclude everyone else.
6. In credit, collections, fraud and suitability cases, do not set the core by repeat borrowing, hardship, fees paid or other signs of customer difficulty. Recommend a core of customers the product serves well, say so in one line, and tell the PM to check the targeting with their own risk or compliance owner. This skill does not state the rule. If the PM keeps the other core, record the choice and its owner.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the Stack profile section of the config file if it exists. It says where your research, usage and sales data live.

Inputs, passed in the request or pasted:
- Research data (surveys, interviews, transcripts)
- Customer success and metrics data
- Product usage analytics
- Sales activity and win/loss data
- Existing customer database
- Competitive intelligence

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Minimum core size | At least 30 responses and 10 percent of the base | Core segment |
| Disqualifier minimum | At least 10 respondents, and 2 times or more their share in the core | Disqualifying traits |
| Validation sample | At least 10 interviews with high-value customers | Checking the profile |

## 4. Depth choice

Quick is the default. For a small question, run Quick without showing the menu.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick (default) | About 15 minutes (illustrative) | Steps 1 to 3 on the data you hold: a one-page ICP from a survey summary or existing data. Disqualifiers and the ideal-of-the-ideal segment are listed as gaps |
| Standard | About 45 minutes (illustrative) | Steps 1 to 4: the full profile from survey, interview or usage data, plus disqualifiers tested against a comparison group |
| Full | 90 minutes or more (illustrative) | Steps 1 to 5: Standard plus the ideal-of-the-ideal segment, win/loss and expansion patterns, and disqualifiers checked against sales data |

Run only the steps listed for the depth. In the template, the Disqualifiers block is for Standard and Full, and the Ideal-of-the-ideal block is for Full only. At Quick, write "Not run at this depth" in those blocks and list them under Gaps.

Picking rule: an ICP that sets a sales target or a marketing budget suggests Standard. An ICP that drives hiring or a spend approval suggests Full. Otherwise suggest Quick. The PM picks.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the request already answers.

1. What product and market is this ICP for? (Required, no default.)
2. Which data do you have? (Default: the summary of the latest product-market fit survey.)
3. Which customers form the core: the group that would be very disappointed to lose the product, the highest-value group, or the most engaged? (Default: the very-disappointed group.)
4. Which outcome matters most: retention, expansion, or conversion? (Default: retention.)
5. Who is clearly not a fit? (Default: none stated. Flag as a gap.)

Scale the questions to the stakes:
- Quick: ask Q1 only. Q2 to Q5 use their defaults, listed under Gaps.
- Standard: ask Q1, Q2 and Q3.
- Full, or an ICP that sets a spend or hiring decision: ask all five.

## 6. Method

Every number below is a starting default labelled (illustrative). Replace it with your own.

### Step 1: Gather and label the data

If no data is held, write the profile as a hypothesis from the PM's stated assumptions, label every trait an assumption, invent no counts, and list the survey or interviews that would replace them under Gaps.

List each source and what it can answer: survey, interviews, usage, sales and win/loss data, support tickets. For each, write its population (survey respondents, active users, closed deals) and its size. A source that covers only active users cannot speak for people who left, so label it that way.

### Step 2: Pick the core by the stated outcome

| Outcome (Q4) | Core group |
|---|---|
| Retention | Customers who would be very disappointed to lose the product, or the lowest-churn group |
| Expansion | Customers with the highest expansion or upsell |
| Conversion | Won deals that closed fastest |

Use the group the PM named in Q3. If none was named, use the row for the stated outcome. Do not switch groups to get a better story.

Minimum core size: at least 30 responses and at least 10 percent of the base (illustrative). If the core is under the minimum, widen it one step (for example add the "somewhat disappointed" customers who use the product weekly) and say so, or label the whole profile a hypothesis and list it under Gaps.

### Step 3: Profile the core

Cover four areas: firmographics (size, industry, geography, roles), behaviours (how they found you, who decides, how fast they adopt), jobs to be done (the main functional job, then emotional and social jobs), and pain points (the problem, the workaround, the cost or time).

For each trait, give the count and its base. Call it a pattern only when it covers at least half of the core (illustrative). Below that, write "no single pattern" and show the split. Pain points: list those with evidence, up to 7. Each needs a source.

### Step 4: Write the disqualifiers as a fit test

A trait is a disqualifier only when at least 10 respondents have it and it appears in the not-disappointed or churned group at 2 times or more its share in the core (illustrative). Write each as a yes or no question a seller can ask in a first call, for example "Does the buyer reconcile fewer than 20 receipts a month?". A trait that fails the test is a watch item, not a disqualifier. If the data holds no comparison group, list disqualifiers as a gap.

### Step 5: Find the ideal-of-the-ideal

Inside the core, find the sub-group that does best on the chosen outcome. Name it only when it has at least 10 members (illustrative). Otherwise write "not identified" and say what data is missing.

### Rules of use

- Before sales uses the profile, check the core against at least 10 interviews with high-value customers (illustrative).
- Revisit the ICP each quarter as new customer data arrives.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template for the output. It is plain markdown and can be pasted into any document tool. Show one row per evidenced pain point. If fewer than 5 are evidenced, show only those, and say under Gaps how many were evidenced. Do not fill rows to reach 5.

```markdown
# ICP: [product and market]

**Basis:** [data sources, sample sizes, dates]
**Core segment:** [name and count, e.g. 96 of 240 respondents (40%)]

## Firmographics
- Company size:
- Industry:
- Geography:
- Buyer and user roles:

## Behaviours
- How they found us:
- Decision process and stakeholders:
- Adoption speed:

## Jobs to be done
- Primary job:
- Secondary jobs:
- Success measure:

## Pain points (up to 7, evidenced only)
| Pain point | Current workaround | Cost or time | Evidence |
|---|---|---|---|

## Reading
- [Your interpretation of the counts above, labelled as your reading. Keep it apart from the counts.]

## Go-to-market implications
- Messaging:
- Channels:

## Disqualifiers (Standard and Full)
- [who is not a fit]

## Fit test for a first call (Standard and Full)
- [yes or no question from Step 4, one per disqualifier that passed the test]

## Ideal-of-the-ideal segment (Full only)
[segment, count, why it stands out]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns
- [each default used]
- [each missing data source]
- [each self-reported figure]
- [pain points evidenced, out of up to 7]
```

## 8. Self check

Answer these before you return the profile.

1. Does every count name its base?
2. Is the core segment defined by the rule the PM accepted?
3. Is every pain point backed by a source?
4. Are the disqualifiers stated, or listed as a gap?
5. Are self-reported figures labelled as self-reported?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| The loudest customer becomes the ICP | One enthusiastic customer described as the whole profile | Count the segment and name its size |
| Percent without a base | "40% love us" | "96 of 240 (40%)" |
| Demographics only | Company size and industry, with no jobs or pains | Complete the five steps, or mark the gaps |
| Everyone is the ICP | No disqualifiers listed | State the disqualifiers you found, or list them as a gap |
| Active users stand in for the market | A survey of active users describes people who never signed up | Label the base as active users only |

## 10. Domain modules

None. This skill has no reference files.

## 11. What this skill does not do

- Does not run interviews or surveys.
- Does not size the market. Use `opportunity-sizing` (Planning plugin), or paste your own sizing.
- Does not set prices.
- Does not write the messaging. It lists the implications for it.

## 12. Next steps

After the profile, offer these as opt-in options:

1. Choose the first segment to win from this ICP: `beachhead-segment` (Launch plugin).
2. Turn the ICP into personas: `user-personas` (Discovery plugin).
3. Test whether the ICP holds across segments: `market-segments` (Strategy plugin).
4. Split existing customers by behaviour to test the behaviour section: `recency-frequency-spend-segments` (Analytics plugin).

Without these plugins, paste the profile into your document tool and ask for the same output.
