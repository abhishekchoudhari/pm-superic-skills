# Worked example (illustrative)

The company, the people, the product and every number in this example are invented.

## Example 1: existing-product (the common mode)

Archetype: a grocery delivery app with 400,000 monthly users adds substitute suggestions for out-of-stock items.

### 1. The prompt

> Our grocery app (400,000 monthly users, mostly families with weekly orders) loses sales when an item is out of stock. I want to suggest a substitute at checkout, and the shopper confirms it. Can you stress-test this?

### 2. Mode chosen

The app is live and the feature adds to it, so the agent uses **existing-product**. It says so in one line. The PM accepts.

### 3. Questions

| # | Question | PM's answer |
|---|---|---|
| 1 | What is the feature idea, in one sentence? | When an item is out of stock, show one suggested substitute at checkout. The shopper confirms or declines. |
| 2 | What product, and what market segment? | (not asked at this stakes level; default used: the product as described in the prompt) Grocery delivery app, 400,000 monthly users, mostly families with weekly orders. |
| 3 | What objective does this serve? | Keep 1 in 2 out-of-stock lines from being removed from orders. (Not yet measured. See gaps.) |
| 4 | Are there files to read? | (not asked at this stakes level; default used: none) No files. Skipped. |
| 5 | Which of marketing, sales, finance and legal can support this? | Finance has a model of the price gap. Marketing, sales and legal have not confirmed support. |

### 4. Method, step by step

**Step 1: Read the inputs.** No files. Nothing to reuse.

**Step 2: Three perspectives.**

- Product manager: a substitute keeps the basket value, but a wrong swap can cost trust.
- Designer: the prompt must be clear in one glance, on a small screen, at checkout.
- Engineer: the substitute must come from live stock data, inside the checkout time limit.

**Step 3: Assumptions by risk area.** Nine assumptions across four areas.

| # | Risk area | Assumption | What could go wrong | Confidence and evidence | Critical | Suggested test |
|---|---|---|---|---|---|---|
| V1 | Value | Shoppers accept a substitute when an item is out of stock | Shoppers decline most swaps and leave the basket | Low: stated intent only. 412 of 600 surveyed shoppers (69%) said they accept a swap | Critical | Offer swaps to 2% of out-of-stock orders (illustrative). Count accepted swaps. 1 to 4 weeks, small spend. |
| V2 | Value | A swap saves shoppers time versus a manual search | Shoppers still browse, and the extra step adds time | Low: no timing data yet | No | Time checkout with and without a swap, with 8 shoppers in a session (illustrative). Under 1 week, no spend |
| V3 | Value | Shoppers use the feature again in a later order | It is a one-off novelty | Low: no repeat data | No | Track swap acceptance over 4 weeks of orders for one group of shoppers. 1 to 4 weeks, no spend |
| U1 | Usability | Shoppers understand the swap prompt without help | The prompt is misread, and the wrong item is added | Medium: one design review | Critical | Run a 5-person task test on the prompt (illustrative). Count wrong-item adds. Under 1 week, no spend. |
| U2 | Usability | Shoppers find accept and decline on a small screen | Controls are missed, and support contacts rise | Low: never tested on a small screen | No | Test on the smallest screen the app supports. Under 1 week, no spend |
| Vi1 | Viability | The price gap between item and substitute stays small | Substitutes cost more, and margin falls | Medium: finance model shows a gap under 2% for the top 100 items | No | Recheck the gap against the live price list for those 100 items. Under 1 week, no spend |
| Vi2 | Viability | Support can handle swap disputes with the current team | Disputes pile up and the support queue grows | Low: no dispute volume yet | No | Count disputes per 100 swaps at the 2% step. 1 to 4 weeks, no spend |
| F1 | Feasibility | Stock data is fresh enough to offer a swap at checkout | A swap offers an item that is already gone | Medium: the engineering lead reports a feed delay of about 10 minutes | No | Measure the stock-feed lag at peak hours for one week. 1 to 4 weeks, no spend |
| F2 | Feasibility | Substitute ranking returns inside the checkout time limit | Checkout slows for everyone | Low: no load test yet | Critical | Load test the ranking at twice peak order volume. 1 to 4 weeks, small spend |

**Step 4: Confidence.** Each row names its evidence and sits on the evidence ladder in SKILL.md step 4. Six rows are Low: V1 is stated intent, and V2, V3, U2, Vi2 and F2 have no data. Two of the six are Critical under the Step 3 rule (Low, and the idea fails if the assumption is false): V1, because the feature fails if shoppers decline swaps, and F2, because checkout slows for everyone if ranking is late. The other four Low rows would hurt the feature but not end it. U1 is also Critical although its confidence is Medium, because a misread prompt can put the wrong item on a shopper's bill (money), and customer harm makes a row Critical at any confidence. Critical rows: V1, F2 and U1.

**Viability answer.** Finance: modelled, the price gap is under 2% for the top 100 items (Vi1, Medium). Support: not confirmed, no dispute volume yet (Vi2, Low). Marketing, sales and legal: not confirmed (Q5). Given by the PM and the finance model.

