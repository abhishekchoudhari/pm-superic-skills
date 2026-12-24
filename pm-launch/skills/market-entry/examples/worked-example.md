# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The weights, thresholds, prices and gates are illustrative. Replace them with your own figures.

Archetype: a business software company that sells shift scheduling to restaurants in its home country, and is weighing an entry into a neighbouring country, Country Y.

## 1. The prompt

> We run shift scheduling for restaurants at home: 4,000 paying sites. Should we enter Country Y? If yes, which segment and what do we ship first?

## 2. Depth offered and chosen

The agent offers the depth menu, with Quick as the default:

- Quick call, about 5 minutes: attractiveness and ease scores, the call and one gate.
- Entry plan, about 15 to 20 minutes: beachhead, mode hand-off, wedge, sequence with gates, localisation, risks and the recommendation.
- Entry pack, 30 minutes or more: Entry plan plus a side-by-side comparison of up to three candidate markets or segments, and a gate table with baselines.

The agent recommends the Entry plan, because the entry needs a new team, a new budget line and a local partner. The PM chooses **Entry plan**.

## 3. The five questions

| # | Question | PM's answer |
|---|---|---|
| 1 | Which market or segment, and what does entering mean? | Country Y, independent restaurants and small groups. Same product, new country. |
| 2 | What does the home business look like today? (answered from context) | 4,000 paying sites at an average of 60 per month (illustrative). Win rate not yet measured. |
| 3 | How much budget and team time can the first year use? | Default accepted: five people for six months. |
| 4 | How will you reach the segment? | Trade association newsletter, search ads, and referrals. No local partner yet. |
| 5 | What result at six months would make you stop? (not asked at this depth; default used) | Default accepted: the phase 1 gate. |

Gaps raised from the answers: no win-rate baseline, no local partner, no local reference customer.

## 4. Attractiveness

| Criterion | Weight | Score | Evidence or source |
|---|---|---|---|
| Size of the segment | 25% | 4 | Team estimate of about 18,000 independent restaurant sites in the target cities (to be confirmed) |
| Growth | 15% | 4 | Team view that new openings are rising. No figure yet. |
| Profit pool | 20% | 3 | Local price points are lower than at home, so the profit pool is smaller per site |
| Competitive intensity | 20% | 2 | Two local tools already serve most sites well (5 means low competition, so this is a 2) |
| Reachability | 20% | 3 | Trade association reaches a good share of sites. Search is costly for this segment. |

Weighted score: (4 x 0.25) + (4 x 0.15) + (3 x 0.20) + (2 x 0.20) + (3 x 0.20) = 1.00 + 0.60 + 0.60 + 0.40 + 0.60 = **3.20**. Reads as attractive (threshold 3.0, illustrative).

## 5. Ease of entry

| Criterion | Score | Evidence or source |
|---|---|---|
| Localisation effort | 2 | Language, payroll export format and local date and time rules all need work |
| Legal and compliance | 3 | Rules on shift records may apply. Compliance owner has not yet confirmed. |
| Partner availability | 4 | Two local point-of-sale vendors have said they are open to an integration |
| Capital to enter | 3 | The entry fits the proposed budget, but payback is long (see section 8) |
| Team access | 2 | No staff in Country Y today |

Average: (2 + 3 + 4 + 3 + 2) / 5 = 14 / 5 = **2.8**. Reads as hard to enter (threshold 3.0, illustrative).

## 6. Placement and call

| | Ease at 3.0 or above | Ease below 3.0 |
|---|---|---|
| **Attractiveness at 3.0 or above** | Go | **Conditional go** (3.20 and 2.8) |
| **Attractiveness below 3.0** | Wait, or run a capped test | No-go |

Call: **conditional go**. Enter with a wedge and a partner, and gate before scaling. The named fix is the local point-of-sale partner for the integration and a compliance answer on shift records, both due before phase 1.

## 7. Beachhead

| Candidate | Underserved | Concentrated | Cohesive | Profitable | Reachable | Total |
|---|---|---|---|---|---|---|
| A. Independent restaurants with 1 to 3 sites in the largest city | 4 | 5 | 4 | 3 | 4 | **20** |
| B. Restaurant groups with 20 or more sites | 3 | 4 | 3 | 5 | 2 | 17 |
| C. Cafes in rural towns | 4 | 1 | 2 | 2 | 2 | 11 |

