# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The 15% enrolment rate, the 25% paid conversion rate and the 96 annual price are illustrative. All amounts are in your currency. Replace them with the team's own figures.

Archetype: a subscription meditation app with 400,000 monthly active users, looking for partner channels to lower its direct acquisition cost.

## 1. The prompt

> We want to grow through partners instead of paid ads. We have three partner ideas: an employee benefits platform, a marketplace, and an accounting software vendor. Which ones should we take forward?

## 2. Depth offered and chosen

The agent offers the depth menu, with Quick check as the default:

- Quick check, about 10 minutes: partner type, one scored partner, one-page deal sketch.
- Standard plan, about 30 minutes: scored shortlist, business case for each top partner, deal terms, integration journey, metrics and stop rules.
- Full pack, 60 minutes or more: Standard plus a partner scorecard for the quarterly review and a co-marketing plan.

The agent recommends Standard plan, because three partners are in play. The PM chooses **Standard plan**.

## 3. The five questions

| # | Question | PM's answer |
|---|---|---|
| 1 | Who are the target users, and what job would the partner's product help them do? | Adults who want to sleep better or manage stress. The partner's product gives them a calm routine during a busy week. |
| 2 | Which partners are on the list, and how many target users does each one have? | The benefits platform: 120,000 employees on the platform. The marketplace: 900,000 buyers. The accounting software vendor: 60,000 small business accounts. |
| 3 | What does each partner gain? | A retention or engagement benefit, and a revenue share (not asked at this depth; default used, listed under gaps). |
| 4 | What is the target metric, and what is its baseline? | Paid conversion from partner channels. No baseline, because the channel is new. Direct paid conversion is 4% (illustrative). |
| 5 | What can you give up in a deal? | Revenue share only. No exclusivity. Only the data the user agrees to share. |

## 4. Depth and deal model

The agent does not use the depth default here, because three partners are in play. The plan covers the two partners that pass step 2.

## 5. Method applied

### Step 1: Partner types

| Candidate | Partner type | Chosen? |
|---|---|---|
| Benefits platform | Employer or benefits platform | Yes |
| Marketplace | Marketplace or platform | Yes |
| Accounting software vendor | Business software | Scored in step 2 |

### Step 2: Scores (bands for reach: under 5,000 = 1; 5,000 to 19,999 = 2; 20,000 to 99,999 = 3; 100,000 to 499,999 = 4; 500,000 or more = 5, all illustrative)

| Partner | Relationship | Reach | Willingness | Fit | Total | Decision |
|---|---|---|---|---|---|---|
| Benefits platform | 5 | 4 (120,000) | 4 | 4 | 17 | Go |
| Marketplace | 4 | 5 (900,000 buyers) | 3 | 3 | 15 | Go |
| Accounting software vendor | 3 | 3 (60,000 accounts) | 1 | 2 | 9 | Drop |

Rule check: the benefits platform and the marketplace have every score at 3 or more and totals at 14 or more. The accounting software vendor has a willingness score of 1 and a total of 9, so it is dropped.

Note: reach and eligible users use each partner's full base, because the PM gave no target-user counts. Treat these as upper bounds and re-score once each partner supplies its target-user count. This is listed under Gaps.

Deal model: The benefits platform gets a revenue share with a co-branded entry point. The marketplace gets an embedded offer at checkout, with a revenue share.

Leverage check for the benefits platform: it could build a wellness feature itself (leverage question 1: yes), so expect a higher share demand. It has an open enrolment window (leverage question 2: yes), so move fast.

### Step 4: Business case

Assumptions: your share is 70% (illustrative), annual price 96 (illustrative), paid conversion 25% of enrolled users (illustrative), and 20% of paying users would have subscribed direct anyway (the SKILL.md default, illustrative, the same for both partners until the pilot holdout measures it). Ongoing support cost is not yet estimated, so line 7 uses 0 (see gaps). The marketplace's 1% enrolment is an assumption: no pilot or comparable channel exists yet, so it is a cautious placeholder until a pilot runs. The one-off costs (60,000 and 25,000) are estimates, not quotes, because neither partner has priced the work.

| Line | Benefits platform | Marketplace |
|---|---|---|
| 1. Eligible users | 120,000 | 900,000 |
| 2. Enrolled users | 120,000 x 100% x 15% = 18,000 | 900,000 x 40% x 1% = 3,600 |
| 3. Paying users | 18,000 x 25% = 4,500 | 3,600 x 25% = 900 |
| 4. Incremental paying users | 4,500 x 80% = 3,600 | 900 x 80% = 720 |
| 5. Gross annual value | 3,600 x 96 = 345,600 | 720 x 96 = 69,120 |
| 6. Your annual revenue | 345,600 x 70% = 241,920 | 69,120 x 70% = 48,384 |
| 7. Payback | 60,000 / (241,920 / 12 = 20,160) = 3.0 months | 25,000 / (48,384 / 12 = 4,032) = 6.2 months |
| Go / no-go | Go (under 12 months) | Go (under 12 months) |

