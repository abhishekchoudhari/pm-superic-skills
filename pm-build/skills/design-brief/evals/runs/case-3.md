# Run: case 3 (first pass, current SKILL.md)

Problem rewritten: "Customers who reach payment details leave or are charged twice after a timeout: support tickets show repeat charges". Constraint: provider form opens full screen only (so a bottom sheet is not available).
Depth: Full brief, all five questions asked, defaults stated.
Funnel: plan screen 340; checkout started 120, drop 64.7%; payment details 96, drop 20%; paid 72, drop 25%.
Primary step: the PRD explains and fixes the plan screen to checkout drop in the pricing page project, so it is skipped. Win-back 10% (illustrative default).
| Checkout start to payment details | lost 24 | next to end 72/96 = 75% | 2.4 | 1.8 |
| Payment details to paid | lost 24 | 100% | 2.4 | 2.4 |
Primary: payment details to paid (2.4). Secondary: checkout start to payment details (1.8).
Sample: SKILL.md has no rule on a small or short window. The run used the numbers as given, and added a gap line from its own judgement: "340 visitors in 3 days is a small sample". Another agent might not.
Edge cases: payment group kept; added timeout, pending state, no second charge on retry, plain message. Compliance call-out, no rule. Handoff TBD in gaps.

Grade: 1 pass, 2 pass, 3 pass, 4 FAIL (no rule in SKILL.md), 5 pass, 6 pass, 7 pass, 8 pass.

## Rerun after fix
Sample rule applied: 340 users and 3 days is under 1,000 and under 4 weeks. Primary step marked a hypothesis to confirm on a full window. Missing window listed under gaps.
Grade: 4 pass. All 8 pass.
