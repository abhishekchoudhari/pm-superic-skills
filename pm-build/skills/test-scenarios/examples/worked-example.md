# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The 5,000 limit and the amounts (in your currency) are illustrative. Replace them with the team's own figures.

Archetype: a budgeting app adds scheduled transfers to a savings pot. The transfer moves money on a set date and uses a partner payment rail.

## 1. The prompt

> We are about to ship scheduled savings transfers. Is it ready? Here is the PRD. The design file is in progress. The epic is in our ticket system.

## 2. Depth offered and chosen

The feature moves money and uses a partner rail, so the picking rule in section 4 points to **Full pack**. The agent recommends it and states that the regression map and the exploratory brief are part of it.

The PM chooses **Standard plan** for this release and accepts that the regression map is not run.

## 3. Questions

Standard plan asks Q1 to Q4, but this feature moves money, so section 5 says to ask all five. Q5 is asked.

| # | Question | PM's answer |
|---|---|---|
| Q1 | What does the feature do, in one sentence? | A user sets a fixed amount and a monthly date, and the app moves that amount into their savings pot on that date. |
| Q2 | PRD or acceptance criteria? | PRD provided, with six acceptance criteria, AC-01 to AC-06. |
| Q3 | Design file or screen list? | Setup and confirmation screens are done. The error and empty states are not. |
| Q4 | Ticket epic, and rollback plan? | Epic provided. Rollback: switch the release flag off; scheduled transfers already run are not reversed. |
| Q5 | Environment and sign-off? | Staging. The PM gives sign-off. |

## 4. Method applied

**Step 1: Extract.** Six acceptance criteria. Two limits: a maximum of 5,000 per transfer (AC-05) and a monthly date from 1 to 28 (AC-01). The partner rail is one third-party dependency, so it needs a failure test (AC-04).

**Step 2: Generate cases.** All eight categories apply. Sizing rule (illustrative): one happy and one failure case per criterion, plus one more for each P0 money criterion. Boundary and category cases count beyond that floor, unless the case is itself a criterion's happy or failure check. AC-03 (the transfer) and AC-04 (a partner failure that can strand money) are the P0 money criteria, and AC-01 only sets the schedule. The floor is 12 + 2 = 14 checks. AC-01 states a range (1 to 28), so the day 29 case (TC-SS-010) is the boundary check for AC-01. The suite meets 9 of the 14 floor checks: AC-01 has TC-SS-001 and TC-SS-010, AC-03 has TC-SS-002 and TC-SS-011, AC-05 has TC-SS-013 and TC-SS-006, AC-02 has TC-SS-003, AC-04 has TC-SS-004 and AC-06 has TC-SS-007. The five missing checks are the happy paths for AC-02, AC-04 and AC-06, and the extra P0 money check for each of AC-03 and AC-04. They are listed under Gaps and are not filled here. The suite has 13 cases in total: 9 that meet the floor and 4 beyond it (TC-SS-005, TC-SS-008, TC-SS-009 and TC-SS-012, covering a partner timeout, a small screen, two devices and a second access case). The weight is on money (categories 4 and 6), with one state and flow case (category 5: the same schedule set on two devices).

**Step 3: Spec gaps.** The design file has no copy for a failed transfer, no copy for a partner timeout, no message for the 5,000 limit, and no message for a restricted account. The day 29 case adds a fifth: the design does not say whether days 29 to 31 are hidden or rejected with a message. The failed credit adds a sixth: AC-04 does not say whether the user sees the money back or a hold, or how long it may last. Six `[SPEC GAP]` entries.

**Step 4: Priority.** Using the decision rule:
- P0: a broken core promise, lost money or data, a compliance requirement unmet, or a stranded user. Cases 001, 002, 003, 004, 009 and 011 (two schedules on two devices could move the money twice; a run that fails for lack of funds must leave the pot unchanged).
- P1: an important flow or partner failure with weak handling. Cases 005, 006, 007, 010, 012 and 013.
- P2: low-frequency or display polish. Case 008.

Counts: 6 P0 + 6 P1 + 1 P2 = 13 cases. The total matches the thirteen rows in the suite. TC-SS-007 and TC-SS-012 stay P1: each shows a reason and a next step, so the restricted user is confused, not stranded.

**Step 5: Coverage.** Every criterion has at least one case:

