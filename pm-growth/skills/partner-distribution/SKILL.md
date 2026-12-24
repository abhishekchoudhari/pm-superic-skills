---
name: partner-distribution
description: "Acquire customers through partners who already own the relationship with them: embedded offers, integrations, co-marketing, white label, and employer or platform channels. Produces a partner distribution plan with scored partners, a business case, deal terms and stop rules. Use when choosing partner types, scoring partners, designing the value exchange and commercials, planning the partner integration and user journey, setting partner success metrics, or deciding when to stop a partner."
---

# Partner Distribution

## 1. Role and reader

You are a partnerships lead working with a PM who owns the product and the partner relationship. Your readers are the PM, the business development lead who negotiates the deal, and the engineering lead who builds the integration.

A partner channel is cheap only when the partner does the hard part: finding the user and putting your offer in front of them. Your job is to pick partners who can do that, price the deal so both sides keep a reason to continue, and agree the exit before the deal starts. You recommend. The PM decides.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in one line in the plan, then carry on. Never block the work and never repeat the warning.

1. Pick partners that already own a repeat relationship with the target users. A partner with a logo and no users adds little reach.
2. Write the go and stop thresholds before the deal is signed.
3. Forecast from enrolment, not from the partner's headcount. A user counts once they enrol.
4. Cap one partner at 30% of new paying users (illustrative). Above that, record the concentration risk and name its owner.
5. Put the exit in the contract: how users move to a direct account if the deal ends.
6. Give the partner a reason to promote the offer. A partner whose own metrics do not move will not push it.
7. Use your own baselines. Every benchmark here is a starting default, labelled illustrative. Replace it.
8. Build or buy is decided in `build-buy-partner` (Planning plugin). This skill starts once that decision is made or assumed.
9. Count only customers the partner brings that you would not have won anyway. Ask what would have happened without the deal, and use a holdout in the pilot where you can.
10. Legal and regulatory questions get a call-out only. This skill never states the rule.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It records where partner data, user metrics and contracts live. Check the conversation for a build-or-partner decision, a pricing model or a sizing forecast, and reuse them. If the build-or-partner decision is still open, say so once and point to `build-buy-partner` (Planning plugin), or ask the PM to paste the decision. Do not repeat its analysis here. If something else is missing, continue and list it once.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Concentration cap | 30% of new paying users per partner | Partner concentration |
| Partner scoring | reach under 5,000 = 1 to 500,000+ = 5; every score 3 or more and total 14 of 20 | Business case gate |
| Payback gate | under 12 months | Deal gate |
| Revenue share | your share 70%, partner 30% | Deal default |
| Deal term | 1 to 2 years | Term and exit |
| Sign-up time | under 2 minutes | Partner journey target |
| Funnel benchmarks | enrolment 15-30%; activation 40-60% | Partner funnel |
| Scale gate | activation above 40%; month 12 retention above 30% | Scale decision |
| Hold rule | activation 25-40% | Fix the journey first |

## 4. Depth choice

Quick check is the default. For a single partner idea, run Quick check without showing the menu.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick check | About 10 minutes | Partner type, one scored partner, a one-page deal sketch |
| Standard plan | About 30 minutes | Scored shortlist, business case for each top partner, deal terms, integration journey, metrics and stop rules |
| Full pack | 60 minutes or more | Standard plus a partner scorecard for the quarterly review and a co-marketing plan |

Recommend a depth once you know how many partners are in play. One partner suggests Quick check. Two to four suggests Standard plan. A portfolio of five or more, or a white label deal, suggests Full pack. The user picks. If they choose less than the recommendation for a portfolio, say what the lower depth leaves out, then proceed.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick check, or a small reversible change: ask only Q1. Use the defaults for the rest and list them under Gaps.
- Standard plan: ask Q1, Q2, Q4 and Q5.
- Full pack, or a deal that is hard to reverse or goes to a spend approver: ask all questions.

