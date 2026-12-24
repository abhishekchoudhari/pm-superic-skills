# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The shop counts, prices, margins and take-up ratio are illustrative. Replace them with your own figures before the plan is used.

Archetype: a parcel tracking app for small online shops, with 40,000 paying shops at home.

## 1. The prompt

> Our parcel tracking app has 40,000 paying shops. Where should next year's growth come from? Standard analysis, please. The PM will fund one option this planning cycle.

## 2. Depth offered and chosen

The agent offers the depth menu from section 4 and recommends **Standard analysis**, because the PM will choose where to fund growth this planning cycle. The agent does not recommend Full review. The change is a set of options, and the first moves are reversible. The PM chooses Standard analysis.

## 3. Questions

Standard analysis asks Q1 to Q3. Q4 and Q5 are not asked at this depth, so their defaults are used.

| # | Question | PM's answer |
|---|---|---|
| 1 | Which product and market are you growing from? (Required) | The parcel tracking app for small online shops in the home country. |
| 2 | What is current penetration, and what is the target? | 40,000 paying shops out of about 250,000 eligible shops (illustrative), so 16 percent. Target: 20 percent. |
| 3 | Which new categories or markets are already on the list? | Invoice reminders (asked for by support), warehouse storage (asked for by two partners), and a second country. |
| 4 | What is the growth target and time frame? | Not asked at this depth. Default used: 12 months. |
| 5 | What capabilities and budget can you commit? | Not asked at this depth. Default used: the current team, with no new budget. |

## 4. Method

### Step 1: Place each option in a quadrant

Penetration: 40,000 paying shops out of about 250,000 eligible shops is 16 percent. Lifting penetration to 20 percent gives 0.20 x 250,000 = 50,000 shops, which is 10,000 more than today.

Market development: a second country with about 180,000 eligible shops (illustrative). A 5 percent share in 12 months gives 0.05 x 180,000 = 9,000 shops.

Product development: two new categories for current shops, invoice reminders and warehouse storage. Both are new products for the current market, so both sit here, and the category check applies to each (step 2).

Diversification: no option on the list is both a new product and a new market. A new product sold in the second country would sit here, and the PM named none. The quadrant is recorded as empty, with that reason, as section 4 allows.

### Step 2: Run the category check

Invoice reminders: a survey of 1,200 current shops found 430 interested. That is 430 / 1,200 = 36 percent stated interest, which is above the 20 percent threshold (illustrative).

Warehouse storage: 108 of the 1,200 shops said yes. That is 108 / 1,200 = 9 percent, below the threshold.

| Category | Shared customer | Shared data or capability | Shared distribution | Passes | Call |
|---|---|---|---|---|---|
| Invoice reminders | Pass: 36 percent stated interest | Pass: order and delivery dates are already held by the shipping team | Pass: in-app messages, an existing channel with no added spend (illustrative) | 3 of 3 | Proceed |
| Warehouse storage | Fail: 9 percent stated interest | Fail: no shared data or capability | Pass: in-app messages, an existing channel with no added spend (illustrative) | 1 of 3 | Recommend not expanding as a product line |

### Step 3: Size the invoice reminders

Stated interest is necessary but not sufficient. The example uses one third of stated interest as take-up (illustrative). The reminders are an add-on that replaces no existing revenue, so all of the 201,600 is incremental (illustrative; check it).

| Step | Calculation | Result |
|---|---|---|
| Take-up | 36 percent / 3 | 12 percent |
| Shops taking it | 12 percent x 40,000 | 4,800 shops |
| Revenue a year | 4,800 x 60 a year (illustrative price) | 288,000 |
| Gross profit a year | 288,000 x 70 percent (illustrative margin) | 201,600 |
| Payback | 350,000 build cost (illustrative) / 201,600 incremental gross profit | 1.7 years (illustrative) |

### Step 4: Apply the sequence rule

1. One new category this year, which is the rule for one team (illustrative). The category is invoice reminders, because it passes all three tests and has no prerequisite the team lacks.
2. Penetration starts now, because it is the cheapest move. Market development starts once penetration reaches 20 percent, checked at the Month 6 review, or the PM records a reason to start sooner.
3. Recommend not funding warehouse storage as a product line. The owner decides. If the owner funds it anyway, the plan records the choice and the owner's name.

## 5. Filled output

```markdown
# Growth plan: parcel tracking app

**Starting point:** Parcel tracking app, small online shops at home, 40,000 paying shops of about 250,000 eligible (illustrative), 16 percent penetration.

**Depth:** Standard analysis. Recommended: Standard analysis. Chosen by: PM.

## Quadrants

| Quadrant | Option | Evidence or size | Risk level | Success metric | Review date |
|---|---|---|---|---|---|
| Market penetration | Lift penetration from 16 to 20 percent at home, lever: retention | 50,000 shops, 10,000 more than today | Low | 50,000 paying shops | Month 6 |
| Market development | Launch in a second country, 5 percent share in 12 months from launch | 9,000 shops out of about 180,000 eligible (illustrative) | Medium | 9,000 paying shops | Month 6 go or no-go; share check Month 18 |
| Product development | Invoice reminders for current shops (warehouse storage also considered, see category check) | 4,800 shops at 12 percent take-up | Medium | Take-up of 12 percent | Month 9 |
| Diversification | None named | No option is both a new product and a new market | Not rated | Not set | Not scheduled |

## Category check (product development and diversification)

| Category | Shared customer | Shared data or capability | Shared distribution | Passes | Call |
|---|---|---|---|---|---|
| Invoice reminders | Pass (36 percent) | Pass (order and delivery dates, shipping team) | Pass (in-app messages, no added spend) | 3 of 3 | Proceed |
| Warehouse storage | Fail (9 percent) | Fail | Pass (in-app messages, no added spend) | 1 of 3 | Recommend not expanding as a product line |

## Sequence and priority

1. Penetration push at home, now. Owner: commercial lead. Lowest risk.
2. Invoice reminders, year one, the only new category this year. Payback 1.7 years (illustrative). Owner: product lead.
3. Second-country market development, starting after the Month 6 review if penetration has reached 20 percent, or earlier if the PM records a reason. Owner: to be named.

> Regulation check: ask your compliance owner which licences or approvals each new category needs. This skill does not state the rule.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Growth horizon | 12 months | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns
- The 60 price, 70 percent margin, 350,000 build cost and one-third take-up ratio are illustrative. Replace each with your own figure.
- The survey sample was 1,200 current shops. Check it is representative and not only the most active shops.
- Q5 default said no new budget. The 350,000 build needs the PM's approval.
- The second-country market size (180,000 shops) and the launch date are unverified.
- The 20 percent stated-interest threshold is illustrative.
- Warehouse storage is a new product for current shops, so it sits in product development. The diversification row is empty until the PM names a new product for a new market.
- No owner is named for the second country.
- Decision recorded: PM chose Standard analysis. Funding of the invoice reminders is pending, with the PM as owner.
```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Quick plan:** "Our meal-planning app has 90,000 users in one country. Give me a quick plan with one option in each quadrant, so I know where to start."
2. **Category check on a new product:** "We want to add a small-business loan for our shop customers. Run the category check on it and tell me whether it passes."
3. **Standard analysis with a second market:** "We are thinking about a second country next year. Run a standard analysis of the four quadrants. The PM will fund one option this quarter."
