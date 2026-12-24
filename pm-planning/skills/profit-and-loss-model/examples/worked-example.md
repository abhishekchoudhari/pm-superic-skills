# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The subscriber base, prices, rates and fixed costs are planning assumptions, not measured results. Replace them with the team's own figures.

Archetype: a subscription meal-planning app with a recipe marketplace. The product line is its premium tier.

## 1. The prompt

> We are preparing next year's plan for the premium tier of our meal-planning app. Show me whether the line makes money in a low, base and high case.

## 2. Depth offered and chosen

The agent offers the depth menu, with Quick as the default:

- Quick model, about 5 minutes: one scenario, contribution margin, operating profit, break-even.
- Standard model, about 15 to 20 minutes: low, base and high scenarios, sensitivity ranking, break-even.
- Full model, 30 minutes or more: Standard plus a multi-year projection and unit economics.

The agent recommends Standard, because the plan needs three scenarios. The product leader chooses **Standard model**.

## 3. The five questions

| # | Question | Product leader's answer |
|---|---|---|
| 1 | Which product line, and what period? | The premium tier, one year. |
| 2 | What are the revenue sources, and the volume and price of each? | Subscriptions at 6 per month. Marketplace commission of 12% on 3,000,000 of annual partner sales. |
| 3 | Which costs rise with each unit sold? | Hosting about 0.50 per subscriber per month. App store platform fee of 15% of subscription revenue. Checkout processing of 3% of marketplace sales. |
| 4 | What is the fixed cost base? | 4 product and engineering staff at 150,000 loaded each. 2 support staff at 70,000 loaded each. 400,000 acquisition marketing. 60,000 tools and legal review. No company overhead allocated. |
| 5 | What range should the low and high cases cover? | Subscribers 25% below and above base. Marketplace sales 20% below and above base. (Both illustrative.) |

## 4. The method, step by step

**Step 1: Define the line.** Unit: one subscriber per month for subscriptions. Marketplace revenue is measured as commission, so the 3,000,000 of sales appears only as a memo row. Period: one year. Currency: your currency, shown as bare amounts. Basis: before allocated overhead and before tax, because no overhead was allocated.

**Step 2: Revenue by line (base).**

| Line | Calculation | Revenue |
|---|---|---|
| Subscriptions | Average 40,000 x 6 x 12 | 2,880,000 |
| Marketplace commission | 3,000,000 x 12% | 360,000 |
| **Total revenue** | | **3,240,000** |

Memo: marketplace sales through the app, 3,000,000 (not revenue).

Average subscribers: 30,000 opening, plus 35,000 adds, less 15,000 churn, gives 50,000 closing. The average of opening and closing is 40,000, which is the figure used for subscription revenue and hosting.

**Step 3: Classify costs (base).**

| Cost | Test result | Class | Calculation | Amount |
|---|---|---|---|---|
| Hosting | Changes per subscriber | Variable | 0.50 x 40,000 x 12 | 240,000 |
| App store platform fee | Changes with subscription revenue | Variable | 15% x 2,880,000 | 432,000 |
| Checkout processing | Changes with marketplace sales | Variable | 3% x 3,000,000 | 90,000 |
| **Total variable costs** | | | | **762,000** |
| Product and engineering | Team, fixed | Fixed | 4 x 150,000 | 600,000 |
| Support | Team, fixed | Fixed | 2 x 70,000 | 140,000 |
| Acquisition marketing | Budget, fixed | Fixed | Programme budget | 400,000 |
| Tools and legal review | Budget, fixed | Fixed | Programme budget | 60,000 |
| **Total fixed costs** | | | | **1,200,000** |

**Step 4: Contribution margin (base).** 3,240,000 minus 762,000 is 2,478,000. Contribution margin is 2,478,000 divided by 3,240,000, which is 76.5%.

**Step 5: Fixed costs.** Done in step 3. No allocated overhead row is needed, because none was given.

**Step 6: Operating profit (base).** 2,478,000 minus 1,200,000 is 1,278,000. Operating margin is 1,278,000 divided by 3,240,000, which is 39.4%.

**Step 7: Scenarios.** Fixed costs stay at 1,200,000 in all three cases.

