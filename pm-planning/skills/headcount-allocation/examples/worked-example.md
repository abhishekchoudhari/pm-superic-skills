# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. Costs, weights and forecasts are illustrative. Replace them with finance and team figures.

Archetype: a business payments company with three regional product teams. Region A is mature, Region B is growing, and Region C launched two quarters ago.

## 1. The prompt

> Where should our next 10 product hires go next year?

## 2. Depth offered and chosen

The agent offers the depth menu, with Quick check as the default for a single question:

- Quick check, about 10 minutes: ratio per team for the last two quarters.
- Allocation plan, about 30 minutes: historic and forecast ratio per team, a proposed headcount split, and the trade-offs.
- Investment case, about 20 minutes: break-even and payback for adding a specific team.

The agent recommends Allocation plan, because the question splits hires across three teams. The product leader chooses **Allocation plan**.

## 3. The five questions

| # | Question | Answer |
|---|---|---|
| 1 | Which teams are we comparing? | Region A, Region B and Region C of the payments line |
| 2 | What output measure fits the business? | Weighted transfer volume, from the payments row of the reference table. Sending 65%, receiving 35% (illustrative) |
| 3 | Do outputs differ in build and maintain effort? | Yes. The sending side needs more integration work (not asked at this depth; assumed, see Gaps) |
| 4 | Which period? | Default: last four quarters and next four quarters (not asked at this depth; default used) |
| 5 | Where do headcount and loaded cost come from? | Headcount from the finance forecast. Loaded cost is an estimate of 10 thousand per person per month (illustrative), flagged for finance to confirm |

## 4. Method, step by step

### Step 1: Definitions

- Output unit: one weighted transfer. Shown in thousands per month.
- Weights: sending side 0.65, receiving side 0.35 (illustrative). A transfer from Region A to Region B adds 0.65 to Region A and 0.35 to Region B. The total is 1.00, so nothing is counted twice.
- Exclusions: moves between a customer's own accounts.
- Cost: headcount × 10 thousand per person per month (illustrative).
- Period: four historic quarters (Q1 to Q4), then four forecast quarters.

### Step 2: Why not revenue

Revenue is not used, for three reasons. Revenue pushes teams to optimise price instead of usage. Prices are set by a separate pricing review, so teams do not control them. Revenue skews the ratio toward the market with the highest prices, not the one that scales best.

### Step 3: Weighting check

The weights are already applied in the output volumes below. Each team's output is its weighted share of transfers, so no transfer is counted twice and no separate maintenance allowance is needed.

### Step 4: Ratio by team and quarter

Quarter values are monthly averages within each quarter.

| Team | Quarter | Output (thousand per month) | Headcount | Cost (thousand per month) | Ratio | Trend |
|---|---|---|---|---|---|---|
| Region A | Q1 | 1,200 | 40 | 400 | 3.00 | |
| Region A | Q2 | 1,260 | 40 | 400 | 3.15 | |
| Region A | Q3 | 1,320 | 42 | 420 | 3.14 | |
| Region A | Q4 | 1,350 | 42 | 420 | 3.21 | Rising (+0.21 over four quarters) |
| Region B | Q1 | 600 | 25 | 250 | 2.40 | |
| Region B | Q2 | 690 | 27 | 270 | 2.56 | |
| Region B | Q3 | 780 | 29 | 290 | 2.69 | |
| Region B | Q4 | 870 | 30 | 300 | 2.90 | Rising (+0.50 over four quarters) |
| Region C | Q1 | Not live | 0 | 0 | n/a | |
| Region C | Q2 | Not live | 0 | 0 | n/a | |
| Region C | Q3 | 300 | 12 | 120 | 2.50 | Launch quarter |
| Region C | Q4 | 320 | 16 | 160 | 2.00 | Falling (-0.50, ramp-up) |

Check: each ratio is output ÷ cost, rounded to two decimals. Each cost is headcount × 10.

### Step 5: Readings

- Region A: rising. Output grew 12.5% from Q1 to Q4 (1,200 to 1,350). Cost grew 5% (400 to 420). The rise does not show that a new hire would add output, so Step 7 tests that.
- Region B: rising fastest. Output grew 45% (600 to 870). Cost grew 20% (250 to 300). Strongest scaling trend in the set.
- Region C: falling, as the ramp rule expects. The flat band needs four quarters of history, and Region C has two, so the ramp rule applies. Its first two quarters are compared with its own plan, not with A or B. Output grew 6.7% (300 to 320) while headcount grew 33% (12 to 16).

### Step 6: What the ratio cannot see