Check: A = 4 + 5 + 4 + 3 + 4 = 20. B = 3 + 4 + 3 + 5 + 2 = 17. C = 4 + 1 + 2 + 2 + 2 = 11.

Chosen: **candidate A**. It is the only one above the threshold of 18 of 25 (illustrative). Own 20 percent of the beachhead before any adjacent segment (illustrative default). Candidate B is the adjacent segment to revisit in phase 2.

## 8. Entry mode hand-off

Not scored here. Partner availability scores 4, so the starting point (illustrative) is to test a partner first. The hand-off to the `build-buy-partner` skill (Planning plugin) carries three inputs:

- Beachhead: candidate A, independent restaurants with 1 to 3 sites in the largest city.
- Wedge: the free weekly rota sheet (section 9).
- Gate date: month 6, when the phase 1 gate is read.

The build-buy-partner skill decides the route for the payroll export and the point-of-sale link.

## 9. Wedge product

**Free weekly rota sheet for one site.** A single-site rota that staff view on their phones. The manager edits it once a week. No contract, no card and no payroll data.

| Test | Result | Evidence |
|---|---|---|
| Frequency | Pass | The manager updates the rota every week |
| Low trust | Pass | No card, no contract, no payroll data at first |
| Clear gain | Pass, untested | Estimated two hours a week saved on rota changes (illustrative, to confirm in the phase 0 interviews) |
| Upgrade path | Pass | Multi-site view and payroll export are the paid product |

Four of four pass. Track weekly active use, conversion from the wedge to the paid product, and time to first value (illustrative target: under one day).

## 10. Sequence and gates

| Phase | Scope | Exit gate (illustrative) | Date |
|---|---|---|---|
| 0. Validate | 20 interviews in candidate A, wedge prototype | 10 of 20 interviewees say they would use it weekly (50 percent) | Month 2 |
| 1. Beachhead | Wedge live in the largest city. Partner integration in test. | 200 active accounts, and 10 percent convert to paid (20 paid accounts) | Month 6 |
| 2. Widen | Candidate B and a second city, same playbook | 100 paid accounts by month 12 | Month 12 |
| 3. Scale or stop | Full product and more channels | Contribution positive by month 24 | Month 24 |

Check the phase 1 gate: 200 active accounts at a 12 percent conversion (the planning assumption) gives 24 paid accounts. That clears the 10 percent gate, which needs 20. At 60 per account per month, 24 paid accounts give 24 x 60 = 1,440 per month in recurring revenue.

Check the phase 2 gate: 100 paid accounts at 60 gives 100 x 60 = 6,000 per month.

Payback check (Step 8b): the spend before the scale gate is the phase 0 and phase 1 spend, 5 people x 6 months x 4,000 = 120,000 (illustrative cost per person-month). The month 12 run rate, at the phase 2 gate, is 100 paid accounts x 60 = 6,000 per month. At an 80 percent gross margin (illustrative), monthly gross margin is 4,800. The payback clock starts at first spend. Months to pay back: 120,000 / 4,800 = 25 months. Margin before month 12 is lower than the month 12 run rate, so 25 months is optimistic. It is still above the 24-month window (illustrative). The recommendation is to cap phase 0 and phase 1 spend at 120,000 and to test whether the partner shares the cost of the point-of-sale link before phase 2. The PM decides.

## 11. Localisation

| Area | Status | Items |
|---|---|---|
| Language and content | In progress | Core rota screens, onboarding and support macros in the local language |
| Payments and pricing | Gap | Local currency display and local payment methods not yet confirmed |
| Product and data fields | In progress | Local date and time formats, local time zone handling |
| Support | Gap | Support hours should cover the evening peak in local time. Not yet staffed. |
| Integrations | In progress | Point-of-sale link (partner) and payroll export format (not yet supported) |
| Legal and compliance | Gap | Rules on shift records to check, see call-out below |

> Regulation check: ask your compliance owner whether this entry needs approval, notification or a change to terms in each market where it will be live. This skill does not state the rule.

> Privacy check: ask your privacy owner whether the entry collects, shares or uses personal data in a new way, or moves data across borders.

## 12. Risks

