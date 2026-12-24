# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. Replace the figures with the team's own.

Archetype: a hardware product. A team launches a connected air purifier with a companion phone app in 14 days.

## 1. The prompt

> We launch our air purifier in two weeks. Run a pre-mortem on this plan.

## 2. Depth chosen

Picking rule from section 4: Standard analysis for a launch to all users, or one with money or personal data involved. This launch sells to all users and the app collects room air readings, so the agent recommends Standard. The PM accepts.

## 3. The questions

| # | Question | PM's answer |
|---|---|---|
| 1 | What is launching, to whom, and on what date? | A connected air purifier and its app, to all buyers in one country, in 14 days. |
| 2 | Is there a PRD, plan or beta result? | A launch plan, and results from a 200 user beta. |
| 3 | What does failure look like? | Units that stop working after an update, returns above forecast, and bad reviews in the first month. |
| 4 | Who else should have a voice? | Firmware, app, supply, support. The PM gives each view. |
| 5 | Is the launch date fixed, and why? | (not asked at this depth; default used) Not fixed. |

## 4. The method, step by step

### Step 1: Frame the failure

It is 30 days after launch and the launch has failed because many buyers could not pair the purifier and some units stopped working after a software update.

### Step 2: List what went wrong

Walking the seven lenses gives 11 risks after merging duplicates, inside the Standard target of 10 to 20:

1. Firmware update leaves units unusable (Product).
2. Pairing fails on older phones (Customers).
3. Replacement filter stock runs short (Partners).
4. Support is not trained on pairing and firmware faults (Support and operations).
5. Shipping damages the packaging (Delivery).
6. A competitor launches a similar unit in the same month (Business).
7. Reviewers say the unit is too loud (Reputation).
8. Nobody has checked whether the app's room air readings need a privacy review (Reputation and compliance).
9. The forecast return rate of 4% has no baseline (Business).
10. App store review delays the pairing fix (Delivery).
11. The app drains the phone battery (Product).

### Step 3: Sort each risk

