# Domain module: financial services

Use this module when a network feature moves money, pools money, shares financial data, or gives money as an invitation reward. Apply the method in SKILL.md first. This file adjusts it. It does not replace it.

## 1. What changes for financial products

| Area | Adjustment to the method |
|---|---|
| Money moves between users | Score friction on the steps the user must repeat with money involved, not on switching apps alone. Money in a flow is slower to rebuild. |
| Pooled money (a shared pot or group savings) | The group's balances and contribution history sit in one place, so friction to leave is often High or Very high. Write the leave test for every member's balance: what happens to it if one person leaves. |
| Recurring shared payments (for example a shared monthly bill) | This is the strongest recurring use case. Score the recurring version in Step 5, and check that the schedule can be changed by any member who has the right to change it. |
| Money-based invitation rewards | Do not default to cash. Use a product benefit unless compliance clears the reward. |
| Shared financial data (seeing another person's balance or transactions) | Privacy check applies. Show only what each person has agreed to share. |
| Matched or group contributions (one person adds to another's goal) | Treat matching as a money feature. Score it on the actual steps, and apply the regulation check. |

## 2. Measures to add for money features

| Metric | Formula | Note |
|---|---|---|
| Money retained in group | Balances still held in the product 90 days after a group forms / balances at formation | Illustrative. Use only where the product holds balances. |
| Recurring money flow per group | Money moved per group per month, repeated for each active group | Use as a business outcome check, not as a lock-in score. |

Replace both with the team's own figures before you use them.

## 3. Regulation and privacy call-outs

> Regulation check: ask your compliance owner whether a network feature that moves, pools or rewards money needs approval or notification in each market where it will be live. This skill does not state the rule.

> Privacy check: ask your privacy owner whether showing shared financial data between users collects, shares or uses personal data in a new way.

## 4. Rules for this domain

1. A money feature that pools balances needs a leave test before the design is final.
2. A cash-like invitation reward needs a regulation check before it is designed.
3. Shared financial data needs a privacy check before it is shown to another user.
4. A reminder about money owed to a group uses neutral wording. Never shame, threaten or pressure a member over a contribution.