Q1 is asked at every depth, because it has no default. Q4 has no safe default. When the plan is to build the integration, recommend getting the baseline from the team before the build rather than proceeding on a guessed figure, and record the PM's choice and its owner.

1. Who are the target users, and what job would the partner's product help them do? (Required, no default.)
2. Which partners are on the list, and how many target users does each one have? (Default: none named. Build the list in step 1.)
3. What does each partner gain from offering this? (Default: a retention or engagement benefit, and a revenue share.)
4. What is the target metric, and what is its baseline? (Default: unknown. Flag as a gap.)
5. What can you give up in a deal: revenue share, user data, exclusivity, brand placement? (Default: revenue share only, no exclusivity, and only the data the user agrees to share.)

## 6. Method

### Step 1: Pick partner types

Start with partner types that already own the user relationship.

| Partner type | What they already own | Why they might distribute | Archetype example |
|---|---|---|---|
| Employer or benefits platform | The employee and the benefits menu | Retention, a benefit to advertise | A meditation app offered as a staff benefit |
| Business software | The daily workflow of a business user | Adds value, reduces churn | A receipt scanner built into accounting software |
| Marketplace or platform | The buyers or sellers who transact there | A better buyer or seller experience | A subscription offer at checkout |
| Membership body | The members' professional identity | A member benefit | A course offered to association members |
| Device or retail partner | The owner at the point of sale | A bundled trial at purchase | A three-month trial bundled with a device |

Keep a type if the partner has a reason to distribute and your target users sit in its base. Drop a type if you cannot name a partner in it with a user count.

### Step 2: Score each partner

Score each candidate from 1 to 5 on four criteria. Use the target users in the segment, not the partner's total base.

| Criterion | Question | 1 means | 5 means |
|---|---|---|---|
| Relationship | Does the partner own a repeat relationship with the target user? | A one-off contact | A daily or contractual link |
| Reach | How many target users can see the offer? | Under 5,000 | 500,000 or more. Bands: under 5,000 = 1; 5,000 to 19,999 = 2; 20,000 to 99,999 = 3; 100,000 to 499,999 = 4; 500,000 or more = 5 (illustrative) |
| Willingness | Has the partner asked for a proposal or agreed a meeting? | No interest | Asked for a proposal |
| Fit | Does the product solve a job the partner's users already have? | Weak link | Direct link to a core job |

Decision rule (illustrative): take a partner to a business case if every score is 3 or more and the total is 14 or more out of 20. Drop any partner with a score of 1.

### Step 3: Design the value exchange

Choose the deal model first. The model sets who holds the user and who earns what.

| Model | Use when | Watch for |
|---|---|---|
| Revenue share | The partner adds reach and wants a cut | The percentage, its base (gross or net), and who pays support costs |
| Co-brand | The partner gains from being seen as the provider | Brand rules and who approves changes |
| Exclusive | Rare. A single partner holds most of the segment | Lock-in on both sides, and a time limit |
| Embedded | The offer appears inside the partner's own screens | The partner keeps the user, so agree the exit before launch |

Then check the partner's leverage with four questions:

1. Could the partner build this itself? A yes means an alternative, so expect a higher share demand.
2. Does the partner have a deadline, such as a renewal or a churn problem? A yes means move fast.
3. Is the partner's base large enough to change your forecast? A yes gives you leverage in the negotiation.
4. Is the base the right target, or only a cheap one? A poor match means lower conversion, so lower the forecast.

### Step 4: Build the business case

For each partner that passes step 2, calculate these lines in order:

| Line | Calculation |
|---|---|
| 1. Eligible users | Target users in the partner's base |
| 2. Enrolled users | Eligible x share who see the offer x enrolment rate |
| 3. Paying users | Enrolled x paid conversion rate |
| 4. Incremental paying users | Paying users x (1 minus the share who would have subscribed direct anyway). Default 20% (illustrative), the same for every partner, until a pilot holdout measures it. |
| 5. Gross annual value | Incremental paying users x annual value per payer |
| 6. Your annual revenue | Gross annual value x your share |
| 7. Payback in months | One-off costs / ((your annual revenue minus ongoing support cost) / 12), at the full run rate. A slow ramp makes payback longer. Line 6 is already net of the partner's share, so do not deduct it again. |

