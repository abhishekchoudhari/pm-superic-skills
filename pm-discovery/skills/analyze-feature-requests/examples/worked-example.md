# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The bands, ratings and thresholds are illustrative. Replace them with the team's own figures.

Archetype: business software. An invoicing tool for small design agencies, with 120 target accounts.

## 1. The prompt

> We got 60 feature requests this quarter from 42 accounts. Our goal is to get our customers paid faster. What should we look at first?

## 2. Depth offered and chosen

There are 60 requests, which is 40 or more, so the picking rule recommends Standard. The agent offers the menu:

- Quick, about 10 minutes: themes, alignment, top 3 with one alternative and one assumption each.
- Standard, about 25 to 30 minutes: demand counts, scores, alternatives, assumptions and cheap tests.
- Deep, 45 minutes or more: Standard plus a segment cut and a revenue view.

The PM chooses **Standard**.

## 3. The five questions

| # | Question | PM's answer |
|---|---|---|
| 1 | Goal and metric? | Reduce the average days-to-paid on invoices sent through the tool, from 38 to 30 days (illustrative). |
| 2 | Where are the requests? | A spreadsheet export with 60 rows: text, account, date. |
| 3 | Accounts in the target segment? | 120. |
| 4 | Survey ratings? | Yes, for three themes (below), normalised to 0 to 1. |
| 5 | Anything tied to a contract? | (not asked at this depth; default used: none) |

## 4. Method applied

### Steps 1 to 3: Clean, find the problem, group

No duplicates are merged. Two singletons have no recoverable problem ("make it prettier", "more options"), so they are marked "needs follow-up" with the question "What did you try to do when you wanted this?". The rest are written as problems and grouped.

| Theme (problem) | Requests | Accounts |
|---|---|---|
| T1: Clients pay late because reminders are sent by hand | 14 | 11 |
| T2: Recurring retainer invoices take too long to prepare | 12 | 9 |
| T3: Clients cannot pay by the method they prefer | 10 | 8 |
| T4: Reports do not match the accountant's format | 8 | 6 |
| T5: Owners cannot control who sees which invoices | 7 | 5 |
| T6: Invoice appearance cannot match the agency's brand | 5 | 3 |
| Singletons (2 need follow-up) | 4 | 4 |
| Total | 60 | 46 theme accounts, 42 distinct |

Requests check: 14 + 12 + 10 + 8 + 7 + 5 + 4 = 60. The theme account counts add to 46 but only 42 accounts wrote in, because 4 accounts appear in more than one theme.

Concentration: in T6, one account filed 3 of 5 requests (60%, above a third), so T6 is flagged "concentrated". No other theme has an account above a third.

### Step 4: Demand and survey

Share of target accounts = accounts divided by 120. Demand bands (illustrative): under 3% is 1, 3% to under 6% is 2, 6% to under 10% is 3, 10% to under 15% is 4, 15% or more is 5.

| Theme | Accounts | Share of 120 | Demand band |
|---|---|---|---|
| T1 | 11 | 9.2% | 3 |
| T2 | 9 | 7.5% | 3 |
| T3 | 8 | 6.7% | 3 |
| T4 | 6 | 5.0% | 2 |
| T5 | 5 | 4.2% | 2 |
| T6 | 3 | 2.5% | 1 |

Survey check for the three surveyed themes. Gap score = Importance x (1 minus Satisfaction).

| Theme | Importance | Satisfaction | Gap score | Gap band | Gap to demand band | Used |
|---|---|---|---|---|---|---|
| T1 | 0.85 | 0.35 | 0.85 x 0.65 = 0.55 | 3 | 0 | 3 |
| T2 | 0.45 | 0.60 | 0.45 x 0.40 = 0.18 | 1 | 2 | 1, flagged "loud versus important" |
| T3 | 0.90 | 0.30 | 0.90 x 0.70 = 0.63 | 4 | 1 | 3 (gap under 2, keep demand band) |

T2 asks a lot but customers rate it low on importance, so Impact is 1.

### Steps 5 and 6: Alignment, score and picks

Alignment is against days-to-paid. Score = (Impact x Alignment) divided by (Effort + Risk).

| Theme | Impact | Alignment | Effort | Risk | Calculation | Score |
|---|---|---|---|---|---|---|
| T1 | 3 | 5 | 2 | 2 | (3 x 5) / (2 + 2) = 15 / 4 | 3.75 |
| T3 | 3 | 5 | 4 | 4 | (3 x 5) / (4 + 4) = 15 / 8 | 1.88 |
| T2 | 1 | 3 | 4 | 3 | (1 x 3) / (4 + 3) = 3 / 7 | 0.43 |
| T4 | 2 | 1 | 3 | 2 | (2 x 1) / (3 + 2) = 2 / 5 | 0.40 |
| T5 | 2 | 1 | 3 | 3 | (2 x 1) / (3 + 3) = 2 / 6 | 0.33 |
| T6 | 1 | 1 | 2 | 1 | (1 x 1) / (2 + 1) = 1 / 3 | 0.33 |

Rules applied:
- T4, T5 and T6 have Alignment 1, so they go to "Not now".
- T2 scores 0.43, under the 1.0 bar, so it is a runner-up, not a pick.
- Two themes clear the bar, so the skill recommends two picks, not three.

## 5. The filled output

