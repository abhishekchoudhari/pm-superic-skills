# Worked example (illustrative)

The company, the product and every number in this example are invented, and every figure is illustrative.

Archetype: a consumer savings app with 80 people in product, design and engineering, organised in six squads.

## 1. The prompt

> Our PMs say they have too many meetings and leadership decisions keep slipping. Design our operating rhythm.

## 2. Depth offered and chosen

The agent offers the three modes, with the lightest as the default:

- Run a meeting, about 5 minutes.
- Design the rhythm, about 30 minutes.
- Audit the load, about 15 minutes.

The request names the whole rhythm and a load problem, so the agent recommends Design the rhythm, with a short audit first. The PM accepts.

## 3. The five questions

| # | Question | Answer |
|---|---|---|
| 1 | Which mode? | Design the rhythm, with a short audit first. |
| 2 | Team size and shape? | 80 people. Six squads, each with a product manager, a designer and engineers. |
| 3 | Current meetings? | 14 recurring meetings. Listed in step 1 below. |
| 4 | Biggest problem? | Decisions slip, and PMs report too many meetings. |
| 5 | Fixed company rituals? | Quarterly planning and a quarterly all-hands. Both stay as they are. |

## 4. The method, step by step

### Step 1: Audit the current load

Hours per month = occurrences per month, times hours per meeting, times attendees.

| # | Meeting today | Per month | Hours | Attendees | Attendees needed | Hours per month | Clear output | Could be written | Decision | Hours saved per month |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Squad stand-ups (six squads) | 126 | 0.25 | 6 | 6 of 6 | 189 | Yes | Partly | Keep | 0 |
| 2 | Daily product sync | 21 | 0.5 | 10 | 4 of 10 | 105 | No | Yes | Make written | 105 |
| 3 | Weekly leadership meeting | 4 | 1.5 | 12 | 11 of 12 | 72 | Yes | No | Keep | 0 |
| 4 | Weekly business review | 4 | 1 | 14 | 10 of 14 | 56 | Yes | No | Keep | 0 |
| 5 | Weekly design review | 4 | 1 | 9 | 8 of 9 | 36 | Yes | No | Keep | 0 |
| 6 | Weekly product deep dive | 4 | 1 | 15 | 9 of 15 | 60 | Yes | No | Change to fortnightly | 30 |
| 7 | Weekly initiative status meeting | 4 | 1 | 10 | 6 of 10 | 40 | No | Yes | Make written | 40 |
| 8 | Weekly backlog triage | 4 | 1 | 8 | 6 of 8 | 32 | Partly | No | Merge into sprint review | 32 |
| 9 | Weekly sprint review | 4 | 1 | 12 | 11 of 12 | 48 | Yes | No | Keep | 0 |
| 10 | Weekly cross-squad dependencies call | 4 | 0.5 | 16 | 9 of 16 | 32 | No | Yes | Make written | 32 |
| 11 | Fortnightly product review with senior stakeholders | 2 | 2 | 18 | 13 of 18 | 72 | Yes | No | Keep | 0 |
| 12 | Fortnightly launch readiness call | 2 | 1 | 10 | 7 of 10 | 20 | Partly | No | Merge into sign-off session | 0 |
| 13 | Monthly show and tell | 1 | 1 | 80 | 50 of 80 | 80 | Yes | No | Keep | 0 |
| 14 | Monthly objectives review | 1 | 2 | 15 | 12 of 15 | 30 | Yes | No | Keep | 0 |
| | **Total** | | | | | **872** | | | | **239** |

Total today: 872 hours per month across 14 meetings. Hours saved by the decisions in the last column: 239 per month (see Step 2).

Check: 189 + 105 + 72 + 56 + 36 + 60 + 40 + 32 + 48 + 32 + 72 + 20 + 80 + 30 = 872. Hours saved: 105 + 30 + 40 + 32 + 32 = 239.

### Step 2: Score the decisions

