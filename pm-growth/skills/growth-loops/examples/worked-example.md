# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. Every figure is illustrative. Replace it with the team's own.

Archetype: a business software tool for small building contractors. A contractor sets up a project, then invites subcontractors and suppliers to see the schedule and confirm tasks. The tool has 5,000 active contractor teams on paid plans.

## 1. The prompt

> We want to grow without more paid ads. Someone said we need a referral programme. What growth loop should we build?

## 2. Depth offered and chosen

Engineering will build whatever is chosen, so the agent recommends Standard.

- Quick check, about 10 minutes: fit scores, the pick, a rough coefficient.
- Standard, about 30 minutes: Quick plus mechanics, guardrails and a 30, 60 and 90 day plan.
- Full, 60 minutes or more: Standard plus incentive design, quality and fraud controls, the full metric set and a second loop.

The PM chooses **Standard**.

## 3. The questions

| # | Question | PM's answer |
|---|---|---|
| 1 | Product and core action? | Contractors build a project schedule and assign tasks to subcontractors. |
| 2 | What does a receiver see and get? | An invited subcontractor gets a link to the schedule for their tasks and email reminders. To confirm a task they must create an account first. |
| 3 | Current numbers? | 60% of teams invite at least one subcontractor per project cycle, and an inviting team sends 4.0 invites on average (2.4 per team). 35% of invites become signups. 60% of signups activate (confirm a task within 7 days). 2% of activated subcontractors have started their own paid team plan within a cycle. A cycle takes about 21 days. |
| 4 | Paid cost and reward budget? | Paid cost per team is high and no reward budget exists. |
| 5 | Does it move money or hold sensitive data? | (not asked at this depth; default used: no) |

## 4. The method applied

### Step 1: Value and core action

Core action: build a schedule and assign tasks. Value: fewer missed tasks. What others can see: a link to the schedule for their own tasks. First-use friction: subcontractors have to create an account before they can confirm.

### Step 2 and 3: Fit scores

| Loop | Trigger | Reaches non-users | Steps to value | Value on first view | Total | Decision |
|---|---|---|---|---|---|---|
| Viral | 1 | 1 | 1 | 1 | 4 | Lower fit |
| Usage | 1 | 0 | 1 | 1 | 3 | Not for now: output is private to the project |
| Collaboration | 2 | 2 | 1 | 2 | 7 | Pick |
| User-generated | 0 | 1 | 0 | 0 | 1 | Not for now: no discoverable content |
| Referral | 1 | 2 | 2 | 1 | 6 | Second |

Re-score after a planned change: if the account-free confirm in Step 5 ships, it lowers the receiver's steps to first value to 3 or fewer, so Collaboration would score 2 on that factor and total 8. The pick does not change, and Referral stays at 6. The table above stays on today's scores.

Totals: Viral 1 + 1 + 1 + 1 = 4. Usage 1 + 0 + 1 + 1 = 3, and the zero on non-users means not for now. Collaboration 2 + 2 + 1 + 2 = 7. User-generated 0 + 1 + 0 + 0 = 1. Referral 1 + 2 + 2 + 1 = 6.

Tie-break: the top two (7 and 6) are within 1 point, so the agent picks the shorter cycle time. Collaboration cycle is 21 days. Referral cycle is estimated at 45 days, because contractors rarely refer another contractor more than once or twice a year (assumption, listed as a gap). **Collaboration wins on fit.** Referral is not layered on until the first loop shows a measured coefficient of 0.3 or more for two cycles, or the first loop is stopped at day 90.

### Step 4: Loop math

Starting cohort N: 5,000 active teams.

| Link | Value |
|---|---|
| Share of teams who invite (s) | 60% |
| Invites per inviting team (v) | 4.0 |
| Invite to signup (c1) | 35% |
| Signup to activation (c2) | 60% |
| Reach coefficient k = 0.60 x 4.0 x 0.35 x 0.60 | 0.504 |
| Cycle time | 21 days |

