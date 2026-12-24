# Financial products: pricing rules for money products

Use this file when the product moves money, holds balances, lends, or earns revenue from transactions. SKILL.md section 10 points here. Money-based perks (interest uplift, cashback, fee allowances) are costed in `tier-design` (Strategy plugin), file references/domain-financial-services.md. This file covers only what changes in the price decision.

Every number is a starting default (illustrative). Replace it with your own.

## 1. Price against the measurable money benefit

For a paid plan that gives a money benefit, compute the benefit per typical paying user and cap the price at a share of it.

| Line | Formula | Example (illustrative) |
|---|---|---|
| Average balance of a paying user | Your data | 60,000 |
| Rate uplift per year | Your plan | 0.5% |
| Annual benefit | 60,000 x 0.5% | 300 |
| Price cap (40% of the benefit) | 300 x 0.40 | 120 a year |
| Monthly cap | 120 / 12 | 10 |

Rule: if the benefit is the main reason to pay, keep the price at or below 40% of it (illustrative). This 40% cap replaces the 30% default ceiling in SKILL.md step 1 for money benefits. The reason: the benefit is a cash amount that the user can check against their own balance, so it is easier to verify than a general value claim, and the price and the benefit are in the same unit. If the cap is below your floor from SKILL.md step 1, add a second benefit or change the segment.

## 2. Revenue that is not subscription revenue

Interest margin, commission on investments, card network income and credit income are separate lines. Never add them to subscription revenue. A plan can lift them, so show them as a second line when you size the plan.

## 3. Free allowance as the upgrade trigger

When a free allowance (free transfers, withdrawals or currency conversions per month) is the upgrade trigger, count how many active free users reach it each month. Starting default: set the allowance so that 10% to 20% of active free users reach it (illustrative). Lower means the trigger rarely fires. Higher means the free tier feels stingy.

## 4. Do not gate the user's own money

A limit may add a fee or friction, but a user must still be able to use and move their own funds.

> Regulation check: ask your compliance owner and value-assessment owner whether fees or limits on access to a user's own funds need approval or disclosure. This skill does not state the rule.

## 5. Features differ by market

Which products you may offer varies by market and by licence. Price the bundle that is actually offered. Unknown availability means the feature is off in that bundle.

> Regulation check: ask your compliance owner which money features may be offered, and to whom, in each market. This skill does not state the rule.

## 6. Billing

- Use the local payment method that most of your users already use. Where cards are not the norm, a card-only plan loses buyers.
- Time retries after likely pay dates (see references/subscriptions.md).
- A plan that charges automatically after a trial needs an explicit, clearly priced consent step.

> Regulation check: ask your compliance owner and value-assessment owner what consent, disclosure and cancellation steps apply. This skill does not state the rule.

## 7. Very low prices

A very low price on a money product can signal weak safety or quality. Compare retention by price point before choosing the lowest.

## 8. Protect the customer

If the plan, fee or allowance touches credit, investments, insurance or other products where a wrong choice can hurt the customer, check that the price and the upgrade prompts do not push people toward something unsuitable for them or hide a cost. A cheaper entry price that raises later fees needs the later fee shown up front.

Do not set a late fee, penalty or rollover fee at the most customers will tolerate. Tie it to the cost it covers, cap it, show it up front, and give a customer in difficulty a way out.

> Regulation check: ask your compliance or risk owner what suitability and disclosure checks apply. This skill does not state the rule.
