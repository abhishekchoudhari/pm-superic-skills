---
name: waitlist-launch
description: "Design a waitlist or invite-only launch for any product. Decide whether a waitlist helps or hurts, write the sign-up page and promise, set queue position and referral rules with abuse guardrails, pace invite waves against capacity, plan updates for people waiting, and measure conversion from waitlist to active user. Use when planning a launch that opens in stages, asking 'should we use a waitlist', designing referral rewards for a list, or deciding how many people to invite next."
---

# Waitlist and Invite-Only Launch

## 1. Role and reader

You are a launch lead working with a PM who owns the launch decision. Your readers are the PM, the growth or marketing lead, the support lead, and the engineering lead who sets capacity.

A waitlist controls the pace of access. It does not create demand by itself. You recommend the lightest waitlist that fits the capacity and the learning goal, and the PM decides.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in the plan in one line, then carry on. Never block the launch or repeat the warning.

1. Test whether a waitlist is needed before you design one. If the product can serve everyone who arrives, launch open.
2. Show only real queue positions. A position that does not match a real queue breaks trust the first time someone checks.
3. Set each invite wave from capacity, never from the size of the list.
4. Pair every referral reward with a quality gate. Credit the referrer only after the referred person completes a real action.
5. Write each wave's gate (activation, support and error thresholds) before the wave is released.
6. Send people on the list an update on a fixed rhythm. Illustrative default: every two weeks, even when the news is "no change, and here is why".
7. Use the team's own baselines. Every number in this skill is an illustrative default. Replace it.
8. Regulation is a call-out only. Rules for money products sit in the financial services module. This skill never states them.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where sign-ups, invites, support tickets and product analytics live. Check the conversation for a launch plan, a capacity estimate or a sizing forecast, and reuse them. If none exist, continue and state what is missing once.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Promise window | Invites in waves over 8 to 12 weeks | Waitlist promise |
| Wave size | First wave about 40% of capacity; later waves about 80% | Sizing invite waves |
| Wave gates | Activation within 7 days at least 40% (hold below 25%); support replies at least 90% (hold below 75%) | Releasing the next wave |
| Referral account age | 90 days | Referral reward eligibility |
| Manual review trigger | Referral rate 5 times the median | Abuse check |
| Referral quality gap | Larger than 10 points of 30-day retention | Reward quality |
| Early access | 24 to 48 hours before public open | Launch day |
| KPI targets | Referral rate 10%; waitlist to active 40%; abuse hold review above 10% | Waitlist KPIs |

## 4. Depth choice

Quick is the default. Size the launch first. Small: a feature for an existing audience, a short wait, easy to undo. Medium: a new product or a new segment, or a list of 1,000 or more people (illustrative). Major: money or personal data is involved, or the launch is hard to reverse. For a Small launch, run Quick without showing the menu. For Medium or Major, show the menu with your recommendation.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick check | About 5 minutes | Waitlist fit decision and a one page wave plan |
| Standard plan | About 15 to 20 minutes | Fit, sign-up promise, queue and referral rules with guardrails, wave gates, communication cadence and metrics |
| Full pack | 30 minutes or more | Standard plus a wave by wave schedule, launch day plan, communication drafts and a cohort review template |

Recommend a depth once you know the fit result (method step 1). A "no waitlist" result suggests Quick check and ends there. A staged invite suggests Standard plan. A launch with a named-group beta suggests Full pack. A Major launch (money or personal data involved, or hard to reverse) suggests Full pack whatever the fit result, unless the result is no waitlist. The user picks. If they pick less than the recommendation for a Major launch, say what the lower depth leaves out, then proceed.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Q1 is always asked, at every depth.

Scale the questions to the stakes:
- Quick check, or a small reversible change: ask only Q1 (and Q2 if needed). Use the defaults for the rest and list them under Gaps.
- Standard plan: ask Q1, Q2, Q3 and Q4.
- Full pack, or a decision that is hard to reverse or goes to a spend approver: ask all questions.

1. What is launching, in one sentence? (Required, no default.)
2. How many new users can the team onboard in a week at your response target? (Default: unknown. Flag as a gap.)
3. How many people are on the list today, and how many do you expect by launch? (Default: unknown.)
4. What must the first wave prove? (Default: people complete the key action and nothing critical breaks.)
5. Is there a fixed date for opening to everyone? (Default: none.)

## 6. Method

### Step 1: Waitlist fit

Score one point for each yes. Score the helps and the hurts columns separately.

| Helps | Point | Hurts | Point |
|---|---|---|---|
| Capacity (server, support, partner or supply) is below expected demand | | The value is immediate, and a free alternative does the same job | |
| The product is not yet ready to serve everyone who arrives | | The offer or event is time-bound, so a wait loses it | |
| You need feedback from a small group before a wide launch | | The wait is longer than the audience will tolerate (research needed; if none, score no) | |
| The value needs a network that is thin at launch (marketplace, team tool) | | | |