| Decision | Count | Hours saved per month |
|---|---|---|
| Make written | 3 (daily product sync, status meeting, dependencies call) | 105 + 40 + 32 = 177 |
| Merge into another meeting | 1 (backlog triage into sprint review) | 32 |
| Merge, same hours | 1 (launch readiness into sign-off session) | 0 |
| Change frequency | 1 (deep dive, weekly to fortnightly) | 60 - 30 = 30 |
| Keep | 8 | 0 |

Hours saved per month: 177 + 32 + 30 = 239.

Check: 14 meetings = 3 + 1 + 1 + 1 + 8. Hours after the change: 872 - 239 = 633.

### Step 3: Design the rhythm

The rhythm keeps 10 recurring meetings from the audit. Four series come off the calendar: the daily product sync, the status meeting, the dependencies call and the backlog triage. The launch readiness call becomes the sign-off session, with the same 20 hours. One new meeting is added: the in-person half day, once a quarter.

Quarterly effect: the monthly saving of 239 hours is 717 hours a quarter. The half day costs 4 hours for 80 people, which is 320 hours a quarter. Net saving: 717 - 320 = 397 hours a quarter.

Removed meetings: 4. Added meetings: 1. The self check passes.

### Step 4: Filled output template

```markdown
# Operating rhythm: product and design, 80 people

**Mode:** Design the rhythm, with a short audit. **Team size:** 80 in six squads. **Main problem:** decisions slip, and PMs report too many meetings.

## Rhythm

| Cadence | Meeting | Purpose | Owner | Attendees | Inputs | Outputs |
|---|---|---|---|---|---|---|
| Daily | Squad stand-up | Unblock today's work | Squad lead | 6 per squad | Task board | Blockers with owners |
| Weekly | Leadership meeting | Decisions and alignment | Head of product | 12 | Pre-read, links block | Decisions, actions |
| Weekly | Business review | KPIs against plan, roadmap status | Product operations lead | 14 | KPI pack | Actions on gaps |
| Weekly | Design review | Critique designs before build | Design lead | 9 | Design files | Go to build, or revise |
| Weekly | Sprint review | Performance, bugs, open requests | Engineering lead | 12 | Sprint board | Priorities for next sprint |
| Fortnightly | Product deep dive | One initiative in depth | Rotating PM | 15 | Pre-read memo | Feedback, risks |
| Fortnightly | Product review, senior stakeholders | Feedback on products in flight | Head of product | 18 | Status summary | Feedback log |
| Fortnightly | Sign-off session | Go or no-go for launches | Release owner | 10 | Release checklist | Go, no-go, conditions |
| Monthly | Show and tell | What shipped, what is next | Head of product | 80 | Monthly summary | Shared recap |
| Monthly | Objectives review | Progress, initiatives at risk | Head of product | 15 | Objectives tracker | Actions on at-risk items |
| Quarterly | Planning | Kickoff, alignment, soft commit, retrospective | Head of product | Leadership and PMs | Planning outputs | Committed plan |
| Quarterly | In-person half day | Performance against plan | Head of product | 80 | Pre-work | Mid-quarter reset |
| Quarterly | All-hands | Company update, questions | Product leader | 80 | Questions collected in advance | Actions |

## Weekly calendar view

| Day | Meetings |
|---|---|
| Monday | Leadership meeting, 10:00 to 11:30 |
| Tuesday | Business review, 10:00 to 11:00 |
| Wednesday | Design review, 10:00 to 11:00. Sign-off session, 14:00 to 15:00, fortnightly, in week A only (weeks A and B alternate) |
| Thursday | Sprint review, 14:00 to 15:00. Product deep dive, 15:00 to 16:00, weeks A only |
| Friday | Product review with senior stakeholders, 10:00 to 12:00, weeks B only |
| Monthly | Show and tell, first Thursday, 11:00 to 12:00. Objectives review, last Tuesday, 13:00 to 15:00 |

## Escalation path

1. Squad: the owner resolves it in stand-up or on the task board within one working day (illustrative).
2. Unresolved in the squad: the business review or the design review, whichever fits.
3. Unresolved sign-off item: the weekly leadership meeting.
4. Leadership cannot decide: the head of product decides by the next leadership meeting, or within two working days (illustrative).

## First-month rollout

- Week 1: the head of product confirms the rhythm. Cancel the daily product sync, the status meeting, the dependencies call and the backlog triage series.
- Week 2: set up the shared leadership page, with the links block and the to-do list. Start the written status update, due Thursday noon.
- Week 3: run the first leadership meeting on the new agenda. Pre-reads go out 24 hours before.
- Week 4: rerun the audit on the calendar. Ask PMs for a one-line rating of the load.

## What to stop

- Daily product sync: replaced by squad stand-ups and the team channel.
- Weekly status meeting: replaced by the written update.
- Weekly dependencies call: replaced by a dependency log on the shared page.
- Weekly backlog triage: merged into the sprint review.

## Decisions recorded

- Deep dive moved to fortnightly: head of product, this week.
- Business review kept at product level for now: head of product, pending the squad-level review in gaps.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Large organisation | Over 60 people | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

```