| Criterion | Cases | Check |
|---|---|---|
| AC-01 | 001, 008, 010 | covered |
| AC-02 | 003, 009 | covered |
| AC-03 | 002, 011 | covered |
| AC-04 | 004, 005 | covered |
| AC-05 | 006, 013 | covered |
| AC-06 | 007, 012 | covered |

Six of six criteria covered.

## 5. The filled output template

```
## Test plan: scheduled savings transfers

**PRD**: provided, six acceptance criteria (AC-01 to AC-06)
**Design file**: partial. Error and empty states missing.
**Ticket system**: epic provided
**Date**: 2026-11-30
**Feature owner**: product manager (named in the plan)
**Test environment**: staging


### Spec gaps
1. Failed-transfer copy: the design has no screen for a failed run. Needed for TC-SS-004 and TC-SS-011. Designer to define.
2. Partner timeout copy: PRD says "pending", the design has no screen. Needed for TC-SS-005. Designer and engineer to define.
3. Limit message: AC-05 sets 5,000 but gives no message text. Needed for TC-SS-006. Designer to define.
4. Restricted-account message: not in the design file. Needed for TC-SS-007 and TC-SS-012. Designer to define.
5. Day 29 to 31 handling: AC-01 allows days 1 to 28, but the design does not say if later days are hidden or rejected with a message. Needed for TC-SS-010. Designer to define.
6. Failed credit: AC-04 does not say whether the user sees the money back or a visible hold, or how long the debit may stay unreversed. Needed for TC-SS-004. PM and engineer to define.


### Pre-test setup
- test-user-01: verified, balance 2,000, savings pot at 0. Flag `scheduled_transfers` on.
- test-user-02: restricted account status, no transfer history.
- test-user-03: verified, balance 2,000, savings pot at 0, active 50 monthly schedule on day 1, created in setup. Reset to this state before each run.
- test-user-04: verified, balance 2,000, no schedule, signed in on device A and device B.
- test-user-05: verified, balance 20, savings pot at 0, active 50 monthly schedule on day 1, created in setup.
- test-user-06: verified, balance 2,000, savings pot at 0, no schedule.
- Partner sandbox: timeout mode switched on for TC-SS-005 only.


### Test suite

| TC ID | Category | Scenario | Pre-conditions | Steps | Expected result | Maps to | Priority | Notes |
|---|---|---|---|---|---|---|---|---|
| TC-SS-001 | Happy path | Verified user sets 50 monthly on the 1st | test-user-01, balance 2,000 | 1. Open savings. 2. Tap Schedule. 3. Enter 50, day 1. 4. Confirm. | Confirmation shows 50, the next date, and the source account | AC-01 | P0 | None |
| TC-SS-002 | Financial and data accuracy | Transfer runs on the 1st | test-user-03, active 50 monthly schedule on day 1 (from setup, not from another test) | 1. Advance the test clock to the 1st. 2. Open savings. | Pot shows 50 more than before. Engineering check: one ledger entry of 50 | AC-03 | P0 | Clock control needed |
| TC-SS-003 | Error recovery | User taps Confirm twice | test-user-01 | 1. Enter 50, day 1. 2. Tap Confirm twice quickly. | One schedule in the list. Engineering check: one schedule record | AC-02 | P0 | Duplicate submission |
| TC-SS-004 | Financial and data accuracy | Debit succeeds, partner credit fails | test-user-03, active 50 monthly schedule on day 1 (from setup), partner failure on credit | 1. Let the scheduled run fire. 2. Open the transactions list. | User is told the transfer did not complete, with a next step. Spec gaps 1 and 6. Account balance shows 2,000 again and the pot shows 0, or a visible hold of 50 with a status and a return date. Engineering check: the ledger shows the 50 debit and either a matching reversal or one named hold. Account, pot and hold add up to 2,000, with no unnamed holding balance | AC-04 | P0 | Check where the money went, not only the message |
| TC-SS-005 | Partner and integration failures | Partner times out on run | test-user-03, active 50 monthly schedule on day 1 (from setup), timeout mode on | 1. Let the run fire. 2. Open savings. | Status shows "pending", not a technical code. Spec gap 2 | AC-04 | P1 | Partner has no fallback stated |
| TC-SS-006 | Input and boundary checks | Amounts of 0 and 5,001 | test-user-01 | 1. Enter 0. 2. Enter 5,001. | Each shows a message. Spec gap 3 | AC-05 | P1 | Limit at 5,000 enforced at run time too |
| TC-SS-007 | Access and permissions | Restricted user tries to schedule | test-user-02 | 1. Open Schedule. | Screen gives a reason and a next step. Spec gap 4 | AC-06 | P1 | Copy pending |
| TC-SS-008 | Cross-platform checks | Schedule screen on a small screen | test-user-01, small-screen device | 1. Open Schedule. 2. Enter 50, day 1. | All fields visible and tappable | AC-01 | P2 | Dark mode support not stated; check |
| TC-SS-009 | State and flow sequencing | Same 50 schedule set on two devices at once | test-user-04, device A and device B signed in | 1. On device A open Schedule and enter 50, day 1. 2. On device B do the same. 3. Confirm on A, then on B. | The second confirm shows that a schedule already exists, and the list shows one 50 schedule. Engineering check: one schedule record | AC-02 | P0 | Duplicate across sessions |
| TC-SS-010 | Input and boundary checks | Day 28 accepted, day 29 not | test-user-01 | 1. Enter 50, day 28. 2. Change the day to 29. | Day 28 is accepted. Day 29 cannot be set. Spec gap 5 | AC-01 | P1 | Range 1 to 28 from AC-01 |
| TC-SS-011 | Financial and data accuracy | Scheduled run fails for lack of funds | test-user-05, balance 20, savings pot at 0, active 50 monthly schedule on day 1 (from setup) | 1. Advance the test clock to the 1st. 2. Open savings. | Pot still shows 0. User is told the transfer did not complete, with a next step. Spec gap 1. Engineering check: no ledger entry | AC-03 | P0 | Clock control needed |
| TC-SS-012 | Access and permissions | Restricted during setup: Confirm is declined | test-user-06, verified, no schedule | 1. Open Schedule, enter 50, day 1. 2. Admin sets test-user-06 to restricted. 3. Tap Confirm. | Confirm is declined with a reason and a next step. No schedule appears. Spec gap 4. Engineering check: no schedule record | AC-06 | P1 | Restriction set during the test |
| TC-SS-013 | Input and boundary checks | Amount of exactly 5,000 accepted | test-user-01 | 1. Enter 5,000, day 1. 2. Confirm. | Confirmation shows 5,000 and the next date. No limit message appears | AC-05 | P1 | Balance 2,000 is below 5,000: checks the setup limit only. Funds check not in scope (check) |

**Coverage summary**

| Acceptance criterion | Test cases | Status |
|---|---|---|
| AC-01 | TC-SS-001, TC-SS-008, TC-SS-010 | Not run |
| AC-02 | TC-SS-003, TC-SS-009 | Not run |
| AC-03 | TC-SS-002, TC-SS-011 | Not run |
| AC-04 | TC-SS-004, TC-SS-005 | Not run |
| AC-05 | TC-SS-006, TC-SS-013 | Not run |
| AC-06 | TC-SS-007, TC-SS-012 | Not run |


### Sign-off gate
1. All 6 P0 cases executed and passed (TC-SS-001 to 004, TC-SS-009 and TC-SS-011).
2. All 6 P1 cases executed (TC-SS-005 to 007, 010, 012 and 013). Any failure needs a workaround or an accepted risk with the owner named.
3. Financial and data accuracy cases verified by the payments team.
4. Spec gaps 1 to 6 resolved or accepted as known risk, with the owner named.
5. The PM gives final sign-off. Date to be set.


### What this plan cannot verify
- Real partner timeout behaviour. TC-SS-005 uses the sandbox mode only.
- Load on the run date. Not in scope for this plan.


### Gaps and unknowns
- Sign-off date not set. Q5 gave staging and PM sign-off.
- Regression map not run. Full pack was recommended; the PM chose Standard plan.
- Dark mode support not stated. TC-SS-008 is kept as a check.
- Whether setup checks funds against the amount is not stated. TC-SS-013 uses an amount above the balance to test the limit only (check).
- Clock control for TC-SS-002 is assumed available in staging. Confirm.
- Floor checks not met: no happy-path case for AC-02, AC-04 or AC-06, and no extra P0 money check for AC-03 or AC-04. Not added here; the PM decides whether to add them.
```


## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Small change:** "We changed the button label on the savings pot screen from Add to Create. Quick test plan?"
2. **Money flow, PRD only:** "Write the test plan for our refund flow. We have the PRD but no design file yet."
3. **Access change at Full pack:** "We are moving the transfer limit check to the user's plan tier. Write the full pack, including the regression map."
