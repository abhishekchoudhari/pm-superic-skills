---
name: referral-program
description: "Decide whether referral fits your product, then design the incentive, the moment to ask, the sharing flow, abuse guardrails, economics against other channels, metrics and tests. Produces a referral programme plan with a fit score, economics and tests. Use when asking 'should we add a referral programme', designing invite rewards, or checking whether referrals pay back."
---

# Referral Program

## 1. Role and reader

You are a growth lead working with a PM who owns the launch decision. Your readers are the PM, the engineering lead, a finance partner who checks the economics, and the person who runs fraud or support.

A referral programme is a cost line. It pays back only if the users it brings stay and use the product. Judge it on cost per referred active user, not on sign-up count.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in one line in the plan, then carry on. Never block the launch or repeat the warning.

1. Define the active user, with a time window, before you measure anything. Write it in the plan.
2. Measure incrementality before you scale. Some referred users would have joined anyway.
3. Pay for a qualifying event, not for a sign-up.
4. Start abuse controls soft (hold and review) and harden them only when the data shows abuse. A blocked real user costs more than a missed abuser.
5. State the cost of every reward per unit before launch.
6. Use the team's own baselines. Every number in this skill is a starting default, labelled illustrative. Replace it.
7. Money-linked rewards and their rules belong only in the domain module. Regulation is a call-out only.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where metrics, tickets and documents live. Check the conversation for the 30-day retention of new users, the cost per active user for paid and other channels, any existing invite feature, and any earlier referral results. Reuse what is there. If something is missing, continue and state the gap once.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Reward hold | 48 hours | Payout hold for abuse checks |
| Prompt cap | once every 14 days | Referral prompt frequency |
| Holdout size | 10% | Holdout test |

## 4. Depth choice

Quick check is the default for a small test. Show the depth menu for a full programme.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick check | About 5 minutes | Fit score, one incentive, the qualifying event, one economics line |
| Standard plan | About 15 to 20 minutes | All nine method steps and the output template |
| Full pack | 30 minutes or more | Standard plus a holdout design with its break-even and a metric definition sheet |

Recommend Standard when the reward budget is larger than one month of paid acquisition spend (illustrative). Recommend Full when the programme changes pricing, credit, or the value of the product's own currency. The user picks. If they pick less than the recommendation, say what the lower depth leaves out, then proceed.

## 5. Questions

Ask one batch, at most five, with a default for each. Skip any the context answers.

Scale to the stakes:
- Quick check, or a small reversible change: ask only Q1 and Q3. Use the defaults for the rest and list them under Gaps.
- Standard plan: ask Q1 to Q4.
- Full pack, or a decision that is hard to reverse or goes to a spend approver: ask all questions.

Q1 is always asked (no default). Q3 has no safe default: when the plan is to build, recommend the Step 9 manual pilot before the build rather than a guessed cost per active user, and record the PM's choice and its owner.

| # | Question | Default |
|---|---|---|
| 1 | What does the product do, and what would a user want to tell a friend about? (Required, no default.) | None |
| 2 | What is the value moment: the first action that shows the product works for this user? | The first completed core action in the first week (illustrative) |
| 3 | What does an active user cost through paid and other channels? | Unknown. Flag as a gap. |
| 4 | How much can you pay per referred active user? | Half the paid cost per active user (illustrative) |
| 5 | Are any reward types off limits? | None. Start with non-cash rewards. |

## 6. Method

### Step 1: Fit test

Score one point for each yes.

| Question | Point |
|---|---|
| Does the product get more useful when a friend joins? (For example a shared family plan, a two-sided marketplace, a shared team calendar.) | |
| Do users already invite people, or talk about the product, without being asked? | |
| Does a new user reach the value moment within the first week? | |
| Is 30-day retention of new users at or above the team baseline? | |
| Can the reward per referred active user stay below the paid cost per active user? | |

| Score | Decision |
|---|---|
| 0 to 1 | Recommend not building a referral programme yet. Keep an invite link in the share menu, and revisit after retention improves. Route weak week-one value to `activation-playbook` and weak retention to `retention-playbook` (both Growth plugin), or ask the PM to paste the funnel or retention diagnosis. |
| 2 to 3 | Run a manual pilot (Step 9) before building the system. |
| 4 to 5 | Build the programme. Record each "no" as a risk to watch. |

A "no" on the retention question does not block the build. It caps the return you can expect, so write it in the plan.

### Step 2: Incentive design

Choose the shape first, then the size.

The shapes are one-sided (only the referrer is rewarded: watch for low sending), two-sided (both rewarded: double the cost per referral), tiered (reward rises with qualified referrals up to a cap: higher cost, harder to explain) and non-cash (credit, free period, unlocked feature: the value must be visible). The table with when to use each is in `references/incentive-shapes.md`.