- Region C is a high-cost market in its first year. Each transfer costs more to serve during ramp-up, and the ratio cannot show that cost.
- No platform team is in this comparison.

### Step 7: Forecast and allocation

Each team gave forecast average monthly output for next year at zero, one, two and more added hires (illustrative, from backlog and demand; there is no finance forecast). The marginal output of a hire is the forecast with that hire minus the forecast without it. Each added hire costs 10 a month, so the marginal ratio is marginal output divided by 10.

| Added hires | Region A output | Region A marginal | Region B output | Region B marginal | Region C output | Region C marginal |
|---|---|---|---|---|---|---|
| 0 | 1,385 | | 880 | | 440 | |
| 1 | 1,405 | 20 | 920 | 40 | 460 | 20 |
| 2 | 1,420 | 15 | 955 | 35 | 475 | 15 |
| 3 | 1,425 | 5 | 985 | 30 | 485 | 10 |
| 4 | | | 1,010 | 25 | | |
| 5 | | | 1,030 | 20 | | |
| 6 | | | 1,045 | 15 | | |
| 7 | | | 1,055 | 10 | | |

Ranking all possible hires by marginal output: B1 40, B2 35, B3 30, B4 25, then A1, B5 and C1 at 20, then A2, B6 and C2 at 15, then B7 and C3 at 10, then A3 at 5. The first ten hires in that order are B1 to B6, A1, A2, C1 and C2. The ten funded hires therefore split as Region A +2, Region B +6, Region C +2. The last funded hires (A2, B6, C2) each add 15 at a cost of 10, a marginal ratio of 1.5, below every team's current average (2.00 to 3.21). That is a decision for the product leader (see Decisions).

Proposed split of the 10 hires: Region A +2, Region B +6, Region C +2.

| Team | Current headcount (Q4) | Proposed hires | Proposed headcount | Forecast output | Marginal output of the last hire | Projected cost | Projected ratio |
|---|---|---|---|---|---|---|---|
| Region A | 42 | 2 | 44 | 1,420 | 15 | 440 | 3.23 |
| Region B | 30 | 6 | 36 | 1,045 | 15 | 360 | 2.90 |
| Region C | 16 | 2 | 18 | 475 | 15 | 180 | 2.64 |
| Total | 88 | 10 | 98 | 2,940 | | 980 | 3.00 |

Check: 42 + 30 + 16 = 88. 2 + 6 + 2 = 10. 44 + 36 + 18 = 98. 440 + 360 + 180 = 980. Outputs: 1,420 + 1,045 + 475 = 2,940. Ratios: 1,420 ÷ 440 = 3.23. 1,045 ÷ 360 = 2.90. 475 ÷ 180 = 2.64. 2,940 ÷ 980 = 3.00.

Alternative split: Region A +3, Region B +4, Region C +3. Outputs come from the same table.

| Team | Proposed hires | Headcount | Forecast output | Projected cost | Projected ratio |
|---|---|---|---|---|---|
| Region A | 3 | 45 | 1,425 | 450 | 3.17 |
| Region B | 4 | 34 | 1,010 | 340 | 2.97 |
| Region C | 3 | 19 | 485 | 190 | 2.55 |
| Total | 10 | 98 | 2,920 | 980 | 2.98 |

Check: 3 + 4 + 3 = 10. 45 + 34 + 19 = 98. 450 + 340 + 190 = 980. 1,425 + 1,010 + 485 = 2,920. 1,425 ÷ 450 = 3.17. 1,010 ÷ 340 = 2.97. 485 ÷ 190 = 2.55. 2,920 ÷ 980 = 2.98.

Trade-off: the alternative leaves Region B's projected ratio higher (2.97 against 2.90), because fewer hires dilute its average less. But at the same total cost of 980, the proposed split gives 20 more total output (2,940 against 2,920). The difference is two hires: B5 and B6 add 20 and 15 (35) in the proposed split, and A3 and C3 add 5 and 10 (15) in the alternative. 35 minus 15 = 20.

### Recommendation

The proposed split. Every funded hire has a forecast output gain, and the ten hires with the largest marginal output are the ones funded. Region B's output is forecast to rise from 870 to 1,045 a month (illustrative), and its hires 5 and 6 still add 20 and 15. Region C's actual ratio is 2.00 and falling, and the proposed split lifts its projected ratio to 2.64 with hires that each add forecast output. A lower average ratio for Region B is expected when hires are added, and does not argue against them. The product leader decides.

## 5. Filled output