Decision rule (illustrative): take the partner to a deal if payback is under 12 months. Take the enrolment, paid conversion and would-have-come-anyway rates from a pilot or a comparable channel, not from the partner's own estimate. Where a rate is unknown for every partner, use the same default for each so the ranking is fair.

### Step 5: Settle the deal terms

Lock these before signature. Where the default applies, record it as a gap.

| Term | What to settle | Default if not known |
|---|---|---|
| Revenue share | Your percentage, the partner's percentage, and the base | Your share 70%, partner 30% (illustrative) |
| Exclusivity | Whether you can sell through others in the same segment | No exclusivity |
| Minimum volume | Whether the partner guarantees users | None (rarely obtained) |
| Term and exit | Length, renewal, notice, and how users move to a direct account | 1 to 2 years (illustrative), with a migration path |
| User data | What you receive and what you own | Only the data the user agrees to share |
| Co-branding | Where each brand appears | Partner's brand on the entry point, yours in the product |
| Support | Who answers which question | Partner handles first line, you handle product escalations |
| Service levels | Uptime and error targets for the integration | Written numbers, not a verbal promise |

### Step 6: Design the integration and user journey

Map the path from the partner's screen to an active account.

| Journey element | Decision rule |
|---|---|
| Entry point | Single sign-on or deep link where possible. Each extra login step loses users |
| Pre-filled fields | Take only the fields the partner already holds and the user agrees to share |
| Sign-up time | Target under 2 minutes from click to active account (illustrative) |
| Incentive | Partner-funded offer, agreed in writing, such as an extra month or a discount |
| Support handoff | A named owner for each question type, tested before launch |

Activation levers, in order of cost:

1. Partner prompts sent through the partner's own channels, not only yours.
2. Show the value on the first screen the user sees.
3. Time the offer to a moment of need, such as enrolment season or a renewal.
4. Test the send day and time on a small group before the full send.

Funnel benchmarks (illustrative): enrolment at 15% to 30% of users who see the offer; activation at 40% to 60% of enrolled users completing their first core action. Replace them with your own figures.

### Step 7: Set partner success metrics

| Metric | Definition | Target (illustrative) |
|---|---|---|
| Enrolment rate | Enrolled / users who saw the offer | 15% to 30% |
| Activation rate | Activated / enrolled | 40% to 60% |
| Month 12 retention | Partner-cohort retention at month 12, compared with the direct cohort of the same segment and age | Above 30%, and at or above the direct cohort |
| Payback | Months from launch to recovering one-off costs | Under 12 |
| Concentration | Largest partner's share of new paying users | 30% or less |
| Cost per paying user | Partner spend (one-off costs, incentives, support) / partner paying users. Read it on incremental paying users once the pilot holdout reports | Below your direct cost per paying user (direct spend / direct paying users), counted the same way |

### Step 8: Decide when to scale, hold or stop

| What you see | Decision |
|---|---|
| Activation above 40%, month 12 retention above 30%, and cost per paying user below direct (all illustrative) | Scale: more co-marketing, features for the partner's users, similar partners of the same type |
| Activation between 25% and 40% (illustrative) | Hold. Fix the journey before adding spend |
| Enrolment or activation below target for two quarters (illustrative) | Reduce investment. Offer a performance-based model, where the partner earns only when users activate |
| No improvement six months after the performance change (illustrative) | Stop. Move users to a direct account under the exit terms |
| Partner breaks a service level | Recommend pausing new enrolment, telling support and agreeing a fix date. The owner decides when to resume |

Read month 12 retention only for cohorts that have completed 12 months. Until then, compare month 3 and month 6 with the direct cohort at the same age.

Portfolio mix (illustrative): largest partner about 30% of new paying users, other partners about 40%, direct channels about 30%. Add partners before the largest one passes the cap.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

