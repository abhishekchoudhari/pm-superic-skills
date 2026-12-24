# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The 12% plan-limit rate, the benefit values, the platform fee and every price are illustrative, and amounts are in your currency. Replace them with the team's own figures.

Archetype: a consumer meal planning app with 400,000 monthly active users, all on the free tier today. It adds a paid tier and reduces the free limit on saved plans.

## 1. The prompt

> We want a paid tier for our meal planning app. Free users keep hitting the saved plan limit. Design the tiers, the upgrade path, the migration of the users who are already over the new limit, and how we test it.

## 2. Depth offered and chosen

The agent offers the depth menu, with Quick as the default:

- Quick check, about 5 minutes: one tier table, the feature gate list, one upgrade trigger.
- Standard design, about 15 to 20 minutes: tiers, gates, bundle economics, upgrade path, trial, churn, migration and test plan.
- Full pack, 30 minutes or more: Standard plus the cohort dashboard specification, the migration notice draft and the holdout test design.

The change reduces a free allowance for existing users, so the change class is Major, which maps to Full pack. The agent recommends the Full pack. The PM chooses **Standard design**. The design therefore has no cohort dashboard specification and no notice draft. Both go in the gaps list.

## 3. The five questions

| # | Question | PM's answer |
|---|---|---|
| 1 | What product is this, and who is the paying user, in one sentence? | A meal planning app for households. The paying user is a household that plans meals more than once a week. |
| 2 | What do free users hit today? | The limit of five saved plans. The team proposes three. |
| 3 | How many active users are there, and how many already pay? | 400,000 monthly active users. None pay. |
| 4 | Is there an existing price, tier or limit that users will move from? (answered from context) | Yes. The free limit is five saved plans today. |
| 5 | Target date for the first paid tier to go live? (not asked at this depth; default used) | Not yet set. Default: at least 60 to 90 days after launch (illustrative), so trust is built first. |

## 4. Change class and positioning

**Change type:** a new paid tier, plus a reduction in the free allowance from five saved plans to three. The free allowance reduction affects existing users, so the class is **Major**.

**Positioning:** value-first. The benefit is time saved and money not wasted on duplicate purchases. The group is broad, and the users compare the price with that benefit.

**Tier count:** two, free and Plus.

## 5. Feature gates

| Feature | Free | Plus | Cost to provide per user per month | Perceived value | Drives upgrade |
|---|---|---|---|---|---|
| One active plan, recipes, shopping list (core job) | Available | Available | 0.00 (illustrative) | High | No. Core job, always free |
| Saved plans | Limited: 3 | Available: unlimited | 0.00 | High | Yes |
| Household members on one plan | Limited: 1 | Limited: up to 4 | 0.00 | Medium | Yes, for households |
| Recipe import from websites | Limited: 5 a month | Available | 0.00 | Medium | No |
| Pantry tracking | Not available | Premium-only | 0.30 (illustrative) | High | Yes |
| Nutrition summary | Not available | Premium-only | 0.30 (illustrative) | Medium | No |

Check: Plus includes every free feature and more. No gap in the matrix. Plus cost to provide: 0.30 + 0.30 = 0.60 per user per month (illustrative).

## 6. Friction boundary

The agent checks two things.

1. The free tier still delivers the core job. A free user can keep one active plan, the recipes and the shopping list with no limit.
2. The limit is met often enough. Last month, 12% of monthly active users (illustrative) tried to save a fourth plan, which the new limit of three would stop: 400,000 × 12% = 48,000 users. This figure comes from last month's analytics and is not yet checked against the event log.

The boundary sits at the saved plan limit.

## 7. Bundle economics

**Target user:** a household that plans more than once a week.

| Benefit | Calculation | Value per month |
|---|---|---|
| Duplicate purchases avoided (team estimate, not yet measured) | 2 items a week × 3 × 52 weeks ÷ 12 months | 26.00 |
| Time saved on re-planning (team estimate, not yet measured) | 1.5 hours a month × 12 an hour | 18.00 |
| **Total benefit** | 26.00 + 18.00 | **44.00** |

**Net benefit:** 44.00 minus 4.99 price = **39.01 per month** (using the team estimates).

