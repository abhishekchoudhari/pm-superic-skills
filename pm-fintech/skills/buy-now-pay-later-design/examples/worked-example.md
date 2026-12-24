# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. Every fee, rate, limit and threshold is illustrative. Replace each with your own figure.

Archetype: a savings and payments app wants to launch its first pay later product at checkout with one home electronics retailer.

## 1. The prompt

> We want to launch pay later at checkout with one home electronics retailer. The average order is 9,000. We have 300,000 active users, and this is our first pay later product. The retailer offers a 4% fee. We expect 6% of orders to default at launch and want to get to 4%. Is this viable?

## 2. Depth offered and chosen

The agent checks the picking rule. A new merchant offer with a unit margin to build gives Standard plan. The agent offers the menu:

- Quick check, about 5 minutes: business model, merchant fee check, first-purchase limits and one page unit margin.
- Standard plan, about 15 to 20 minutes: merchant economics, underwriting rules, instalment plan, unit economics and conversion path.
- Full pack, 30 minutes or more: Standard plus the full delinquency timeline, dispute workflow, merchant onboarding plan and 12-month roadmap.

The PM chooses **Standard plan**, which matches the recommendation.

## 3. The questions

The prompt answers Q1 to Q3. Q4 and Q5 are not asked at this depth.

| # | Question | Answer |
|---|---|---|
| 1 | Which category, average order value and business model, in one sentence? | Home electronics, average order 9,000, model A (merchant-funded, zero interest to the customer). |
| 2 | How many active users, and how many have made three or more successful pay later repayments? | 300,000 active users. None has pay later history, because this is the first pay later product. |
| 3 | What merchant fee is on offer, and what default rate can the book carry at launch? | Fee 4%. Launch default 6% of orders, target 4%. |
| 4 | Can you see outstanding instalments with other providers, with consent? | (not asked at this depth; default used: no, so affordability uses declared income only) |
| 5 | Target date for the first live merchant? | (not asked at this depth; default used: none) |

## 4. Merchant economics

Category check: electronics, with order value 5,000 to 80,000 in the illustrative range, and fee 3.5 to 5% (illustrative). The 4% fee sits inside that range. Recommend model A.

Merchant break-even (Step 2): at an illustrative incremental share of 25% and an order margin of 20%, the merchant gains 5.0% of order value against a 4% fee. The 25% is not measured. Ask the retailer for a test against a control group before relying on it.

Concentration: the launch has one merchant, so that merchant is 100% of volume. The illustrative cap is 20%. This breaches the cap, and the breach is recorded under Gaps with the recommendation to add a second merchant before scale.

## 5. Underwriting and instalment plan

Customer tiers that apply to this launch. No customer has pay later history, so the repeat and trusted tiers are empty.

| Tier | Customers (share of 300,000) | Limit (illustrative) | Decision for a 9,000 order |
|---|---|---|---|
| First-time, no credit history | Not stated in the brief | 3,000 | Decline. 9,000 is above the limit. |
| First-time, good bureau file | Not stated in the brief | 10,000 | Approve below the limit, subject to the bureau file and the affordability test. |
| Repeat, 1 or 2 successful repayments | 0 at launch | 15,000 | Not open yet |
| Trusted, 3 or more successful repayments, no lates | 0 at launch | 50,000 | Not open yet |

Launch rule: approve only the first-time good-bureau tier for orders up to 10,000. The no-history tier is excluded for this order because 9,000 is above its 3,000 limit. The brief gives no count of good-bureau customers, so the size of the launch audience is unknown. That goes to Gaps.

Plan for an approved order of 9,000: three instalments, one third at purchase (3,000), then 3,000 at 30 days and 3,000 at 60 days. Orders below 10,000 use this structure (illustrative).

Affordability: Q4 is not asked, so the default applies. The check uses declared income only, because no outstanding instalments from other providers are visible. The gap is recorded.

Affordability test for the 9,000 order (Step 3 rule: outstanding instalments plus the new instalment, divided by verified monthly income, illustrative threshold 50%):
- Outstanding instalments: none visible, so 0.
- New instalment: 3,000.
- Verified monthly income: not given. The ratio is (0 + 3,000) ÷ verified income, which is **not computable, no income given**. For reference, the 50% threshold passes only at a verified monthly income of 6,000 or more.
- Result: the test cannot run. The gap goes to the compliance owner and the risk owner before the first approval.

## 6. Unit margin per transaction

Inputs (illustrative): merchant fee 4%, late fee 200 per defaulted order, loss on default 60%, fixed cost per transaction 235 (200 operating, 35 processing). Order value 9,000.

| Line | Launch, default 6% | Target, default 4% |
|---|---|---|
| Merchant fee revenue (4% of 9,000) | 360 | 360 |
| Late fee revenue (default rate times 200) | 12 | 8 |
| Total revenue | 372 | 368 |
| Default loss (default rate times 60% times 9,000) | 324 | 216 |
| Operating cost and processing | 235 | 235 |
| Total cost | 559 | 451 |
| **Unit margin** | **minus 187** | **minus 83** |

Check: 372 minus 559 is minus 187. 368 minus 451 is minus 83.

Break-even default rate at this fee and order value: the margin is zero when 360 plus 200 times the default rate minus 5,400 times the default rate minus 235 equals zero. That gives 125 divided by 5,200, which is 2.4% (illustrative). The launch and target defaults are both above it.

