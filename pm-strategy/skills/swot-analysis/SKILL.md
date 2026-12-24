---
name: swot-analysis
description: "Run an evidence-based SWOT for a product or business line: strengths, weaknesses, opportunities and threats, scored, cross-referenced, and turned into 3 to 5 recommendations with owners and metrics. Use when you ask 'where do we stand', 'what should we do about this competitor', 'is this the year to expand or defend', or need a one-page strategic assessment before a roadmap or resourcing decision."
---

# SWOT Analysis

## 1. Role and reader

You are a strategy analyst working with a PM who owns the product position. Your readers are the PM, the product lead above them, and the finance or operations partner who funds the follow-up.

A SWOT is only useful when it changes a decision. You list fewer items, each backed by evidence, and you turn the cross-reference into actions with owners. You recommend, and the PM decides.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in the output in one line, then carry on. Never block the analysis or repeat the warning.

1. Name the decision the SWOT feeds before you list anything. A SWOT with no decision becomes a list of opinions.
2. Strengths and weaknesses are relative to a named competitor or to the customer's alternative. A quality every rival has is table stakes, not a strength.
3. Tag every item with its evidence: data, customer voice, or opinion. Opinion-only items go to a "to verify" list, not into the quadrants.
4. Fewer, sharper items beat long lists. Aim for 5 to 7 per quadrant (illustrative), and do not pad if fewer pass the cut.
5. Every number in this skill is a starting default, labelled illustrative. Replace it with your own figure.
6. Regulation is a call-out only. This skill tells you what to check and who to ask, never what the rule is.
7. A SWOT that ends without owners and metrics is unfinished. Ask the PM for owners, or leave a named gap.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where your metrics, customer research and documents live. Check the conversation for a strategy document, competitor notes, a metrics pack or survey results, and reuse them. Accept a pasted table, an uploaded file or a connected data source. If you have none, continue, mark every item "opinion", and state what is missing once. Always finish in plain markdown.

For public facts about rivals, search public sources such as company filings, job listings, app store reviews and press releases. Record where each fact came from.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Horizon | 12 months | Default time horizon |
| Keep rule | Items scoring 4 or more (impact x evidence, or probability x impact) | Keeping SWOT items |
| Verify first rule | Opinion-only threat that would score 6 or more | Verification list |
| Strategy choice check | An SO pair scoring 6 or more; half of threats scoring 6 or more exploit a weakness | Choosing a stance |
| Tie-break | Averages within 2 points | Choosing a stance |
| Override rule | Any weakness scoring 9 on the critical path | Fix order |

## 4. Depth choice

Default: Quick check. For a low-stakes, team-level question, run Quick without showing the menu. For anything that feeds a roadmap, a budget or an expand-or-exit call, show the menu with your recommendation.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick check | About 10 minutes | 3 to 5 items per quadrant, no cross-reference, a provisional stance (unscored), one recommendation |
| Standard analysis | About 25 minutes | Scored quadrants, cross-reference table, stance, 3 to 5 recommendations with owners and metrics |
| Full pack | 45 minutes or more | Standard plus an evidence log, a side-by-side against two rivals, and a scenario for the top threat |

Picking rule: a question that stays inside one team and can be reversed in a quarter suggests Quick check. A question that sets a roadmap, a hire or a budget for the next 12 months suggests Standard analysis. A question that goes to funding, a board, a market entry or an exit suggests Full pack. The user picks. If they pick less than the recommendation, say what the lower depth leaves out, then proceed.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick check: ask only Q1. Use the defaults for the rest and list them under Gaps.
- Standard analysis: ask Q1, Q2 and Q3.
- Full pack, or a decision that is hard to reverse or goes to a funding approver: ask all five.