**Share of target users with positive net benefit:** not measured. Gap. The bundle is positive only if the measured benefit is above 4.99 for at least half of target users (illustrative threshold).

**Net margin per paying user:** 4.99 price minus 0.75 platform fee (15% of price, illustrative) minus 0.60 cost to provide = **3.64 per month**. Check: 4.99 minus 0.75 = 4.24. 4.24 minus 0.60 = 3.64.

## 8. Price and anchoring

- Plus monthly: 4.99.
- Launch price derivation: the monthly benefit for the target household is 44.00 (section 7, team estimates), before the price is taken off. The 10% to 30% band (illustrative) gives 4.40 to 13.20 (0.10 x 44.00 and 0.30 x 44.00). 4.99 is 11.3% of 44.00 (4.99 divided by 44.00 is 0.113), inside the band. The 44.00 is an average for the target household, not a median, and willingness to pay is not measured (gaps).
- Margin floor: 3.64 / 4.99 = 72.9% of price on monthly, and 2.37 / 3.49 = 67.9% on annual (2.37 is 3.49 minus a 15% platform fee of about 0.52 minus 0.60 cost to provide). Both are above the 50% floor (illustrative).
- Plus annual: 41.88. The annual price is shown as its effective monthly equivalent of 3.49.
- Check: 12 monthly payments of 4.99 are 59.88. 59.88 minus 41.88 = 18.00. 18.00 ÷ 59.88 = 30.06%, so the annual price is a 30% discount (illustrative).

**Pricing page value lines:**
- Free: "Keep one active plan, your recipes and your shopping list. Free, always."
- Plus: "Keep every plan you have made, plan for four at home, and see what is in your pantry."

**Price test:** launch at 4.99. Test 5.99 against it, at the same time on similar users.

- Baseline conversion at the paywall p = 5.0% (illustrative). At 5.99 the conversion that matches first-month value is 0.05 x 4.99 / 5.99 = 4.17%. The drop that would flip the decision is d = 5.00% minus 4.17% = 0.83 points.
- Sample per arm = 16 x 0.05 x 0.95 / 0.0083 squared = 0.76 / 0.0000689 = about 11,000 exposed users. Setting it from a 1 point lift would give 7,600, which is too few to see a drop of 0.83 points reliably.
- Exposure: 48,000 users a month reach the paywall (section 6), so 4 weeks gives about 44,000 exposed, 22,000 per arm. That is above 11,000, and 4 weeks meets the minimum.
- Read dates: first-month value is read at week 8 (4 weeks of enrolment plus one month for the last exposed user). Three-month retention is read at week 17 (4 weeks plus 13 weeks).
- Retention guard: about 1,100 paying users per arm (5% of 22,000). The smallest retention gap the arms can show at r = 70% is the square root of 16 x 0.70 x 0.30 / 1,100 = square root of 0.00305 = 5.5 points. A smaller gap is directional.

| Arm | Conversion | Price | First-month value per exposed user | Three-month retention | Value with retention |
|---|---|---|---|---|---|
| 4.99 | 5.0% | 4.99 | 5.0% × 4.99 = 0.2495 | 70% | 0.2495 × 70% = 0.1747 (17.47 per 100) |
| 5.99 | 3.6% | 5.99 | 3.6% × 5.99 = 0.2156 | 72% | 0.2156 × 72% = 0.1553 (15.53 per 100) |

In this worked calculation 4.99 gives the higher first-month value per exposed user, and 3.6% is below the 4.17% break-even conversion. The retention gap of 2 points is inside the 5.5 point detectable gap, so it is directional. The 5.99 arm is not yet tested, so the figures above are a worked calculation, not a result.

## 9. Upgrade path

| Trigger | Message (value-first) | Message (feature-first) | Timing | Test |
|---|---|---|---|---|
| Fourth saved plan attempt | "Keep every plan you have made. Plus keeps them all." | "Unlimited saved plans, with Plus." | After 45 days of active use (illustrative) | Message test |
| Second household member added on the free plan | "Cook for the whole household. Plus adds up to four people." | "Up to four household members, with Plus." | After 45 days of active use (illustrative) | Trigger test, second |

Primary trigger: the fourth saved plan attempt. It is the most frequent friction point (step 6).

