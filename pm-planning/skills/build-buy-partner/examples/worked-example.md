# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. Every cost, volume and weight is illustrative. Replace each with the team's own figure.

Archetype: a business software company with 4,000 business customers. It sells an invoicing product and is deciding whether to build, buy or partner so that customers can pay invoices by card and bank transfer inside the product.

## 1. The prompt

> We want customers to pay their invoices inside our invoicing product. Should we build it, buy it, or partner? Give me the full comparison.

## 2. Depth offered and chosen

The agent offers the depth menu, with Quick call as the default:

- Quick call, about 5 minutes: differentiation test and a recommended route with the top two risks.
- Full comparison, about 20 to 30 minutes: scored comparison, three-year cost, time to value, exit cost, decision and review triggers.
- Vendor or partner shortlist, about 20 minutes: selection criteria and scoring of named options.

The agent recommends Full comparison, because the choice commits multi-year spend and is hard to reverse. The PM chooses **Full comparison**.

## 3. The five questions

| # | Question | PM's answer |
|---|---|---|
| 1 | What capability, and what job must it do? | Accept invoice payments by card and bank transfer, then pay the money out to the business customer's bank account. |
| 2 | Does it make customers choose us over alternatives? | No. Customers choose us for the invoicing workflow. Paying is expected, not a reason to switch. |
| 3 | How soon is it needed? | Within two quarters. |
| 4 | Does the team have the skills today? | Partly. The team runs integrations well but has never run money movement. |
| 5 | Any options already in view? | Two. A card payment processor (buy), and a bank-backed embedded payments partner that takes a revenue share (partner). |

## 4. Differentiation test

| Question | Answer | Points to |
|---|---|---|
| Would customers notice and care if it were better than competitors'? | Not much. Invoice payment is expected. | Leans buy |
| Is it a source of data or learning that compounds? | Partly. Payment outcomes help predict late payment, but the partner keeps settlement data. | Mixed |
| Is it the same for every company (a commodity)? | Largely yes for card acceptance. | Leans buy |
| Is speed or access to customers, supply or permissions the main constraint? | Yes. Whether paying out to customers' bank accounts needs a permission we do not hold is a question for the compliance owner. | Leans partner |
| Is the need uncertain or likely to change soon? | Somewhat. Volume and fee levels are not yet known. | Leans buy or partner, revisit later |

Result: mixed, with the permission constraint the strongest signal. The route question turns on access, so partner has the stronger case.

> Regulation check: ask your compliance owner whether paying out to customers' bank accounts needs a permission the company does not hold. This skill does not state the rule.

## 5. Score the routes

Must-have screen (before weighting): the required job is paying out to customers' bank accounts. The buy route as scoped pays into our own account and does not pay out, so buy **does not meet the job** and is not scored. Build, partner and do nothing are scored.

Scores are 1 to 5, with 5 best. Weights are illustrative.

| Criterion (weight) | Build | Buy | Partner | Do nothing |
|---|---|---|---|---|
| Strategic fit (25%) | 2 | Not scored | 4 | 1 |
| Time to value (20%) | 1 | Not scored | 3 | 1 |
| Three-year cost (20%) | 1 | Not scored | 4 | 5 |
| Capability and risk (15%) | 1 | Not scored | 3 | 5 |
| Dependency and exit (10%) | 5 | Not scored | 2 | 5 |
| Quality and fit to need (10%) | 3 | Not scored | 4 | 1 |

Weighted scores:

- Build: (2 x 0.25) + (1 x 0.20) + (1 x 0.20) + (1 x 0.15) + (5 x 0.10) + (3 x 0.10) = 0.50 + 0.20 + 0.20 + 0.15 + 0.50 + 0.30 = **1.85**
- Buy: screened out, does not meet the job. No score.
- Partner: (4 x 0.25) + (3 x 0.20) + (4 x 0.20) + (3 x 0.15) + (2 x 0.10) + (4 x 0.10) = 1.00 + 0.60 + 0.80 + 0.45 + 0.20 + 0.40 = **3.45**
- Do nothing: (1 x 0.25) + (1 x 0.20) + (5 x 0.20) + (5 x 0.15) + (5 x 0.10) + (1 x 0.10) = 0.25 + 0.20 + 1.00 + 0.75 + 0.50 + 0.10 = **2.80**

