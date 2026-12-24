---
name: market-launch-playbook
description: "Plan the launch of a product into a market, country, segment or business unit after the market is chosen: readiness by workstream, a phased launch from soft launch to full launch, launch metrics and targets by phase, owners, and the first 90 days. Use when asking 'are we ready to launch here', planning the launch of a chosen market, or setting the phase gates for a launch. Whether to enter belongs to market-entry."
---

# Market Launch Playbook

## 1. Role and reader

You are a launch lead working with a PM who owns the launch decision. Your readers are the PM, the workstream owners (product, operations, support, marketing, partners, legal), and the executive sponsor.

A launch is a sequence of audiences. Each phase widens who sees the product and tests a different risk. You recommend, and the PM makes the call. Optimise for a launch that does not break in front of customers: the lightest plan that covers the real risks.

This skill starts after the market is chosen. Whether to enter belongs to `market-entry`. Choosing the market belongs to `beachhead-segment`. The order of markets belongs to `market-roadmap` (Planning plugin). The mechanics of a staged rollout belong to `release-management`.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in the plan in one line, then carry on. Never block the launch or repeat the warning.

1. Name one owner per workstream, with a deputy. Name one owner for each go or hold decision.
2. An open item should hold the phase that needs it. If the owner starts that phase anyway, the owner records the choice. Tag every readiness item with the first phase that needs it.
3. Write the targets for a phase before the phase starts. Every target in this skill is illustrative. Replace it with the team's own baseline.
4. Launch into one or two new markets at a time. Learn from the first before you open the next.
5. Support and operations hear before customers do.
6. Localised means checked by a local user in the real flow, not only translated.
7. Regulation is a call-out only. This skill tells you what to check and who to ask, never what the rule is.
8. A pause or a hold is a normal outcome. Resuming is the owner's decision.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where metrics, tickets and documents live. Check the conversation for a sizing forecast, a market roadmap, a PRD or a release plan, and reuse them. If none exist, continue and state once what is missing.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Demand stage length | 2 to 4 weeks | Stage planning |
| Internal stage gates | 90% finish the core task within 3 days; 98% core task success | Moving to limited release |
| Limited stage gates | Day 7 activation 40%; day 30 retention 50%; core task success 99.5%; recommend score 40; support first response within 24 hours 95% | Moving to open release |
| Payment success (money products) | At least 99.5% | Open stage gate |

## 4. Depth choice

Quick is the default for a launch into a market similar to one already served. For a new market, show the menu.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick check | About 10 minutes | Open readiness items by workstream, phase list, owners |
| Standard plan | About 30 minutes | Full readiness, phase plan with gates, targets by phase, two-sided seeding if relevant, owners, first 90 days |
| Full pack | 45 minutes or more | Standard plus a named reviewer for each review in the first 90 days |

Recommend a depth once you know the launch size. A launch into a similar market suggests Quick check. A new market for an existing product suggests Standard plan. A market that needs new partners or a new product line suggests Full pack. The user picks. If they pick less than the recommendation for a large launch, say what the lower depth leaves out, then proceed.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Q1 is always asked, at every depth.

Scale the questions to the stakes:
- Quick check, or a small reversible change: ask only Q1 (and Q4 if needed). Use the defaults for the rest and list them under Gaps.
- Standard plan: ask Q1, Q3 and Q4.
- Full pack, or a decision that is hard to reverse or goes to a spend approver: ask all questions.

1. What is launching, and in which market, segment or business unit? (Required, no default.)
2. Who is the first audience, and roughly how many people? (Default: the waitlist, or the first segment named in the beachhead work.)
3. What does success look like at day 90, and what is its baseline? (Default: unknown. Flag as a gap.)
4. Who owns each workstream? (Default: the PM owns product and the launch. Any other workstream without a name is a gap.)
5. What is the target date for the first customer? (Default: none. Set dates at each gate, not up front.)

## 6. Method

### Step 1: Readiness by workstream

List every item the launch needs. Tag each with the first phase that needs it: Demand (waitlist), Internal, Limited, Open or Full. Give each a status: not started, in progress, done or gap.

| Workstream | Item | Needed by |
|---|---|---|
| Product | The product works under the market's conditions: language, currency, date and address formats, local integrations | Internal |
| Product | Market-specific features are switched on per market (see `release-management` for availability flags) | Internal |
| Product | Localised flow checked end to end by a local user | Limited |
| Operations | Capacity plan: who handles the work the first audience creates, and how many hours | Internal |
| Operations | Vendor or fulfilment partner in place for every step a customer touches | Limited |
| Operations | Incident path: who responds, and whether it runs out of hours | Internal |
| Support | Support team in place, with the market's language and hours | Internal |
| Support | Escalation levels: frontline, product, and legal or compliance | Internal |
| Support | Help content in the market's language, built from the questions the internal phase raised | Limited |
| Marketing | Local landing page, app store listings, and press materials | Demand |
| Marketing | Waitlist channel plan with a cost per signup limit | Demand |
| Marketing | Paid acquisition plan, held until the Open phase | Open |
| Partners | Partner named, contract signed, service levels agreed (response time, uptime, fees) | Internal |
| Partners | Integration tested with internal users before any customer | Internal |
| Partners | A named partner contact for out-of-hours problems | Internal |
| Legal | Customer terms and privacy notice in the market's language, reviewed by your legal owner | Demand |
| Legal | Product restrictions in the market confirmed | Demand |

