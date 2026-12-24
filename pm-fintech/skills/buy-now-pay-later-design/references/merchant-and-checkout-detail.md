# BNPL merchant economics and checkout detail

Illustrative tables for pay later design: merchant fee and conversion by category, the merchant break-even check, purchase signal adjustments and the delinquency timeline. Every figure is illustrative. Replace each with your own. Step numbers in this file refer to the steps of the parent skill.

## Merchant fee and conversion ranges by category

Illustrative fee and conversion ranges by category. Replace them with the merchant's own data.

| Category | Order value (illustrative) | Merchant fee (illustrative) | Conversion uplift (illustrative) | Merchant benefit |
|---|---|---|---|---|
| Fashion and apparel | 1,000 to 15,000 | 2.5 to 4% | 25 to 35% | Positive where the uplift in sales covers the fee (measure your own) |
| Electronics | 5,000 to 80,000 | 3.5 to 5% | 20 to 30% | Positive where the uplift in sales covers the fee (measure your own) |
| Furniture and home | 10,000 to 200,000 | 4 to 6% | 30 to 40% | Positive where the uplift in sales covers the fee (measure your own) |
| Grocery | 200 to 800 | 0.5 to 1% | 5 to 10% | Often around break-even, so check before offering |
| Travel | 3,000 to 50,000 | 1.5 to 3% | 15 to 20% | Positive where the uplift covers the fee, but settlement is complex and fraud is higher |

## Merchant break-even worked check

| Category (illustrative) | Conversion uplift | Order margin | Uplift times margin | Fee | Worth paying? |
|---|---|---|---|---|---|
| Electronics | 25% | 20% | 5.0% | 4.0% | Yes, by 1.0 point |
| Grocery | 7.5% | 8% | 0.6% | 0.75% | No, by 0.15 points |

## Purchase signal adjustments

Purchase signal adjustments:

| Purchase signal | Action (illustrative) |
|---|---|
| First order with this merchant | Tighten the approval threshold by 10% |
| Essential category, such as daily goods | Relax the approval threshold by 5% |
| Purchase exactly at the limit | Flag and step up verification |
| Merchant with a high historic default rate | Tighten the approval threshold by 20% |

## Delinquency timeline

Delinquency timeline (day numbers relative to the due date; amounts and days are illustrative):

| Day | Treatment | Channel | Outcome target |
|---|---|---|---|
| Minus 5 | Balance check | Push and SMS | Customer has the funds |
| Day 0 | Automatic debit under the recurring debit mandate | Payment rail | First-attempt success above 95% (illustrative) |
| Day 1, if failed | Soft nudge, retry in 24 hours | Message app | Recovery without a call |
| Day 3 | Urgent reminder with a pay link | SMS and push | Self-serve recovery |
| Day 8 | Late fee, within the limit your compliance owner sets (illustrative: 200) | Push and email | Recovery, with the relationship kept |
| Day 8 to 30 | Agent call | Phone | Find the reason and offer a plan |
| Day 31 and later | Escalated collections | All channels | Settlement or restructure |

## Customer tiers and first-purchase limits

Customer tiers and first-purchase limits (illustrative):

| Customer tier | Limit (illustrative) | Decision |
|---|---|---|
| First-time, no credit history | 3,000 | Approve below the limit. Decline above it. |
| First-time, good bureau file | 10,000 | Approve below the limit. Decline above it. |
| Repeat, 1 or 2 successful repayments | 15,000 | Approve |
| Trusted, 3 or more successful repayments and no lates | 50,000 | Approve. Consider a limit increase. |
| Any prior default, internal or bureau | None | Auto-decline |
| Outstanding pay later balance above twice the new purchase | None | Decline until the balance falls |

## Instalment plans

Offer the plan choice at checkout. Illustrative plans:

| Plan | Customer pays | Best for | Default rate (stress input, illustrative) |
|---|---|---|---|
| 3 instalments | One third at purchase, one at 30 days, one at 60 days | Orders below 10,000 | 6 to 8% |
| 4 instalments | One quarter at purchase, three more monthly | Orders of 10,000 to 50,000 | 4 to 6% |
| 6 months, with a fee | Equal monthly instalments, plus a convenience fee | Orders above 50,000 | 3 to 5% |

## Business models

| Model | How it earns | Recommend when | Check first |
|---|---|---|---|
| A. Merchant-funded, zero interest to the customer | Merchant fee, minus expected loss and operating cost | The merchant's conversion uplift and order value support a fee of several per cent (illustrative: 3.5 to 5%) | Merchant concentration and default rate (step 5) |
| B. Deferred interest | Late fees and retroactive interest | Almost never as a first model. Customers stretch payments by weeks, not months | Regulation check: whether retroactive interest is allowed in each market |
| C. Customer-subsidised, with a small merchant share | A flat customer fee per instalment plan, plus a lower merchant fee | The merchant cannot pay a fee at the model A level | Whether the flat fee is clear to the customer and within the limits your compliance owner sets |

## Launch sequence and integration (Step 2)

Launch sequence (recommend, the PM decides):
1. Start with high order value categories where the fee can exceed the expected loss.
2. Add a second category once the first has enough repayment data to show.
3. Add a category with complex settlement or higher fraud only after the first two are stable.
4. Leave low order value categories until the active base is large enough to negotiate a low fee that still pays.

Integration: estimate the merchant's engineering effort in weeks, and offer the integration in the forms the merchant can use, such as a web widget, a mobile SDK and an API for custom checkout.