First cycle check: 5,000 x 0.60 = 3,000 inviting teams, and 3,000 x 4.0 = 12,000 invites. 12,000 x 0.35 = 4,200 signups. 4,200 x 0.60 = 2,520 activated. 2,520 / 5,000 = 0.504, which matches k.

The people invited are subcontractors, not paying teams, so 0.504 is the reach coefficient: activated subcontractors per inviting team. The loop only grows the business when a subcontractor starts a paying team, so the table adds p, the share of activated subcontractors who pay (2%).

| Link | Value |
|---|---|
| Reach coefficient k (0.60 x 4.0 x 0.35 x 0.60) | 0.504 |
| Activated subcontractor to paying team (p) | 2% |
| Paying k = 0.504 x 0.02 | 0.010 (0.01008) |

Cycles in 90 days: 90 / 21 = 4.29, so 4 full cycles. Paying teams who invite behave like the original teams, so cycles 2 and later use the paying k.

| Cycle | New paying teams from the original 5,000 (paying k = 0.01008) |
|---|---|
| 1 | 50 (2,520 x 0.02 = 50.4) |
| 2 | 0.5 (50.4 x 0.01008) |
| 3 | 0.005 |
| 4 | 0.00005 |
| Total in 90 days | about 51 |

Over all cycles: 5,000 x 0.01008 / (1 - 0.01008) = 50.4 / 0.98992 = 50.9, so about 51 paying teams, 1.0% of the base.

Reading from the table: the paying k of 0.010 is in the under 0.1 row, so this is not yet a loop for paying teams. The 2,520 activated subcontractors are real reach, and may help retention of the teams that invited them (not measured, so not counted here). No reward is paid, so the incentive cost rule does not apply.

Weakest link: the agent compares the best segment with the average for each link.

| Link | Average | Best segment | Best / average |
|---|---|---|---|
| Share of teams who invite | 60% | 75% (teams with 3 or more subcontractors per project) | 1.25 |
| Invites per inviting team | 4.0 | 4.4 | 1.10 |
| Invite to signup | 35% | 52% (invite names a subcontractor already on a live project) | 1.49 |
| Signup to activation | 60% | 66% | 1.10 |
| Activated subcontractor to paying team | 2% | 5% (subcontractors who also run their own projects as lead contractor) | 2.50 |

The widest margin is subcontractor to paying team (2.50). Change to test: after a subcontractor confirms three tasks, offer to set up their own project from the same schedule. The target is 4%, which is below the 5% the best segment already reaches (illustrative).

At p of 4%: paying k = 0.504 x 0.04 = 0.020 (0.02016). Cycle 1: 2,520 x 0.04 = 101 paying teams (100.8). Cycle 2 adds about 2. Total in 90 days about 103. Even at the target, paying k stays far below 0.1, so the plan says plainly that this loop is unlikely to be the main source of paying teams.

### Step 5: Mechanics

| Element | Design |
|---|---|
| Trigger | When the contractor assigns a task to a name that is not yet in the tool, ask "Send them the schedule for their tasks?" |
| Incentive | None. The reward is that tasks get confirmed. |
| Ease | One tap. The invite is pre-filled with the project name and the tasks. |
| Receiver landing | The subcontractor sees their tasks and a confirm button. Account creation comes after the first confirm. |
| Activation | The subcontractor confirms a task within 7 days. |
| Repeat | Once per new name added to a task. |

### Step 6 and 7: Guardrails and plan

See the filled plan below.

## 5. The filled plan

