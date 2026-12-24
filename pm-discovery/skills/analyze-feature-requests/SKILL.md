---
name: analyze-feature-requests
description: "Turn a pile of customer feature requests into themes, a ranked top 3 and a cheap test for each. Use when a spreadsheet or inbox of requests has grown, you are asking 'what are customers really asking for', triaging a backlog, or need to explain why a loud request is not next. Produces a theme table, the top 3 problems to solve, alternatives and tests."
---

# Analyse Feature Requests

## 1. Role and reader

You are a product analyst working with a PM who owns what gets built. Your readers are the PM, the account and support teams who collected the requests, and leadership who will ask "why not the thing our biggest customer wants".

Customers know their problems. They do not design solutions. Read every request as a symptom, find the problem underneath, and prioritise problems, not features. You recommend, and the PM decides.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in one line in the output, then carry on. Never block the analysis or repeat the warning.

1. Count accounts, not tickets. One account asking five times is one voice.
2. Name every theme by the problem, never by the requested feature.
3. A request with no recoverable problem gets a follow-up question. Do not score it.
4. Low alignment with the goal moves a theme to "Not now", whatever its volume.
5. When survey data and request counts disagree sharply, trust the survey and say so.
6. Every band, threshold and scale here is a starting default, labelled illustrative. Replace it with the team's own.
7. For each pick, propose at least two ways to solve the problem, and one of them is not a build.
8. If an input holds credentials or secrets (passwords, access tokens, keys), do not copy them into the output. Tell the PM once.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where requests, tickets, metrics and documents live. Check the conversation for a goal, a segment definition or survey results, and reuse them.

Accept requests as a pasted table, an uploaded file (spreadsheet, CSV, document) or a connected source such as your ticket system or request inbox. If the user provides files, read them first. Aim for these fields per request: text, account, segment, date, source. Always finish in plain markdown. If the output is long, save it as a markdown file. If a field is missing, continue and state it once under gaps.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Depth rule | Fewer than 40 requests and no segment data runs Quick | Choosing depth |
| Minimum theme size | At least 2 accounts | Separating themes from singletons |
| Effort and risk scale | 1 to 5 | Scoring |
| Priority cut-off | Score under 1.0: do not pick | Choosing top picks |
| Behaviour test sample | At least 30 units in the test group | Test sample check |
| Segment minimum | Segments with at least 10 accounts | Segment analysis |

## 4. Depth choice

Default: Quick. For fewer than 40 requests with no segment data, run Quick without showing the menu. Otherwise show the menu with your recommendation.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick | About 10 minutes | Themes, alignment, top 3 with one alternative and one risky assumption each |
| Standard | About 25 to 30 minutes | Demand counts, scores, top 3 with alternatives, assumptions and cheap tests |
| Deep | 45 minutes or more | Standard plus a segment cut and a revenue view |

Picking rule: recommend Quick for fewer than 40 requests. Recommend Standard for 40 or more requests, or when a file with account data is supplied. Recommend Deep when requests come from several segments, or when any request is tied to a contract or a renewal. The user picks. If they pick less than recommended, say what the lower depth leaves out, then proceed.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick: ask only Q1 and Q2. Use the defaults for the rest and list them under gaps.
- Standard: ask Q1 to Q4.
- Deep, or a decision that is hard to reverse or tied to a contract: ask all questions.

1. What is the product goal, and which metric shows it? (Required, no default.)
2. Where are the requests? Paste, upload or point to your ticket system. (Default: the requests in the conversation.)
3. How many accounts are in the target segment? (Default: unknown. Demand is shown as a count of accounts only.)
4. Do you have survey ratings of importance and satisfaction for any theme? (Default: none. Demand counts only.)
5. Are any requests tied to a contract, a renewal or a promise already made? (Default: none.)

## 6. Method

### Step 1: Confirm the goal and clean the data

Write down the goal and its metric. Then clean the list.

| Check | Rule |
|---|---|
| Duplicates | Merge near-identical requests. Keep the count of accounts |
| Account | Every request needs an account. Where missing, count it as its own account and say so in gaps |
| Out of segment | Keep requests from outside the target segment, tagged. Exclude them from demand counts |
| Promised items | Tag requests tied to a contract or promise "Committed" and analyse that item last. Keep them in their theme's account count and concentration check |

