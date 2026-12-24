# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. Every default and target is illustrative. Replace it with the team's own figure.

Archetype: a consumer subscription app for hikers, with 8,000 people on a waitlist at the start. The app plans routes and works offline. It opens in waves.

## 1. The prompt

> We are about to open the app to people on the waitlist. We have 8,000 people on the list. Should we use a waitlist, and how do we run it?

## 2. Depth offered and chosen

The agent offers the depth menu, with Quick as the default:

- Quick check, about 5 minutes: fit decision and a one page wave plan.
- Standard plan, about 15 to 20 minutes: fit, sign-up promise, queue and referral rules with guardrails, wave gates, communication cadence and metrics.
- Full pack, 30 minutes or more: Standard plus a wave by wave schedule, launch day plan, communication drafts and a cohort review template.

The agent recommends Standard, because the list already exists and referrals are part of the plan. The PM chooses **Standard plan**.

## 3. The five questions

| # | Question | PM's answer |
|---|---|---|
| 1 | What is launching, in one sentence? | A route planner for hikers that saves routes and works offline, on a paid subscription. |
| 2 | How many new users can the team onboard in a week at your response target? | 500 onboarding conversations a week, with a 24 hour reply target. Support lead's estimate, not yet tested. |
| 3 | How many people are on the list today, and how many do you expect by launch? | 8,000 today. Expect about 8,000 at launch. |
| 4 | What must the first wave prove? | People save a route and complete one offline download, and nothing critical breaks. |
| 5 | Is there a fixed date for opening to everyone? (not asked at this depth; default used) | No. Open when the gates allow. |

## 4. Waitlist fit

| Helps | Point | Hurts | Point |
|---|---|---|---|
| Capacity is below expected demand (500 a week against 8,000 waiting) | 1 | The value is immediate, and a free alternative does the same job | 1 |
| Not ready for everyone: offline maps are still in beta | 1 | Time-bound offer: none | 0 |
| Needs feedback from a small group first | 1 | Wait tolerance: no research yet, so score no | 0 |
| Thin network at launch: not a network product | 0 | | |

Helps: 3. Hurts: 1.

Decision: helps 2 or more, hurts 0 or 1, so **staged invite from the waitlist**. The free alternative is a risk, so the first wave is a test of the core flow, not a demand test.

## 5. Sign-up promise

The page reads, in order:

1. "The app plans hiking routes and works offline."
2. "For hikers who plan their own trails."
3. "We invite people in waves over the next 8 to 12 weeks. You will get an email before your wave opens."
4. "We ask only for your email and one trail you hike."
5. "While you wait, we will send an update every two weeks, and you can move up by referring friends."

The page promises a window, not a date. No date is booked yet.

## 6. Queue position and referral rules

**Position rule:** sign-up order. Referrals move a person up 10 places for every 3 qualifying referrals (fixed step, illustrative).

**Mechanic:** fixed step.

**Guardrails applied:**

| Guardrail | Applied |
|---|---|
| Credit only after verified contact, the first saved route, and active at day 7 | Yes |
| Cap of 10 rewarded referrals per person | Yes |
| Hold referrals sharing a device, network or contact | Yes |
| No reward for a bare sign-up | Yes |
| Social action reward | No. The mechanic has no social action. |
| Manual review above 5 times the median referral rate | Yes |
| Referred versus organic 30-day retention | Planned. Not yet measurable. |

## 7. Invite waves against capacity

