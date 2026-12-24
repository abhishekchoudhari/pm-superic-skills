# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. Every threshold, cap and window is illustrative. Replace it with the team's own figure.

Archetype: a subscription meal-planning app with 60,000 active users. The app sells a monthly plan, and a household can share one weekly meal plan. All amounts are in your currency.

## 1. The prompt

> We want to add a referral programme to the app. Should we do one, and how should it work?

## 2. Depth offered and chosen

The agent offers the depth menu:

- Quick check, about 5 minutes: fit score, one incentive, the qualifying event, one economics line.
- Standard plan, about 15 to 20 minutes: all nine method steps and the output template.
- Full pack, 30 minutes or more: Standard plus a holdout design with its break-even and a metric definition sheet.

The agent recommends Full pack, because the programme changes how the credit system works (section 4 rule). The PM chooses **Full pack**. The Step 9 holdout is the test plan, and the Step 8 formulas serve as the metric definition sheet.

## 3. The five questions

| # | Question | PM's answer |
|---|---|---|
| 1 | What does the product do, and what would a user tell a friend about? | Plans weekly meals and a shopping list. Users tell friends about recipes and about the shared household plan. |
| 2 | What is the value moment? | The first saved weekly plan. Most new users save one in week one (team figure to confirm). |
| 3 | What does an active user cost through paid and other channels? | Paid search and social: 18.00 per active user (the team's figure for last quarter). Content: 12.00 per active user (estimate, not measured; see gaps). |
| 4 | How much can you pay per referred active user? | Up to 12 per referred active user. |
| 5 | Are any reward types off limits? | No. The PM asks for non-cash rewards first. |

Active user is defined as: used the app on day 30 after sign-up (illustrative definition, see gaps). Steps 3, 7 and 9 all use this window.

## 4. Step 1: Fit test

| Question | Answer | Point |
|---|---|---|
| Does the product get more useful when a friend joins? | Yes. A household plan works better when a partner joins the shared plan. | 1 |
| Do users already invite people, or talk about the product, without being asked? | Yes. Users already send recipes to friends. | 1 |
| Does a new user reach the value moment within the first week? | Yes. Most new users save a plan in week one. | 1 |
| Is 30-day retention of new users at or above the team baseline? | No. 31% against a team baseline of 35% (illustrative). | 0 |
| Can the reward per referred active user stay below the paid cost per active user? | Yes. The target is 12 against 18.00 paid. | 1 |

Score: 4 of 5. **Build.** The retention gap is recorded as a risk to watch, not a blocker.

## 5. Steps 2 to 9 applied

### Step 2: Incentive design

- Shape: two-sided, non-cash.
- Referrer reward: 4 of account credit, once the referee qualifies.
- Referee reward: 4 of account credit, once the referee qualifies.
- Cap: 5 qualified rewards per referrer per month (illustrative).
- Reward cost: account credit is booked at its face value, 4 per reward. Finance to confirm that this is the right margin cost (see gaps).

Why two-sided: a new user needs a reason to start a plan, and a shared credit makes the offer feel fair to both people.

> Regulation check: ask your compliance owner whether a reward offer needs published terms, disclosure or a promotion notice in each market where it will be live. This skill does not state the rule.

### Step 3: Qualifying event and timing

- Event: the referee saves their first weekly plan within 14 days of sign-up (illustrative).
- Trigger: value moment. The team rejected a sign-up trigger, because sign-up alone creates many accounts that never plan a meal.
- Hold window: 48 hours after the qualifying event before payout (illustrative).
- Active user for the economics and the holdout read: active on day 30 after sign-up (Step 7).
- Invite page line: "You and your friend each get 4 credit when your friend saves their first weekly plan."

### Step 4: Moment to ask

- Ask after the referrer saves their third weekly plan. That is a success state (illustrative).
- Not asked during onboarding, and not after a payment failure.
- Frequency cap: once every 14 days (illustrative).
- The invite stays always available in the profile menu.

### Step 5: Sharing flow

1. The referrer taps "Invite a friend" from the profile menu or after saving a plan.
2. The app creates a link with an 8-character code, for example a link ending in /r/K7M2QX9D.
3. The share sheet opens with a message the referrer can edit: "Try my weekly meal plans. We both get 4 credit."
4. The friend opens the link, and the landing page states the offer and the qualifying event in one sentence.
5. The friend installs and signs up. Deferred attribution is tested on both platforms before launch.
6. The friend saves a first weekly plan. The 48-hour hold starts.
7. Both users see "pending", then "credited".

Friction checks: the team found that the share button is hidden in the profile menu for 40% of users (illustrative). The fix is to add a share entry after a saved plan, which is the trigger in Step 4.

### Step 6: Abuse guardrails

| Pattern | Signal | Control | Review path |
|---|---|---|---|
| Self-referral | Same device or same payment card on both accounts | Hold the reward and review | Support reviews within 2 working days (illustrative) |
| Bulk fake sign-ups | Attempts above the cap: more than 5 qualifying events for one referrer in a month, counted before the cap applies | Cap at 5 rewards per month (illustrative); review referrers far above the peer median | Trust team reviews the weekly list |
| Circular referrals | A invites B, and B invites A | Hold the reverse reward | Automatic |
| Disposable email | Temporary email domain on the referee account | Hold the reward for review | Trust team reviews the hold queue |
| Reused account | Referee already had an account | No reward. Checked when the link is used. | Automatic |

Clawback: a reversed referral reverses both rewards. Rewards already spent are recorded as losses, and the referrer's rewards pause until review.

Plan for the tests: measure false holds in the first month. If more than a set share of held rewards are later released (team sets the share), loosen the disposable email control.

### Step 7: Economics

Quarterly results (invented):

| Item | Calculation | Value |
|---|---|---|
| Gross rewards paid | 4,500 qualified referrals x 2 rewards x 4 | 36,000 |
| Recovered by clawback | 300 rewards reversed x 4 | minus 1,200 |
| Delivery cost | 9,000 rewards x 0.10 | 900 |
| Unrecovered abuse loss outside rewards paid | The 150 rewards spent before review are already in gross rewards paid | 0 |
| Cost of abuse checks | Not yet measured (see gaps) | 0 |
| **Total programme cost** | 36,000 minus 1,200, plus 900 | **35,700** |
| Referred users active at day 30 | Given | 3,600 |
| **Cost per referred active user** | 35,700 divided by 3,600 | **9.92** |
| Paid channel, same definition | Given | 18.00 |
| Content channel, same definition | Estimate | 12.00 |

Reading the result: referral is 8.08 cheaper per active user than paid ((18.00 minus 9.92) divided by 18.00 = 45%). It is 2.08 cheaper than content ((12.00 minus 9.92) divided by 12.00 = 17%).

The result is not yet enough to scale. The 9.92 counts every referred user, including those who would have joined without the programme. The holdout in Step 9 measures that.

Break-even for the holdout, on the same window as the holdout read: the holdout read covers one full quarter of eligible sign-ups, with each user's active status taken at day 30. To beat the paid cost of 18.00 over that quarter, the programme needs at least 1,984 incremental active users (35,700 divided by 18.00 = 1,983.3, rounded up).

### Step 8: Metrics

| Metric | Calculation | Value |
|---|---|---|
| Referral share rate | 9,000 sharers divided by 60,000 active users | 15% |
| Invites per sharer | 45,000 invites divided by 9,000 sharers | 5.0 |
| Invite-to-sign-up rate | 9,000 sign-ups divided by 45,000 invites | 20% |
| Qualified rate | 4,500 qualified divided by 9,000 sign-ups | 50% |
| Viral coefficient (K), quarter | Referral share rate 0.15 x invites per sharer 5.0 x invite-to-sign-up rate 0.20 | 0.15 |
| Referral share of new users | 9,000 referred sign-ups divided by 30,000 new sign-ups | 30% |
| Reversal rate | 300 rewards clawed back divided by 9,000 rewards paid | 3.3% |
| Cost per referred active user | Step 7 | 9.92 |

Reading K: 0.15 means every 100 active users bring about 15 referred sign-ups in the quarter. That adds growth but cannot sustain it alone.

### Step 9: Tests

| Test | Design | Decision rule | Read date |
|---|---|---|---|
| Holdout | 10% of eligible users (6,000 of 60,000) see no programme | Scale only if incremental cost per active user is below 18.00 over the quarter. That needs at least 1,984 incremental active users (55% of the 3,600 referred active users), each read at day 30. | After one full quarter of eligible sign-ups, each user read at day 30 |
| Reward size | Split eligible users between 4 and 6 per side | Pick the size with the lower cost per active user, if the difference holds | After 30 days |
| Trigger timing | Not run. The value-moment trigger is the default. | Not applicable this quarter | Not applicable |

The manual pilot was not run, because the fit score was 4 of 5. The holdout is the recommended test before scaling.

### Output template (filled)

```markdown
## Referral Program Design: meal-planning app

**Fit score:** 4 of 5. Build. Risk to watch: 30-day retention 31%, below the 35% team baseline (illustrative).

**Decision owner:** Head of Growth.

### Incentive
- Shape: two-sided, non-cash
- Referrer reward: 4 account credit per qualified referral, 0.10 delivery cost
- Referee reward: 4 account credit per qualified referral, 0.10 delivery cost
- Cap per referrer per period: 5 qualified rewards per month (illustrative)

### Qualifying event and timing
- Event: saves a first weekly plan within 14 days of sign-up
- Trigger: value moment
- Hold window before payout: 48 hours (illustrative)

### Moment to ask and sharing flow
- Ask after: third saved weekly plan
- Frequency cap: once every 14 days (illustrative)
- Invite entry points: after a saved plan; profile menu
- Link format and code length: /r/ path plus an 8-character code
- Attribution through install: deferred attribution, tested on both platforms

### Abuse guardrails

| Pattern | Signal | Control | Review path |
|---|---|---|---|
| Self-referral | Same device or payment card | Hold reward and review | Support, 2 working days (illustrative) |
| Bulk fake sign-ups | Attempts above the cap of 5 per month | Cap, and review above peer median | Trust team, weekly |
| Circular referrals | A invites B, and B invites A | Hold reverse reward | Automatic |
| Disposable email | Temporary email domain | Hold for review | Trust team, hold queue |

### Economics
- Cost per referred active user: 9.92 (total programme cost 35,700 divided by 3,600 referred users active at day 30)
- Comparison channel: paid, 18.00. Content, 12.00 (estimate)
- Holdout incremental cost: not yet run. Break-even at 1,984 incremental active users on the day-30 window.

### Metrics

| Metric | Formula | Target or read | Baseline |
|---|---|---|---|
| Referral share rate | Sharers divided by active users | Read: 15% this quarter | Not set |
| Viral coefficient (K) | Referral share rate x invites per sharer x invite-to-sign-up | 0.15 this quarter | Not set |
| Reversal rate | Clawed back divided by paid | 3.3% | Not set |

### Tests

| Test | Design | Decision rule | Read date |
|---|---|---|---|
| Holdout | 10% of eligible users, no programme | Incremental cost below 18.00 over the quarter (1,984 incremental active users, day-30 read) | After one full quarter, each user read at day 30 |
| Reward size | 4 against 6 per side | Lower cost per active user, if the difference holds | After 30 days |

## Numbers used
| Number | Value | Source |
|---|---|---|
| Reward hold | 48 hours | Placeholder ⚠ |
| Prompt cap | once every 14 days | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

### Gaps and unknowns
- Content channel cost of 12.00 is an estimate, not measured.
- The 35% retention baseline and the 31% figure are illustrative until the team confirms them.
- Holdout not run. The 9.92 counts users who would have joined anyway.
- Cost of abuse checks is not in the 9.92 total. Add it when the team has a figure.
- 90-day retention of referred users against paid users is not measured.
- Active user definition (day 30) is illustrative and needs the team's own definition.
- Account credit is booked at face value. Finance to confirm the margin cost.
- Caps (5 per month), hold window (48 hours) and review times are illustrative.
- Reward budget approver not named.
```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Business software:** "We run a shared team calendar tool. Should we give both the inviter and the invited colleague a free month when the colleague adds their first event?"
2. **Marketplace:** "We run a tutoring marketplace. Tutors want to bring in students. Which incentive should we use, and when should it pay?"
3. **Troubleshooting:** "Our referral programme brings 40% of new sign-ups, but cost per active user is higher than paid. What is wrong, and what should we check first?"