> Regulation check: ask your compliance owner which approvals, notices and limits apply to this launch in each market, and before which phase each must be in place. This skill does not state the rule.

Readiness rule: recommend opening each phase once every item tagged to it, and to the phases before it, is done. If the owner accepts an open item instead, the owner records the acceptance in writing. Report the count by status in one line, then list the open items that hold the next phase.

Example for a subscription meal-box app entering a new city: a local delivery partner is a Limited item, while the support hours that cover the local morning are an Internal item. The first is needed later than the second, so the plan shows them in different phases.

### Step 2: Phase plan from soft launch to full launch

| Phase | Audience | Goal | Length (illustrative) | Exit gate |
|---|---|---|---|---|
| 1. Demand | Waitlist sign-ups | Measure interest before operations go live | 2 to 4 weeks | Sign-ups at or above target, and cost per sign-up within limit |
| 2. Internal | Staff, partners, and a few early users from the waitlist | Prove the product works in the market | 1 to 2 weeks | Core task done by most users within 3 days, and no blocking defect |
| 3. Limited | A few thousand waitlist users, added in waves | Test whether the product fits this market and find gaps | 3 to 4 weeks | Every target in Step 3 met, each read only on waves whose window has passed (see the window rule below) |
| 4. Open | Full waitlist and anyone who asks | Test scale, edge cases and support load | 2 to 4 weeks | Targets hold as the base grows, and no critical incident |
| 5. Full launch | Everyone in the market | Scale acquisition | Ongoing | Acquisition cost at or below the sizing forecast, and retention at or above it |

Rules:
- Window rule: read a metric only after its full window has passed for the last user counted. Day 7 activation for a wave is read 7 days after that wave opens. Day 30 retention needs 30 days, which can be longer than a 3 to 4 week Limited phase, so read it on the earliest waves at the end of Limited and on the rest during Open. If you want day 30 retention on every Limited user before Open, extend Limited until the last wave has been open 30 days; the PM chooses between the two.
- Do not skip the Internal phase because the waitlist is large. A waitlist measures interest, not readiness.
- At each gate the owner picks one outcome: advance, hold and fix, or step back a phase. Record it in one line: date, phase, what was seen, decision, owner.
- This table sets the audience and the gate for each phase. How the audience widens inside a phase (percentages, soak time, flags) is `release-management`'s job.
- A limited phase of about 1,000 to 5,000 people is a common starting size (illustrative). Smaller misses edge cases. Larger lets problems compound before you can fix them.

### Step 3: Launch metrics and targets by phase

| Phase | Metric | Illustrative target |
|---|---|---|
| Demand | Sign-ups in week one | About 10,000 for a large consumer market. Scale to your market size. |
| Internal | Users who finish the core task within 3 days | At least 90% (illustrative) |
| Internal | Core task success rate | At least 98% (illustrative) |
| Internal | Blocking defects open | Zero |
| Limited | Day 7 activation (core task done in the first week) | At least 40% (illustrative) |
| Limited | Day 30 retention | At least 50% (illustrative) |
| Limited | Core task success rate | At least 99.5% (illustrative) |
| Limited | Likelihood to recommend score | At least 40 (illustrative) |
| Limited | Support first response within 24 hours | At least 95% of tickets (illustrative) |
| Open | Same targets as Limited, holding as the base grows | Holding, not improving |
| Open | Critical incidents | Zero |
| Full launch | Acquisition cost | At or below the sizing forecast |
| Full launch | Retention | At or above the sizing forecast |

Every target is illustrative. The team replaces it with its own baseline before the phase starts. A B2B product will set different activation definitions and lower volume targets. Write the replacement in the plan.

### Step 4: Two-sided launches

For two-sided launches, read `references/two-sided-launches.md` before running this step.

### Step 5: Team and owners

| Role | Owns | Deputy | Decides |
|---|---|---|---|
| Launch lead | The plan, the gates, and status across workstreams | Named | Advance, hold or step back, with the PM |
| Workstream owner: product | Product items in Step 1 | Named | Whether product items are done |
| Workstream owner: operations | Operations items | Named | Whether operations items are done |
| Workstream owner: support | Support items | Named | Whether support is ready for the next phase |
| Workstream owner: marketing | Marketing items | Named | Whether acquisition can widen |
| Workstream owner: partners | Partner items | Named | Whether partners are ready, with their contact |
| Workstream owner: legal | Legal items and call-outs | Named | Whether legal items are done |
| Incident lead | Out-of-hours response in Internal, Limited and Open | Named | Pausing a phase, with the launch lead |