| Measure | Low | Base | High |
|---|---|---|---|
| Opening subscribers | 30,000 | 30,000 | 30,000 |
| Adds | 15,000 | 35,000 | 55,000 |
| Churned | 15,000 | 15,000 | 15,000 |
| Closing subscribers | 30,000 | 50,000 | 70,000 |
| Average subscribers | 30,000 | 40,000 | 50,000 |
| Marketplace sales | 2,400,000 | 3,000,000 | 3,600,000 |
| Subscription revenue | 2,160,000 | 2,880,000 | 3,600,000 |
| Marketplace commission | 288,000 | 360,000 | 432,000 |
| **Revenue** | **2,448,000** | **3,240,000** | **4,032,000** |
| Hosting | 180,000 | 240,000 | 300,000 |
| App store platform fee | 324,000 | 432,000 | 540,000 |
| Checkout processing | 72,000 | 90,000 | 108,000 |
| **Variable costs** | **576,000** | **762,000** | **948,000** |
| **Contribution** | **1,872,000** | **2,478,000** | **3,084,000** |
| Contribution margin % | 76.5% | 76.5% | 76.5% |
| Fixed costs | 1,200,000 | 1,200,000 | 1,200,000 |
| **Operating profit** | **672,000** | **1,278,000** | **1,884,000** |
| Operating margin % | 27.5% | 39.4% | 46.7% |

Check: average subscribers are (opening + closing) / 2. Low: (30,000 + 30,000) / 2 = 30,000. Base: (30,000 + 50,000) / 2 = 40,000. High: (30,000 + 70,000) / 2 = 50,000.

Acquisition budget by scenario: 400,000 in all three, because the plan sets one budget. The scenarios differ in what that spend buys. Cost per add is 400,000 / 15,000 = 26.67 in the low case, 400,000 / 35,000 = 11.43 in the base case and 400,000 / 55,000 = 7.27 in the high case (illustrative). So the range is a bet on conversion at a fixed budget, not on extra spend. If the high case needs more spend to reach 55,000 adds, the acquisition marketing row and operating profit change, and that is a gap.

Check: low contribution margin is 1,872,000 divided by 2,448,000, which is 76.5%. High is 3,084,000 divided by 4,032,000, which is 76.5%. The margin barely moves because each line's variable rates are the same in every scenario. Only the mix of the two lines shifts slightly.

**Step 8: Sensitivity (base operating profit 1,278,000). Each driver moves by 10% (illustrative), one at a time.**

| Driver | Change | Operating profit | Change against base | Rank |
|---|---|---|---|---|
| Subscribers (volume) | 40,000 to 36,000 (down 10%) | 1,057,200 | -220,800 | 1 |
| Subscription price | 6 to 6.60, with 38,000 subscribers (5% fewer) as the stated demand response | 1,400,160 | +122,160 | 2 |
| Fixed costs | Up 10% (+120,000) | 1,158,000 | -120,000 | 3 |
| Marketplace commission | 12% to 10.8% | 1,242,000 | -36,000 | 4 |
| Hosting (variable unit cost) | 0.50 to 0.55 per subscriber per month | 1,254,000 | -24,000 | 5 |

Workings:
- Subscribers: each subscriber contributes 55.20 a year (72.00 price, less 10.80 platform fee, less 6.00 hosting). Losing 4,000 subscribers costs 4,000 x 55.20, which is 220,800.
- Price: at 6.60 with 38,000 subscribers, subscription revenue is 38,000 x 6.60 x 12, which is 3,009,600. Total revenue is 3,369,600. The 15% platform fee rises to 451,440. Hosting falls to 228,000 with fewer subscribers. Variable costs total 769,440, so contribution is 2,600,160 and operating profit is 1,400,160. Check: 1,400,160 minus 1,278,000 is 122,160.
- Fixed costs: 10% of 1,200,000 is 120,000.
- Marketplace commission: 1.2 points of 3,000,000 is 36,000. No platform fee applies to commission.
- Hosting: 0.05 more per subscriber per month, across 40,000 subscribers for 12 months, is 24,000.

Top three to report: subscribers, subscription price, fixed costs. Hosting and commission each move operating profit by less than 5% of base (63,900, illustrative), so they are not priorities.

**Step 9: Break-even (base mix).**

- Contribution per subscriber per year: 55.20.
- Marketplace contribution at base: 360,000 minus 90,000, which is 270,000.
- Break-even subscribers, with marketplace at base: (1,200,000 minus 270,000) divided by 55.20, which is about 16,850.
- Break-even is 42% of base subscribers, so base volume sits 137% above break-even.
- Break-even revenue at the base mix: 1,200,000 divided by 76.5%, which is about 1.57 million.

