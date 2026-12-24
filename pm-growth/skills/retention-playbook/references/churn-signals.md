# Churn signals

Load this file at Step 6. Every threshold here is illustrative. Replace it with the team's own history.

Start with rules, not a model.

| Signal | Illustrative threshold | Action |
|---|---|---|
| No core action | 30 days | Start the win-back ladder |
| Falling frequency | Two periods in a row | Trigger a habit message |
| Stored value at zero, where the product holds value | 30 days | Show the balance or saved items |
| Repeated failure | Five failed attempts in a row | Service recovery (Step 7) |
| Single feature only | 60 days | Cross-feature introduction (Step 4) |
| Reinstall within 7 days | 7 days | Check onboarding and support history |
| Low store rating with a complaint | Any | Reply, then recovery (Step 7) |

Flag a user when any one signal is present. Refine the rules once you have a retention outcome to test them against.
