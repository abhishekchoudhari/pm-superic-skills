# Mode B: VP or CPO planning (full quarter)

Use this file when the level is Mode B (see SKILL.md section 6, Step 1). Mode B is chosen when the PM owns a P&L.

**Context:** The user is operating at VP or CPO scope, or as head of product. Output drives cross-functional alignment, resourcing decisions, and P&L accountability. Audience is the leadership team and CEO.

**Time (illustrative):** About 60 to 90 minutes.

## Inputs

Gather these inputs. The question batch in SKILL.md section 5 covers the ones that matter most. Use the default for any input not asked, and list it under Gaps.

1. What are the company's top 3 strategic priorities this quarter?
2. What is your P&L ownership: what revenue and cost lines do you control?
3. What did last quarter's scorecard look like against plan? (High level is fine.)
4. What are you doubling down on, and what are you pulling back from this quarter?
5. What resourcing or budget decisions are you making or requesting?
6. What are your top 2 to 3 cross-functional dependencies (Eng, Data, Marketing, Finance)?
7. Which teams report to you, and what are each team's objective and KRs? (Default: drafted from the bets and B7 owners, marked for each team lead to confirm, listed under Gaps.)

## Produce this output

### B1: Strategic context (2 to 3 sentences)

Why this quarter matters. What the macro or competitive environment demands. What the business cannot afford to get wrong.

### B2: Last quarter P&L and product scorecard

| Metric | Target | Actual | Delta | Commentary |
|---|---|---|---|---|

Use "[insert]" placeholders where data is not provided.

Delta is actual minus target, in the metric's unit, with the percentage of target in brackets. Commentary states the miss or beat in plain words, with its cause.

### B3: This quarter's strategic bets

Maximum 3 bets. For each:

**Bet name:** [short label]
**Thesis:** [one sentence: why this wins]
**Investment:** [headcount, budget, or focus time required]
**Expected outcome:** [metric move, by when]
**If this fails:** [what's the kill signal and by when do we call it]

If the user gives more than three, recommend which to cut and why. The VP decides.

### B4: Portfolio allocation

Show where product and engineering capacity is going:

| Initiative | Capacity % | Category | Strategic Fit |
|---|---|---|---|

Categories: Growth / Retention / Monetisation / Infrastructure / Compliance

Alternative category set, if leadership thinks in portfolio buckets: New bets / Improvements to what exists / Platform basics / Category expansion. Use one set per plan, not both.

Rules:
- Capacity % sums to 100%. Check the total before the output goes out.
- Keep-the-lights-on work (platform, incidents, upgrades) has a floor of 20% (illustrative). Below the floor, recommend raising it or state the risk and who accepts it.
- Where a headcount figure is known, add it in brackets (for example "30% (6 of 20 FTE)"). Check that the headcounts also sum to the team total.

### B5: Cross-functional commitments

| Dependency | Team | What you need | By when | Risk if delayed |
|---|---|---|---|---|

> Regulation check: where a commitment touches a customer disclosure or a product approval, ask your compliance owner whether it needs approval or notification in each market. This skill does not state the rule.

### B6: Decisions for leadership alignment

Frame these as decision-ready statements, not discussion topics:

"Recommendation: [specific action]. If approved, outcome is [X]. If not approved, consequence is [Y]. Decision needed by [date]."

### B7: Leading and lagging KPIs

| Metric | Baseline | Q-Target | Owner | Review Cadence |
|---|---|---|---|---|

Separate leading indicators (weekly signal) from lagging outcomes (end of quarter). Put a sub-heading above each group.

Every row has a baseline or the placeholder "[insert current value]", and the baseline's source is named in the Gaps list if it is not your data source.

### B8: Team OKR roll-up

One row per team. Show how each team's OKRs feed the group objective and KPIs.

| Team | Objective | KRs (baseline to target) | Group KPI it feeds |
|---|---|---|---|

Flag any group KPI that no team's KR feeds, and any team whose KRs feed no group KPI. Recommend an owner or a cut. The VP decides.

## Mode B output template

Use SKILL.md section 7 as the outer frame. This is the Mode B body:

```markdown
## B1: Strategic context
[2 to 3 sentences]

## B2: Last quarter P&L and product scorecard
| Metric | Target | Actual | Delta | Commentary |
|---|---|---|---|---|

## B3: This quarter's strategic bets
**Bet name:** [label]
**Thesis:** [one sentence]
**Investment:** [headcount, budget, focus]
**Expected outcome:** [metric move, by when]
**If this fails:** [kill signal, by when]

## B4: Portfolio allocation
| Initiative | Capacity % | Category | Strategic Fit |
|---|---|---|---|
| Total | 100% | | |

## B5: Cross-functional commitments
| Dependency | Team | What you need | By when | Risk if delayed |
|---|---|---|---|---|

## B6: Decisions for leadership alignment
Recommendation: [action]. If approved, outcome is [X]. If not approved, consequence is [Y]. Decision needed by [date].

## B7: Leading and lagging KPIs
Leading (weekly)
| Metric | Baseline | Q-Target | Owner | Review Cadence |
|---|---|---|---|---|

Lagging (end of quarter)
| Metric | Baseline | Q-Target | Owner | Review Cadence |
|---|---|---|---|---|

## B8: Team OKR roll-up
| Team | Objective | KRs (baseline to target) | Group KPI it feeds |
|---|---|---|---|

Not covered: [group KPIs with no team KR; teams with no group KPI]

## Gaps and unknowns
- [each placeholder]
- [each default used for an input not asked]
- [each target not reconciled with the finance plan or sizing forecast]
- [each recommendation the VP did not take: the choice and its owner]
```