Scoring notes:

- Three-year cost scores use the bands in SKILL.md Step 2, relative to the lowest paid route (partner, 1,388 in section 6). Partner is the lowest, so it scores 4. Build (2,736) is 1.97 times the lowest, so it scores 1. Do nothing has no spend and scores 5. Buy is screened out, so it has no cost score and does not set the cost baseline. Its ratio of 1.27 is shown in section 6 for reference only.
- Do nothing scores 1 on time to value, because it never goes live.

**Judgement call:** no. Partner (3.45) leads do nothing (2.80) by 0.65, which is over the 0.3 gap (illustrative). Buy is screened out, so it does not narrow the gap.

## 6. Three-year cost (thousands, illustrative)

Assumptions (illustrative): volume through the feature is 40M in year 1, 60M in year 2 and 80M in year 3. A person-year costs 180k. Fees we charge customers for payments are the same on every route, so they are left out and only cost is compared.

**Build**

| Line | Year 1 | Year 2 | Year 3 |
|---|---|---|---|
| Build effort, 3.0 person-years | 540 | | |
| Infrastructure | 60 | 60 | 60 |
| Card and bank fees we still pay per payment, 0.3% of volume | 120 | 180 | 240 |
| Run and maintain, 20% of build effort (0.6 person-years) | | 108 | 108 |
| Licence, compliance and capital (placeholder, see gaps) | 600 | 150 | 150 |
| Opportunity cost, roadmap not built (1.0 then 0.5 person-years) | 180 | 90 | 90 |
| **Total** | **1,500** | **588** | **648** |

Three-year total: 1,500 + 588 + 648 = **2,736**

**Buy**

| Line | Year 1 | Year 2 | Year 3 |
|---|---|---|---|
| Processing fees we absorb, 0.8% of volume | 320 | 480 | 640 |
| Processor price rise, 10% from year 3 (illustrative) | | | 64 |
| Integration, one-off | 150 | | |
| Internal owner time, 0.2 person-years | 36 | 36 | 36 |
| **Total** | **506** | **516** | **740** |

Three-year total: 506 + 516 + 740 = **1,762**

**Partner**

| Line | Year 1 | Year 2 | Year 3 |
|---|---|---|---|
| Revenue share, 0.6% of volume | 240 | 360 | 480 |
| Integration, one-off | 200 | | |
| Partner management, 0.2 person-years | 36 | 36 | 36 |
| **Total** | **476** | **396** | **516** |

Three-year total: 476 + 396 + 516 = **1,388**

Partner costs 374k less than buy and 1,348k less than build over three years (1,762 minus 1,388, and 2,736 minus 1,388).

Running-cost check: the own route's yearly running cost is 408 plus 0.3% of volume. Partner's running cost is 36 plus 0.6% of volume. They are equal at (408 minus 36) divided by (0.006 minus 0.003) = 372 / 0.003 = 124M of annual volume. At 124M, own is 408 + 372 = 780 and partner is 36 + 744 = 780. Above that, the own route is cheaper to run, but its year 1 outlay still has to pay back.

Year 3 volume of 80M is below that 124M crossover, so on forecast volume the partner route is cheaper to run in every year (year 3: partner 516 against 648 for build). Leaving out the per-payment fees would have put the crossover at 62M and wrongly suggested that build is cheaper to run by year 3.

## 7. Exit and dependency