## 10. Trial and entry

- Trial: 14 days (illustrative), no payment method required.
- Eligibility: accounts at least 7 days old (illustrative), to limit repeated trials.
- Reminder on day 10: "Your trial ends in 4 days. You have saved 3 plans and tracked 11 pantry items."
- Statement descriptor: the plan name, so the first charge after the trial is recognisable.

Decision: test a 14-day no-card trial against a 14-day card-required trial. Decide on paying users per 100 eligible users, not on conversion alone. The test is in the test plan below.

## 11. Churn and cancellation

| Signal | Intervention |
|---|---|
| No login for 14 days (illustrative) | "You have 2 plans you have not opened. Plus keeps all your plans in one place." |
| Payment failed | Prompt to update the payment method, with a 7-day grace period (illustrative) during which paid features stay on |
| Only Plus recipe import used | Show the pantry tracking feature with one example |
| Opened the cancel page | Show the plans and pantry items used this month. Then offer a pause. No lower paid tier exists in this design, so the downgrade step is skipped |

The retention discount is offered once per user lifetime and is not in this design, because the team has no baseline for it yet (gap).

## 12. Migration of existing users

**Change class:** free allowance reduced from five saved plans to three.

**Users affected:** 48,000 free users hold four or five saved plans. That is 12% of 400,000 monthly active users. The figure assumes everyone who tried to save a fourth plan last month now holds four or five (illustrative, not yet checked against the plan counts).

**Rules:**
- Notice goes out 30 days before the change (illustrative).
- Affected users keep five saved plans for 90 days after the change (illustrative grandfather period). After 90 days, the limit of three applies to new saves.
- Nobody loses a saved plan. After the 90 days, a user who still has four or five plans keeps them all, but cannot save a new plan until the count is below three, or until they upgrade.
- Support is briefed 5 working days before the notice (illustrative), with answers on the 5 plan limit, the 90-day period and how to upgrade.
- The team records each affected user and the date their grandfather period ends.

## 13. Test plan

| Question | Arms | Sample size | Start and end | Decision rule | Owner |
|---|---|---|---|---|---|
| Which price gives more first-month value per exposed user? | 4.99 and 5.99, at the same time | About 11,000 exposed per arm, from a break-even drop of 0.83 points (p = 5.0%, illustrative) | Enrol weeks 1 to 4. Read first-month value at week 8 and retention at week 17 | Keep the higher first-month value per exposed user. Keep 4.99 if the gap is within noise. Retention gap under 5.5 points is directional | Growth lead |
| Which prompt converts better at the fourth plan attempt? | Value-first and feature-first | About 7,600 prompts per arm, to see a 1 point change on a 5% baseline (16 x 0.05 x 0.95 / 0.01 squared, illustrative) | Enrol weeks 1 to 4. Read at week 8, once the last prompted user has had a month | Higher conversion, with no rise in cancellations | Growth lead |
| Which trial gives more paying users per 100 eligible? | 14-day no-card and 14-day card-required | About 12,500 eligible per arm, to see a 0.5 point change on a 2% baseline (16 x 0.02 x 0.98 / 0.005 squared, illustrative) | Enrol weeks 1 to 4. Read at week 7, after the last trial has ended and a week has passed for first payment, then read retention after its window | Paying users per 100 eligible | Growth lead |

Holdout: 10% of eligible users (40,000 users, illustrative) see no prompt for the first 8 weeks. Read retention against them once the last exposed user has completed its window.

## 14. Metrics

| Metric | Baseline | 6-month target | 18-month target |
|---|---|---|---|
| Paying users | 0 | 12,000 (3% of 400,000, illustrative) | Team baseline needed |
| Net margin per paying user | Not yet measured | 3.26 blended (3.64 monthly plan, 2.37 annual plan, 30% on annual: 0.70 × 3.64 + 0.30 × 2.37 = 3.26) | Team baseline needed |
| Monthly net margin from paying users | 0 | 12,000 × 3.26 = 39,120 | Team baseline needed |
| Annual share of paying users | 0 | 30% (illustrative) | 30% or more |
| Paid third-month retention | Not yet measured | Above 75% (illustrative) | Above 75% (illustrative) |
| Free first-month retention | Team baseline needed | Set from your own baseline | Set from your own baseline |
| Share of paying users who used no paid feature last month | Not yet measured | Set from the first 3 months, review a rise | Team baseline needed |
| Complaints and refunds within 30 days of trial conversion, per 100 conversions | Not yet measured | Set from the first 3 months, review a rise | Team baseline needed |