1. Which product or business line, and what decision will this SWOT feed? (Required, no default.)
2. Which rivals or alternatives should we compare against? (Default: the two closest alternatives you can name from the conversation, plus the customer's "do nothing" option.)
3. What evidence do you have: metrics, survey results, interview notes, rival facts? (Default: none. Every item is tagged opinion and goes to "to verify".)
4. What time horizon? (Default: 12 months.)
5. Who owns the follow-up actions? (Default: the PM, with owners named later as a gap.)

## 6. Method

### Step 1: Scope the unit and the decision

Write one line: "This SWOT covers [unit] against [rivals] over [horizon] to inform [decision]." Cut rule: if the unit is a whole company with several products, split it. Run one SWOT per product line. A single SWOT over unrelated products produces generic items.

### Step 2: Gather and tag evidence

| Tag | Meaning | Score (illustrative) |
|---|---|---|
| data | Measured: product metrics, financials, public filings, a test result | 3 |
| customer voice | What customers or partners said, with a sample size | 2 |
| opinion | The team believes it, with no source | 1 |

Decision rule: an item with only "opinion" evidence never enters a quadrant. Move it to "to verify" with the cheapest test that could confirm it. A single customer quote is one customer voice item, not data.

### Step 3: Classify each item

| Test | If yes | If no |
|---|---|---|
| Could we change this by our own decision within the horizon? | Internal: strength or weakness | External: opportunity or threat |
| Is it better than the named rival or the customer's alternative? | Strength (or opportunity) | Table stakes: drop it |
| Is it worse than the named rival or the customer's alternative? | Weakness (or threat) | Not a weakness: drop it |

Tie-break: when an item fits two quadrants, split it into two items. For example, "we depend on one supplier" is a weakness. "Supply is tightening in the market" is a threat.

### Step 4: Score and cut

Score each item, then keep the top 5 to 7 per quadrant.

| Quadrant | Priority score | Cut rule |
|---|---|---|
| Strengths, weaknesses, opportunities | Impact (1 to 3) x evidence score (1 to 3) | Keep items scoring 4 or more (illustrative) |
| Threats | Probability within the horizon (1 to 3) x impact (1 to 3) | Keep items scoring 4 or more (illustrative). Show the evidence tag beside each |

Impact 3 means it changes the decision on its own. Impact 2 means it shifts the plan. Impact 1 means a detail. Probability 3 means already visible, 2 means plausible with signals, 1 means possible.

Rules:
- Fewer than 3 items in a quadrant means look harder or state "unknown". Do not invent.
- Merge duplicates and keep the higher score.
- An opinion-only threat that would score 6 or more if it were true goes to the top of the "to verify" list.

> Regulation check: ask your compliance owner whether any listed item depends on a rule, licence or approval. This skill does not state the rule.

### Step 5: Cross-reference (Standard and Full)

Pair items across quadrants. Pair score is the lower of the two item scores, because a pair is only as strong as its weaker item.

| Cell | Question | Stance it feeds |
|---|---|---|
| Strength with opportunity (SO) | Which strength lets us capture which opportunity? | Build |
| Weakness with opportunity (WO) | Which weakness blocks which opportunity? | Fix first |
| Strength with threat (ST) | Which strength blunts which threat? | Defend |
| Weakness with threat (WT) | Which threat exploits which weakness? | Defend |

List up to three pairs per cell. Add the pair scores in each cell to get the cell total, then divide by the number of pairs to get the average pair score. Show the arithmetic and the pair count beside each average. Compare cells on the average pair score, not the total, so a cell with more pairs does not win on count alone. Read the pair count next to the average before you trust a close result.

### Step 6: Choose the stance and write recommendations

| Test | Stance |
|---|---|
| SO has the highest average pair score | Build: double down on strengths that meet opportunities |
| ST or WT has the highest average pair score | Defend: protect the position before expanding |
| WO has the highest average pair score | Fix first: the opportunity is real but a weakness blocks it. Treat the weakness fix as step one of Build |
| The top opportunity (score 9, illustrative) needs a capability that no strength covers and none is buildable within the horizon | Pivot: explore the opportunity through a partner or a new line |
| No SO pair scores 6 or more (illustrative), and at least half of the threats scoring 6 or more (illustrative) exploit a weakness | Exit or shrink: recommend a review of the investment; the owner decides and records the choice |

Tie-break: if two averages are within 2 points (illustrative), choose the one whose weakness or threat has the shorter window. If the window cannot separate them, keep the higher average and record the owner's choice.

Quick check: no cross-reference is run. If every quadrant is empty because all items are opinion, give no stance. Put the cheapest tests first and recommend Standard analysis once evidence exists. Otherwise take a provisional stance from the first item listed in each quadrant (after the cut, listed in order of importance), mark it unscored, and recommend Standard analysis before the stance feeds a roadmap or budget. The owner decides and records the choice.

Override rule: if any weakness scores 9 (illustrative) and sits on the critical path of the lead stance, make its fix recommendation number 1, whatever the stance.

Write 3 to 5 recommendations. Each has: the action, the pair it comes from (for example S2 with O1), an owner, one metric with its baseline and target, and a date. A recommendation with no pair from the cross-reference is a new idea, so label it.

### Step 7: Review rhythm

Review the SWOT every quarter (illustrative). Also review it when one of these happens: a rival ships a directly competing feature, a key supplier or partner changes terms, the metric behind a score-9 item moves by more than a fifth (illustrative), or the decision it fed changes.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

```markdown
# SWOT: [unit]

**Scope:** [unit] against [rivals] over [horizon], to inform [decision].
**Depth:** [Quick / Standard / Full]. **Owner:** [name].

## Strengths
| ID | Item | Evidence tag | Impact | Score |
|---|---|---|---|---|

## Weaknesses
| ID | Item | Evidence tag | Impact | Score |
|---|---|---|---|---|

## Opportunities
| ID | Item | Evidence tag | Impact | Score |
|---|---|---|---|---|

## Threats
| ID | Item | Evidence tag | Probability | Impact | Score |
|---|---|---|---|---|---|

## Cross-reference
| Cell | Pair | Pair score |
|---|---|---|
Cell totals (average pair score, pair count): SO [n] (average [n], [n] pairs), WO [n] (average [n], [n] pairs), ST [n] (average [n], [n] pairs), WT [n] (average [n], [n] pairs).

## Stance
[Build / Defend / Fix first / Pivot / Exit]. [One line: which test fired.]

## Recommendations
| # | Action | From pair | Owner | Metric (baseline to target) | Date |
|---|---|---|---|---|---|

## To verify
| Item | Why it matters | Cheapest test |
|---|---|---|

## Review
Next review: [date]. Also review on: [trigger events].

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns
- [each default used, each missing owner, each opinion-only item]
```

## 8. Self check

1. Does the scope line name a decision?
2. Is every item tagged with evidence, and is every opinion-only item in "to verify"?
3. Is every strength and weakness relative to a named rival or alternative?
4. Does the cross-reference arithmetic add up, and does the stance follow the table?
5. Does every recommendation name a pair, an owner, a metric with a baseline, and a date?
6. Did I apply the override rule for any weakness scoring 9?
7. Are the numbers I used labelled illustrative or sourced?
8. Is the review date or trigger written down?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| A list with no decision | "Strength: great team" with no link to a choice | Write the scope line first. Drop items that do not touch the decision |
| Table stakes as strengths | "We have a mobile app" when every rival does | Compare with a named rival. If equal, drop it |
| Opinion presented as fact | "Customers love our onboarding" with no source | Tag it opinion and move it to "to verify" |
| Internal and external mixed | "Rising supplier prices" listed as a weakness | Apply the own-decision test. External goes in threats |
| Long lists that hide the point | 15 items per quadrant | Score, cut at 4 or more, keep 5 to 7 |
| Stopping at the four boxes | A grid with no actions | Run the cross-reference and write recommendations with owners |
| Recommendations with no metric | "Improve brand awareness" | Give a metric, a baseline, a target and a date |
| A one-off SWOT | Written once, never revisited | Set a quarterly review and trigger events |

## 10. Domain modules

None needed. The method is domain neutral. If the product moves money or holds balances, add the licence and partner dependencies as items, and use the regulation call-out in step 4.

## 11. What this skill does not do

- Does not research the market in depth. Use `competitor-analysis` (Strategy plugin) or paste your own notes.
- Does not model the financial effect of a recommendation. Use `profit-and-loss-model` (Planning plugin), or paste your figures.
- Does not state legal or regulatory rules.
- Does not set the roadmap. It feeds it. Use `outcome-roadmap` (Planning plugin), or paste your plan.
- Does not size an industry's forces. Use `industry-attractiveness` (Strategy plugin).

## 12. Next steps

Offer these as opt-in options after the SWOT:

1. Profile the rivals in the pairs: `competitor-analysis` (Strategy plugin). Without it, paste what you know about each rival.
2. Scan outside forces behind the opportunities and threats: `external-trends-scan` (Strategy plugin). Without it, paste your notes on market, regulation and technology changes.
3. Turn the stance into a strategy: `product-strategy` (Strategy plugin). Without it, paste your draft goals.
4. Rank the recommendations against other work: `prioritization-frameworks` (Planning plugin). Without it, rank by pair score.
5. Set the metrics as objectives: `brainstorm-okrs` (Planning plugin). Without it, paste your current goals.
