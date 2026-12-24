# Run: case 1 (retention-playbook, Standard plan)

Questions: Q1 to Q3 and Q5 answered by context. Q4 answered (monthly booking).

# Retention plan: home-cleaning marketplace, satisfied one-time customers

**Drop point:** Early. No repeat booking within 21 days after a 4 or 5 star first job (from `retention-diagnostics` (Analytics plugin)).
**Segment:** Rated 4 or 5, no rebooking by day 21. 2,400 a quarter.
**Depth:** Standard plan.
**Decision owner:** PM (name to add).

## Plays
| Play | Drop point | Segment | Primary metric | Baseline | Target | Holdout | Stop rule |
|---|---|---|---|---|---|---|---|
| Rebook prompts after a good job | Early | 2,400 | Rebooked within 45 days | 25% (600 of 2,400) | 33% (illustrative) | 520 customers (about 22%) | Stop the sequence for a user who books. Drop the play if rebooking is not above the holdout at day 45 after the last treated user |

Holdout sizing: rule of thumb 16 x 0.25 x 0.75 / 0.08 squared = about 469 per arm. Exact two-proportion check for 25% to 33% at two-sided 5% and 80% power: about 503 per arm. A holdout of 520 clears both. Treated group: 1,880. Holdout is assigned by stable user ID and never receives the play.

## Habit loop
- Trigger: a rebooking prompt at day 14 after the job, timed to the user's own booking cadence (roughly monthly).
- Routine: opens the app, picks the same cleaner and a slot.
- Reward: slot confirmed in the same session, with the same cleaner.
- Investment: saved address, saved cleaner, preferred times (owned by the user).
- Repeat count and target day: not verified. Find, in your data, the number of bookings in month one that separates users who stay, and the day the average user reaches it. Gap.

## Lifecycle messages
| Stage | Message | Send time | Cap | Stop when |
|---|---|---|---|---|
| Habit (days 8 to 30) | Names the job done ("Your clean on [date] was rated 5 stars. Book [cleaner] again for [slot]") | Day 14 | 3 a week (illustrative) | The user books |
| Habit | Reminder with two open slots | Day 21 | 3 a week (illustrative) | The user books |

## Save flow
Not in this plan. There is no subscription and no cancel step. Recorded as not applicable.

## Win-back ladder
Day 30 in-app or push: one thing that changed. Day 40: a person from the team, high-value customers only (team-defined rule). Day 45 email: a specific reason to return (saved cleaner). Day 60: one clear choice, return or stop hearing from us. Nothing after day 60.

## Service recovery
Not in this plan. No failure cluster in the diagnosis.

## Experiments
| Test | Change | Holdout | Minimum run | Decision date |
|---|---|---|---|---|
| Day 14 rebook prompt | Prompt and day 21 reminder | 520 | 45 days after the last treated user, one full booking cycle | 45 days after last treated user |

No incentive in this plan. If a reason to return fails, an incentive can be tested last, with a cost limit set first and only returns above the holdout counted.

## Gaps
Repeat count unverified; 33% target illustrative; weekly cap of 3, day 14 and 21 timings, 30 to 60 day ladder, 21-day and 45-day windows are illustrative; run the exact sample calculation before launch.