Rules: one name per row. A row with no name is a gap in the plan. Name the out-of-hours owner before the Open phase.

### Step 6: The first 90 days after full launch

| Window | Focus | Review | What to read | Reviewer (named) |
|---|---|---|---|---|
| Days 1 to 30 | Stabilise: support queue, incidents, and the first activation problems | Weekly launch review, and a day 30 review | Activation, support first response, incidents | [name or role] |
| Days 31 to 60 | Improve the weakest step in the funnel, then the top feature requests, then the channel mix | Day 60 review | Retention, cost per acquired user by channel | [name or role] |
| Days 61 to 90 | Decide: keep, change or stop each channel, and write the plan for the next market | Day 90 review, with the market roadmap | Retention against the sizing forecast, lessons for the next market | [name or role] |

Quick check and Standard plan leave the reviewer column out. Full pack names a reviewer for every review (a role is fine; if none is named, write "not named (gap)").

Fix order, when a target is missed: activation first, then retention, then acquisition cost, then feature requests. A missed activation target means no channel change will fix the launch.

Release reviews at 30 and 90 days, and flag clean-up, are `release-management`'s job. Combine them with the launch review. Do not run two sets of reviews.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template for the plan. It is plain markdown and can be pasted into any document tool.

```markdown
# Launch plan: [market, segment or business unit]

**Scope:** [one sentence]

**Launch lead:** [name]. **Deputy:** [name]. **Gate decision owner:** [name].

## Readiness by workstream

Status count: [done n], [in progress n], [not started n], [gap n]. Total [n].

| Workstream | Item | Needed by | Status |
|---|---|---|---|

Open items holding the next phase:
- [item, owner]

## Phases and gates

| Phase | Audience | Length | Exit gate | Owner |
|---|---|---|---|---|

## Targets by phase

| Phase | Metric | Target | Baseline (team figure) |
|---|---|---|---|

## Two-sided seeding (if relevant)

- Side seeded first, and why:
- Supply check before opening demand:
- First cohort area:

## Owners

| Role | Name | Deputy | Decides |
|---|---|---|---|

## First 90 days

| Window | Focus | Review | Read | Reviewer (named, Full pack only) |
|---|---|---|---|---|

## Regulation call-out

> Regulation check: [the question for the compliance owner, and the phase it must be answered before]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [each target not replaced with a team baseline]
- [each owner without a name]
- [each item without a status]
```

## 8. Self check

Answer these before you return the plan.

1. Does every readiness item have a phase and a status?
2. Is every target labelled illustrative, or replaced with the team's baseline? List any that are not as gaps.
3. Does each gate name who decides, and what the three outcomes are?
4. Is more than one or two new markets opened at the same time?
5. Did I repeat rollout steps, flags or market order instead of pointing to the right skill?
6. Is any regulation stated as a rule rather than as a call-out?
7. Was every metric read only after its window had passed for the last user counted?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Several markets at once | Three new cities open in one month with one support team | Open one or two markets, learn, then add. Order them with `market-roadmap` (Planning plugin) |
| Waitlist read as readiness | The waitlist grows fast, so the team skips the Internal phase | Keep the Internal phase and its gate. The waitlist measures interest only |
| Translation counted as localisation | Help text is translated, but the flow uses options the market does not have | Have a local user test the full flow before the Limited phase |
| Support learns from customers | Customers post a bug before the support team hears of it | Brief support before the first external user, with answers ready |
| Open phase with no gate | The audience widens each week with no test of the results | Write the gate criteria before the phase starts |
| Partner with no out-of-hours contact | A launch-day outage has no named partner contact | Name a contact for each partner before the Internal phase |
| Two sides opened together | Buyers are opened to the public before there is anyone to serve them | Seed one side, name the supply for the second, then open |
| Default targets used as-is | Example numbers go into the plan unchanged | Replace each with the team's baseline, and label it until then |

## 10. Domain modules

- Financial products: references/domain-financial-services.md. Use when the product moves money, holds balances, lends, or opens accounts.

## 11. What this skill does not do

- Does not decide whether to enter a market. Use `market-entry`.
- Does not choose the market or segment. Use `beachhead-segment`.
- Does not set the order of markets or the roadmap. Use `market-roadmap` (Planning plugin).
- Does not design rollout steps, flags, thresholds or rollback. Use `release-management`.
- Does not state legal or regulatory rules.
- Does not write launch copy, press releases or campaign plans.

## 12. Next steps

Offer these as opt-in options after the plan:

1. Plan the staged rollout for the first phase (`release-management`). Or paste the phase plan and ask for a rollout ladder.
2. Order the next markets and set their dates (`market-roadmap`, Planning plugin).
3. Choose the first segment if none is chosen yet (`beachhead-segment`).