```markdown
# Feature request analysis: invoicing tool for small agencies, this quarter

**Goal and metric:** Get customers paid faster, measured by average days-to-paid, 38 days now, target 30 (illustrative).

**Depth and data:** Standard. 60 requests from 42 accounts. Target accounts: 120.

## Themes

| Theme (problem) | Requests | Accounts | Share of target accounts | Impact | Alignment | Effort | Risk | Score | Flag |
|---|---|---|---|---|---|---|---|---|---|
| T1: late payment, manual reminders | 14 | 11 | 9.2% | 3 | 5 | 2 | 2 | 3.75 | |
| T3: preferred payment method | 10 | 8 | 6.7% | 3 | 5 | 4 | 4 | 1.88 | |
| T2: slow recurring invoices | 12 | 9 | 7.5% | 1 | 3 | 4 | 3 | 0.43 | Loud versus important |
| T4: accountant report format | 8 | 6 | 5.0% | 2 | 1 | 3 | 2 | 0.40 | Not now |
| T5: invoice visibility | 7 | 5 | 4.2% | 2 | 1 | 3 | 3 | 0.33 | Not now |
| T6: brand appearance | 5 | 3 | 2.5% | 1 | 1 | 2 | 1 | 0.33 | Not now, concentrated |

Singletons: 4 requests, 4 accounts. Needs follow-up: 2, with the question "What did you try to do when you wanted this?".

## Top picks

### 1. T1: Clients pay late because reminders are sent by hand (Score 3.75)
- Rationale: 11 of 120 target accounts asked (9.2%). Importance 0.85, satisfaction 0.35, gap score 0.55. Late reminders act directly on days-to-paid.
- Alternatives: (a) automatic scheduled reminder emails to the client, a build; (b) a one-click "send reminder" button for the owner, a smaller build; (c) a reminder wording template that owners paste into their own mail, no build.
- High-risk assumptions: clients pay sooner when reminded on a schedule; owners will switch reminders on.
- Cheapest test: reminders sent on behalf of 10 consenting accounts, 3 days before and 3 days after each due date, on invoices issued in the first 2 weeks. The group must reach at least 30 invoices (illustrative minimum), or widen it. Metric: share of those invoices paid within 14 days of issue, read at the end of week 4, when the last invoice has had its 14 days (average days-to-paid cannot be read yet, because many invoices would still be unpaid). Baseline: the same accounts' invoices for the 4 weeks before, 40% paid within 14 days, with a week-to-week range of 35% to 45% (illustrative). Control: 10 similar accounts without reminders over the same weeks, so a seasonal change does not count as a gain. Pass: 50% or more, 10 points above baseline, outside the range and above the control. Stop: 45% or lower, inside the range. In between: 46% to 49%, run a second 2 week group. Thresholds set before the test starts.

### 2. T3: Clients cannot pay by the method they prefer (Score 1.88)
- Rationale: 8 accounts asked (6.7%). Gap score 0.63 is in band 4 against demand band 3. The gap is 1, so the demand band of 3 is kept.
- Alternatives: (a) an embedded card checkout, a build; (b) a payment link from a partner added to the invoice, a smaller build; (c) bank details and a payment reference printed on the invoice template, no build.
- High-risk assumptions: a payment option shortens time to pay; a partner can onboard a small agency within a week.
- Cheapest test: bank details and reference on invoices for 15 accounts, on invoices issued in the first 2 weeks, read at the end of week 4. Metric: share of invoices paid within 14 days, baseline 45% (illustrative), compared with 15 similar accounts that stay as they are. Pass: 55% or more (10 points higher) and above the comparison group. Separately, 3 accounts onboarded to the partner link; pass if all 3 are live within 5 working days.

## Not now

| Theme | Reason |
|---|---|
| T4: accountant report format | Alignment 1: does not act on days-to-paid |
| T5: invoice visibility | Alignment 1 |
| T6: brand appearance | Alignment 1, and 3 of 5 requests came from one account |

Runner-up: T2 (Score 0.43). Nine accounts asked but rate importance at 0.45. Ask 5 of them how they prepare retainers today before deciding.

## Committed items

None.

## Decisions recorded

- None.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Priority cut-off | Score under 1.0: do not pick | Placeholder ⚠ |
| Effort and risk scale | 1 to 5 | Placeholder ⚠ |
| Behaviour test sample | At least 30 units | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- Demand bands, effort and risk scales and the 1.0 bar are illustrative defaults.
- Survey data covers T1 to T3 only. T4 to T6 rest on demand counts.
- Segment and revenue were not supplied, so no segment cut was done.
- The 40% and 45% paid-within-14-days baselines and the 35% to 45% weekly range are illustrative and must come from the team's own invoice data. The goal metric, days-to-paid, is read later: it needs invoices issued in the test to be paid or aged out.
- The T3 test uses 15 accounts. Its invoice count has not been checked against the 30-unit minimum, so confirm it before the test runs.
- Two singleton requests need a follow-up question.
```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Short list:** "Here are 25 requests from our support inbox. Our goal is fewer cancellations. Group them and tell me the top three."
2. **Loud customer:** "One large customer has filed 15 of our 40 requests for a custom export. How do I weigh that against everything else?"
3. **Requests with a contract:** "Three requests are written into renewal conversations with our biggest accounts. How do we analyse the rest without ignoring them?"