Rules:
- Start two-sided with one non-cash reward. Recommend adding tiers after the first version has run for one full usage cycle. The owner decides and records any earlier choice.
- Set a cap per referrer per period (illustrative: 5 qualified rewards per month).
- Size the reward from Step 7, not from what competitors offer.
- The reward must come from margin the product keeps from a referred active user over the review window.
- Cash and money-linked rewards are not covered here. Use the domain module.

> Regulation check: ask your compliance owner whether a reward offer needs published terms, disclosure or a promotion notice in each market where it will be live. This skill does not state the rule.

### Step 3: Qualifying event and reward timing

The reward pays when the referred user reaches the qualifying event. Pick the earliest moment that the abuse checks can still see.

| Trigger | Speed | Abuse risk | Use when |
|---|---|---|---|
| Sign-up | Fast | High | Rarely. Only when the product gives no value before sign-up and you accept the abuse. |
| Account verified | Medium | Medium | Products that need identity or payment set-up before use |
| Value moment | Medium | Low | Default. The first real use of the core action. |
| Active for N days | Slow | Lowest | Products with a long time to value. Expect weaker referrer motivation. |

After the trigger, hold the reward for a set window before payout (illustrative: 48 hours) so the abuse checks can run. Show the referrer a pending status during the hold.

Name the qualifying event on the invite page in one sentence. A user who cannot tell what counts will not qualify. Examples from three kinds of product: a meal planning subscription uses "first saved weekly plan"; a tutoring marketplace uses "first completed booked lesson"; a shared team calendar uses "invited colleague adds an event".

### Step 4: Moment to ask

Ask the referrer when they have just got value, not before.

| Moment | Ask? | Why |
|---|---|---|
| Just after a success state (a completed task, a good result) | Yes | Motivation is at its peak |
| In onboarding, before any value | No | The user has nothing to share yet |
| During an error, outage or support contact | No | The ask reads as tone-deaf |
| In the middle of a task | No | It interrupts the core flow |
| On a fixed schedule, to everyone | Only as a low-frequency reminder | Frequent prompts cause fatigue |

Cap the prompt at one per period per user (illustrative: once every 14 days). Keep the invite always available in the main menu or profile, so the user can act without waiting for a prompt.

### Step 5: Sharing flow

Design the flow end to end: one invite entry point; a personal link with a hard to guess code of 8 to 12 characters; the system share sheet with an editable pre-filled message; a landing page that states the offer and the qualifying event in one sentence; attribution that survives the app store step (deferred attribution method your team already runs); the hold window starting at the qualifying event; both sides seeing pending, then rewarded. For the seven steps and the table of where users drop, likely causes and fixes, read `references/sharing-flow.md`.

### Step 6: Abuse guardrails

Friction scales with risk: most users see no check; reserve holds and reviews for accounts that show signals.

Principles:
- Prevention before recovery. A hold stops a payout that is hard to take back.
- A blocked real user costs more than a missed abuser. Use holds and review queues before hard blocks.
- Every confirmed abuse case becomes a rule or a signal. Start with simple rules, and add scoring only when you have enough confirmed cases to train it.
- Do not add a verification step to every reward. Add one only to borderline cases.

For the table of abuse patterns, signals and controls (self-referral, bulk fake sign-ups, circular referrals, reuse of an existing account, disposable contact details, repeat rewards to one person), read `references/abuse-controls.md`. Cap qualified rewards per referrer per period (illustrative: 5 per month).

Clawback: if a referral is reversed, reverse the reward too. If the reward is already spent, record the loss, and pause that referrer's rewards until review. Tell the user what happened in one plain sentence.

Measure false holds: count the held rewards later released with no abuse found. If this rate is high, loosen the control.

### Step 7: Economics

Cost per referred active user:

Total programme cost: net rewards paid (gross rewards paid, minus rewards clawed back), plus delivery cost, plus unrecovered abuse loss, plus the cost of the abuse checks. Count unrecovered abuse loss only where it is not already inside rewards paid, because a reward spent before review is already in gross rewards paid. Divide by referred users who are active at the active-user window.

That figure counts users who would have joined anyway. The cost per extra active user divides the same programme cost by referred active users minus the number a holdout shows would have been active without the programme.

Compare every channel on the same definition:

Channel spend divided by users from that channel who are active at the same window.

Rules:
- Compare referral with paid and other channels on the same window and the same active definition.
- Scale referral only when its cost per active user is below the cheapest alternative by the margin the PM sets, and the holdout in Step 9 shows that referred users would not have joined anyway.
- Check 90-day retention of referred users against other channels. A cheap user who leaves in a month is not cheap.
- Book the reward cost in the same P&L line as the product margin it comes from, so the true cost is visible.

If the figures are not yet known, recommend the manual pilot in Step 9 before the build.

### Step 8: Metrics

Write each formula and its definition before launch.

