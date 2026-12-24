# Run: case 1 (activation-playbook, Standard plan)

Questions: Q1 to Q4 asked by the skill at Standard; context answers Q1, Q2 and Q4 (tax ID errors), so only Q3 week-two return is flagged as a gap.

# Activation playbook: invoicing app for freelancers

**Activation milestone:** User has sent an invoice to a client within 7 days of signup.

**Milestone check:** Outcome pass (getting paid starts with a sent invoice). Early pass (weekly-use product, 7 days; median is 2.4 days). Predictive not yet checked, provisional until `retention-diagnostics` (Analytics plugin) runs, comparing within channel and signup week. Single pass.

**Decision owner:** PM (name to add).

## Path and funnel (cohort: 1,200 signups)

| Step | Users in | Users out | Conversion | Drop |
|---|---|---|---|---|
| 1. Sign up, set business name | 1,200 | 960 | 80.0% | 20.0% |
| 2. Add first client | 960 | 700 | 72.9% | 27.1% |
| 3. Create first invoice | 700 | 520 | 74.3% | 25.7% |
| 4. Send invoice (milestone) | 520 | 400 | 76.9% | 23.1% |

Activation rate: 400 / 1,200 = 33.3%. Median time to value: 2.4 days.
Expected lift per point (users in x 0.01 x 400 / users out): step 1 = 5.0, step 2 = 5.5, step 3 = 5.4, step 4 = 5.2.
Biggest leak by expected lift: step 2, drop 27.1%, 5.5 extra activated users per point. Other steps above 15%: 1, 3, 4, each a gap with a diagnosis owner.

## Leak diagnosis (step 2, 260 users lost)

| Cause | Users lost | Share | Evidence |
|---|---|---|---|
| Friction | 104 | 40.0% | Tax ID field errors in event log |
| Confusion | 91 | 35.0% | Over 60 seconds on the form with no input (recordings) |
| Trust or timing | 65 | 25.0% | Left at the tax ID field with no error (events) |

104 + 91 + 65 = 260. Test that would change my mind: five user interviews or an exit survey at the form.

## Friction actions
| Order | Action | Step | Expected effect |
|---|---|---|---|
| 1 Remove | Drop tax ID from the add-client form | 2 | Removes the logged error source |
| 2 Defer | Ask for the tax ID when the invoice needs it | 2 to 3 | Lower early drop |
| 3 Simplify | Name and email only for first client | 2 | Fewer fields |
| 4 Explain | One line on why the tax ID is asked, when it is asked | 3 | Eases hesitation |
| 5 Incentivise | Not recommended until 1 to 4 are tested | | |

## Nudges
First session: no invoice after 10 minutes (illustrative): "Add your first client, 1 minute", one button; stop when the client is added. Idle 60 seconds (illustrative) on the form: inline hint for that field; stop when the user moves on. Milestone: confirmation plus "set a repeat invoice".
First week: day 0 welcome with one action; day 1 the same action with a time estimate; day 3 preview of a finished invoice; day 6 help link or support offer. Each stops on activation or opt-out. Cap one per day, four per week (illustrative).

## Measures
Activation rate at window end; median time to value weekly; step conversion weekly; segments monthly; guardrails weekly: support contacts in first 7 days, nudge opt-outs.

## Experiments
| Leak | Hypothesis | Primary | Min sample | Read date | Owner |
|---|---|---|---|---|---|
| Step 2 | If we remove tax ID from add-client, step 2 conversion rises from 72.9% to 80% because friction and trust cause the loss | Step 2 conversion | About 560 per arm (two-sided 5%, 80% power) | 7 days after the last user in the sample signs up | PM |

Effect size is set from the change, not from traffic.

## Gaps
Week-two return unknown. 15% threshold, 10 minutes, 60 seconds, caps, 7-day window are illustrative defaults not replaced. Predictive check not run.

Handoffs offered: `retention-diagnostics`, `funnel-analysis` (Analytics plugin), or paste the analysis.