**Step 5: Tally.**

| Risk area | Assumptions | High | Medium | Low |
|---|---|---|---|---|
| Value | 3 | 0 | 0 | 3 |
| Usability | 2 | 0 | 1 | 1 |
| Viability | 2 | 0 | 1 | 1 |
| Feasibility | 2 | 0 | 1 | 1 |
| Total | 9 | 0 | 3 | 6 |

Each area adds up to its assumption count. The columns add to 0, 3 and 6, which total 9.

**Step 6: Tone.** The idea has no High-rated assumption yet. The margin check (Vi1) is Medium until the live price check runs, and acceptance rests on stated intent, so it is Low until the 2% test runs. The six Low rows are the open risks, and V1 and F2 are the first two to test.

### 5. Filled output (abridged)

```markdown
# Assumptions: substitute suggestions at checkout

**Mode:** existing-product, because the app is live and the feature adds to it.
**Product and segment:** grocery delivery app, 400,000 monthly users, mostly families with weekly orders.
**Objective:** keep out-of-stock lines from being removed from orders. Gap: not yet measured.
**Files read:** none.

## Three perspectives
- Product manager: a substitute keeps basket value, but a wrong swap costs trust.
- Designer: the prompt must read at a glance on a small screen.
- Engineer: the substitute must use live stock data within the checkout limit.

## Assumptions
[the nine rows in Step 3]

## Viability answer
[the Viability answer above]

## Coverage
[the tally in Step 5]

## Gaps and unknowns
- Objective not measured. No baseline for lines removed from orders.
- V1 is stated intent. V2, V3, U2 and Vi2 have no data. All six Low rows are listed in Step 3.
- F2 has no load test. V1, F2 and U1 are Critical (U1 for customer harm).
- The survey (V1) asked about intent, not a real order. Confirm with the 2% test.
```

## Example 2: new-product (short)

Archetype: a pet-food subscription box for first-time dog owners in a single city, invented.

**Prompt:** "We are planning a subscription box for first-time dog owners. Stress-test the concept."

**Mode chosen:** new-product, because there are no current users. The concept is new. The PM accepts.

The table below shows one row per risk area, so the coverage is eight rows and eight areas. Confidence is High, Medium or Low, with its evidence.

| Risk area | Assumption | Confidence and evidence | Critical | Suggested test |
|---|---|---|---|---|
| Value | Owners keep a box for three months | Low: no retention data | Critical | Pre-sell 50 boxes (illustrative) for three months, count renewals. Over 4 weeks, small spend |
| Usability | Owners can set up a box in one visit | Medium: two interviews | No | Five-person sign-up test (illustrative). Under 1 week, no spend |
| Viability | The box margin covers delivery | Medium: supplier quote covers delivery cost | No | Recheck the quote at the first order volume. Under 1 week, no spend |
| Feasibility | One supplier can deliver weekly | Medium: supplier said yes, no contract | No | Ask for a 4-week delivery trial. 1 to 4 weeks, small spend |
| Ethics | Food claims are accurate and safe for dogs | Low | Critical | Ask the compliance owner for a review of the claims. 1 to 4 weeks, no spend |
| Go-to-Market | Owners find the box through local vets | Low: no channel talks | No | Talk to three vets (illustrative) about referrals. Under 1 week, no spend |
| Strategy & Objectives | No larger pet brand copies the box in a year | Medium: one competitor scan | No | Track two competitors monthly for a quarter. Over 4 weeks, no spend |
| Team | The team can run fulfilment and support with two people | Low: no staffing plan | Critical | Write a two-person weekly plan and test it against 50 orders (illustrative). 1 to 4 weeks, no spend |
Viability answer: the supplier quote covers delivery cost (Medium), so the margin looks workable at the first order volume if the quote holds. The PM named the supplier quote only (Q5), so marketing, sales, legal and the cost of support or scale are not confirmed. Open item: the Viability row.

Tally: 8 assumptions, 0 High, 4 Medium, 4 Low.

The tally is 8 areas with one assumption each. Medium rows are Usability, Viability, Feasibility and Strategy and Objectives, so 4 Medium and 4 Low (Value, Ethics, Go-to-Market, Team) make 8. Critical rows: Value (Low, and the box fails if owners do not stay), Ethics (food safety can harm dogs and their owners, so it is Critical at any confidence) and Team (Low, and the plan fails without fulfilment).

Gaps: no retention data, no contract with the supplier, no staffing plan. The regulation check applies to the food claims in Ethics. Ask the compliance owner which rules apply to the claims in each market it would enter. This skill does not state the rule.

## Try it yourself

1. Existing-product: "We want to show a delivery-time estimate on the order screen for all users. Stress-test it."
2. Existing-product: "Our bank app is adding a spending summary to the home screen. What could go wrong?"
3. New-product: "We are starting a savings app for freelancers. Stress-test the concept."