Weekly capacity is 500 (support lead's estimate). Two checks: support capacity is 500 a week, and the load test of the app covers 600 new accounts a week, so support is the smaller and sets capacity.

- First wave at about 40% of capacity: 200 people.
- Later waves at about 80% of capacity: 400 people.

| Wave | Released (week) | Size | Activated within 7 days | Rate | Gate to release next (40%) | Result |
|---|---|---|---|---|---|---|
| 1 | Week 2 | 200 | 92 | 46% | Passed | Released wave 2 in week 3 |
| 2 | Week 3 | 400 | 176 | 44% | Passed | Released wave 3 in week 4 |
| 3 | Week 4 | 400 | 176 | 44% | Passed (read in week 6) | Wave 4 not yet released |

Wave 3 was released at week 4, one week after wave 2, so the data lag rule holds: one wave released per week. Wave 3 is read in week 6, after its 7 days have passed, so its activations count in the week 6 totals.

Totals to week 6: invited 1,000 (200 + 400 + 400), active 444 (92 + 176 + 176). Check: 92 + 176 + 176 = 444. Check: 200 + 400 + 400 = 1,000.

## 8. Communication plan

| When | Who hears | What |
|---|---|---|
| On joining | Everyone who joins | Confirmation, the window, how to move up |
| Weeks 0, 2, 4 and onward (every two weeks) | Everyone on the list | Progress: what shipped (offline download), the current window, one thing to do |
| Day before each wave | People in the wave | Invite and first-day guide |
| Gate missed | Everyone on the list | Same-day note: what moved, why |
| Open launch | Everyone | Access and the referral step |

## 9. Metrics at week 6

| Metric | Calculation | Result | Target (illustrative) | Status |
|---|---|---|---|---|
| Waitlist to active | 444 divided by 1,000 invited | 44.4% | 40% | Pass |
| Share of list invited | 1,000 divided by 8,000 | 12.5% | Report only | Report |
| Referral rate | 120 people who referred, divided by 1,000 people let in from the list | 12% | 10% (illustrative) | Pass |
| K-factor (30 day window) | Share who invite times invites per inviter times invite conversion: 0.12 x 11.1 x 0.12 = 0.16 | 0.16 | 0.3 | Below target |
| Abuse hold rate | 12 held divided by 160 referral sign-ups | 7.5% | Review above 10% | Watch |
| Quality gap | Not measured yet, needs 30 days after wave 1 | Not available | Within 10 points | Gap |

Referral sign-ups: 160. Of these, 148 passed the gate (verified, activated, active at day 7). 12 were held. Check: 148 + 12 = 160. The 160 referral sign-ups came from 1,332 invites sent by the 120 people who sent invites (11.1 each, illustrative), at a 12% invite conversion: 1,332 × 0.12 = 159.8, rounded to 160.

K-factor is the share who invite times invites per inviter times invite conversion: 0.12 × 11.1 × 0.12 = 0.16. Check: referral sign-ups divided by people let in is 160 ÷ 1,000 = 0.16. Leaving out the share who invite would give 11.1 × 0.12 = 1.33, which would wrongly suggest runaway growth, because only 12% of people invite anyone. At 0.16, below the 0.3 target, referrals add a little to the list and do not sustain it, so waves stay sized from capacity. The levers are the share who invite (12%) and invites per inviter, not invite conversion alone.

Referral rate: 120 people referred at least one person. 1,000 people were let in from the list. 120 divided by 1,000 is 12%. That is above the 10% target, so the referral rate passes at week 6.

## 10. Open launch decision

The list now holds 7,160 people waiting, after 1,000 were invited and 160 referral sign-ups joined: 8,000 plus 160 minus 1,000 = 7,160. At 400 a week, the list takes 7,160 divided by 400, or about 17.9 weeks (about 18 weeks), to clear at the current wave pace.

Open to everyone: **not yet.** Conditions:

| Condition | Status |
|---|---|
| Waves passed gates for two releases in a row | Met: waves 1, 2 and 3 passed their 40% gate. |
| Support inside target at planned open volume | Not tested. Open volume is not set. |
| Load tested at twice the planned open load | Not tested. Open volume is not set. |

The PM's options, which are the PM's call: keep the wave pace (about 18 more weeks), or raise support capacity so the wave size rises. The skill does not decide this.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Promise window | 8 to 12 weeks | Placeholder ⚠ |
| Wave size | First wave about 40%, later about 80% | Placeholder ⚠ |
| Wave gates | Activation within 7 days at least 40% | Placeholder ⚠ |
| Manual review trigger | 5 times the median referral rate | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## 11. Gaps and unknowns

- The 500 a week capacity is a support lead's estimate. It is not tested. Replace it with a measured figure.
- The load test figure of 600 new accounts a week is assumed for this example. Confirm it with the engineering lead.
- The 40% and 80% wave shares, the 40% activation gate, and the 7 day activation event are illustrative defaults. The activation event (first saved route and offline download) is the PM's choice. Confirm it.
- The 12% invite conversion and the 1,332 invites (11.1 per sender across 120 senders) are illustrative. Replace them with the team's data.
- Quality gap (referred versus organic 30-day retention) cannot be read until day 30 after wave 1.
- The wait tolerance research does not exist. The Hurts score treats the wait as not a risk. Check this with research.
- No sizing forecast was given, so the business outcome cannot be compared to a plan.
- The open launch date is not set. The PM has to choose between the pace and more support capacity.
- The launch day early access window (24 to 48 hours) has not been agreed.
- The communications drafts are not written.

## Try it yourself

Paste any of these prompts to run the skill.

1. **Small launch:** "We are opening a newsletter tool to 500 people who asked for it, all at once, with no capacity limit. Should we use a waitlist?"
2. **Marketplace:** "We are opening a tutor marketplace one city at a time. Supply is thin, and both students and tutors must join. Design the waitlist and the waves."
3. **Business software:** "We are opening a project tool for agencies by invite. Admins can invite their team. How many seats per company should the first wave allow, and how do we cap referrals?"