| Risk | Likelihood | Impact | Early signal | Owner |
|---|---|---|---|---|
| Local tools cut price to hold the segment | Medium | High | Win rate down 5 points from its baseline (illustrative; the baseline is not yet measured) | GM, Country Y (to be named) |
| Small sites will not pay for the paid product | High | High | Conversion under 10 percent at month 6 | PM |
| Payroll export format is not supported | Medium | Medium | Integration test fails before phase 1 | Engineering lead |
| Rules on shift records need a change | Medium | High | Compliance answer not received by month 2 | Compliance owner |
| Support cost in a new language | Medium | Medium | Tickets per site above 1.5 times the home average (illustrative) | Support lead |

## 13. The call

**Conditional go.** Gate 1 at month 2: 10 of 20 interviewees would use the wedge weekly. Gate 2 at month 6: 200 active accounts and 10 percent conversion. Spend cap of 120,000 for phases 0 and 1 (illustrative). Decision owner: the PM. Deputy: the engineering lead. The payback gap in section 10 needs the PM's decision before phase 2.

## 14. Filled output template

```markdown
# Market entry: Country Y, independent restaurants

**Entry type:** New country, with the same product for candidate A.
**Call:** Conditional go. **Trigger or gate:** 10 of 20 interviews at month 2; 200 active accounts and 10 percent paid at month 6.

**Decision owner:** PM. **Deputy:** engineering lead.

## Attractiveness
Weighted score 3.20 of 5. Reads as attractive (threshold 3.0, illustrative). Scores: size 4, growth 4, profit pool 3, competition 2, reachability 3.

## Ease of entry
Average 2.8 of 5. Reads as hard (threshold 3.0, illustrative). Scores: localisation 2, legal 3, partner 4, capital 3, team 2.

## Beachhead
Candidate A scores 20 of 25; B scores 17; C scores 11. Chosen: A. Threshold 18 (illustrative).

## Entry mode
Handed to `build-buy-partner` (Planning plugin) with: beachhead A, wedge rota sheet, gate date month 6.

## Wedge product
Free weekly rota sheet for one site. Frequency pass, low trust pass, clear gain pass, upgrade path pass.

## Sequence and gates
Month 2: 10 of 20 interviewees would use weekly.
Month 6: 200 active accounts, 10 percent paid (20 accounts).
Month 12: 100 paid accounts.
Month 24: contribution positive.

## Localisation
Language in progress. Payments gap. Fields in progress. Support gap. Integrations in progress. Legal gap.

> Regulation check: ask your compliance owner whether this entry needs approval, notification or a change to terms in each market where it will be live. This skill does not state the rule.

> Privacy check: ask your privacy owner whether the entry collects, shares or uses personal data in a new way, or moves data across borders.

## Risks
Local tools cut price (signal: win rate down 5 points). Small sites will not pay (conversion under 10 percent at month 6). Payroll export not supported (integration test fails before phase 1). Rules on shift records (no compliance answer by month 2). Support cost in a new language (tickets per site above 1.5 times home).

## Decisions recorded
- Entry plan depth chosen, one level above the Quick default. Owner: PM.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Attractive cut-off | 3.0 | Placeholder ⚠ |
| Beachhead test pass mark | 18 of 25 | Placeholder ⚠ |
| Beachhead phase target | 200 active accounts; 10 percent convert | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns
- Site count of about 18,000 is a team estimate, not confirmed.
- Growth score has no figure behind it.
- All weights and thresholds are illustrative.
- Price of 60 per account per month and 80 percent gross margin are assumptions.
- Win-rate baseline not measured.
- Local partner terms not agreed.
- Compliance answer on shift records not received.
- Payback is 25 months at the month 12 run rate, counted from first spend. Margin before month 12 is lower, so this is optimistic. It is above the 24-month window (illustrative).
- Two candidate point-of-sale partners have not confirmed terms.
```

## Try it yourself

Paste any of these prompts to run the skill.

1. **Subscription app, new segment:** "Our fitness subscription app has 300,000 active users in one country. Should we open a senior fitness segment there? Score it and suggest a wedge."
2. **Marketplace, new city:** "Our freelance design marketplace has strong supply in one city. Should we open a second city where we have about 40 percent of the first city's supply? Give me the call and the gate."
3. **Business software, new country with a partner option:** "We sell invoicing software to accountants in one country. A local accounting platform has offered to distribute us in a neighbouring country. Should we enter, and should we partner first?"