Check: 12,000 × 30% = 3,600 annual subscribers at six months (illustrative).

## 15. Regulatory claims touched

The PM pastes the three statements from the app's product governance assessment that this change could touch. The product team wrote the assessment and compliance reviewed it (illustrative). The agent marks each one from evidence already in this design and states no rule.

| Statement in current assessment | Mark | Evidence in this design |
|---|---|---|
| "Free users keep the features they have" | No longer true | Free saved plan limit falls from 5 to 3 for 48,000 users. Nobody loses a saved plan, and the 90-day grandfather period applies (section 12) |
| "Same price for all users" | No longer true during the price test | 4.99 and 5.99 shown to similar users for 4 weeks (section 13) |
| "The product gives fair value to its target market" | Unknown | Net benefit of 39.01 rests on unmeasured team estimates, and the share of target users with positive net benefit is not measured (section 7). Net margin 3.64 per paying user |

No tier exists to steer users to another, so there is no steering tier to check.

## 16. Output (filled template)

```markdown
# Tier design: meal planning app

**Product and paying user:** A meal planning app. The paying user is a household that plans meals more than once a week.

**Change type and class:** Major. New paid tier, and the free saved plan limit is reduced from 5 to 3, which affects 48,000 existing users.

**Positioning:** Value-first. The benefit is time saved and fewer duplicate purchases. The group is broad.

**Decision owner:** the PM. **Deputy:** the growth lead.

## 1. Tiers and prices

| Tier | Monthly | Annual (effective monthly) | Value line for the pricing page | Role |
|---|---|---|---|---|
| Free | 0 | Not applicable | Keep one active plan, your recipes and your shopping list. Free, always. | Trust and entry |
| Plus | 4.99 | 41.88 (3.49 a month) | Keep every plan you have made, plan for four at home, and see what is in your pantry. | Primary paid tier |

## 2. Feature gates

| Feature | Free | Paid tier (Plus) | Cost to provide | Perceived value | Drives upgrade |
|---|---|---|---|---|---|
| Core job | Available | Available | 0.00 | High | No |
| Saved plans | Limited: 3 | Unlimited | 0.00 | High | Yes |
| Household members | Limited: 1 | Up to 4 | 0.00 | Medium | Yes |
| Recipe import | Limited: 5 a month | Available | 0.00 | Medium | No |
| Pantry tracking | Not available | Available | 0.30 | High | Yes |
| Nutrition summary | Not available | Available | 0.30 | Medium | No |

## 3. Bundle economics

- Target user: a household that plans more than once a week.
- Monthly benefit: duplicate purchases avoided 26.00 (team estimate); time saved 18.00 (team estimate). Total 44.00.
- Net benefit: 39.01 (using team estimates, not yet measured).
- Share of target users with positive net benefit: not measured.
- Net margin per paying user: 3.64 (4.99 minus 0.75 platform fee minus 0.60 cost to provide).

## 4. Upgrade path

| Trigger | Message (value-first) | Message (feature-first) | Timing rule | Test |
|---|---|---|---|---|
| Fourth saved plan attempt | Keep every plan you have made. Plus keeps them all. | Unlimited saved plans, with Plus. | After 45 days of active use | Message test |
| Second household member | Cook for the whole household. Plus adds up to four people. | Up to four household members, with Plus. | After 45 days of active use | Trigger test |

## 5. Trial and entry

- Trial: 14 days, no payment method. Test against a 14-day card-required trial.
- Eligibility: accounts at least 7 days old.
- Reminder on day 10: shows the plans saved and pantry items tracked in the trial.
- Statement descriptor: the plan name.

## 6. Churn and cancellation

| Signal | Intervention |
|---|---|
| No login for 14 days | Show two unopened plans and what Plus keeps |
| Payment failed | Update prompt, 7-day grace period |
| Only recipe import used | Show pantry tracking with one example |

Pre-cancellation flow: show the plans and pantry items used this month, then offer a pause.

## 7. Migration of existing users

- Change class: free allowance reduced from 5 to 3 saved plans.
- Users affected: 48,000 (12% of 400,000 monthly active users).
- Notice date: 30 days before the change. Grandfather end: 90 days after the change.
- Mapping rule: nobody loses a saved plan. Affected users keep five for 90 days. After that they keep every saved plan but cannot save a new one until they are below three, or until they upgrade.
- Support briefed on: the limit, the 90-day period, how to upgrade. Briefed 5 working days before the notice.

## 8. Test plan

| Question | Arms | Sample size (and how it was set) | Start, end and read date | Decision rule | Owner |
|---|---|---|---|---|---|
| Price | 4.99 and 5.99 | About 11,000 per arm (break-even drop 0.83 points) | Enrol weeks 1 to 4, read weeks 8 and 17 | Higher first-month value per exposed user; retention directional under 5.5 points | Growth lead |
| Prompt | Value-first and feature-first | About 7,600 per arm | Enrol weeks 1 to 4, read week 8 | Higher conversion, no rise in cancellations | Growth lead |
| Trial | No-card and card-required | About 12,500 per arm | Enrol weeks 1 to 4, read week 7 | Paying users per 100 eligible, then retention after its window | Growth lead |

Holdout: 10% of eligible users, no prompts for 8 weeks.

## 9. Metrics

| Metric | Baseline | 6-month target | 18-month target |
|---|---|---|---|
| Paying users | 0 | 12,000 | Team baseline needed |
| Net margin per paying user | Not yet measured | 3.26 blended | Team baseline needed |
| Paid third-month retention | Not yet measured | Above 75% | Above 75% |
| Annual share | 0 | 30% | 30% or more |
| Share paying without using a paid feature | Not yet measured | Set from first 3 months | Team baseline needed |
| Complaints and refunds within 30 days of trial conversion | Not yet measured | Set from first 3 months | Team baseline needed |

## 10. Regulatory claims touched

Assessment owner: the product team, with compliance reviewing.

| Statement in current assessment | Still true / no longer true / unknown | Evidence in this design |
|---|---|---|
| "Free users keep the features they have" | No longer true | Free limit 5 to 3 for 48,000 users; no saved plan lost; 90-day grandfather (section 7) |
| "Same price for all users" | No longer true during the price test | 4.99 and 5.99 to similar users for 4 weeks (section 8) |
| "The product gives fair value to its target market" | Unknown | Net benefit 39.01 from unmeasured estimates; share with positive net benefit not measured (section 3) |

## Numbers used
| Number | Value | Source |
|---|---|---|
| Annual discount | 20 to 30% | Placeholder ⚠ |
| Trial length | 7 or 14 days | Placeholder ⚠ |
| Minimum margin | Net margin 50% of price or more | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- Plan attempt rate (12%) is from last month's analytics and is not checked against the event log.
- Benefit values (18 and 26) are team estimates and are not measured.
- Share of target users with positive net benefit is not measured.
- Platform fee (15%) and cost to provide (0.60) are illustrative.
- Price test not run. The 5.99 arm is a worked calculation, not a result. The 5.0% baseline conversion is illustrative, so the sample size must be reset from the real baseline.
- Trial design not chosen. The two options are untested.
- Notice not drafted. Full pack was not chosen, so no notice draft, cohort dashboard specification or holdout design detail.
- Retention baselines not known.
- The assessment owner has not yet decided on the two statements marked no longer true.
- Decision owner and deputy are named as roles only, not people.
```

## 17. Try it yourself

Paste any of these prompts to run the skill.

1. **Small change:** "We are cutting the price of our annual plan from 40 to 36 for new users only. Existing annual users keep 40. Is this worth testing?"
2. **Medium change:** "We want to add a paid tier to our habit tracking app. Free users keep the core tracker and the weekly summary. Paid adds reminders by time of day and history beyond 30 days. Design it."
3. **Major change in the middle of a rollout:** "Our paid tier has 8,000 subscribers. We want to move the export feature from paid to the top tier only. Show me the migration plan and the notice timing."
