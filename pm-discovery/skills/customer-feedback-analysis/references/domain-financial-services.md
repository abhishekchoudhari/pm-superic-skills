# Domain module: financial services

Use this module when the config's domain is a financial services product (payments, transfers, cards, savings, lending, investments). It adds money-specific categories and priority items to the default skill. The default skill stays generic.

## Extended taxonomy additions

Replace the generic Trust / Transparency and Activation Friction rows with these money-specific versions, and add the Cross-sell Opportunity row.

| Category | When to apply |
|---|---|
| Trust / Transparency (money) | Loss of trust in the brand around fees, interest, unexplained deductions, failed or delayed transfers, refund amounts, or promised amounts that did not arrive |
| Activation Friction (money) | Barriers to account opening, identity verification, the first deposit, or the first payment |
| Cross-sell Opportunity | Expressed intent or interest in another product from the same brand that the user does not currently hold, such as savings, a card or insurance |

Never tag a record as a Cross-sell Opportunity when the user reports fraud, a scam, hardship, a dispute or missing money. Place those records in Trust and safety.

## Severity language additions

Add these to the escalation language list in the severity step of Phase 2 (cluster severity from escalation language):
- "money missing", "charged twice", "frozen account", "blocked my money"

## Priority order additions

Add these items to the default business impact priority order:

| Tier | Add |
|---|---|
| 1. Trust and safety | Failed transactions, fund safety concerns, account access failures, unexplained deductions |
| 2. Activation blockers | Identity verification failures |
| 5. Monetisation friction | Cross-sell barriers, premium product friction |

## Feature area vocabulary

Use these as examples of Feature Mention areas when the config does not list product areas: payments, transfers, cards, savings, lending, investments, statements, notifications.

> Regulation check: ask your compliance owner which complaint categories you are expected to track and report in each market where the product is live. This skill does not state the rule.