Payback is at the full run rate, so a slow ramp would lengthen it.

The marketplace's offer is shown to 40% of buyers at checkout (illustrative), which is 360,000 buyers before enrolment.

### Step 5: Deal terms (the benefits platform, the first partner)

| Term | Setting |
|---|---|
| Revenue share | Your share 70%, benefits platform 30% (illustrative), on gross |
| Exclusivity | None |
| Minimum volume | None requested |
| Term and exit | 2 years, with 90 days' notice, and a path for users to move to a direct account |
| User data | Name and work email from the single sign-on, if the user agrees |
| Support | Benefits platform first line, you for product escalations |
| Service levels | Uptime and error targets written in the contract (numbers still to be set) |

### Step 6: Journey (the benefits platform)

- Entry point: single sign-on from the benefits portal, with a deep link to the offer.
- Pre-filled fields: name and work email only.
- Sign-up time target: under 2 minutes (illustrative).
- Partner incentive: none in the base case. A partner-funded month can be tested later, and the economics would change.
- Support handoff: The benefits platform answers benefits questions. You answer app questions. Both tested before launch.

### Step 7: Metrics for Year 1

| Metric | Target (illustrative) |
|---|---|
| Enrolment rate | 15% |
| Activation rate | 40% or more |
| Month 12 retention | Above 30% |
| Payback | Under 12 months |
| Concentration | 30% or less of new paying users |
| Cost per paying user | Partner spend divided by partner paying users, below direct cost of 25 |

### Step 8: Scale, hold or stop

Pilot first: 10,000 of the benefits platform's employees for 90 days. This is a Scale enrolment test: it passes if enrolment is at 15% or more and activation at 40% or more (illustrative). It does not make the full Scale decision, because the Step 8 Scale row also needs month 12 retention and cost per paying user, which a 90-day pilot cannot show. Hold if activation is between 25% and 40%. If activation is below 25% for two quarters, move the benefits platform to a performance-based model. If there is no improvement six months after that change, stop and move users to a direct account under the exit terms (illustrative).

### Concentration check

Year 1 new paying users:

| Channel | Paying users | Share of new payers |
|---|---|---|
| Benefits platform | 4,500 | 64% |
| Marketplace | 900 | 13% |
| Direct channels | 1,600 | 23% |
| Total | 7,000 | 100% |

The benefits platform is at 64%, above the 30% cap (illustrative). Direct channels are at 23%, below the ideal of about 30% (illustrative).

Recommendation: keep the benefits platform, and bring in two more benefits platforms and grow direct channels so that its share falls toward 30% within 12 months. Owner: the PM. The PM may choose to accept the concentration for Year 1, which is recorded here as the owner's choice.

Cost of direct channels: 40,000 of spend for 1,600 paying users gives 25 per paying user. Partner cost per paying user, on the Step 7 definition (partner spend divided by partner paying users; no incentives modelled, support not yet estimated): the benefits platform 60,000 divided by 4,500 = 13.33, below 25. The marketplace 25,000 divided by 900 = 27.78, above 25. Both sides are counted without the would-have-come-anyway adjustment, which would apply to direct users in the same way, so the comparison holds. The marketplace passes on payback, but its cost per paying user is above direct, so recommend holding its scale-up until the journey or enrolment improves. The owner decides and records any earlier choice.

## 6. Filled output

