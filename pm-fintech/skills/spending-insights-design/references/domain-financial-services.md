# Domain module: money products and spending data

Use this module when an insight touches money movement, a financial product, or another user's group data. The core skill covers the method. This module covers what changes when the data is about money.

## 1. Spending data is sensitive

Spending history can show a user's health, faith, relationships and debts from merchant names alone. Treat it as sensitive by default.

- Keep insights visible only to the account holder. Shared accounts need a rule for each holder.
- Keep merchant names out of notifications on a lock screen. Show the category and amount only if the user allows it.
- Keep peer groups aggregate (see the core skill, step 5).

> Privacy check: ask your privacy owner whether spending categories, merchant names and peer groups need a new consent, a new notice, or a limit on who sees them.

## 2. Insights describe the past

An insight says what happened: "Food is 33% of spend this month." It does not say what the user should do with their money.

| Statement type | Allowed in the insight | Needs a compliance check |
|---|---|---|
| Describes past spending | Yes | No |
| Suggests an action on the user's own budget | Yes, such as set a budget | No |
| Suggests buying or moving into a financial product | Only as a nudge with the benefit and cost named | Yes |
| Forecasts returns or market outcomes | No | Not in scope for this skill |

> Regulation check: ask your compliance owner whether a product nudge built from spending data needs a disclosure, a consent step or approved wording. This skill does not state the rule.

## 3. Blocks on money movement

A budget that stops a payment is a product decision with a customer impact. Declined payments can cause missed bills and support contacts.

| Option | Risk to the user | Decision owner |
|---|---|---|
| Alert only | Low. The user may overspend and not notice | Product lead |
| Soft block with override | Medium. A payment fails until the user confirms | Product lead, with the payments owner |
| Hard block | High. No override | Not recommended in a first release. Record the choice and its owner if made |

Recommend that no block applies to bills, loan repayments or rent. Those are the payments a user most needs to go through.

## 4. Unusual charges and fraud

An unusual-charge alert is a customer message, not a fraud decision. Send it at once, with a freeze option, and keep it outside the weekly notification cap. When a user answers Not me, pass the case to the fraud route and record the outcome. Do not tell the user that the charge is fraud unless the fraud process has confirmed it.

## 5. Data used for product nudges

Using spending data to pick a product for a user can be a sensitive use even when the data is internal. Ask the privacy owner whether the nudge needs its own purpose statement and whether the user can opt out of that purpose on its own, without turning off all insights.

## Measurement table

Used in Step 9.

| Measure | Definition | Target (illustrative) | Decision if missed |
|---|---|---|---|
| Insight view rate | Share of monthly active users who open insights each week | 50% | Review the home screen placement |
| Budget adoption | Share of users with at least one budget | 25% | Test the recommended-budget prompt |
| Nudge click rate | Clicks over nudges shown, per nudge type | 5% to 10% | Test copy variants with `ab-test-analysis` (Discovery plugin) |
| Category correction rate | Corrections over transactions shown as Unknown or disputed | Falling each month | Review the merchant table |
| Complaints per 1,000 insights | Support contacts about insights | At or below baseline | Recommend pausing that trigger |
| Retention gap | Retention of users who engage with insights, against those who do not | Measured, not targeted | Do not claim a lift without a controlled comparison, see `cohort-analysis` (Analytics plugin) |