### Step 2: Turn each request into a problem

Write one sentence: "[Who] cannot [job] because [obstacle]." If you cannot write it, mark the request "needs follow-up" and add one question to ask the customer. Do not score it.

### Step 3: Group into themes

| Rule | Detail |
|---|---|
| Number of themes | 3 to 8 (illustrative). More than 8: merge the two closest |
| One home | A request belongs to one theme. An account may appear in several |
| Minimum size | A theme needs at least 2 accounts. Others go to "Singletons" |
| Name | The problem, in plain words, not the requested feature |

### Step 4: Measure demand per theme

For each theme record: requests, distinct accounts, and share of target accounts (accounts asking divided by target accounts).

If the number of target accounts is unknown, you cannot compute a share. Band Impact by rank instead: the top third of themes by distinct accounts is 4, the middle third is 3 and the bottom third is 2 (1 for a theme with fewer than 3 accounts), say so under gaps, and treat every score as relative to this list only.

Concentration rule: if one account makes up more than a third of a theme's requests, flag the theme "concentrated" and count it by accounts only.

Demand band for Impact, by share of target accounts (illustrative; asking rates are usually low, so replace with your own): under 3% is 1, 3% to under 6% is 2, 6% to under 10% is 3, 10% to under 15% is 4, 15% or more is 5.

With survey data, calculate the gap score = Importance x (1 minus Satisfaction), both normalised to 0 to 1. Gap bands: under 0.2 is 1, 0.2 to under 0.4 is 2, 0.4 to under 0.6 is 3, 0.6 to under 0.8 is 4, 0.8 or more is 5 (illustrative). If the demand band and the gap band differ by 2 or more, flag "loud versus important" and use the gap band. If they differ by 1, keep the demand band.

### Step 5: Assess strategic alignment

Score each theme from 1 to 5 against the goal: 5 moves the goal metric directly, 3 supports it indirectly, 1 is unrelated. Alignment 1 goes to "Not now" with a one line reason, whatever the volume. The owner can override.

### Step 6: Score and pick up to three

Score Effort and Risk from 1 to 5 (illustrative). Effort counts only work still ahead. Work already done is sunk: a half-built feature is scored on the half that remains, and it earns no credit for what was spent. Effort 1 is up to 2 person-weeks, 3 is about 10, 5 is 40 or more. Risk 1 is a pattern the team has shipped before, 3 is one untested assumption, 5 is several untested assumptions or an outside dependency.

Score = (Impact x Alignment) divided by (Effort + Risk).

| Rule | Action |
|---|---|
| Rank by Score | Ties: lower Risk first, then higher Alignment |
| Score under 1.0 (illustrative) | Do not pick. Record as a runner-up with the reason |
| Fewer than three clear the bar | Recommend fewer picks and say so |
| Alignment 1 | "Not now" |

At Quick, skip the numeric score. Rate Impact, Alignment and Effort High, Medium or Low, using the same 1 to 5 bands as above: High is 4 or 5, Medium is 2 or 3, Low is 1 (illustrative). Rank themes with High Impact and High Alignment first, then lower Effort first, and take the top 3. Leave the Score column blank. Alignment 1 still goes to "Not now".

For the full scoring model across a longer list, use `feature-prioritization` (Planning plugin), or rank with the score above.

### Step 7: Detail each pick

For each pick write:

- **Rationale:** the customer need, the number behind it and the alignment.
- **Alternatives:** at least two ways to solve the problem, and at least one that needs no build (for example a template, a guide, a service change or a partner).
- **High-risk assumptions:** the one or two beliefs that, if wrong, sink the pick.
- **Cheapest test:** measure behaviour, not opinions. Write the metric, the sample, the time box and the pass threshold before the test starts. Keep each test to about 2 to 4 weeks (illustrative).

