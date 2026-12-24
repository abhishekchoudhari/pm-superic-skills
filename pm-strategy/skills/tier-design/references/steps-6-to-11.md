# Tier design: steps 6 to 11 in full

This file holds the full method for upgrade path and trigger moments (step 6), free trial and entry path (step 7), churn and cancellation (step 8), migration of existing users (step 9), testing the design (step 10) and metrics and iteration (step 11). It also holds the full price test rules from step 5.

### Step 5: price test rules

Price test rules:
- Launch at one price. Choose it from the bundle economics in step 4.
- Launch price rule: start from a share of the measured monthly benefit (before the price is taken off) for the median target user (illustrative: 10% to 30%), check against willingness to pay, and keep the step 4 minimum margin.
- Minimum margin: keep net margin per paying user at 50% of price or more (illustrative). Set your own floor with finance.
- Test a second price against it, at the same time and on similar users, for at least 4 weeks (illustrative). Size each arm before you start: about 16 x p x (1 minus p) / d squared users, where p is the baseline conversion and d is the drop in conversion that would flip the decision. For a higher challenger price, d = p minus p x current price / challenger price. Do not size from a lift you merely hope for.
- Decide on first-month value per exposed user: conversion rate times price. Keep the price with the higher value. If the difference is smaller than the noise in your data, keep the current price and say so.
- Treat three-month retention as a guard. Read it only after the last exposed user has had three months, so the decision date is the enrolment period plus three months. The paying users in each arm are far fewer than the exposed users, so work out the smallest retention gap the arms can show (about the square root of 16 x r x (1 minus r) / paying users per arm, for retention r). A gap smaller than that is directional.

### Step 6: Upgrade path and trigger moments

Place the upgrade prompt at the moment of friction, not on a schedule.

| Trigger type | Example | Use for |
|---|---|---|
| Limit reached | The user tries to save a fourth item in a three-item tier | Limited features |
| Feature attempted | The user opens a paid tool | Premium-only features |
| Value moment | The user completes their first full cycle of the core job | Aspirational features and the first prompt |
| Shared need | The user tries to add a second person to a single-person plan | Team or household plans |

Timing rule: do not show a paid prompt in the first weeks of use (starting default: 45 days of active use, illustrative). Hypothesis to check in your own cohort data: a user who has not yet experienced the core job converts poorly and leaves sooner.

Message test: write two versions of every prompt and test them.
- Value-first: the benefit in the user's terms. Example: "Keep every plan you have ever made. Upgrade and keep them all."
- Feature-first: the feature by name. Example: "Unlimited saved plans, on the paid tier."

Rank triggers by the result of your own test, not by how strong they sound.

### Step 7: Free trial and entry path

Choose the trial length and whether it needs a payment method. Test both choices before you decide.

| Choice | What to watch | Trap |
|---|---|---|
| Short trial (about 7 days, illustrative) | Urgency, and conversion within the window | Users may not reach the value moment in time |
| Longer trial (about 14 days, illustrative) | Time to reach the value moment | Users may forget the trial |
| Payment method required | Conversion of starters | Fewer users start the trial |
| No payment method required | Starts per eligible user | Lower conversion of starters |

Decision rule: decide on net paying subscribers per 100 eligible users, not on conversion rate. A design with a higher conversion rate can still produce fewer paying users if it starts far fewer trials.

Eligibility: gate the trial on account age (starting default: 7 days, illustrative). This limits abuse of repeated trials.

Reminder: send a message before the trial ends that shows what the user has gained in the trial. Use their own data, not a generic claim.

Statement descriptor: the first charge after a trial, and every renewal, should show the plan name on the user's bank or card statement, so the user recognises it.

Personalised trial length or eligibility: if different users get different trial lengths or different eligibility, keep these rules.
- The eligibility rule can be explained in one plain sentence, to the user and to support.
- Every user sees their own trial end date, in the product and in the confirmation.
- Every length gets a reminder before the trial ends, timed to that length.
- Keep a fixed-length holdout (for example the current standard trial) and compare paying users per 100 eligible against it.
- Do not use a promotional cohort (a campaign, a partner offer, a seasonal sale) as evidence for a length. Those users differ from the base.