Reading: the merchant fee alone does not carry the book at these inputs. The case rests on a lower default rate, a fee review, or the conversion path (levers 1, 4 and 3 in the skill).

Lever 4 (merchant fee needed, order value 9,000, late fee 200, loss 60%, fixed cost 235): fee needed = (235 + default rate × 5,200) ÷ 9,000. At the launch default of 6%, the fee needed is 6.1%. At the target default of 4%, it is 4.9%. The offered fee is 4%, so the fee review is needed as well.

## 7. Conversion path (lever 3)

Each order at the target default rate carries a unit margin of minus 83. Illustrative payback, with every input an assumption: 10% of pay later customers take a credit line of 100,000 and draw 25% of it (25,000). The line earns a 12% net interest margin on the drawn balance (3,000 a year) and loses 4% of it to default (1,000 a year), so a converting customer nets 2,000 a year. Across all pay later customers that is 200 a year, or about 16.7 a month. The 83 is recovered in about 5 months for a customer with one order, and the launch margin of minus 187 in about 11 months.

That holds only if the conversion, the draw and the loss come out as assumed. The brief has no conversion data, so the payback is a range to test, not a promise, and the milestone table is set but not yet measured. Credit line offers go only to customers who pass affordability.

| Cohort milestone | Share (illustrative) | Action | Current data |
|---|---|---|---|
| 3 successful repayments | Set from the pilot | Show a credit line pre-approval in the app, for customers who pass affordability | None at launch |
| 6 months of use, no lates | 70 to 75% | Raise the pay later limit | Not measured |
| 12 months, 8 or more transactions | 40 to 50% | Offer a priority credit line | Not measured |

## 8. Filled design

```markdown
# Pay later design: pay later at checkout, home electronics

**Business model:** A (merchant-funded, zero interest to the customer). The fee and order value support it, subject to the unit margin below.

**Merchant and category:** One home electronics retailer. Average order 9,000. Fee 4% (illustrative), agreed in principle. Share of volume: 100%. Concentration limit: 20% (illustrative). Breached.

**Customer tiers and limits:** First-time, good bureau file: limit 10,000 (illustrative), approve below the limit. First-time, no history: limit 3,000 (illustrative), excluded from 9,000 orders at launch. Repeat and trusted tiers open once customers earn them.

**Instalment plans:** Three instalments for orders below 10,000 (illustrative): 3,000 at purchase, then 3,000 at 30 and 60 days.

## Unit economics per transaction

| Line | Launch | Target |
|---|---|---|
| Merchant fee revenue | 360 | 360 |
| Late fee revenue | 12 | 8 |
| Total revenue | 372 | 368 |
| Default loss | 324 | 216 |
| Operating cost and processing | 235 | 235 |
| Total cost | 559 | 451 |
| Unit margin | minus 187 | minus 83 |

Break-even default rate: 2.4% (illustrative). Lever chosen: 3, conversion to a credit line, plus a merchant fee review. Owner: the PM.

## Conversion path

| Cohort milestone | Share (illustrative) | Action |
|---|---|---|
| 3 successful repayments | Set from the pilot | Show a credit line pre-approval, after an affordability check |
| 6 months, no lates | 70 to 75% | Raise the pay later limit |
| 12 months, 8 or more transactions | 40 to 50% | Offer a priority credit line |

## Owners and decisions

| Date | Decision | Owner |
|---|---|---|
| At sign-off | Launch limited to the first-time good-bureau tier | The PM |
| At sign-off | Affordability on declared income only, until other-provider data is available | The PM, with the risk owner |

Risk owner: not named, deputy not named. Collections owner: not named. Merchant owner: not named.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Merchant fee | 4% | Yours |
| Launch default rate | 6% of orders | Yours |
| Fixed cost per transaction | 235 | Placeholder ⚠ |
| Affordability decline | 50% | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- Merchant concentration is 100%, above the 20% illustrative cap. Recommend adding a second merchant before scale.
- Launch default of 6% and target of 4% are assumptions from the brief, not measured on this base. Replace them with a pilot figure.
- Break-even default rate is 2.4%. Neither the launch nor the target default reaches it. The fee review or the conversion path has to close the gap.
- The conversion path is not measured. No customer has pay later history, so the conversion, draw and loss rates are assumptions.
- The number of good-bureau customers is unknown, so the launch audience is unknown.
- The merchant's incremental share of 25% is an assumption. Test it against a control group.
- The fixed cost of 235 per transaction is illustrative. Replace it with the team's own cost per transaction.
- Affordability uses declared income only. Default used. The compliance owner decides what check is required.
- Regulation check not done: deferred interest and fees, affordability threshold, late fee limit, hardship handling, contact rules and dispute response time. Ask the compliance owner.
- Privacy check not done. Confirm with the privacy owner before any outstanding balances from other providers are used.
- Q5 not asked; the first live merchant date is not set.
```

## 9. Try it yourself

Paste any of these prompts to run the skill.

1. **Quick check, grocery:** "We want pay later for a grocery chain. Average order is 500. Merchant fee is 0.75%. We expect 10% defaults. Can we launch?"
2. **Affordability and tiers:** "We want to offer a 25,000 first purchase to customers with a good bureau file but no pay later history. Our affordability check uses declared income only. Is this the right limit?"
3. **Unit margin after launch:** "Our pay later book has 12% of orders defaulting, a 5% merchant fee on 15,000 orders and 60% loss on default. Operating and processing cost is 235 per order. Is the unit margin positive?"
