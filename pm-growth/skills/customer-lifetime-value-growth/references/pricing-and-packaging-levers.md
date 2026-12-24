# Pricing and packaging levers: the LTV side

This file covers the levers that change lifetime value through price, trial, feature access and bundles. It does not design the tiers or set the price. For that, use these skills in the Strategy plugin:

- `tier-design` (Strategy plugin): what each tier contains, and where the line between tiers sits.
- `pricing-strategy` (Strategy plugin): the price, its structure and the way it is changed.

Use this file to decide whether a lever raises net LTV, and how to test it.

## Lever 1: Free trial for the paid tier

**What it does:** lets a customer try the paid tier before paying. Useful when the paid tier's value is clear only after use.

**Test:** trial length (illustrative: 7 to 14 days) against a control with no trial, on new sign-ups only.

**Read:** trial-to-paid conversion, and 90-day retention of the customers who converted. Do not read trial starts. A trial that starts many customers and keeps few is a loss.

**Guardrail:** churn among trial converts in their first 90 days, against the control.

## Lever 2: Upgrade trigger at an event

**What it does:** shows the upgrade offer when the customer reaches a behaviour that shows the paid tier is useful (a first milestone, a usage limit, a second active project).

**Rule:** trigger on behaviour, not on a calendar date. A calendar prompt shows the offer to customers who have no need for it.

**Test:** the trigger event against the same offer shown on a fixed day, measured on conversion and 90-day churn.

## Lever 3: Feature lock for non-subscribers

**What it does:** moves one valued feature behind the paid tier.

**Rule:** lock only a feature the customer already values, and only after a test shows that the lock raises conversion without a rise in churn among free customers. A lock that drives free customers away lowers total LTV.

**Test:** the feature available to all, against the same feature locked, on a random split of free customers.

## Lever 4: Price change

**What it does:** raises the price of the paid tier.

**Decision rule:** a higher price is worth it only when net LTV rises. Compare each option with its own expected life, and use contribution per month (price less the cost to serve) when the cost to serve per customer is the same at both prices.

**Expected life = 1 / monthly churn.**

Worked example (illustrative, subscription app, churn figures assumed):

| Option | Price per month | Monthly churn | Expected life (months) | Revenue over life |
|---|---|---|---|---|
| Current | 9.00 | 4% | 1 / 0.04 = 25 | 9.00 x 25 = 225.00 |
| Proposed | 10.00 | 5% | 1 / 0.05 = 20 | 10.00 x 20 = 200.00 |

The higher price loses 25.00 of revenue per customer over the life, even though the price per month is higher. Revenue per month is not the decision.

**Test:** the new price on a new-customer cohort first, against the current price, for at least one full billing cycle. Watch churn at the first renewal.

> Regulation check: ask your compliance owner and value-assessment owner whether a price change needs notice to existing customers in each market where it applies, or any rules on how it is shown. This skill does not state the rule.

## Lever 5: Bundles

**What it does:** puts two products into one package at a combined price, to raise breadth.

**Rule:** bundle only when it lifts breadth or lowers churn, and net LTV still rises after the bundle discount. Check the discount against the expected life of the bundle customer.

**Test:** the bundle against the two products sold separately, on a split of customers who hold one product.

## Guardrails for this file

| Guardrail | Alert (illustrative) | Critical (illustrative) |
|---|---|---|
| Churn in the paid tier per month | Above 5% | Above 8% |
| Revenue per customer, month on month | Down 5% | Down 10% |
| Net LTV change at 90 days, test against control | Negative for two cycles | Negative for three cycles and churn up |

## Output fields for the pricing section

- Lever, what it changes, and the reason for the change
- The test: cohort, control, split
- Read-out metric and horizon (90 days for net LTV)
- Net LTV comparison with expected life shown
- Guardrails
- A link to the `tier-design` (Strategy plugin) or `pricing-strategy` (Strategy plugin) work that owns the detail
