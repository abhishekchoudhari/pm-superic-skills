# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The 30% share trigger, the 25% peer gap, the 2 standard deviation multiplier, the 400-user group minimum and the 2-per-week cap are illustrative. Replace them with your own figures.

Archetype: a personal money app with 200,000 monthly active users and 3 months of transaction history adds spending insights to its home screen.

## 1. The prompt

> We want spending insights on the home screen. What categories and alerts should we start with?

## 2. Depth offered and chosen

The agent asks the questions in section 5 and checks the depth rule in section 4. A peer comparison is in the release, and peer data suggests the Full pack. The agent offers the menu:

- Quick check, about 5 minutes: category set, three triggers, notification cap.
- Standard design, about 15 to 20 minutes: full method for categories, triggers, anomalies, peers, budgets and the cap.
- Full pack, 30 minutes or more: Standard plus nudges, measurement plan and a compliance question list.

The PM chooses **Full pack**. Nudges are phase 2, so step 8 is scoped out of this release by the PM's choice. Recorded: step 8 deferred to phase 2, owner the PM, not built in this release. The design still asks every question.

## 3. The questions

The Full pack asks all five questions, because the release shows peer data.

| # | Question | PM's answer |
|---|---|---|
| 1 | Which screen, and what should the user decide after reading an insight? | Home screen. The user decides whether to set a budget for this week. |
| 2 | What history and categorisation coverage do you have? | 3 months of history. Merchant category codes cover about 80% of transactions (team estimate, not yet checked). |
| 3 | Which of these ship in this release: peer comparison, budgets, product nudges? | Peer comparison and budgets ship together. Nudges come in phase 2. |
| 4 | Who owns notification volume, and what is the weekly cap? | The product lead owns it. Cap of 2 per week (illustrative, to be confirmed). |
| 5 | Can insights be switched off without a new release? | Not decided yet. Default used: no. Listed as a gap. |

Phase 2 nudges are recorded as a later step, so step 8 of the method is not built in this release.

## 4. The method applied

### Step 1: Category set

Ten top-level categories: Food and dining, Transport, Bills, Subscriptions, Entertainment, Shopping, Savings transfers, Health, Travel, Other. Thirty-four subcategories. Every top-level category has one owner, the data lead.

Decision rule check: Other is 8% of spend for the sampled users (illustrative). That is under the 10% line (illustrative), so no new merchants are needed before launch. Recorded as a gap to recheck in the first month. The sample user in step 3 has Other at 12.5%, above the 10% line, so the rule recommends adding merchants for this user first. The PM decides to ship, and the gap is recorded.

### Step 2: Enrichment

- Of 1,000 sampled transactions, 958 were categorised automatically: 958 / 1,000 = 95.8%. Above the 95% target (illustrative).
- Hand check of 200 transactions: 186 correct. 186 / 200 = 93%. Above the 90% target (illustrative).

Decision: Unknown is not the largest category for any sampled user, so the insight is shown.

### Step 3: Triggers, applied to one sample user

Monthly spend this month: 2,400 units. The table below was built before a 320 Shopping charge posted, so Shopping is not in it.

| Category | Amount | Share of spend |
|---|---|---|
| Bills | 720 | 30.0% |
| Food and dining | 780 | 32.5% |
| Transport | 300 | 12.5% |
| Other | 300 | 12.5% |
| Subscriptions | 180 | 7.5% |
| Entertainment | 120 | 5.0% |
| **Total** | **2,400** | **100.0%** |

Triggers:

| Trigger | Test | Result |
|---|---|---|
| Share of spend | Food 32.5% is above 30% | Fires: "Food and dining is 33% of spend this month" |
| Month-on-month rise | Food last month 620. (780 - 620) / 620 = 25.8%, which is above 20% | Fires: "Food is up 26% on last month" |
| Subscriptions | 7.5% is above 5% | Fires: "Subscriptions are 8% of spend" |
| Peer gap | Food 780 against group average 600: 780 / 600 = 1.30, so 30% above | Fires: "Food is 30% above peers in your city and age group" |

Decision: four triggers fire, and three of them concern the same category. The rule in section 3 allows one trigger per category per week. The share-of-spend message shows, because its action is a budget, and the rule for several triggers in one category puts that first. The rise and peer messages wait until next week.

### Step 4: Unusual charge

