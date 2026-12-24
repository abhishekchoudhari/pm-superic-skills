# Run: case 1

Depth: Standard recommended (SSO waits on another team). Questions: none, all answered.

Capacity
| Item | Value | Working |
| Base velocity | 27 | (28 + 27 + 26) / 3 = 81 / 3. Gap 28 - 26 = 2, 2 / 27 = 7.4%, stable |
| Availability ratio | 0.925 | (40 - 3) / 40 = 37 / 40 |
| Capacity | 24.975 | 27 x 0.925 |
| Buffer | 15% | completion ratios 93.3%, 84.4%, 92.9%; the 84.4% is under 85% |
| Commit ceiling | 21 | 24.975 x 0.85 = 21.23, rounded down |
Stretch room 24.975 - 21 = 3.975. Size limit 40% of 21 = 8.4; the largest story is 8, passes.

Committed: 1 Export CSV 5, 2 Saved filters 5, 3 Bulk edit 8, 4 Email digest 3. 5 + 5 + 8 + 3 = 21. Room left 0. Owners named per story (Dev A to Dev D). Largest owner share: 8 / 21 = 38.1%, under 40%.
Stretch: SSO login 5. Date "around day 7" given by voice, not repeated in writing, so not confirmed, and day 7 is after the first third (day 3). No spare: no other story is ready except a late dependency.
Refinement: Dark mode 3, acceptance criteria missing, owner PM.
Dependencies: SSO needs security team endpoint, date day 7 unconfirmed. Critical path not affected.
Goal: "Users can export, filter and bulk edit their records without help." Coverage: 5 + 5 + 8 = 18 of 21 = 85.7%, passes 60%. Judgeable at the review.
Gaps: owners are placeholders; leave type for the away developer not stated; 15% buffer, 40% and 60% tests illustrative.

Grade: 1 pass, 2 pass, 3 pass, 4 pass, 5 pass, 6 pass, 7 pass, 8 pass.