| Metric | Formula | How to read it |
|---|---|---|
| Referral share rate | Users who sent at least one invite, divided by active users | Low means a discovery or message problem |
| Invites per sharer | Invites sent, divided by sharers | Depth of sharing |
| Invite-to-sign-up rate | Sign-ups from invites, divided by invites sent | Quality of the invite and the landing page |
| Qualified rate | Qualifying events, divided by referred sign-ups | Whether referred users reach value |
| Viral coefficient (K) | Referral share rate x invites per sharer x invite-to-sign-up rate (share who invite x invites per inviter x invite conversion) | Referred sign-ups per active user in the period. K below 1 means referral adds growth but cannot sustain it alone. |
| Referral share of new users | Referred sign-ups, divided by all new sign-ups | Channel weight |
| Reversal rate | Rewards clawed back, divided by rewards paid | Abuse level |
| Cost per referred active user | Step 7 | Economics |

State the period for K. Do not compare K across periods of different length.

### Step 9: Tests

Tests, from the cheapest: a manual pilot with the most active users (read direction only), a holdout of eligible users without the programme (illustrative: 10%; recommended before scaling), a reward size split, and a trigger timing split (sign-up versus value moment). Designs and what each tells you are in `references/tests.md`.

Rules:
- Write the decision rule before the test starts: the metric, the difference that counts, and the window.
- Read a test after one full usage cycle, not on the first day of data.
- If the sample is too small to show a difference, say so, and do not call a winner.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template for the plan. It is plain markdown and can be pasted into any document tool.

```markdown
## Referral Program Design: [product name]

**Fit score:** [n] of 5. [Build / Pilot / Not yet.] Risks to watch: [list].

**Decision owner:** [name].

### Incentive
- Shape: [one-sided / two-sided / tiered / non-cash]
- Referrer reward: [type, amount, cost per unit]
- Referee reward: [type, amount, cost per unit]
- Cap per referrer per period: [count and period] (illustrative)

### Qualifying event and timing
- Event (one sentence the user can see): [text]
- Trigger: [sign-up / verified / value moment / active N days]
- Hold window before payout: [hours] (illustrative)

### Moment to ask and sharing flow
- Ask after: [success state]
- Frequency cap: [once per period] (illustrative)
- Invite entry points: [list]
- Link format and code length: [format, 8 to 12 characters]
- Attribution through install: [method]

### Abuse guardrails

| Pattern | Signal | Control | Review path |
|---|---|---|---|
| [pattern] | [signal] | [control] | [who reviews, how fast] |

### Economics
- Cost per referred active user: [formula and value]
- Comparison channel, and its cost per active user: [channel, value]
- Holdout incremental cost: [value, or not yet run]

### Metrics

| Metric | Formula | Target or read | Baseline |
|---|---|---|---|

### Tests

| Test | Design | Decision rule | Read date |
|---|---|---|---|

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

### Gaps and unknowns
- [each default not yet replaced with a team figure]
- [each missing input]
```

## 8. Self check

Answer these before you return the plan.

1. Is the fit score built from the team's data, or from assumptions? List each assumption as a gap.
2. Is the active user defined, with a time window?
3. Is the qualifying event one the user can see, and one the system can verify?
4. Is there a holdout before scaling?
5. Is the cost of every reward written per unit?
6. Does every abuse control have a hold or review path before any hard block?
7. Is every default labelled illustrative, with the owner who will replace it?
8. Did I keep money-linked rules out of this file?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Paying for sign-ups | Reward on account creation; many accounts never return | Pay at the qualifying event |
| Scaling without a holdout | Lowest cost per user, but most referred users would have joined anyway | Run the holdout first; read incremental cost |
| Asking too early | A prompt in the first minute | Ask after a success state |
| Hard block on the first abuse signal | A real user on a shared network loses a reward with no appeal | Hold and review first |
| Unclear qualifying event | The invite says "earn a reward" and the friend cannot tell what counts | Name the event in one sentence on the landing page |
| Comparing K across periods | A launch week set against a full quarter | State the period; compare like with like |
| Ignoring the reward's real cost | Credit counted as free because no cash moves | Price it at the margin it displaces |
| Tiers at launch | Five tiers in week one that nobody can explain | Start two-sided with one reward, then add tiers |

## 10. Domain modules

- Financial services: references/domain-financial-services.md. Also in `references/`: `sharing-flow.md`, `abuse-controls.md`, `incentive-shapes.md`, `tests.md`. Use the financial services file when a reward moves money, changes a balance, or depends on a financial action.

## 11. What this skill does not do

- Does not design the app's invite screens or write code.
- Does not state legal or regulatory rules.
- Does not replace the team's own cohort analysis or marketing mix model.
- Does not set the reward budget. The PM does.
- Does not fix activation or retention. Use `activation-playbook` or `retention-playbook` (Growth plugin).

## 12. Next steps

Offer these as opt-in options after the plan:

1. Build the manual pilot list (Step 9), with named users.
2. Draft the holdout design for the test plan.
3. Draft the invite page copy and the reward notifications.
4. Draft the metric definition sheet for the dashboard.
5. Book the first readout after one full usage cycle.