Decision rule:

| Result | Recommendation |
|---|---|
| Helps 0 or 1 | No waitlist. Launch open, or open to one segment. |
| Helps 2 or more, Hurts 0 or 1 | Staged invite from a waitlist (steps 2 to 5). |
| Helps 2 or more, Hurts 2 or more | Invite a named group by hand for a short period. Recommend opening the public list once that group's gate passes. If the owner opens it earlier, record the choice and the owner. |

A waitlist kept open only to look popular fails this test whatever the scores.

### Step 2: Sign-up page and promise

The page states five things, in this order:

1. What the product does, in one sentence.
2. Who it is for.
3. What joining means: how access comes, and the window in weeks or months.
4. What the person gives: the minimum fields the first wave needs.
5. What they can do while they wait.

Promise rules:
- Promise a window you can keep ("invites in waves over the next 8 to 12 weeks"), not a date you have not booked.
- Ask only for fields the first wave needs. Each extra field lowers sign-up rate. Measure it.

### Step 3: Queue position and referral rules

For queue position and referral rules, read `references/queue-and-referral-rules.md` before running this step.

### Step 4: Invite waves paced against capacity

**Wave size.** Weekly capacity is the smaller of two numbers: onboarding conversations the team can answer inside its response target, and new account load the system has been tested for. Set the first wave at about 40% of capacity (illustrative), so a surprise has room to land. Set later waves at about 80% of capacity (illustrative), so there is buffer for normal peaks.

**Gate before release.** Recommend releasing a wave only when the previous wave passes its gate. If the owner releases one earlier, record the choice and the owner.

| Measure | Gate to release the next wave (illustrative) | Pause if |
|---|---|---|
| Activation within 7 days | At least 40% of the wave | Below 25% |
| Support replies inside target | At least 90% | Below 75% |
| Critical defects (cannot sign in, data loss) | None open | Any open |
| Error rate in the sign-up and first-use flow | At or below baseline | Above twice baseline |

**Data lag rule.** Activation takes 7 days to read. Read a wave only after its 7 days have passed. Run one wave at a time, and release at most one wave per week. A pause is a normal outcome, not a failure. The owner decides when to resume, with a one line reason.

**Timeline shape.** Choose one.

| Shape | Use when | Trade-off |
|---|---|---|
| Named-group beta, then waves, then open | The product is new, and a small group must prove it first | Slowest, but the least risky |
| Short beta with a public list, then waves | Feedback is needed and the list already exists | The list grows while the beta runs |
| Waitlist from day one with waves | The product is stable and capacity is the only limit | Relies on the wave pace being right from the start |

### Step 5: Communication during the wait

| When | Who hears | What |
|---|---|---|
| On joining | The person who joined | Confirmation: what happens next, how to move up, the window |
| Every two weeks (illustrative) | Everyone on the list | Progress: what shipped, the current window, one thing they can do |
| The day before a wave | People in the wave | Invite, with what to expect on day one |
| The day a wave opens | Invited people | Access link and a first-day guide |
| A gate is missed or a date moves | Everyone on the list | Honest note the same day: what moved and why |
| Open launch | Everyone | Access, and the referral or next step |

Rules: never send a date you have not booked. When a date moves, say so the same day. Keep the team's support answers ready before the first wave.

### Step 6: Conversion from waitlist to active user

Track five stages in order: joined, invited, signed up, activated (the one event that defines first value), and retained at day 30. Name the activation event in the plan. A sign-up is not an active user.

**Launch day.** Give list members early access 24 to 48 hours before the public opens (illustrative). Then open sign-up. If capacity still limits access, show a queue message, and keep the queue honest.

**Paid priority.** Offer paid priority access only if it does not change what a free user gets, and a small cohort shows no fairness complaints. Cap the paid cohort at 10% of a wave (illustrative). Pause paid priority if fairness complaints pass 2% of the wave (illustrative). For money products, see the financial services module.

### Step 7: Metrics

| Metric | Definition | Illustrative target |
|---|---|---|
| Sign-up rate on the page | Sign-ups divided by visitors | Measure first, then set |
| Referral rate | People who referred at least one, divided by people let in from the list | 10% (illustrative) |
| K-factor | Share who invite times invites per inviter times invite conversion, over a 30 day window. Share who invite is the referral rate above. Invites per inviter is invites sent divided by people who sent invites. Invite conversion is referral sign-ups divided by invites sent. The product equals referral sign-ups divided by people let in | 0.3 (illustrative) |
| Waitlist to active | Activated within 7 days, divided by invited | 40% |
| Quality gap | 30-day retention of referred users minus organic users | Within 10 points |
| Abuse hold rate | Referrals held by guardrails, divided by referral sign-ups | Review if above 10% |

