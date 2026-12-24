# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The rates and thresholds are illustrative. Replace them with the team's own figures.

Archetype: a 12-month instalment loan for household goods, sold at online checkout. The company is an instalment lender, with 20,000 active loans. Amounts are in the company's currency.

## 1. The prompt

> Middle-stage cure has dropped this month. Build us a collections strategy for the instalment loans. We have 20,000 active loans, and about 1,000 enter the middle stage each month.

## 2. Depth offered and chosen

The agent scores this as a redesign of the arrears journey, so it recommends Standard strategy. It offers the depth menu:

- Quick check, about 5 minutes: stage map and one-page treatment table.
- Standard strategy, about 15 to 20 minutes: stage treatments, early-stage cadence, reason-to-solution map, draft hardship and settlement options for review, measures.
- Full pack, 30 minutes or more: Standard plus the operations model, contact and compliance checklist and KPI dashboard specification.

The PM chooses **Standard strategy**. The operations model and the dashboard specification move to the gaps list.

## 3. The questions

Standard depth asks Q1 to Q3. Q4 and Q5 are not asked at this depth, so their defaults are used.

| # | Question | PM's answer |
|---|---|---|
| 1 | Which product, and which stages? | Instalment loans. Early, Middle and Late stages. |
| 2 | Portfolio size, and entrants per stage? | 20,000 active loans. About 1,000 enter Middle each month. |
| 3 | Cure rate per stage today? | Middle cure is read on last month's entry cohort, now that every account in it has passed day 30 (54.7% on the entry cohort, see Step 1). Last quarter, reached accounts cured at 68.1% and not-reached accounts at 45% (operations estimate). Target 65% (illustrative). |
| 4 | Contact channels and automated messages? | (Not asked at this depth; default used.) Calls and automated text messages. |
| 5 | Approved hardship and settlement options? | (Not asked at this depth; default used.) None approved yet. Drafted for compliance review. |

## 4. Method applied

### Step 1: Stage map and cohort

The default stage map is used: Early 1 to 7 days, Middle 8 to 30 days, Late 31 to 90 days, Severe 91 to 180 days, Charged-off over 180 days (all illustrative).

The Middle cohort is the 1,000 loans that entered Middle last month. Every account in it has now passed day 30, so the cohort is ready to read. A cohort that entered this month would not be.

### Step 3: Reason-first contact

Reached: 700 of 1,000 before paused disputes come out (69.1% once they do, see step 4). The reach target is 60% (illustrative), so reach is met. The other 300 stay on the automated text sequence.

Reasons given by the 700 reached accounts, and the treatment each one gets:

| Reason given | Reached | Treatment | Success rate (illustrative) | Cured | On plan |
|---|---|---|---|---|---|
| Forgot or overlooked | 250 | Pay link | 80% | 200 | 0 |
| Pay date moved | 200 | Extension | 80% | 160 | 0 |
| Income dropped | 60 | Restructure | 60% | 27 | 9 |
| Verified hardship | 40 | Hardship review | 60% | 18 | 6 |
| Dispute about the product | 30 | Pause | Not applicable | Not counted | Not counted |
| No reason, avoiding contact | 120 | Escalate | 30% | 36 | 0 |
| **Total** | **700** | | | **441** | **15** |

Check: 250 + 200 + 60 + 40 + 30 + 120 = 700. Cured: 200 + 160 + 27 + 18 + 36 = 441. On plan: 9 + 6 = 15.

Cure counting: a restructure or hardship success counts as cured only where the account is back to current. The rest are "on plan". Of the 60 restructure and hardship successes, the split used here is illustrative: 45 cured (27 and 18) and 15 on plan (9 and 6). The 441 is therefore a ceiling until the account status is checked for those 60 accounts.

The 300 accounts not reached on the text sequence cured at 30% in this cohort (observed, illustrative). That is 300 × 30% = 90 cures.

### Step 1 again: cohort arithmetic