| Route | Cost and time to switch | If the vendor or partner raises prices, fails or is bought | Data we keep |
|---|---|---|---|
| Build | No vendor to leave. Moving to a vendor later costs that vendor's integration, about 150 (illustrative) | Not applicable | All of it |
| Buy | About 120 and 4 months to move to another processor (illustrative) | The fee rise hits our margin directly. Switch within 4 months | Customer and payment records, if exported |
| Partner | About 250 and 9 months to move (illustrative) | Revenue share can rise at renewal. A competitor buying the partner could change its terms | Payout history stays with the partner unless the contract requires an export |
| Do nothing | Nothing to switch. The cost is the invoice payment gap customers keep raising | Not applicable | Not applicable |

## 8. Recommendation and reasons

**Partner now.** It has the highest weighted score (3.45), the lowest three-year cost of the paid routes (1,388), and it is the only route that meets the payout job at a fit score of 4 without us holding customer funds. Buy is screened out because it does not meet the payout job, so no close score decides it. **Decision owner:** the PM. The PM accepts partner.

Pattern: partner now, and re-test build at the review triggers below. The own route only wins on running cost above 124M a year, and its up-front outlay has to pay back as well.

## 9. Review triggers

1. Annual volume run rate above 124M (illustrative running-cost crossover, section 6) for two consecutive quarters. The year 3 forecast is 80M, so the trigger is not expected inside three years. If it fires, re-run the three-year table with actual volume, including build's up-front outlay.
2. Partner revenue share above 0.9% (illustrative), or two months of missed service levels (illustrative). Start the switch plan, which takes about 9 months.
3. Payments named as a reason customers choose us in at least 20% of won deals (illustrative) for two quarters. Treat payments as differentiating and re-score build.

## 10. Risks

- The partner raises its revenue share at renewal. Reduce with trigger 2 and a switch plan kept current.
- Our invoices and the partner's payouts drift apart. Reduce with a daily reconciliation and a named owner.
- Failed customer payments reflect on our product. Reduce by tracking the failure rate, with a pause threshold (illustrative).
- The partner tightens its limits. See the domain module for backup partner options.

> Regulation check: ask your compliance owner which permissions the partner arrangement relies on, and what we must tell customers. This skill does not state the rule.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Criteria weights | Strategic fit 25%; time to value 20%; three-year cost 20%; capability and risk 15%; dependency and exit 10%; quality and fit 10% | Placeholder ⚠ |
| Close call gap | Under 0.3 between the top two routes | Placeholder ⚠ |
| Maintenance cost | 20% of build effort a year | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## 11. Gaps

- The volumes of 40M, 60M and 80M are assumptions, not a sizing forecast. Replace them with the sizing forecast.
- The licence, compliance and capital placeholder (600 then 150 a year) is not an estimate. The compliance owner can size it. Until then, the build total is a floor.
- The person-year cost of 180k, the 0.8% fee, the 0.6% revenue share, the 10% price rise and the switch costs are illustrative. Replace them with finance figures and contract terms.
- The scores and weights are the agent's proposal. The PM and the engineering lead should confirm them.
- Partner contract terms (share basis, data export, price change notice) have not been seen. Check them before signing.
- The buy route's payout gap has not been costed. Buy is screened out, so this changes no score. Re-screen buy if the processor can add payouts.
- The 124M crossover covers running costs only (build: 408 plus 0.3% of volume; partner: 36 plus 0.6%). Build's year 1 outlay before fees is 1,380.
- The 0.3% card and bank fees on the build route are illustrative. Confirm them against the provider's terms. Fees charged to customers are left out because they are the same on every route.
- The regulation check on the payout permission has not been done.

## Try it yourself

1. **AI support assistant:** "We want an AI assistant that answers customers' questions about their invoices, so support handles fewer tickets. Should we build it, buy it, or partner? Quick call, please."
2. **Identity verification step:** "New business customers must be checked before they can take payments. Should we build, buy or partner for that check? Full comparison, please."
3. **Recommendation engine:** "We want to suggest the next invoice template to each customer based on their history. Build, buy or partner? Quick call."
