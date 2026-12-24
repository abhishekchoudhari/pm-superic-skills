# Cross-sell: the next best product

**Measuring lift (from SKILL.md Step 4):** measure the cross-sell lift from your own cohorts, not from a published figure. Compare revenue per user for customers who hold both products with those who hold one. Check selection before you trust it: heavy users may hold more products for reasons unrelated to the product you are selling. Ask what would have happened anyway, and test the lift against a holdout before you pay for it.

Use this file when the weak dimension is breadth or revenue per user, and the fix is to get a customer to a second product. The question is which product, for which customer, at which moment, with which message.

## Step 1: Map products to signals and moments

Every product solves one problem for one customer at one moment. Build a matrix with one row per product.

| Product | Signal in the data | Moment | Priority | Historical conversion (measure it) |
|---|---|---|---|---|
| Product A | The customer hits the limit of the free plan | Right after the limit is reached | High | From your own history |
| Product B | The customer makes a repeated spend in a new category | When the customer opens the spend summary | Medium | From your own history |
| Product C | The customer has used the product for six months with no second product | At a quiet moment, weekly at most | Low | From your own history |

**Decision rule:** rank each row by conversion per contact (completed sales divided by contacts sent), measured from your own history. Signal size does not set the rank. It sets how many contacts you can send (step 4).

Worked archetypes:

| Archetype | Signal | Moment | Message type |
|---|---|---|---|
| Subscription app | Customer has used the free tier's daily limit three times in a week | At the limit | Trial of the paid tier |
| Marketplace | Seller's order count rose 40% in a month (illustrative) | When the seller opens the order list | Fulfilment service |
| Business software | Team grew past 10 seats (illustrative) | On the admin page | Add-on module for admins |

## Step 2: Build the candidate list

Query the data source for customers with the signal in the last 30 days. Record the customer, the signal, the date of the signal, and the product they do not yet hold.

**Decision rule:** exclude any customer who already holds the product. Exclude any customer with an open support issue, until it is closed.

## Step 3: Score each candidate (rules first)

Use a simple score. Do not build a model yet.

**Score = conversion rate for this signal x recency weight x strength weight**

| Factor | Value | Weight (illustrative) |
|---|---|---|
| Recency | Signal today | 1.0 |
| Recency | Signal 7 days ago | 0.5 |
| Recency | Signal 30 days ago | 0.1 |
| Strength | Signal is the strongest version (for example, at the limit) | 1.0 |
| Strength | Signal is moderate (for example, close to the limit) | 0.5 |

Worked example: a signal with a 12% historical conversion, seen today, at the strongest strength: 0.12 x 1.0 x 1.0 = 0.12. The same signal seen 7 days ago at moderate strength: 0.12 x 0.5 x 0.5 = 0.03.

**Decision rule:** recommend adding a propensity model after months of conversion history for each signal. The owner decides and records any earlier model. A model trained on a few weeks of data overfits.

## Step 4: Choose the contacts within budget

**Contacts to send = contact budget / cost per contact.** Rank by score and take the top of the list.

Worked arithmetic: a budget of 10,000 (currency units) at 0.50 per contact gives 20,000 contacts. Take the top 20,000 by score.

## Step 5: Write the message

Use one template for every message:

- **Problem:** what you detected, in the customer's terms. "You have used the daily limit three times this week."
- **Solution:** the product that fixes it. "The paid plan removes the limit."
- **Value:** what the customer gains, in money or time. "Unlimited sessions for 14 days, free."
- **Call to action:** one primary action and one secondary action.

Test versions on the same audience: problem-focused, solution-focused, social proof (only if the proof is measured, not invented), and a deadline (only if the deadline is real).

## Step 6: Choose channel and timing

| Signal type | Channel | Timing | Why |
|---|---|---|---|
| Urgent, the customer is in the problem now | Push notification or in-app message | Immediately after the trigger | The problem is live |
| Contextual, the customer is already looking at the data | In-app prompt on that screen | When the customer opens that screen | They are already in the right frame |
| Not time sensitive | Email, at most weekly | Quiet moment, after a usage peak | Low frequency avoids fatigue |

**Decision rule:** if one channel and one message beat the others on conversion per contact, consolidate to that channel. Re-check weekly.

## Step 7: Set frequency caps and suppression

- Cap cross-sell messages at two or three per customer per week (illustrative).
- If a customer dismisses a message, suppress that product for 30 days (illustrative).
- If a customer converts, remove them from every campaign for that product.
- If a customer declines the product in a survey or a support contact, suppress it for 90 days (illustrative).

## Step 8: Guardrails

- Do not offer a product a customer already holds.
- Do not offer a product that the customer's own data shows they cannot use. (Example: a credit product to a customer with an open dispute.)
- Do not offer until the customer's core need is met. (Example: a bookkeeping add-on to a customer whose first invoice has failed.)
- Disable cross-sell for any customer with an open support issue.

> Privacy check: ask your privacy owner whether the signals used for targeting need consent or a notice in each market where you operate. This skill does not state the rule.

## Step 9: Measure the funnel

| Stage | Definition |
|---|---|
| Exposed | Customers who saw the message |
| Clicked | Customers who clicked the call to action |
| Started | Customers who opened the product page or started the flow |
| Completed | Customers who finished setup and used the product once |

Worked funnel (business software archetype): 20,000 exposed, 10% clicked = 2,000. 30% of clickers started = 600. 50% of starters completed = 300. Conversion = 300 / 20,000 = 1.5%. Cost per completed customer = contact cost of 10,000 / 300 = 33 (currency units).

**Decision rule:** read the cost per completed customer against the lifetime value from the `unit-economics` skill (Analytics plugin), not against the cost per click.

## Step 10: Choose the attribution model

Use last touch to see which message closes the sale. Last touch credits sales that would have happened anyway, so judge the programme on a holdout: keep a random 10% of eligible customers (illustrative) out of the contact, and read the extra conversion as the exposed rate minus the holdout rate. Read the message comparison from the same-period split in step 11.

## Step 11: Optimise weekly

Each week, check:
- Which signal has the highest conversion? Put more budget there.
- Which message variant has the lowest cost per completed customer? Use it as the default.
- Which time of day converts best? Schedule to it.
- Which product has the lowest cost per completed customer? Put more budget there.

Worked example: in the same two weeks, a random half of eligible customers got the travel-insurance-style offer by push notification, and the other half got it by in-app modal. Push converted at 15%, the modal at 8%. Decision: consolidate to push, and re-test at the next cycle.

## Output fields for the cross-sell section

- Product, signal, moment, priority, historical conversion (matrix)
- Score formula and weights used
- Contact budget, cost per contact, contacts sent
- Message variants and the one that won
- Channel and timing per signal
- Frequency cap and suppression rules
- Funnel: exposed, clicked, started, completed, cost per completed customer
- Attribution model and reason