### Step 8: Churn and cancellation

Watch the signals that come before cancellation. Each signal gets one intervention.

| Signal | Intervention |
|---|---|
| No use for 14 days (illustrative) | Message that shows the paid features the user has not used |
| Payment failed | Short prompt to update the payment method. Keep paid features for a grace period |
| Only one paid feature used | Show the other paid features with a short example |
| Opened the cancel page | Show the value received so far |

Pre-cancellation flow, in this order:
1. Show the value the user received this month, in their terms.
2. Offer a pause, if the reason looks like cost or a short break.
3. Offer a lower tier, if the reason looks like cost.
4. Offer one retention discount, shown once per user lifetime. Starting default: a short discount (illustrative).

Never remove a paid feature from a paying user to make a cancel less likely. That breaks rule 4.

### Step 9: Migration of existing users

Start by sorting each change into one class.

| Change | Who is affected | Required steps |
|---|---|---|
| New paid tier | No existing user is moved | Tell the user the tier exists. No notice needed |
| Price rise for paying users | Existing paying users | Notice ahead, grandfather period, price rise only |
| Feature moved out of free | Free users who used it | Notice ahead, grandfather period, offer a path to the paid tier |
| Free allowance reduced | Free users above the new limit | Notice ahead, grandfather period, keep items they already saved |

Starting defaults (illustrative): notice 30 days before the change. Grandfather affected users for 90 days.

Rules:
- Users over a reduced limit keep every saved item. They cannot save a new one until they are below the limit, or until they upgrade.
- Count the affected users before you announce the change. Report the count and the group.
- Map each affected user to a tier with a written rule. A user who would lose something they use moves to the tier that keeps it.
- Brief support before the notice goes out. Support must answer the first questions on day one.
- Keep a record of every user who changed tier and when.

### Step 10: Test the design

Each test answers one question. Write the question first.

| Test | Question | Arms | Decision rule |
|---|---|---|---|
| Price | Which price gives more first-month value per exposed user? | Two prices at the same time | Step 5 rule |
| Message | Which prompt converts better at the trigger? | Value-first and feature-first | Higher conversion with no rise in cancellations |
| Trial | Which trial design gives more paying users per 100 eligible? | Two trial designs | Step 7 rule |
| Upgrade trigger | Which trigger starts more upgrades without hurting retention? | Two triggers | Higher upgrades and equal or better retention |

Rules:
- Hold back a control group that sees no change (starting default: 10% of eligible users, illustrative).
- Set the sample size before you start, from the change that would flip the decision. Do not read the result before the sample is reached.
- Read retention, not only conversion, once the last user counted has been through the full window. A test that raises upgrades and lowers three-month retention by more than the arms can detect is directional, so say which. A drop larger than the detectable gap counts against the change.

### Step 11: Metrics and iteration

Track retention by tier and by acquisition cohort. Segment by acquisition source, usage pattern and account age.

| Metric | Definition | Starting target (illustrative) |
|---|---|---|
| Free user first-month retention | Share of free users still active after month one | Set from your own baseline |
| Paid user third-month retention | Share of paying users still paying after month three | Above 75% |
| Free to paid conversion | Share of eligible free users who start paying | Team baseline needed |
| Annual share | Share of paying users on annual billing | 30% or more by year two |
| Blended revenue per paying user | Subscription plus any add-on revenue, divided by paying users | Team baseline needed |
| Paying without using | Share of paying users who used no paid feature in the last month | Set from your own baseline, and review a rise |
| Early complaints and refunds | Complaints and refund requests within 30 days (illustrative) of a trial converting, per 100 conversions | Set from your own baseline, and review a rise |

The last two rows are customer-outcome metrics. They show whether users pay for something they do not use or did not expect to pay for. Read them by tier and by trial design.

If paid third-month retention falls below 70% (illustrative), debug it. Survey cancelling users first. Check whether a feature stopped delivering value, the price is too high, or a recent change broke something.

Iteration path:
- Version 1: the free tier and one paid tier. Simple, fast to build, fast to test.
- Version 2 (about month three, illustrative): add a second paid tier only if the data shows a group the first tier does not serve.
- Version 3 (about month nine, illustrative): move features between tiers based on cohort data.