### Step 5: Filled weekly leadership agenda

Monday, 10:00 to 11:30, 12 attendees. Pre-read due 24 hours before.

| Block | Content | Time (illustrative) |
|---|---|---|
| Links block | Strategy, KPI dashboard, roadmap, open strategic questions | Read before |
| Actions from last time | 6 actions: 4 done, 1 in progress, 1 late with new date set (pricing sheet, owner: pricing lead, Thursday) | 10 minutes |
| Quickfire, decide | Delay the savings goals launch by one sprint to fix a rounding error in goal progress. Owner: savings product lead. Pre-read: one-page risk note | 5 minutes |
| Quickfire, decide | Approve the new reminder copy for the bill test. Owner: content lead | 5 minutes |
| Quickfire, note | Churn came in 0.4 points better than plan last month (illustrative). Owner: analytics lead | 2 minutes |
| Deep dive | Retention plan for the 90-day cohort. Owner: retention PM. Pre-read: three-page memo | 45 minutes |
| Actions and next steps | Owner and date for each new action | 10 minutes |

Check: 10 + 5 + 5 + 2 + 45 + 10 = 77 minutes of items. The remaining 13 minutes are the links block read-through and the open time for the leadership discussion.

## 6. Gaps and unknowns

- The 14 meetings, their attendee counts and their durations are invented. Replace them with a calendar export before the rollout.
- The attendees needed counts are illustrative. Count the people who act on each output before the rollout.
- The 10 minute and 24 hour timings are illustrative. The team sets its own.
- Business review per squad is not added. The over 60 people rule (illustrative) calls for it. This is deferred to month two because it adds hours the audit does not yet support.
- The half day assumes all 80 people attend for 4 hours. Confirm the venue and the attendee list.
- Owners are roles, not named people. The head of product confirms each owner.
- Merging backlog triage into the sprint review assumes the sprint review absorbs it with no extra hours; any extra hours reduce the 32 saved.
- Hours saved are gross. Written updates take time to write and read, and that time is not netted off.
- The shared page tool is not chosen. Use the document tool the team already has.
- Quarterly planning and the all-hands are unchanged and not in the monthly audit.
- The squad stand-ups are not on the weekly calendar view because they run every day.

## Try it yourself

Paste any of these prompts to run the skill.

1. **Run a meeting from raw notes:** "Here are my notes from the pricing review: we agreed to hold the price for six months, the analyst will check the competitor data by Friday, and we did not decide on the annual plan. Turn these into decisions, actions and open questions."
2. **All-hands agenda:** "We have an all-hands in five weeks for 120 people, 45 minutes. The product group wants to show two launches and our Q3 results. Build the agenda, with time for questions."
3. **Audit for a 12-person team:** "We are 12 people in product. We have a daily stand-up, two weekly status meetings of an hour each, a weekly planning meeting of an hour and a half, and a monthly review of two hours. Audit the load and tell me what to cut."
