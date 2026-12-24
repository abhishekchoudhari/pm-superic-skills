# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The 62% baseline and the 66% target are illustrative. Replace them with the team's own figures.

Archetype: a home-services booking app adds same-day slot holds. A customer holds a slot for 10 minutes while they finish paying.

## 1. The prompt

> Break this PRD into an epic and stories for the sprint backlog. Paste below.

The PRD has three features: P0 hold a slot for 10 minutes, P0 release expired holds, P1 show a held badge. It names the booking completion rate as its primary metric, with a baseline of 62% (illustrative) and a 90-day target of 66% (illustrative).

## 2. Depth offered and chosen

The picking rule in section 4 points to A. The initiative is focused and fits one team's sprint cycle. The agent does not ask the structure question first. It uses A and shows the choice once with the backlog preview: "Structure used: A, single epic. Say if you want the other option." The PM does not reply, so A stands.

## 3. Questions

| # | Question | Answer | Asked at this depth? |
|---|---|---|---|
| Q1 | Which PRD? | The pasted PRD above | Yes |
| Q2 | Single epic (A), multiple epics (B), or epic plus tasks (C)? | A (default, shown once with the backlog preview) | No (not asked at this depth; default used) |
| Q3 | Which ticket project and board? | Not given | No (not asked at this depth; default used: markdown output only) |
| Q4 | Which expected impact metric and target? | Found in the PRD: booking completion rate | No (not asked at this depth; default used) |
| Q5 | Is there a design link? | Not given | No (not asked at this depth; default used: "TBD") |

The stakes rule for a single epic with markdown output only is Q1 alone. The other answers come from the PRD or the defaults, and the gaps list records each one.

## 4. Method applied

### Step 0: Inputs

- Structure: A, one epic (default, shown once with the preview).
- Ticket creation: none. Output is markdown only.
- Design: none. Each story reads "Design: TBD (link design when available)".
- Expected impact: found in the PRD. Booking completion rate, baseline 62% (illustrative), target 66% within 90 days (illustrative).

### Step 1: Parse the PRD

| Element | Found |
|---|---|
| Problem | Customers abandon the booking while they find a card, and the slot goes to someone else |
| Success metrics | Booking completion rate: 62% to 66% within 90 days (illustrative) |
| Features | P0: hold a slot. P0: release expired holds. P1: held badge |
| Out of scope | Holds for bank transfer payments |
| Open questions | How long is the hold for a bank transfer? (Out of scope, so no story) |

### Step 2: One epic

The PRD has one journey and one team, so the default of one epic applies.

### Step 3: Stories

Three stories, within the 3 to 10 range. The hold and its release are two stories, so each can be tested and reviewed on its own. Each story has four to six acceptance criteria, within the 4 to 6 range in the quality rules.

**Story E1.1: Customers hold a slot while paying**

**Why (Strategic Context):** Without a hold, a customer can lose the slot while they pay, which is the abandonment the epic targets.

**Job Story:**
When I have chosen a same-day slot and I am about to pay,
I want to keep that slot for 10 minutes,
so I can finish paying without losing it.

**Design:** TBD (link design when available)

**Acceptance Criteria:**
- [ ] Choosing a slot creates a hold that expires 10 minutes later
- [ ] While a hold is live, no other customer can book the slot
- [ ] Paying within the hold confirms the booking and ends the hold
- [ ] A payment that arrives after release shows "Slot no longer held", does not confirm the booking and takes no money (any amount taken is returned automatically and the customer is told)

**Priority:** P0 | **Effort:** M | **Dependencies:** None

**Story E1.2: Expired holds release their slot**

**Why (Strategic Context):** A hold with no release would lock the slot for everyone else. The release is its own story, so it can be tested apart from the hold.

**Job Story:**
When my 10-minute hold on a slot has run out,
I want the slot back on sale within a minute,
so other customers can book it.

**Design:** TBD (link design when available)

**Acceptance Criteria:**
- [ ] A hold older than 10 minutes releases its slot within 1 minute
- [ ] A hold that is paid within 10 minutes is not released
- [ ] A released slot can be booked by the next customer
- [ ] Releasing a hold writes one event per release, so support can trace it

**Priority:** P0 | **Effort:** S | **Dependencies:** E1.1

**Story E1.3: Customers see which slots are held**

**Why (Strategic Context):** A customer who sees a slot with no sign of a hold may try it and fail. The badge sets expectations before the attempt.