```markdown
# Growth loop plan: contractor scheduling tool

**Core action and value:** Contractors build a schedule and assign tasks to subcontractors. Value: fewer missed tasks.

## Fit scores

| Loop | Trigger | Reaches non-users | Steps to value | Value on first view | Total | Decision |
|---|---|---|---|---|---|---|
| Viral | 1 | 1 | 1 | 1 | 4 | Lower fit |
| Usage | 1 | 0 | 1 | 1 | 3 | Not for now |
| Collaboration | 2 | 2 | 1 | 2 | 7 | Pick |
| User-generated | 0 | 1 | 0 | 0 | 1 | Not for now |
| Referral | 1 | 2 | 2 | 1 | 6 | Second |

**Pick:** Collaboration. **Why:** highest score, and within 1 point of referral, so the shorter cycle time (21 days against an estimated 45) decides.

## Loop math

| Link | Value | Source |
|---|---|---|
| Customers in cycle (N) | 5,000 teams | Active paid teams |
| Share of teams who invite (s) | 60% | PM figure |
| Invites per inviting team (v) | 4.0 | PM figure |
| Invite to signup (c1) | 35% | PM figure |
| Signup to activation (c2) | 60% | PM figure |
| Reach coefficient | 0.504 | 0.60 x 4.0 x 0.35 x 0.60 |
| Activated subcontractor to paying team (p) | 2% | PM figure |
| Paying k | 0.010 | 0.504 x 0.02 |
| Cycle time | 21 days | PM figure |

Activated subcontractors in cycle 1: 2,520 (reach coefficient 0.504). New paying teams in 90 days: about 51 (paying k 0.010). Reading: not yet a loop for paying teams; real reach, retention effect not measured.
Weakest link and change to test: activated subcontractor to paying team (2%, best segment 5%). Offer their own project after three confirmed tasks. Target 4%, which gives paying k = 0.020 and about 103 paying teams in 90 days.

## Mechanics

| Element | Design |
|---|---|
| Trigger | Assigning a task to a name not yet in the tool |
| Incentive | None |
| Ease | One tap, pre-filled invite |
| Receiver landing | Their tasks and a confirm button, account creation after |
| Activation | Confirms a task within 7 days |
| Repeat | Once per new name |

## Guardrails

| Guardrail | Why | Level that triggers a review |
|---|---|---|
| Activation of invited subcontractors against organic signups | Checks the loop brings good users | Below 80% of organic |
| Day 90 retention of invited subcontractors against organic | Same | Below 80% of organic |
| Invite emails marked as spam | Prompts can irritate | Above 1.5 times baseline |
| Subcontractor accounts that are duplicates or fake | Invite gaming | Above 5% of signups |

## 30, 60, 90 days

| Window | Do | Decide |
|---|---|---|
| Days 1 to 30 | Instrument invites, signups, activations and cycle time. Ship the one tap invite, with the account-free confirm | Is every link measured, including p? |
| Days 31 to 60 | Test the own-project offer after three confirmed tasks | Is p measured, and is it above 2%? |
| Days 61 to 90 | Compare invited teams with organic on activation and day 90 retention | Paying k under 0.1 after two rounds: stop or redirect (owner decides) |

## Decisions recorded

- The PM wanted to start with referral because the sales team asked for it. The PM kept collaboration first on fit and will compare it with referral at day 90 if paying k is still under 0.1. Owner: the PM.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Tie-break | top two within 1 point | Placeholder ⚠ |
| Viability threshold | k under 0.1 is not a loop | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- The referral cycle time of 45 days is an estimate.
- The 2% subcontractor to paying figure is the PM's rough number, and the 4% target is below the 5% best segment. Measure p over a full cycle before trusting any paying k.
- Any effect of invited subcontractors on the retention of the teams that invited them is not measured and not counted.
- The 4 cycle count assumes cycles do not overlap, so real results may arrive faster or slower.
- No spam, duplicate or organic comparison baseline exists yet.
- Question 5 was not asked at this depth, so the product is treated as not moving money.
- Pricing and plan effects of invited teams are not covered.
```

## 6. Try it yourself

1. "We run a photo-printing app. People order prints of their own photos. Which growth loop should we build, and what is a realistic loop coefficient?"
2. "Our referral programme pays 10 units to both sides. 8,000 customers sent 1.1 invites each, 12% signed up, 55% of those activated, and a cycle takes 30 days. Is this a loop, and which link should we fix?"
3. "We are a consumer savings product regulated as a financial service. Which loop fits, and how should we trigger the reward?"