```markdown
# Team investment: Region A, Region B, Region C, next year

## Definitions
- Output measure: weighted transfer volume, in thousands per month (payments row of the reference table)
- Weights: sending 65%, receiving 35% (illustrative). Each transfer totals 100% across the two teams.
- Exclusions: moves between a customer's own accounts
- Cost method: headcount × 10 thousand per person per month (illustrative, estimate from finance, to confirm)
- Period: four historic quarters, then four forecast quarters
- Revenue used: no. Reasons: it pushes teams toward price, prices are set by a separate review, and it favours high-price markets

## Ratio by team and quarter

| Team | Quarter | Output | Headcount | Cost | Ratio | Trend |
|---|---|---|---|---|---|---|
| Region A | Q1 to Q4 | 1,200 to 1,350 | 40 to 42 | 400 to 420 | 3.00 to 3.21 | Rising |
| Region B | Q1 to Q4 | 600 to 870 | 25 to 30 | 250 to 300 | 2.40 to 2.90 | Rising |
| Region C | Q3 to Q4 | 300 to 320 | 12 to 16 | 120 to 160 | 2.50 to 2.00 | Falling (ramp-up) |

## Readings and blind spots
- Region A: rising, output +12.5%, cost +5%. Hires tested in the marginal forecast.
- Region B: rising fastest, output +45%, cost +20%.
- Region C: falling, as expected in ramp-up. Two quarters of history, so the ramp rule applies. Compared with its own plan.
- Blind spots: Region C's cost to serve each transfer is high during ramp-up, and the ratio cannot show it.

## Proposed allocation

| Team | Current headcount | Proposed hires | Proposed headcount | Forecast output | Marginal output of the last hire | Projected cost | Projected ratio |
|---|---|---|---|---|---|---|---|
| Region A | 42 | 2 | 44 | 1,420 | 15 | 440 | 3.23 |
| Region B | 30 | 6 | 36 | 1,045 | 15 | 360 | 2.90 |
| Region C | 16 | 2 | 18 | 475 | 15 | 180 | 2.64 |

Total forecast output: 2,940 at total cost 980.

Recommendation: the proposed split. The ten hires with the largest forecast marginal output are the ones funded. Region B's projected ratio is lower than today because its added hires are worth less than its average, which is expected.

## Alternative split
Region A +3, Region B +4, Region C +3. Projected ratios: A 3.17, B 2.97, C 2.55. Total forecast output: 2,920 at total cost 980. Trade-off: Region B's ratio is higher, but total output is 20 lower, because two hires worth 35 in Region B are replaced by two worth 15 in Regions A and C.

## Decisions needed
- Choose the split. Owner: product leader.
- Confirm loaded cost of 10 thousand per person per month. Owner: finance.
- Confirm the 65% and 35% weights with the sending and receiving teams. Owner: heads of Region A and Region B.
- Decide whether the last funded hires (marginal ratio 1.5, against averages of 2.00 to 3.21) are worth their cost. Owner: product leader.
- Set the checkpoint for Region C's second hire. Suggested: hold it if the ratio is still below 2.00 at the mid-year review (illustrative). Owner: product leader.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Workload weights | Sending 65%, receiving 35% | Placeholder ⚠ |
| Flat ratio | Within plus or minus 5% over four quarters | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps
- Loaded cost per person is an estimate (illustrative). Finance has not confirmed it.
- The 65% and 35% weights are illustrative. They have not been measured. The sending side's extra integration work is assumed, not checked.
- Forecast output at each hire count is the team's own estimate (illustrative). There is no finance forecast for the three regions. Owner: the three regional heads.
- Region C has two quarters of history. Its first two quarters were not live.
- Region A's demand for more capacity has not been checked, and nor has the evidence that people limit its output (backlog, queue). Owner: head of Region A.
- Region B's two planned launches and the reliability of its demand have not been checked. Owner: head of Region B.
- Region C's marginal forecast comes from two quarters of history. Owner: head of Region C.
```

## Try it yourself

Paste any of these prompts to run the skill.

1. **Consumer app with four squads:** "We have four squads: onboarding, savings goals, bill pay and support tools. Here are their monthly active users and headcount for the last four quarters. Which squad should get the next three hires?"
2. **Platform team question:** "Our platform team builds the payments API that three product teams use. How should we measure whether it is scaling, and should it get more people?"
3. **Single-team investment case:** "Should we add a six-person team to the lending squad next quarter? Its output is loans issued per month, and I have the monthly cost."
4. **Support team with AI drafts:** "Our support team of 12 people handles 300 tickets each a month. An AI tool drafts every reply at 0.40 a ticket, and 10% of replies get a human check of three minutes, at 0.50 a minute. Does the AI cost change where the next hire should go?"