Shopping history, last six transactions: 40, 55, 35, 60, 50, 45 units.

- Mean: (40 + 55 + 35 + 60 + 50 + 45) / 6 = 285 / 6 = 47.5
- Deviations from the mean: -7.5, 7.5, -12.5, 12.5, 2.5, -2.5
- Squares: 56.25, 56.25, 156.25, 156.25, 6.25, 6.25. Sum 437.5.
- Population standard deviation: square root of (437.5 / 6) = square root of 72.917 = 8.539 (carried unrounded)
- Threshold: 47.5 + 2 x 8.539 = 64.578, shown as 64.6

A Shopping charge of 320 units, posted after the step 3 table was built, is above 64.6. The user has 6 earlier transactions, which meets the 6 needed for the mean and standard deviation rule. It is flagged. Bills are excluded, so the rent-like charge of 720 does not trigger.

Prompt: "This charge is larger than your usual spend in this category. Is it expected?" Options: Expected, or Not me.

### Step 5: Peer comparison

Group: city and age band, 400 users. The illustrative minimum is 400. A group of exactly 400 is at the minimum, not under it, so the group is shown. Group average food spend: 600. The user's 780 is 30% above, and the peer gap trigger fires at 25%.

Privacy: only the group average is shown. The privacy owner has not yet approved the groups. Recorded as a gap.

### Step 6: Budget

Recommended food budget: 75th percentile of the last three months of food spend, with values 520, 620 and 780 (the same history as the month-on-month check in step 3). With three values, the 75th percentile sits halfway between the second and third values: 620 + 0.5 x (780 - 620) = 620 + 80 = 700. No rounding is needed.

The user accepts 700 for next month. On day 22 of that 30-day month, food spend is 560. 560 / 700 = 80%, so the warning alert fires: "80% used, 8 days left." Enforcement: alert only, the first-release default. Owner: the product lead.

### Step 7: Notification budget

Cap: 2 per week (illustrative default). In a later week, with a budget warning at 80% and a repeat unusual-charge alert, the user has five items:

| Priority | Item | Sent this week? |
|---|---|---|
| Outside the cap | Unusual charge alert (320 Shopping charge), with a freeze option | Yes, at once. Not counted against the cap |
| 1 | Budget warning at 80% | Yes, 1 of 2 |
| 2 | Weekly summary | Yes, 2 of 2 |
| 3 | Food share insight | Queued to next week |
| 3 | Subscriptions share insight (8% of spend) | Queued to next week |

The cap is reached, so the triggered insights wait. The security alert did not wait. They expire after two weeks (illustrative) if the cap is still full.

> Privacy check: ask your privacy owner whether combining spending categories, peer groups and notifications uses personal data in a new way, and whether users need to be told.

### Step 8: Nudges

Run at Full pack depth, but the nudge ships in phase 2 by the PM's choice, so it is not built in this release.

| Signal | Nudge pattern | Product option | Check |
|---|---|---|---|
| Savings below 10% of income | "Move a fixed amount each month into savings. You can stop at any time." Benefit: a saved balance. Cost: the amount leaves the spending balance each month. | Savings product | Compliance review of product terms, not started |

The sample user's savings rate is not measured in this data, so the trigger is not tested here (gap). The food share nudge is not used, because the budget feature already gives that action in this release.

### Step 9: Measures

| Measure | Target (illustrative) | Baseline |
|---|---|---|
| Insight view rate (weekly, of monthly active users) | 50% | None yet |
| Budget adoption | 25% of users, 50,000 of 200,000 | None yet |
| Complaints per 1,000 insights | At or below baseline | None yet |
| Retention gap, engaged against not engaged | Measured, not targeted | Measured after 3 months |

No nudge measure in this release.

## 5. The filled design