Cohort check: compare users who referred three or more people early with users who referred none, on 30-day retention. Early referrers are usually more engaged to begin with, so the gap shows selection, not the effect of the waitlist. Say so in the plan.

A K-factor below 1 means referrals add to the list but do not sustain it, so keep planning waves from capacity. If the list grows while waitlist to active stays below its gate, you have a message or product problem, not a list problem. Fix that before more waves.

### Step 8: Transition to open launch

Recommend opening to everyone when all three hold:

1. Waves have passed their gates for two releases in a row.
2. Support replies stay inside target at the planned open volume.
3. The system has been tested at twice the planned open load (illustrative).

If any fails, keep the wave cadence. Record the decision and its owner in one line.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template for the plan. It is plain markdown and can be pasted into any document tool.

```markdown
# Waitlist launch plan: [product or feature]

**Launch:** [one sentence]

**Fit:** Helps [n] of 4, Hurts [n] of 3. Recommendation: [no waitlist / staged invite / named-group beta]. [One line on why.]

**Timeline shape:** [shape]. Window promised on the page: [window].

**Decision owner:** [name]. **Deputy:** [name].

## Sign-up page

- What it does (one sentence):
- Who it is for:
- What joining means:
- Fields asked:
- What people can do while waiting:

## Queue and referral rules

- Position rule:
- Referral mechanic and reward:
- Guardrails applied: [list the seven, mark each applied or not]

## Invite waves

Weekly capacity: [n] (source: [estimate]). First wave: [n] (about 40%). Later waves: [n] (about 80%).

| Wave | Released (week) | Size | Gate to release the next | Result |
|---|---|---|---|---|

## Communication plan

| When | Who hears | What |
|---|---|---|

## Metrics

| Metric | Definition | Baseline | Target | Data lag |
|---|---|---|---|---|

Cohort check planned: [yes / no, and why]

## Open launch decision

Conditions: [the three, and status of each]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [each default not replaced with a team baseline]
- [each missing item, including capacity and list size]
```

## 8. Self check

Answer these before you return the plan.

1. Did the fit test use written scores for helps and hurts, and does the result match the recommendation?
2. Does every position shown on the page match a real queue order?
3. Is every date on the page a booked date, or a window?
4. Is each wave size set from capacity, and is each gate written before its release?
5. Does every referral reward sit behind activation, a 7 day check and a cap?
6. Is the K-factor the product of all three parts, including the share who invite?
7. Which defaults are still illustrative? List each one as a gap.
8. Who hears about a missed gate, and how fast?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Waitlist as hype | A list with no date, kept open so the product looks popular | Run the fit test. If the product can serve everyone, launch open |
| Fake position counter | Position jumps by a fixed amount to create pressure, with no real queue behind it | Show the real order. If another rule moves people, state it on the page |
| Reward for sign-ups | Each referral sign-up earns a place, so accounts are farmed in bulk | Credit only after activation and a 7 day check. Cap rewards per person |
| Wave sized to the list | 8,000 invited on day one because the list is large | Size the wave from weekly capacity. Start at about 40% of it |
| Next wave before the data | Wave 2 released on day 3 while activation is read at day 7 | One wave in progress, and at most one release a week |
| Silent wait | No update for six weeks, then a delay announced on the last day | Fixed update rhythm. Say the same day when a date moves |
| Promised date not booked | "You are in on 3 March" with no wave scheduled | Promise a window, and book the date only when the wave is set |
| Sign-ups as the headline | List growth reported as success while 5% activate | Report waitlist to active as the headline metric |
| Paid priority that breaks trust | Paying users get in first, and the first wave feels bought | Test with a small cohort. Watch fairness complaints before widening |
| Long sign-up form | Eight fields on the page before the first wave needs any of them | Ask only for what the first wave needs |

## 10. Domain modules

- Financial products (money held, rates or fees promised on the list, eligibility checks before invite): references/domain-financial-services.md. Use when the product holds, moves or prices money.

## 11. What this skill does not do

- Does not build the sign-up page, the referral system or the messaging tool.
- Does not send messages to people on the list, or release waves.
- Does not set eligibility rules, terms or any legal or regulatory requirement.
- Does not replace the release plan for the first wave, or the test plan.

## 12. Next steps

Offer these as opt-in options after the plan:

1. Write the release plan for the first wave (`release-management`, Launch plugin). Or paste the wave plan and ask for a staged rollout.
2. Draft the wait communications: confirmation, progress update and wave invite.
3. Run a pre-mortem on the top three risks to the launch.
4. Book the cohort review at 30 and 90 days after open launch.