```markdown
# Partner distribution plan: partner channels for the meditation app

**Offer:** A discounted annual meditation plan for employees and buyers reached through partner channels.

**Depth:** Standard plan, chosen by the PM. **Owner:** the PM.

## Partner scorecard

| Partner | Type | Relationship | Reach | Willingness | Fit | Total | Decision |
|---|---|---|---|---|---|---|---|
| Benefits platform | Employer or benefits platform | 5 | 4 | 4 | 4 | 17 | Go |
| Marketplace | Marketplace | 4 | 5 | 3 | 3 | 15 | Go |
| Accounting software vendor | Business software | 3 | 3 | 1 | 2 | 9 | Drop |

## Business case (top partners)

Partner: the benefits platform
- Eligible users: 120,000
- Enrolled users: 18,000 (share who see offer 100%, enrolment 15%)
- Paying users: 4,500 (paid conversion 25%)
- Incremental paying users: 3,600 (would have come anyway 20%, default)
- Gross annual value: 345,600
- Your annual revenue: 241,920 at your share 70%
- One-off costs: 60,000
- Payback: 3.0 months. Go.

Partner: the marketplace
- Eligible users: 900,000
- Enrolled users: 3,600 (share who see offer 40%, enrolment 1%)
- Paying users: 900 (paid conversion 25%)
- Incremental paying users: 720 (would have come anyway 20%, default)
- Gross annual value: 69,120
- Your annual revenue: 48,384 at your share 70%
- One-off costs: 25,000
- Payback: 6.2 months. Go.

## Deal model and terms

| Term | Benefits platform | Marketplace |
|---|---|---|
| Model | Revenue share, co-branded entry | Embedded at checkout, revenue share |
| Revenue share | Your share 70%, partner 30% (illustrative) | To be negotiated |
| Exclusivity | None | None |
| Term and exit | 2 years, 90 days' notice, migration path | To be drafted |
| User data | Name and work email, with consent | To be agreed |
| Support owner | Partner first line, you handle escalations | To be agreed |
| Service levels | Numbers to be set | To be set |

## Journey

- Entry point: single sign-on from the benefits portal, deep link to the offer
- Pre-filled fields: name and work email
- Sign-up time target: under 2 minutes (illustrative)
- Partner incentive: none in base case
- Support handoff: tested before launch

## Success metrics

| Metric | Target (illustrative or team baseline) | Review date |
|---|---|---|
| Enrolment rate | 15% | Day 90 pilot |
| Activation rate | 40% or more | Day 90 pilot |
| Month 12 retention | Above 30% | Month 12 |
| Payback | Under 12 months | Month 12 |
| Concentration | 30% or less | Quarterly |
| Cost per paying user (partner spend / partner paying users) | Below 25 direct | Quarterly |

## Concentration and portfolio

- Largest partner's share of new paying users: 64% against the 30% cap (illustrative)
- Decision on concentration, and owner: keep the benefits platform, add two more benefits platforms and grow direct. Owner: the PM. The PM may accept Year 1 concentration.

## Stop and scale rules

- Scale enrolment test when: enrolment 15% or more and activation 40% or more in the 10,000-employee pilot (illustrative). Passing this is not the full Scale decision; month 12 retention and cost per paying user come later.
- Hold when: activation between 25% and 40% (illustrative)
- Reduce and move to a performance-based model when: activation below 25% for two quarters. Stop if there is no improvement six months after the change (illustrative)

## Numbers used
| Number | Value | Source |
|---|---|---|
| Partner scoring | every score 3 or more and total 14 of 20 | Placeholder ⚠ |
| Payback gate | under 12 months | Placeholder ⚠ |
| Revenue share | your share 70%, partner 30% | Placeholder ⚠ |
| Sign-up time | under 2 minutes | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- Enrolment, paid conversion and price are illustrative. Replace them with pilot figures.
- The 70% share is an assumed default. No term sheet has been agreed.
- The marketplace's 40% offer share is assumed. Its share and deal terms are not agreed.
- The benefits platform's service levels have no numbers yet.
- The accounting software vendor was dropped on willingness. Re-score if the partner asks for a proposal.
- Direct paid conversion of 4% is illustrative. Replace it with the team's figure.
- No partner incentive was modelled. Test one before deciding on it.
- The 20% who would have subscribed direct anyway is a default. The pilot holdout will measure it.
- Question 3 was not asked at this depth, so the default (a retention or engagement benefit, and a revenue share) was used.
- Ongoing support cost is not estimated and is set to 0 in payback. Add it when the support owner has a figure.
- The marketplace's 1% enrolment is a placeholder until a pilot runs. Its one-off cost (25,000) is an estimate, not a quote.
- The marketplace's partner cost per paying user (27.78) is above direct (25). Hold its scale-up until the journey is fixed.
- No regulation check was needed, because the offer is a subscription with no money movement. If the offer adds credit, payments or account data, run the financial services module.
- Reach and eligible users use each partner's full base, not target users in the segment. Re-score both partners once target-user counts arrive: a lower count could fail the reach rule or the 12 month payback rule.
```

## 7. Try it yourself

1. "We make a receipt-scanning app. Two accounting software vendors have asked to bundle us. Which partner type is the better bet, and what do we ask for in the first meeting?"
2. "Our online course platform has 80,000 learners. A professional association wants to offer us as a member benefit. Score it and tell me go or stop."
3. "We are a project tracking tool, and a large HR platform wants a white label deal. Run a Quick check and list the deal terms we must settle first."