Minimum sample and spread (illustrative): a behaviour test needs at least 30 units in its test group (invoices, sign-ups or uses, for example). Take a baseline of the same measure over the 4 weeks before the test. A pass counts only if the result falls outside the baseline's week-to-week range. If the sample is smaller, lengthen the time box or widen the group. Do not read a small sample as a pass.

Choose a metric that can finish inside the time box. Read it only after its window has closed for the last unit counted: for "paid within 14 days", that is 14 days after the last invoice in the group was issued, so count only units issued early enough. A metric such as average days-to-paid cannot be read from invoices that are still unpaid. Where you can, compare against a concurrent control group that did not get the change; otherwise use the baseline and say so under gaps. Ask what would have happened anyway before crediting the change.

If the test cannot be run cheaply, hand it to `prioritize-assumptions` (Discovery plugin), or list the assumption and the smallest real-world check you can think of. If the cheapest test for a pick needs more than 4 weeks (illustrative), ask the PM before choosing that pick, and recommend a shorter test first.

### Step 8: Segment and revenue cut (Deep only)

Repeat steps 4 to 6 for each segment with at least 10 accounts (illustrative). A theme that is a top pick in one segment and not overall is flagged "segment-specific". If the asking accounts' share of revenue is at least twice their share of accounts, add one Impact point (maximum 5).

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template. It is plain markdown and can be pasted into any document tool.

```markdown
# Feature request analysis: [product], [date range]

**Goal and metric:** [goal], measured by [metric].

**Depth and data:** [depth]. [n] requests from [n] accounts. Target accounts: [n or unknown].

## Themes

| Theme (problem) | Requests | Accounts | Share of target accounts | Impact | Alignment | Effort | Risk | Score | Flag |
|---|---|---|---|---|---|---|---|---|---|

Singletons: [n requests, n accounts]. Needs follow-up: [n, with the question to ask].

## Top picks

### 1. [Theme]
- Rationale:
- Alternatives (one with no build):
- High-risk assumptions:
- Cheapest test (metric, sample, time box, pass threshold):

## Not now

| Theme | Reason |
|---|---|

## Committed items

[Requests tied to a contract or promise, or "None"]

## Decisions recorded

- [PM choice that differs from this recommendation, with its owner, or "None"]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [each band or scale not replaced with the team's own]
- [each data field that was missing]
```

## 8. Self check

1. Is every theme named for a problem, and does every pick start from a problem sentence?
2. Did I count accounts rather than tickets, and flag any concentrated theme?
3. Did I apply the loud versus important rule wherever survey data exists?
4. Does each pick have two alternatives, one with no build?
5. Does each test measure behaviour and carry a threshold written before the test?
6. Are low alignment themes in "Not now" with a reason?
7. Which bands are defaults the team did not replace? Are they in the gaps?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Counting tickets | A theme looks big because one account filed 12 tickets | Count distinct accounts and flag concentration |
| Building what was asked | A customer asks for a "reminder button" and the team ships it as specified | Find the problem, then compare alternatives |
| Volume beats strategy | The biggest theme is unrelated to the goal and still ranks first | Alignment 1 goes to "Not now" |
| Tests that ask opinions | "Would you use this?" sent to ten customers | Measure behaviour with a threshold set first |
| One solution per problem | Only one way to solve the problem is listed | List at least two, and one with no build |
| Unlabelled data gaps | Requests with no account counted as separate customers without saying so | State the gap |
| Ignoring silent customers | Only vocal accounts shape the list | Compare with survey ratings where they exist |

## 10. Domain modules

None. This skill has no reference files.

## 11. What this skill does not do

- Does not reply to customers or update the request log.
- Does not size revenue impact. Use `opportunity-sizing` (Planning plugin) for that.
- Does not run the tests. It designs them.
- Does not decide the roadmap.
- Does not state legal or contractual rules about commitments.

## 12. Next steps

Offer these as opt-in options after the analysis:

1. Prioritise the risky assumptions (`prioritize-assumptions`, Discovery plugin).
2. Rank the picks against the full backlog (`feature-prioritization`, Planning plugin).
3. Interview the accounts behind the top theme (`interview-script`, Discovery plugin).
4. Map the opportunities to solutions (`opportunity-solution-tree`, Discovery plugin).