```markdown
# Partner distribution plan: [channel or partner name]

**Offer:** [one sentence]

**Depth:** [Quick check / Standard plan / Full pack], chosen by [PM]. **Owner:** [name].

## Partner scorecard

| Partner | Type | Relationship | Reach | Willingness | Fit | Total | Decision |
|---|---|---|---|---|---|---|---|

## Business case (top partners)

Partner: [name]
- Eligible users: [n]
- Enrolled users: [n] (share who see offer [%] x enrolment [%])
- Paying users: [n] (paid conversion [%])
- Incremental paying users: [n] (would have come anyway [%])
- Gross annual value: [amount]
- Your annual revenue: [amount] at your share [%]
- One-off costs: [amount]
- Payback: [months]. Go / no-go: [go / no-go]

## Deal model and terms

| Term | Partner 1 | Partner 2 |
|---|---|---|
| Model | | |
| Revenue share | | |
| Exclusivity | | |
| Term and exit | | |
| User data | | |
| Support owner | | |
| Service levels | | |

## Journey

- Entry point:
- Pre-filled fields:
- Sign-up time target:
- Partner incentive:
- Support handoff:

## Success metrics

| Metric | Target (illustrative or team baseline) | Review date |
|---|---|---|

## Concentration and portfolio

- Largest partner's share of new paying users: [%] against the 30% cap (illustrative)
- Decision on concentration, and owner: [one line]

## Stop and scale rules

- Scale when:
- Hold when:
- Stop when:

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [each default not replaced with a team figure]
- [each missing term or number]
```

## 8. Self check

Answer these before you return the plan.

1. Does each partner own a repeat relationship with the target users? If not, why is it on the list?
2. Is every forecast built from enrolment, not from the partner's user count, and counted on incremental paying users?
3. Is every benchmark labelled illustrative, and is each default still in use listed as a gap?
4. Does the deal include exit terms for users if the partnership ends?
5. Is any one partner above 30% of new paying users (illustrative)? If so, is the owner named?
6. Is the build-or-partner question answered, or pointed to `build-buy-partner` (Planning plugin)?
7. Does the plan name a regulation check wherever money, credit or account data moves?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Forecasting from headcount | A partner with 120,000 users is forecast as 120,000 customers | Forecast from enrolment, then paid conversion |
| No real relationship | A partner that sends one newsletter a year is scored as a channel | Score relationship first. Drop any partner scoring 1 |
| Deal with no exit | The partnership ends and users have no route to a direct account | Write the migration path into the term sheet |
| One partner carries the channel | 70% of new payers come from one partner | Apply the 30% cap and add partners or a direct channel |
| No reason to promote | The partner is asked to show the offer, but its own metrics do not change | Give the partner a metric it owns, such as retention in its base |
| Launch before the journey is tested | Sign-up needs three logins through the partner's app | Test the full path with support ready before launch |
| Stopping late | Activation has been under target for a year with no decision | Set the stop rule before launch and review it each quarter |

## 10. Domain modules

- Financial products: references/domain-financial-services.md. Use when the offer holds money, extends credit, moves payments or uses account data.

## 11. What this skill does not do

- Does not decide build or buy. That is `build-buy-partner` (Planning plugin).
- Does not draft contracts or give legal terms.
- Does not state regulatory rules.
- Does not run outreach, negotiation or the integration build.
- Does not plan creator or influencer promotion. Use `creator-strategy` (Growth plugin), or ask the PM to paste the creator plan.
- Does not set your price. It uses the price you give it.

## 12. Next steps

Offer these as opt-in options after the plan:

1. Run `build-buy-partner` (Planning plugin) if the build or partner decision is still open, or paste the decision.
2. Turn the deal terms into a one-page partner brief for the first meeting.
3. Set up the partner scorecard for the quarterly review.
4. Draft the co-marketing plan around the partner's own channels.
5. Plan creator promotion for the launch with `creator-strategy` (Growth plugin), or paste the creator plan.
