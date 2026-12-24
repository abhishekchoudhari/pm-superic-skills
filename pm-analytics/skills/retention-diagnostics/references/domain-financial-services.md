# Domain module: financial services

Load this module when the product holds money, balances, credit or investments. The method in SKILL.md applies unchanged. This module adds the money-specific events, thresholds and failure modes. Every threshold here is illustrative. Replace it with the team's own baseline.

## 1. Activation events

For money products, the activation event is the first funded action, not a sign-up or a profile setup.

| Product type | Activation event (illustrative) |
|---|---|
| Spending account | First incoming credit to the account |
| Payments wallet | First completed outgoing payment |
| Savings or investment | First deposit or first holding bought |
| Lending | First disbursement or first repayment |

Use the first funded action as the core action in Step 1 of SKILL.md. Do not use a sign-up or a profile completion as the core action, because both are cheap and do not show a user depends on the product.

## 2. Verification levels as an activation gate

Many money products limit what a user can do until identity checks pass. Users stuck at a lower verification level cannot reach the core action, so they show up as activation failures that look like product failures.

Add these checks to Step 2 of SKILL.md:
- Share of new users who stop at each verification level, and how long they stay there.
- Share of users who are blocked at a level for more than 7 days (illustrative warning: over 30% of new users).
- Whether a fallback exists for users whose check fails, and how often it is used.

> Regulation check: ask your compliance owner which verification levels your product must require before each type of transaction, and whether any fallback is permitted in each market where it is live. This skill does not state the rule.

## 3. Balance-based dormancy

A user with a balance and no activity is not churned in the same way as a user who has left. Count them separately.

| Term | Definition (illustrative) |
|---|---|
| Dormant with balance | No transaction in 90 days, balance above the team's threshold |
| Dormant empty | No transaction in 90 days, balance at or below the threshold |
| Outflow before exit | Balance moved out in the 30 days before the account stopped being used |

Set the balance threshold from the team's own data, for example the level below which the cost of keeping the account exceeds what it earns. Do not copy a threshold from another product.

Leading indicator: a fall in inbound credits, followed by a balance outflow, is a stronger early warning than a fall in logins. Track it alongside the indicators in Step 3 of SKILL.md.

> Regulation check: ask your compliance owner whether contacting a user about inactivity, or closing a dormant account, needs notice or approval in each market where it applies. This skill does not state the rule.

## 4. Lifecycle events specific to money products

These extend the tenure table in Step 4 of SKILL.md.

| Tenure or event | Common cause of a cliff |
|---|---|
| Credit product paid off | The user has no further reason to use the product; a cross-sell at payoff is a common fix to test, only for customers whose repayment record supports more borrowing (confirm with your risk owner) |
| Term deposit or fixed savings maturity | The user withdraws or moves the money if no reinvestment prompt is shown before maturity |
| Annual fee or card reissue | The user closes the product when the fee or the new card arrives |
| Promotional rate ends | Users whose rate rises leave for a lower-rate competitor (test with the voluntary and involuntary split) |

## 5. Involuntary churn in money products

Step 5 of SKILL.md splits churn into voluntary and involuntary. For money products, these events are usually involuntary:

- A scheduled payment fails and is not recovered in the grace period.
- A card expires or is reissued and the user does not add the new card in time.
- The product closes an account after a period of no activity.
- A debit mandate is cancelled by the user's bank, not by the user in the app.

Classify the last event as involuntary only if the data shows the cause. If the cause is not recorded, class it as unknown and list it as a gap.

## 6. Hypotheses that are specific to money products

Use these as starting hypotheses in Step 7 of SKILL.md, scored in the usual way. Each is untested until a test has run.

- Users stuck at a verification level leave before reaching the first funded action, and a clearer step or a fallback would move them through.
- Users whose credit product is paid off leave because nothing offers the next step at payoff. Offer a next step only where it suits the customer, and never push borrowing on customers who struggled to repay.
- Users whose term deposit matures leave because no reinvestment prompt is shown before maturity.
- Users whose scheduled payments fail leave because the product gives no card update prompt and no grace period.

## 7. Money-specific gaps to list

- Verification level data is not in the event log, so the stuck-at-level share cannot be measured.
- Balance data is not linked to activity, so dormancy with balance cannot be separated from dormancy without it.
- Maturity and payoff dates are not in the data, so the tenure cliffs cannot be matched to events.