**Job Story:**
When I am browsing same-day slots,
I want to see which slots are held by someone else,
so I can choose a slot that is open.

**Design:** TBD (link design when available)

**Acceptance Criteria:**
- [ ] A slot with a live hold shows a "Held" badge
- [ ] The badge clears within 1 minute of the hold expiring
- [ ] The badge shows on the list view and on the slot detail view
- [ ] The badge never reveals who holds the slot

**Priority:** P1 | **Effort:** S | **Dependencies:** E1.1

### Step 4: Prioritise and order

P0 first. E1.1 ships first. E1.2 is P0 and follows E1.1, because it releases the holds that E1.1 creates. E1.3 is P1 and comes last.

### Step 5: Output

```markdown
# Same-day slot holds: Epic and Story Backlog

**PRD Source:** Pasted text
**Design Source:** Not provided
**Generated:** 2026-11-30

---

## Backlog Summary

| Epic | Title | Phase | Priority | Stories |
|------|-------|-------|----------|---------|
| E1   | Customers keep a slot while they pay | Phase 1 | P0 | 3 |

**Total Epics:** 1
**Total Stories:** 3

---

## EPIC 1: Customers keep a slot while they pay

**Goal:** A customer who chooses a same-day slot can finish paying without losing it.

**Success Metrics:**
- Primary: Booking completion rate, 62% to 66% within 90 days (illustrative)
- Supporting: Slots released by expiry per day (no baseline, TBD: establish at launch)
- Guardrail: Double bookings on one slot, which must stay at zero

**PRD Source:** Features and success metrics sections
**Phase:** Phase 1
**Priority:** P0
**OKR or initiative link:** TBD: PM to link (the PRD names no objective or initiative)
**Sizing (engineering):** TBD: engineering to size

**Stories in this Epic:** 3
**Actual impact:** [blank until close-out, Step 7]

[Stories E1.1, E1.2 and E1.3 from Step 3, in this order]

---

## Out of Scope (from PRD)

- Holds for bank transfer payments: deferred to a future PRD

## Answers that would help estimate or start these stories

- How long a bank transfer hold lasts | Stalls: none in this backlog (out of scope) | Owner: payments lead (not named in the PRD)

## Numbers used
| Number | Value | Source |
|---|---|---|
| Effort sizes | S: up to 3 days; M: 4 to 7 days | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- The 62% baseline and 66% target are illustrative. Replace them with the team's figures.
- No design link. All three stories say "Design: TBD".
- No ticket project was given. Output is markdown only.
- Effort sizes (S or M) are the agent's guess for the team to confirm.
- OKR or initiative link: not in the PRD. Owner: PM.
- Epic sizing: not given. Owner: engineering lead.
- PM choice: structure A, the default and the recommendation. Owner: PM.
- The guardrail of zero double bookings has no monitoring named.
- The PRD does not say what happens to a payment that lands after the hold is released. E1.1 sets the safe outcome (no money kept) for the PM to confirm.
- The 62% to 66% rise should be judged against a control group of customers who do not get holds, over the same 90 days, so seasonal demand is not counted as impact.
```

### Step 6: Next actions

The PM can choose 1 (create tickets), 2 (test scenarios for E1), 3 (`pre-mortem` (Launch plugin)), 4 (export) or 5 (refine). The PM chooses 5 to tighten the hold wording in E1.1. Refinement happens in the backlog, not in the PRD.

### Checks

Quality rules, all checked:
- Epic goal ties to the PRD's primary metric: yes.
- Each story has a Job Story, a Why and four to six acceptance criteria: yes (E1.1 has four, E1.2 has four, E1.3 has four).
- Dependencies are listed: E1.1 has none. E1.2 and E1.3 list E1.1, because they act on the hold that E1.1 creates.
- Count: 1 epic, 3 stories, matches the summary table.
- Epic scope matches structure A (one team's sprint cycle): yes.
- The epic has an Actual impact line, left blank until close-out: yes.
- The epic has an OKR or initiative link and an engineering sizing line, both TBD with an owner: yes.

## 5. Try it yourself

Paste any of these prompts to run the skill.

1. **Multiple epics:** "Break this three-quarter PRD into epics. Use multiple epics, grouped by user journey. Here it is: [paste]."
2. **Missing PRD:** "I want to reserve space for a new referral feature before the PRD is written. Make a placeholder epic with a scope note."
3. **Design link given:** "Break this PRD into stories. The design link is [paste]. Use the screen names in the acceptance criteria."
