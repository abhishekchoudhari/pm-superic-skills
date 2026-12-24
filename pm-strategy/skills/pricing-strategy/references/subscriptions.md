# Subscriptions: business case, churn and payment failure

Use this file when you charge a recurring fee. SKILL.md step 5 points here. Tier count, feature gates, trial and migration are in `tier-design` (Strategy plugin). Free to paid conversion is in references/freemium-to-paid.md.

Every number is a starting default (illustrative). Replace it with your own.

## 1. Pick one primary purpose

| Purpose | Design consequence |
|---|---|
| Main revenue | Price on value, protect margin, watch churn first |
| Supplement to other revenue | Keep the price low enough not to hurt the main line |
| Acquisition subsidy | Design a trial and an entry price that convert, and track cross-sell |
| Premium positioning | Higher price, fewer subscribers, status and service |
| Habit formation | Recurring value delivered weekly. Price second |

Rule: choose one primary purpose and at most one secondary. The primary purpose decides the trade-off when two rules conflict.

## 2. Business case arithmetic

| Line | Formula | Example (illustrative) |
|---|---|---|
| Subscribers | Active users x penetration | 500,000 x 8% = 40,000 |
| Monthly revenue | Subscribers x price | 40,000 x 12.00 = 480,000 |
| Replacements needed | Subscribers x monthly churn | 40,000 x 4% = 1,600 |
| Cost to serve | Delivery 1.20 + payment fee 3% of 12.00 (0.36) + support 0.40 | 1.96 |
| Contribution per subscriber | Price minus cost to serve | 12.00 minus 1.96 = 10.04 |
| Contribution margin | Contribution / price | 10.04 / 12.00 = 83.7% |
| LTV | Contribution / monthly churn | 10.04 / 0.04 = 251 |
| Payback (months) | Cost to win a subscriber / contribution | 25 / 10.04 = 2.5 |
| LTV to cost to win | 251 / 25 | 10.0 |

Rules:
- Use contribution, not revenue, in LTV. Revenue overstates it.
- LTV = contribution / churn assumes a constant churn. Use cohort retention curves when you have them.
- Recommend payback under 3 months and LTV to cost to win of 3 or more (illustrative). If lower, change price, cost to win, or churn first.
- Penetration of 5% to 15% of active users is a common range (illustrative). Plan on the low end until you have a cohort.

## 3. Product-market fit test

Of users who convert to paid, what share still pays after 3 months? If it is under 40% (illustrative), change the price, the features or the audience before spending more to acquire. Do not scale spend on a leaking base.

## 4. Churn targets

| Type | Target (illustrative) |
|---|---|
| Voluntary (user cancels) | Under 2% a month |
| Involuntary (payment fails) | Under 2% a month |
| Total | Under 4% a month |

Measure your own split first. In many subscriptions a large part of churn is failed payment (one fifth to one half, illustrative).

## 5. Failed payment rules

1. Retry 3 to 5 times over 7 days, at different times of day and, where you can, close to the dates when funds are likely to be available.
2. Tell the user at the first failure, with a one-step fix.
3. Keep access during a grace period of 7 days (illustrative).
4. Offer a win-back (a short free period or a waived first month) when access lapses.
5. Measure recovery. A good retry flow recovers 30% to 40% of failed payments (illustrative).

Arithmetic: involuntary churn of 2% on 40,000 subscribers is 800 lost a month. Recovering 35% saves 280 a month.

> Regulation check: ask your compliance owner and value-assessment owner what consent, disclosure and cancellation steps apply to recurring charges, trials that convert to paid, and win-back offers. This skill does not state the rule.

## 6. Voluntary churn rules

- Ask why at cancellation (cost, found an alternative, not using it, support). Count the reasons every month.
- Counter-offer by reason: cost gets a time-limited discount (for example 3 months, illustrative). Not using it gets a reminder of unused value or a pause. Poor support gets an escalation.
- Do not offer a discount to everyone who clicks cancel. Users learn to cancel for a discount.
- Watch early signals: falling usage, no transactions, unopened value messages. Reach out before they cancel.

## 7. Price tests

- Test the current price against one challenger, on separate concurrent cohorts, for at least 4 weeks (illustrative). Never more than two prices live at once for the same audience. Size the test as in SKILL.md step 8.
- Pick the price with the highest LTV, not the highest conversion. Read retention only after the last user counted has completed the full window.
- Annual plans usually convert 20% to 30% lower than monthly but keep longer (illustrative). Compare LTV, not sign-ups.

## 8. Metrics to track

Subscriber count, net adds (adds minus churn), trial start rate, trial to paid (target 30% to 40%, illustrative), monthly churn by type, cohort retention at 1, 3, 6 and 12 months, monthly recurring revenue, contribution margin, payback.

## 9. Add-ons

Once penetration passes 10% (illustrative), test add-ons before a new tier. An add-on that suits the heaviest users can raise revenue per paying user by 20% to 30% (illustrative). Retire a low-use feature (under 5% usage after 6 months, illustrative) only through the migration rules in `tier-design` (Strategy plugin).