**Step 10: Line ranking.** Skipped. The plan has one line.

**Step 11: Multi-year projection.** Not run. Standard depth was chosen.

## 5. The filled model

```markdown
# P&L model: premium tier, one year

**Unit:** one subscriber per month for subscriptions. **Currency:** your currency. **Depth:** Standard.
**Basis:** operating profit is before allocated overhead and before tax. No overhead is allocated.

## Revenue
| Line | Driver | Price or rate | Base |
|---|---|---|---|
| Subscriptions | 40,000 average subscribers | 6 per month | 2,880,000 |
| Marketplace commission | 3,000,000 sales | 12% | 360,000 |
| **Total revenue** | | | **3,240,000** |
Memo: marketplace sales 3,000,000, not revenue.

## Costs
| Cost | Class | Basis | Base |
|---|---|---|---|
| Hosting | Variable | 0.50 per subscriber per month | 240,000 |
| App store platform fee | Variable | 15% of subscription revenue | 432,000 |
| Checkout processing | Variable | 3% of marketplace sales | 90,000 |
| Product and engineering | Fixed | 4 staff at 150,000 loaded | 600,000 |
| Support | Fixed | 2 staff at 70,000 loaded | 140,000 |
| Acquisition marketing | Fixed | Programme budget | 400,000 |
| Tools and legal review | Fixed | Programme budget | 60,000 |

## Scenarios
| Measure | Low | Base | High |
|---|---|---|---|
| Revenue | 2,448,000 | 3,240,000 | 4,032,000 |
| Variable costs | 576,000 | 762,000 | 948,000 |
| Contribution | 1,872,000 | 2,478,000 | 3,084,000 |
| Contribution margin % | 76.5% | 76.5% | 76.5% |
| Fixed costs | 1,200,000 | 1,200,000 | 1,200,000 |
| Operating profit | 672,000 | 1,278,000 | 1,884,000 |
| Operating margin % | 27.5% | 39.4% | 46.7% |

## Sensitivity (base case)
| Driver | Change | Change in operating profit | Rank |
|---|---|---|---|
| Subscribers | Down 10% | -220,800 | 1 |
| Subscription price | 6 to 6.60, with 5% fewer subscribers | +122,160 | 2 |
| Fixed costs | Up 10% | -120,000 | 3 |
| Marketplace commission | 12% to 10.8% | -36,000 | 4 |
| Hosting per subscriber | 0.50 to 0.55 | -24,000 | 5 |

## Break-even
- Break-even volume: about 16,850 subscribers, with marketplace at base.
- Base volume sits 137% above break-even (break-even is 42% of base subscribers).
- Break-even revenue: about 1.57 million, at the base mix.

## Decision and owner
Not applicable. The product leader accepted the recommended depth.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Low and high case range | Subscribers 25% below and above base; marketplace sales 20% | Yours |
| Driver flex | 10% on each driver | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns
- Subscriber count, price and marketplace sales are planning assumptions. Replace them with the team's own forecast.
- The app store platform fee is shown as a variable cost, so subscription revenue is gross of it. If the store is the seller of record and passes on only the net, revenue is net of the fee. Confirm with finance.
- Hosting, platform fee and checkout rates are illustrative. Check them against the actual contracts.
- Headcount, loaded cost and programme budgets are illustrative. Replace them with the finance plan.
- No company overhead is allocated. Add an allocated row if the plan needs one.
- The scenario ranges (25% for subscribers, 20% for sales) are illustrative defaults.
- All three cases hold acquisition spend at 400,000, so the implied cost per add runs from 26.67 to 7.27 (illustrative). Check it against the team's own acquisition data.
- Opening count (30,000), adds and churn (15,000) are planning assumptions. Replace them with the team's subscriber forecast. Cost per add is not modelled.
- Sensitivity steps are 10% for every driver (illustrative), not taken from data. The 5% subscriber response to the price step is also illustrative.
```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Small change:** "We are adding an annual plan for the premium tier at 10% below twelve monthly payments. What does it do to operating profit at base volume? Assume the same subscriber count."
2. **Business software:** "Our team plan has 500 seats at 40 per seat per month. Each seat carries a 3 monthly data licence. We have 3 account managers at 110,000 loaded each. Build a Quick model for one year."
3. **Marketplace with a new fee:** "We are launching a paid listing for sellers at 20 per listing. Our marketplace has 1,000 listings to start. Show break-even against a fixed cost of 15,000 per month, and say what the listing count would need to be."
