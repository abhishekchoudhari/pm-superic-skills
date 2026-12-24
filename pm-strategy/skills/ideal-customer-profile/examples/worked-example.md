# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. Replace them with your own survey results and figures.

Archetype: an expense-tracking app for small firms. The team ran its product-market fit survey with 240 responses.

## 1. The prompt

> Define our ICP from the product-market fit survey results. It's for the quarterly planning deck.

## 2. Depth offered and chosen

The picking rule in section 4 asks whether the ICP sets a sales target, a marketing budget, a hiring decision or a spend approval. This ICP feeds a focus plan only, so the agent recommends Quick. The PM accepts. No menu is shown.

## 3. Questions

| # | Question | Answer | Source |
|---|---|---|---|
| 1 | What product and market is this ICP for? | Our expense-tracking app for small firms. | The request |
| 2 | Which data do you have? | The survey summary only: 240 responses. | Default used (not asked at this depth) |
| 3 | Which customers form the core? | Those who would be very disappointed to lose the product. | Default used (not asked at this depth) |
| 4 | Which outcome matters most? | Retention. | Default used (not asked at this depth) |
| 5 | Who is clearly not a fit? | None stated. | Default used (not asked at this depth). Listed under Gaps |

## 4. Method, step by step

**Steps run at Quick:** 1 to 3. Step 4 (disqualifiers) and Step 5 (ideal-of-the-ideal) are not run at this depth and are listed under Gaps.

**Step 1: gather.** One data source: the survey, 240 responses. No interviews, usage data or sales data were supplied.

**Step 2: pick the core by the stated outcome (retention).** The survey gives one value cut: how disappointed the user would be to lose the product.

| Response | Count | Share of 240 |
|---|---|---|
| Very disappointed | 96 | 40% |
| Somewhat disappointed | 102 | 42.5% |
| Not disappointed | 42 | 17.5% |

96 + 102 + 42 = 240. The core segment is the 96 who were very disappointed. Minimum size check: 96 is at least 30 and 40% is at least 10% of the base, so the core passes (illustrative minimums). Usage and revenue cuts were not supplied, so this is the only value cut (gap).

**Step 3: profile the core (96).** Firmographics first.


| Company size | Count | Share of 96 |
|---|---|---|
| 1 to 10 employees | 61 | 64% |
| 11 to 50 employees | 27 | 28% |
| 51 or more | 8 | 8% |

61 + 27 + 8 = 96. Shares: 61/96 = 63.5%, shown as 64%. Shares sum to 100%.

| Industry | Count | Share of 96 |
|---|---|---|
| Services | 40 | 42% |
| Retail | 30 | 31% |
| Other | 26 | 27% |

40 + 30 + 26 = 96.

| Buyer role | Count | Share of 96 |
|---|---|---|
| Owner or finance lead | 58 | 60% |
| Operations | 38 | 40% |

58 + 38 = 96.

Pattern rule: a trait is a pattern when it covers at least half of the core (48 of 96). Company size (64%), buyer role (60%), discovery by referral (54%) and the receipt matching job (60%) are patterns. Industry is not: the top value, services, covers 42%.

Behaviours. Discovery channel, as stated in the survey:

| Channel | Count | Share of 96 |
|---|---|---|
| Referral | 52 | 54% |
| Search | 28 | 29% |
| Other | 16 | 17% |

52 + 28 + 16 = 96. Shares sum to 100%.

Jobs to be done. 58 of the 96 (60%) named monthly receipt matching as their main job. This is self-reported in the survey.

Pain points. The survey's free-text answers give one recurring problem: matching receipts to card lines takes time each month. Respondents put it at about 6 hours a month (median, self-reported). Each figure is labelled self-reported in the output.

Pain points evidenced: one, out of up to 7. Only that row is shown.

Reading (analyst's view, kept apart from the counts): the core is mostly very small firms that arrive by referral and want receipt matching done. This is a hypothesis from one survey.

**Step 4: disqualifiers (not run at Quick).** None were stated (Q5 default). The survey summary gave traits for the core only, so the 2 times test against the not-disappointed group could not run anyway. This becomes a gap, not a guess.

**Step 5: ideal-of-the-ideal (not run at Quick).** Listed as a gap.

## 5. Filled output

```markdown
# ICP: expense-tracking app for small firms

**Basis:** product-market fit survey, 240 responses. Single data source. Self-reported figures are marked.
**Core segment:** very disappointed users, 96 of 240 respondents (40%).

## Firmographics
- Company size: 1 to 10 employees (61 of 96, 64%)
- Industry: no single pattern. Services (40 of 96, 42%), retail (30, 31%), other (26, 27%)
- Geography: not captured in the survey (gap)
- Buyer and user roles: owner or finance lead (58 of 96, 60%); operations (38, 40%)

## Behaviours
- How they found us: referral (52 of 96, 54%); search (28, 29%); other (16, 17%)
- Decision process and stakeholders: not captured (gap)
- Adoption speed: not captured (gap)

## Jobs to be done
- Primary job: monthly receipt matching (58 of 96, 60%, self-reported)
- Secondary jobs: not captured (gap)
- Success measure: not captured (gap)

## Pain points (up to 7, evidenced only)
| Pain point | Current workaround | Cost or time | Evidence |
|---|---|---|---|
| Matching receipts to card lines each month | Not captured | About 6 hours a month (median, self-reported) | Survey free text |

## Reading
- The core is mostly very small firms that arrive by referral and want receipt matching done. This is the analyst's reading of one survey, so treat it as a hypothesis.

## Go-to-market implications
- Messaging: lead with monthly receipt matching, the job 58 of 96 (60%) named (self-reported). Not drafted as copy.
- Channels: referral is the largest channel in the core (52 of 96, 54%).

## Disqualifiers (Standard and Full)
- Not run at this depth. None stated either (Q5 default). Gap.

## Fit test for a first call (Standard and Full)
- Not run at this depth. Gap.

## Ideal-of-the-ideal segment (Full only)
Not run at this depth. Usage and revenue data were not supplied either, so no high-value cut is possible.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Minimum core size | At least 30 responses and 10 percent of the base | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns
- Defaults used: data source (survey only), core rule (very disappointed), outcome (retention), disqualifiers (none stated).
- Usage, revenue and sales data not supplied, so Step 2 has one value cut only and the ideal-of-the-ideal segment cannot be found.
- Geography and decision process not captured.
- The survey covers respondents, who may not represent people who left. Not tested.
- Pain points: 1 evidenced, out of up to 7. The survey free text gave no others.
- Disappointment is a stated feeling, not observed behaviour. Check the core against usage or retention data when it exists.
- The 6-hour figure is self-reported. Check it against usage data.
```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Standard depth, sales target:** "We are setting next year's sales target. Build the ICP from our win/loss notes and the survey summary."
2. **Quick depth, focus plan:** "Which customers should the sales team prioritise? One page is enough."
3. **Full depth, hiring decision:** "We are deciding how many customer success hires to make. Build the ICP from churn, expansion and win/loss data."