| Line | Accounts | Working |
|---|---|---|
| Entered Middle | 1,000 | Given |
| Less disputes paused | 30 | Removed from the denominator |
| Denominator | 970 | 1,000 minus 30 |
| Cured, reached | 441 | Table above |
| Cured, not reached | 90 | 300 × 30% |
| Total cured | 531 | 441 + 90 |
| On plan | 15 | 9 restructure + 6 hardship (table above) |
| Rolled to Late | 424 | 970 minus 531 minus 15 (on plan) |

- **Cure rate:** 531 ÷ 970 = 54.7%. Target 65% (illustrative). Below target.
- **Roll rate:** 424 ÷ 970 = 43.7%. Ceiling 35% (illustrative). Above ceiling.
- Check: cured, rolled, on plan and paused add to the cohort: 531 + 424 + 15 + 30 = 1,000.

### Step 4: Read cure and roll

The roll rate is above the ceiling, so the row "Roll above the ceiling" applies: diagnose by reason and contact result. The cure rate is below target and reach is at or above target, so the row "Cure below target, reach at or above target" also applies: review success rates in the reason table.

- Reach rate: 670 ÷ 970 = 69.1% (reach target 60% or more still met). Cure for reached accounts: 441 ÷ 670 = 65.8% (700 reached less 30 disputes). Last quarter's reached-account cure was 68.1%, so this group has also slipped by 2.3 points.
- Cure for not-reached accounts: 90 ÷ 300 = 30%, against 45% last quarter (illustrative, from the operations team's estimate).
- Most of the gap sits in the not-reached group: 30% cured this month, against 45% last quarter (operations estimate).
- The operations team reports that the automated text channel had a delivery fault for nine days during that cohort's window (illustrative finding, not yet confirmed in the sending log).

The decision is **Check outside causes first**, not a change to the treatment.

What the cohort would look like with the not-reached cure back at 45%:

- Cures: 300 × 45% = 135 from the not-reached group. Total cures: 441 + 135 = 576.
- Cure rate: 576 ÷ 970 = 59.4%. Still below 65%.
- Rolled: 970 minus 576 minus 15 (on plan) = 379. Roll rate 379 ÷ 970 = 39.1%. Still above 35%.

The fault is the likely cause of the drop in the not-reached group, pending confirmation. On the same entry-cohort basis, the cure rate with the not-reached cure back at 45% is 59.4%. That is still 5.6 points below the 65% target (65% minus 59.4%), so the fault alone does not close the gap. Recommend:

1. Fix the text delivery fault first. Owner: collections operations lead.
2. Re-measure the reason table after the fix. If the Escalate group still cures at 30%, recommend moving avoiding accounts to Late treatment earlier. Owner: collections lead.
3. Keep the 5.6-point gap to target open until the re-measured cohort shows whether the reason table closes it. Owner: collections lead.

The PM decides and records both choices in one line each.

### Step 5: Late stage

The 424 accounts that rolled to Late are offered the options in order of customer favour. Accounts with regular income are offered the partial payment and new short plan (acceptance 50% to 55%, illustrative).

Projected, illustrative: if half commit, 424 × 50% = 212 commitments. The other 212 reach the day 75 escalation (illustrative) and go to the formal notice review in Step 6.

## 5. Filled strategy

```markdown
# Collections strategy: Instalment loans (example lender)

**Scope:** 12-month instalment loans. Early, Middle and Late stages. Severe and Charged-off stages unchanged and out of scope for this pass.
**Depth:** Standard strategy. **Decision owner:** collections lead. **Deputy:** collections operations lead.

## Stage map

| Stage | Days past due (illustrative) | Goal | Treatment | Owner |
|---|---|---|---|---|
| Early | 1 to 7 | Self-resolve | Automated messages only | Collections operations |
| Middle | 8 to 30 | Find the reason and solve it | Reason-first contact | Collections operations |
| Late | 31 to 90 | Secure a payment commitment | Settlement or hardship review | Collections lead, with risk |
| Severe | 91 to 180 | Maximise recovery | Formal notice step, then sell or hold | Risk owner, with legal |
| Charged-off | Over 180 | Recover what is left | Sell or hold | Risk owner |

## Early-stage cadence

Default cadence from the skill (illustrative), in use unchanged. Measure channel response on the company's own traffic before any change.

## Middle-stage reason map

| Reason | Treatment | Success rate (illustrative) |
|---|---|---|
| Forgot or overlooked | Pay link | 80% |
| Pay date moved | Extension | 80% |
| Income dropped | Restructure | 60% |
| Verified hardship | Hardship review | 60% |
| Dispute | Pause | Not applicable |
| No reason, avoiding contact | Escalate | 30% |

## Hardship and settlement

- Hardship programme: three phases as in the skill (illustrative). Not yet approved.
- Settlement options, in order: full repayment with fees waived (30% to 40%, illustrative); partial payment and new short plan (50% to 55%, illustrative); hardship programme (60% to 70%, illustrative).
- Compliance approval status: not approved. Drafted for review.

## Measures

| Measure | Definition | Current | Target (illustrative) |
|---|---|---|---|
| Middle cure rate | Cohort cured before day 31 | 54.7% (59.4% if the text fault is fixed and no other change is made) | 65% or more |
| Middle roll rate | Cohort moved to Late | 43.7% (39.1% on the same basis) | 35% or less |
| Middle reach rate | Stage contacted by a person | 69.1% | 60% or more |
| Late commitment rate | Late accounts with a payment plan | Projected 50% (212 of 424) | 50% or more |
| Net credit loss | Gross default × (1 minus recovery) | 8% × (1 minus 0.40) = 4.8% | Below 7% of portfolio |

Gross default rate 8% and recovery rate 40% are illustrative placeholders.

## Decisions recorded

| Date | Decision | Owner |
|---|---|---|
| This month | Check outside causes first: fix the automated text delivery fault before any treatment change | Collections operations lead |
| This month | Hold the escalation change until the fault is fixed and the reason table is re-measured | Collections lead |

## Regulation and privacy checks

- Regulation check: contact hours, frequency limits and permitted contacts. Question to the compliance owner. Status: not started.
- Regulation check: formal notice timing and format for the Severe stage. Question to the compliance owner and legal owner. Status: not started.
- Privacy check: automated text messages carry the loan amount. Question to the privacy owner. Status: not started.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Cure target | 65% | Placeholder ⚠ |
| Roll ceiling | 35% | Placeholder ⚠ |
| Contact reach target | 60% or more | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- The 45% last-quarter cure for the not-reached group is an operations estimate. Confirm it from the data.
- Last quarter's reach rate and cohort cure are not given on this basis. Confirm both from the data before comparing quarters.
- The text delivery fault is reported, not yet confirmed in the sending log. Confirm the dates and the number of messages affected.
- The split of the 60 restructure and hardship successes into 45 cured (27 and 18) and 15 on plan (9 and 6) is illustrative. Confirm each account is current again; any that is not moves from cured to "on plan" and lowers the cure rate.
- Gross default (8%) and recovery (40%) are illustrative placeholders.
- Hardship and settlement options are not approved by compliance.
- Standard strategy was chosen, so there is no operations model (headcount, incentives) and no KPI dashboard specification.
- Cost to collect is not computed. No collections spend figure was given.
- Stage boundaries are illustrative. They are not yet checked against the company's roll data.
- Owners for the text fix and the escalation decision are named by role only. Names are needed.
- The regulation and privacy checks above have not been answered.
```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Early stage:** "Our early-stage accounts get a call on day 2. Should we move them to automated messages only? We run a six-week instalment product with about 3,000 active accounts."
2. **Severe stage:** "We have 340 accounts charged off this quarter, and recovery is running at 12 percent. Advise on sell or hold for balances between 20,000 and 150,000, with a customer who has verifiable income."
3. **Contact policy:** "Customers say our late-stage calls at lunchtime are unwelcome. Draft a contact policy for our late stage, including the frequency cap and who we may contact."