| # | Risk | Type | Why |
|---|---|---|---|
| 1 | Firmware update leaves units unusable | Tiger | Two units in the beta stopped working after a test update (evidence) |
| 2 | Pairing fails on older phones | Tiger | 14 of 200 beta users failed to pair |
| 3 | Replacement filter stock short after month 6 | Elephant | Each filter lasts 6 months, so the shortage falls after the first 30 days. The stock plan has not been checked against it |
| 4 | Support not trained | Tiger | Training not yet booked |
| 5 | Shipping damage | Tiger | One pallet test showed a dented corner. Low frequency |
| 6 | Competitor in same month | Paper Tiger | The rival unit is a different size class and is sold in another country (evidence from the competitor's public page) |
| 7 | Noise reviews | Paper Tiger | Lab test: 38 decibels on low, in line with the category range (illustrative) |
| 8 | Privacy review of room readings | Elephant | No one has checked |
| 9 | Return rate of 4% has no baseline | Elephant | No past hardware launch to compare |
| 10 | App store review delays the pairing fix | Tiger | The last two app releases took 5 and 6 days to clear review (illustrative) |
| 11 | App drains the phone battery | Paper Tiger | Beta battery log: median 2% a day (illustrative), small for an app that runs in the background |

Tie-break check: Risk 3 is also an Elephant, because its timing has not been checked against the filter life. Risk 9 could be a Tiger. The check needs finance data and public category reports, which would take more than one day (illustrative threshold), so it stays an Elephant with a dated check. Risk 8 is also an Elephant because nobody has looked.

### Step 4: Score and sort Tigers

Filter timing: each filter lasts 6 months, so replacements fall due after the first 30 days. With 5,000 units sold in the first month and a replacement attach rate of 60% over six months (illustrative), 5,000 x 0.60 = 3,000 filters are needed. Stock is 1,200. Cover = 1,200 / 3,000 = 0.40, or 40%. Because the shortage falls after the 30-day window, the risk is an Elephant with a check, not a Tiger.

Pairing: 14 / 200 = 7% in the beta.

| # | Risk | Likelihood | Effect | Score | Class |
|---|---|---|---|---|---|
| 1 | Firmware update leaves units unusable | 2 | 3 | 6 | Fix before launch (override), because the harm is irreversible for the user |
| 2 | Pairing fails on older phones | 3 | 2 | 6 | Fix before launch |
| 4 | Support not trained | 3 | 2 | 6 | Fix before launch |
| 5 | Shipping damage | 2 | 2 | 4 | Fast follow |
| 10 | App store review delays the pairing fix | 2 | 3 | 6 | Fix before launch (the pairing fix cannot ship without it, and a late fix means launch fails for older phones) |

Bands check: 6 is in the 6 band (the 9 band is not used), and 4 is in the 3 or 4 band (risk 5 only, fast follow). No risk scores 1 or 2. Four Tigers score 6. Tie-break: risk 1 goes first because it is irreversible for the user. Risks 2, 4 and 10 are then ordered by days to fix. Risk 2's fix is ready by day 4, risk 10's fix build goes in for review on day 5 and support training is planned for day 10, so the order is 2, 10, 4. Risk 4 scores likelihood 3 because a day-one support gap is certain by design when training is not booked.

### Step 5: Action plans

Latest date for a fix before launch: 14 - 3 = day 11. Each of the four gets a mitigation, an owner, a date and a "done when" in the filled analysis below.

### Step 6: Elephants

All three Elephants get a question, a cheapest check, an owner and a date of day 5, which is inside the 5 day target. The privacy Elephant touches personal data, so a regulation call-out is added.

### Step 7: Paper Tigers

All three Paper Tigers have a reason and a piece of evidence, so they stay as Paper Tigers.

### Step 8: Revisit

The 14 day lead is shorter than the 2 to 3 weeks recommended, so the revisits are day 7 and day 11.

## 5. The filled analysis

```markdown
# Pre-mortem: connected air purifier and companion app

**Launch date:** day 14. **Audience:** all buyers in one country. **Depth:** Standard.

**Failure story:** It is 30 days after launch and the launch has failed because many buyers could not pair the purifier and some units stopped working after a software update.

**Functions consulted:** Engineering (firmware and app), support and supply, each as the PM's best view, not asked directly. Design and go-to-market: not consulted.

## Tigers (real risks)

| # | Risk | Lens | Evidence | Likelihood | Effect | Score | Class |
|---|---|---|---|---|---|---|---|
| 1 | Firmware update leaves units unusable | Product | 2 of 200 beta units stopped after a test update | 2 | 3 | 6 | Fix before launch (override) |
| 2 | Pairing fails on older phones | Customers | 14 of 200 beta users (7%) failed to pair | 3 | 2 | 6 | Fix before launch |
| 4 | Support not trained on pairing and firmware faults | Support and operations | Training not booked | 3 | 2 | 6 | Fix before launch |
| 5 | Shipping damages packaging | Delivery | One dented corner in a pallet test | 2 | 2 | 4 | Fast follow |
| 10 | App store review delays the pairing fix | Delivery | The last two app releases took 5 and 6 days to clear review (illustrative). Likelihood 2 rests on logic, not a case count | 2 | 3 | 6 | Fix before launch |

## Paper Tigers (overblown concerns)

| Concern | Why it is unlikely or small | Evidence |
|---|---|---|
| Competitor launches a similar unit in the same month | Different size class, sold in another country | Competitor's public product page |
| Reviewers say the unit is too loud | Noise is in the normal range for the category | Lab test: 38 decibels on low (illustrative) |
| The app drains the phone battery | The drain is small for a background app | Beta battery log: median 2% a day (illustrative) |

## Elephants (unspoken worries)

| Worry | Question to answer | Cheapest check | Owner | By when |
|---|---|---|---|---|
| App room air readings may need a privacy review | Does the app collect or share personal data in a new way? | Ask the privacy owner to review the data list | Privacy owner | Day 5 |
| Forecast return rate of 4% has no baseline | Is 4% realistic for a first hardware launch? | Ask finance for returns from any past hardware, and compare with public category reports | Finance lead | Day 5 |
| Replacement filter stock may fall short after month 6 | Does stock cover replacement demand after the first six months? | Supply lead compares the stock plan with the six month filter life and the 60% attach rate (illustrative) | Supply lead | Day 5 |

> Regulation check: ask your compliance owner whether the app's collection of room air readings needs approval or notification in the launch country. This skill does not state the rule.

## Action plans: fix before launch (recommended)

| Risk | Mitigation | Owner | Date | Done when |
|---|---|---|---|---|
| Firmware update leaves units unusable | Stage the update to 1%, then 5%, then all. Add a recovery mode on the unit. Test rollback on 20 units | Firmware lead | Day 11 | Rollback works on 20 of 20 test units |
| Pairing fails on older phones | Fix the pairing step for older phone versions. Add a manual pairing code. The fix is in the build submitted on day 5 | App lead | Day 4 (fix ready). Retest by day 11 | Pairing fails on fewer than 2% of a 100 user retest by day 11 (illustrative) |
| App store review delays the pairing fix | Submit the pairing fix build for review by day 5 and ask for the fastest review route. Keep the current build live as the fallback | App lead | Day 11 | The pairing fix build is approved and live in the store |
| Support not trained | Run a 2 hour training and write answers for pairing and recovery mode | Support lead | Day 10 | All agents on the rota have passed a short quiz |

## Fast follow and track

| Risk | Class | Owner | Review date |
|---|---|---|---|
| Shipping damages packaging | Fast follow | Logistics lead | Day 30 |

## Choices recorded

- None. The PM kept every recommended class.

## Revisit dates

- Day 7 (the 2 to 3 week point is not possible with a 14 day lead).
- Day 11, three days before launch.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Risk count | 10 to 20 at Standard | Placeholder ⚠ |
| Revisit cadence | 2 to 3 weeks before launch | Placeholder ⚠ |
| Fast follow window | Within 30 days | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- Q5 not asked (not asked at this depth; default used): the launch date is treated as not fixed.
- No team round was held for each function. The PM gave each view.
- No design or go-to-market view was given. Both are open.
- The beta of 200 users may not match the buyers. The pairing and firmware figures come from it.
- The 60% filter attach rate, the 38 decibel figure, the store review times and the 2% battery figure are illustrative. Replace them with the team's own.
- Return rate baseline unknown until finance replies.
```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Small launch:** "We are adding a dark mode to our app next week. Run a quick pre-mortem."
2. **Launch with a partner:** "We launch a co-branded subscription box with a delivery partner in 3 weeks. Run a pre-mortem and check what we might be ignoring."
3. **Hard to reverse:** "We are migrating all customer accounts to a new platform on a fixed date set by a contract. Run a full pre-mortem."
