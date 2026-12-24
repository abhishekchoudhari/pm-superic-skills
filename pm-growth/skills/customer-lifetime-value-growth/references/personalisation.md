# Personalisation of offers and content: segment and moment

Use this file to decide which offer or content each customer sees, and when. It covers offers and content only. For building the customer segments themselves, use the recency-frequency-spend-segments skill (Analytics plugin).

## Step 1: Audit the events

List the events the product records. For each event, note what it captures, who can read it, and how long it is kept. Then list the gaps: behaviour the product does not record that a segment would need.

Events to record, by type:
- **Use:** core actions, spend or purchases (amount, category, frequency).
- **View:** which screens, widgets and offers each customer has seen.
- **Interaction:** clicks, time on screen, dismissals.
- **State:** balances, held products, linked accounts.
- **Lifecycle:** days since sign-up, days since last use, churn risk.

**Decision rule:** an offer that needs an event the product does not record is not ready to build. Add the event first.

## Step 2: Pick four or five segments to start

Start with four or five segments (illustrative), not more. Each segment should hold at least 5% of customers (illustrative). A smaller segment does not repay the build.

Example segments for a subscription app, from behaviour and lifecycle:

| Segment | Rule (illustrative) | Share of customers (illustrative) |
|---|---|---|
| New | Under 30 days since sign-up | 15% |
| Active paid | Paid tier, used in the last 7 days | 6% |
| Lapsing | Used in the last 30 days, not the last 14 | 20% |
| Core free | Used in the last 14 days, free tier | 59% |

**Decision rule:** rules first. Move to a model only when rules become unmanageable (illustrative: more than about 100 segment combinations) or when rules conflict.

## Step 3: Map segments to offers

| Segment | Offer (example) | Content (example) |
|---|---|---|
| New | Complete setup, and a credit toward the first paid month | Tips on the features they have not yet used |
| Active paid | A discount on an add-on they use often | A new feature, shown in their most-used screen |
| Lapsing | A short plan to restart, with one easy first action | A reminder of what they got from the product |
| Core free | A trial of the paid tier at their usage peak | Feature they have not tried, matched to what they use |

Offer templates keep the same shape: the benefit, the condition, the time limit (only if real), and one action.

## Step 4: Match offers to moments

Deliver an offer at the moment the trigger occurs, not on a schedule.

| Moment | Example trigger | Offer type |
|---|---|---|
| First use | First completed action | Next-step prompt |
| Milestone | Reached a count or a level | Reward or upgrade |
| Lapse | No use for a set period (illustrative: 14 days) | Restart offer |
| Usage peak | Highest activity in a week | Trial or add-on |

**Frequency cap:** no more than two or three personalised offers per customer per week (illustrative). Count offers across all channels, not per channel.

## Step 5: Avoid the filter bubble

A personalised screen can hide features that a customer would value. Four safeguards:

1. **Onboarding window.** Show the full product to new customers for an initial window (illustrative: 30 days), then personalise. Personalising from day one narrows what new customers find.
2. **Rotation.** Rotate featured items on a set cycle (illustrative: every two weeks), so customers see areas outside their habit.
3. **Discovery section.** Keep a fixed area for new or featured items, regardless of segment.
4. **Test the exposure.** Compare a personalised screen against a more varied one. Read feature discovery and retention (30 days first, 90 days when the cohort has matured), not clicks alone.

## Step 6: Choose batch or real time

| Approach | How it works | Trade-off |
|---|---|---|
| Batch | Compute segments and pre-build the screens once a day | Fast to load, slightly stale |
| Real time | Compute the segment when the customer opens the product | Always current, slower to load |
| Hybrid (recommended) | Pre-build the screen for each segment in batch, compute the segment on open, and fill live values such as balances | Fast and current |

## Step 7: Test personalisation

| Test | Control | Variant | Read at | Watch |
|---|---|---|---|---|
| Personalised screen | Same screen for all | Personalised by segment | 4 weeks (illustrative) | Feature discovery, 30-day retention, then 90-day retention |
| Offer personalisation | One generic offer | Offer by segment | 4 weeks (illustrative) | Redemption, and revenue per customer |
| Notification frequency | Current frequency | Higher frequency, only where relevant | 4 weeks (illustrative) | Opt-outs and uninstalls |
| Widget order | Current order | Reordered by segment | 2 weeks (illustrative) | Clicks on each widget |

**Decision rule:** keep a holdout group that sees the generic version for the whole test. Without it, you cannot separate the effect of personalisation from the season.

Worked example (productivity app, illustrative numbers): a personalised screen for 50% of customers, against the generic screen for the other 50%. After four weeks, feature discovery rose from 1.2 to 1.8 features per customer. Retention at month one rose from 58% to 63%. Decision: launch to all if both differences are significant at two-sided 5% (sample sizes are not given here), and keep a 5% holdout for the next quarter.

Check the arithmetic: 1.8 / 1.2 = 1.5, a 50% rise. 63% / 58% = 1.086, an 8.6% rise. Report the computed figure, not a rounded one.

## Step 8: Respect consent and privacy

Personalisation uses behaviour data. Check what consent the product needs before it collects or uses the events in step 1.

> Privacy check: ask your privacy owner whether the events, segments and offers collect, share or use personal data in a new way, and whether any market needs consent or a notice first. This skill does not state the rule.

Customers who opt out of behavioural tracking see the generic screen. Build that path before the test starts.

## Output fields for the personalisation section

- Events recorded, and the gaps
- Segments with rules and shares
- Offer per segment and content per segment
- Moment and trigger per offer, and the frequency cap
- Onboarding window, rotation, and discovery section
- Delivery approach (batch, real time, or hybrid)
- Test plan with holdout, read date, and what to watch
- Consent and privacy path