```markdown
# Spending insights design: home screen insights

**Surface:** home screen. **Decision the user makes:** whether to set a budget for this week.

**Release scope:** budgets and peer comparison in this release. Nudges in phase 2.

**Decision owner:** the PM. **Deputy:** the data lead. **Notification cap owner:** the product lead.

## 1. Category set

| Top level | Subcategories | Example merchants | Owner |
|---|---|---|---|
| Food and dining | Restaurants, delivery, groceries, cafes | Named merchants from the table | Data lead |
| Transport | Fuel, public transit, taxis, parking | Named merchants from the table | Data lead |
| Bills | Utilities, rent, insurance, loan repayments | Named merchants from the table | Data lead |
| Subscriptions | Streaming, software, memberships | Named merchants from the table | Data lead |
| Shopping | Clothing, electronics, home goods | Named merchants from the table | Data lead |
| Entertainment | Cinemas, events, games | Named merchants from the table | Data lead |
| Savings transfers | Transfers to the user's own savings goals | Not applicable | Data lead |
| Health | Pharmacy, clinics, medical tests | Named merchants from the table | Data lead |
| Travel | Flights, hotels, holiday rentals | Named merchants from the table | Data lead |
| Other | Anything unmatched after step 4 | Not applicable | Data lead |

## 2. Enrichment

Steps: clean, match, fall back to the merchant category code, label as Unknown. Coverage: 95.8% of 1,000 sampled transactions (target 95%, illustrative). Accuracy: 93% of 200 hand-checked (target 90%, illustrative).

## 3. Insight triggers

| Trigger | Rule | Example | Action |
|---|---|---|---|
| Share of spend | Above 30% (illustrative) | Food and dining is 33% of spend this month | Set a budget |
| Month-on-month rise | 20% or more (illustrative) | Food is up 26% on last month | Review the category |
| Subscriptions | Above 5% (illustrative) | Subscriptions are 8% of spend | Open the subscription list |
| Peer gap | 25% or more above group (illustrative) | Food is 30% above peers in your city and age group | Set a budget |

One trigger per category per week.

## 4. Unusual charges

Window: 6 months (illustrative). Multiplier: 2 standard deviations (illustrative). Minimum history: 6 transactions for mean and standard deviation, 3 to 5 for median and MAD (illustrative). Excluded: Bills. Route for Not me: the fraud review process. The alert is sent at once and sits outside the notification cap.

## 5. Peer comparison

Groups: city and age band. Minimum group size: 400 users (illustrative, set by the data owner). Approved by privacy owner: not yet. Gap.

## 6. Budgets

Recommended amount: 75th percentile of the last three months, interpolated, rounded up. Alerts: 50%, 80%, 100%. Enforcement: alert only, owner the product lead.

## 7. Notification budget

Cap: 2 per week (illustrative, owner the product lead, to confirm). Security alerts sit outside the cap and go at once. Priority: money at risk first, then the weekly summary, then triggered insights. Expiry: two weeks (illustrative).

## 8. Nudges

Phase 2. Not built in this release.

## 9. Measures

| Measure | Target (illustrative) | Owner | Review date |
|---|---|---|---|
| Insight view rate | 50% | Product lead | 30 days after launch |
| Budget adoption | 25% | Product lead | 30 days after launch |
| Complaints per 1,000 insights | At or below baseline | Support lead | Weekly |
| Retention gap | Measured | Data lead | 3 months after launch |

## 10. Compliance questions (Full pack)

- Does the savings nudge need a terms step before it shows? Ask the compliance owner.
- Does peer comparison need consent from the users in each peer group? Ask the privacy owner.
- Does the nudge wording need to differ by market? Ask the compliance owner for each market.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Notification cap | 2 per week | Placeholder ⚠ |
| Category share trigger | above 30% | Placeholder ⚠ |
| Peer group minimum | 400 users | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- Merchant category code coverage of about 80% is a team estimate. Not checked across 3 months.
- Other is 8% of spend for sampled users. Recheck in month one.
- The 400-user group minimum and the 2-per-week cap are illustrative. The data owner and the product lead need to confirm them.
- The privacy owner has not approved the peer groups.
- Whether insights can be switched off without a release is not decided (Q5 answered: not decided; default used: no).
- Nudges are phase 2. The compliance check is not started. The savings-rate trigger for the savings nudge is untested: savings rate not measured in the sample.
- No team baseline exists for the insight view rate, budget adoption or complaints.
```

## Try it yourself

Paste any of these prompts to run the skill.

1. **Quick check:** "We want to rename the Other category to Miscellaneous on the insights tab. What do I need to decide?"
2. **Standard design:** "Our budgeting app has 500,000 users and 6 months of history. We want monthly category insights and a food budget alert. Which categories and triggers should we start with?"
3. **Full pack:** "We plan a nudge that suggests our savings product when a user's savings are under 10% of income. Draft the design, the measures and the questions for our compliance owner."
