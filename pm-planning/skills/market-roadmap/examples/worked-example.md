# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. Targets and baselines marked as illustrative must be replaced with the team's own figures.

Archetype: an invented business banking app that is entering a second market for small online sellers.

## 1. The prompt

> Build our roadmap for small online sellers in the new market for next year.

## 2. Depth offered and chosen

The agent offers the depth menu, with One-page roadmap as the lightest option:

- One-page roadmap, about 15 minutes: the seven parts, filled from what the PM knows, gaps flagged.
- Full roadmap, about 45 minutes: seven parts with evidence, measurable targets, top-five cut, horizon view.
- Portfolio view, about 30 minutes: several markets side by side. Not needed here, because only one market is named.

The agent recommends Full roadmap, because the market is new and the PM needs a cut. The PM chooses **Full roadmap**.

## 3. The five questions

| # | Question | PM's answer |
|---|---|---|
| 1 | Which market, segment or unit? | Small online sellers in the new market (one market). |
| 2 | Stage: entering, growing, or established? | Entering. |
| 3 | What evidence exists? | A pilot waitlist of 120 sign-ups, 1,300 support contacts in 90 days, and 14 seller interviews. No sizing run yet. |
| 4 | Horizon: year, quarter, or month? | Year, with the first quarter in detail. (not asked at this depth; default used) |
| 5 | Who are the main alternatives customers use today? | Incumbent banks, local payment specialists, and spreadsheets with doing nothing. (not asked at this depth; default used) |

## 4. The seven parts

Stage is entering, so the agent gives the most detail to parts 1, 3, 4 and 7. All seven parts are still filled.

**Part 1. Who we build for.** Small sellers with one to ten staff who sell on two or more online marketplaces. The addressable market is 120,000 sellers (illustrative, taken from the PM's estimate, not from a sizing run). A year one goal of 3% (illustrative) gives 120,000 times 3% = **3,600 active sellers**.

**Part 2. Research and feedback.** In the pilot, 1,300 support contacts came in over 90 days. Of these, 412 were about payout timing. That is 412 divided by 1,300 = **31.7%, about one in three**. Of the 120 sellers who started sign-up, 46 stopped at account details. That is 46 divided by 120 = 38.3%.

**Part 3. Desired experience.** A seller gets paid into a local account the same day, sees every fee before paying, and knows where each payout is.

**Part 4. Must-have capabilities.** Local account details, same-day payout, fee preview before payment, a fast onboarding flow, and a payout status view.

**Part 5. Experience improvements.**
- Account setup completed first time: baseline 74 of 120 starts, which is 74 divided by 120 = **61.7%**. Goal: above 90% (illustrative).
- Sign-up median time: not measured. Goal: under 10 minutes (illustrative).
- Payout-timing contacts: 412 in 90 days. Goal: under 200 in 90 days (illustrative).

**Part 6. Performance improvements.**
- Payouts reaching the seller within one hour: 95% of payouts (illustrative). Baseline not measured in this market.
- Uptime of the payout service: 99.9% (illustrative).
- Release cycle: every two weeks (illustrative).

**Part 7. Right to win.** Against incumbent banks, account opening is slow and payouts are not same day. Against local payment specialists, the specialist product covers one channel. Against spreadsheets, sellers do nothing and reconcile by hand. We win by offering a local account, same-day payout and a visible fee in one app. This claim rests on 14 interviews and is not yet tested with a live product.

> Regulation check: ask your compliance owner what is needed before launch in this market. This skill does not state the rule.

## 5. Cut to five

Each initiative is scored. Total = impact + evidence + (6 minus effort). Maximum 15.

| Initiative | Impact | Evidence | Effort | 6 minus effort | Total | Central team needed |
|---|---|---|---|---|---|---|
| A. Local account details | 5 | 5 | 3 | 3 | **13** | Yes, payments platform |
| B. Same-day payout | 5 | 5 | 4 | 2 | **12** | Yes, payments platform |
| C. Fee preview before payment | 4 | 4 | 2 | 4 | **12** | No |
| E. Fast onboarding flow | 4 | 3 | 2 | 4 | **11** | Yes, identity check service |
| F. Payout status view | 3 | 4 | 2 | 4 | **11** | No |
| D. Invoicing lite | 3 | 3 | 4 | 2 | 8 | No |
| H. Sales data sync | 4 | 2 | 5 | 1 | 7 | No |
| G. Multi-currency wallet | 2 | 2 | 5 | 1 | 5 | Yes, payments platform |

Check: the five highest totals are 13, 12, 12, 11 and 11. The sixth is 8, so the cut is clean and no tie sits on the line.

Launch set: the five must-haves in part 4 are A, B, C, E and F. They are also the five highest totals, so the launch set fills the top five and no tie-break is needed.

Capacity check (illustrative, team of 9 product and design staff): people needed in the quarter are A 2, B 2, C 1, E 1 and F 2. Total 8, which fits the team of 9 with one spare. The spare is not assigned. The central work for A, B and E is not counted in this team.

**Top five this quarter:** A, B, C, E and F.
**Next:** D (total 8), then H (total 7).
**Later:** G (total 5).

## 6. Horizon view and month one plan

**Year themes:** launch local accounts and same-day payout; make onboarding fast; build trust with visible fees and payout status.

**Month one plan:**

| Initiative | Discovery | Test | Build | Release |
|---|---|---|---|---|
| A. Local account details | Week 1: review the 46 sign-ups that stopped at account details | Week 2: walk 12 sellers through a prototype | Weeks 3 and 4: start with the payments platform team | None in month one |
| B. Same-day payout | Week 1: confirm payout timing and cut-off times with the payments platform team | None until the rails are confirmed | Weeks 2 to 4: agree central capacity | None in month one |
| C. Fee preview | Week 1: list the five screens where fees appear | Week 2: two-minute test with 8 sellers | Weeks 3 and 4: design and build the preview | None in month one |
| E. Fast onboarding | Week 1: time 15 sign-ups from start to finish | Week 2: prototype with two steps removed, 10 sellers | Week 2: raise the request with the identity lead | None in month one |
| F. Payout status view | Week 1: read 50 payout-timing contacts | Week 2: mock the status screen with 10 sellers | Weeks 3 and 4: build the status screen | Month two |

## 7. Shared dependencies

Two initiatives need a central team, and both compete across markets:

1. **Payments platform:** serves A and B, and G later. Capacity is not yet confirmed. Owner: the payments platform lead (central).
2. **Identity check service:** serves E. Owner: the identity lead (central).

Build these centrally first, so the other markets that also need them do not wait.

## 8. The filled roadmap

```markdown
# Market roadmap: small online sellers, new market

**Stage:** entering. **Owner:** market product lead. **Date:** this quarter. **Horizon:** next year, with the first quarter in detail.

## 1. Who we build for
Small sellers, one to ten staff, selling on two or more online marketplaces. Addressable market: 120,000 sellers (illustrative, PM estimate, sizing not yet run). Year one goal of 3% (illustrative): 3,600 active sellers. The pilot waitlist is 120, so the goal needs a sizing check.

## 2. Research and feedback
- Pilot: 120 sign-ups, 1,300 support contacts in 90 days.
- Payout timing: 412 of 1,300 contacts, 31.7%.
- Sign-up stopped at account details: 46 of 120, 38.3%.
- Interviews: 14 sellers.

## 3. Desired experience
Get paid into a local account the same day. See every fee before paying. Know where each payout is.

## 4. Must-have capabilities
Local account details, same-day payout, fee preview, fast onboarding, payout status view.

> Regulation check: ask your compliance owner what is needed before launch in this market. This skill does not state the rule.

## 5. Experience improvements
| Target | Baseline | Goal | Data lag |
|---|---|---|---|
| Account setup completed first time | 61.7% (74 of 120) | Above 90% (illustrative) | 1 week |
| Sign-up median time | Not measured | Under 10 minutes (illustrative) | 1 week |
| Payout-timing contacts | 412 in 90 days | Under 200 in 90 days (illustrative) | 1 month |

## 6. Performance improvements
| Target | Baseline | Goal | Data lag |
|---|---|---|---|
| Payouts reaching seller within one hour | Not measured | 95% of payouts (illustrative) | 1 day |
| Payout service uptime | Not measured | 99.9% (illustrative) | 1 day |
| Release cycle | Not measured | Every two weeks (illustrative) | 1 month |

## 7. Right to win
Against incumbent banks: faster account opening and same-day payout. Against local payment specialists: local account, same-day payout and fee view in one app. Against spreadsheets: payout status and fee preview remove the manual checks. Claim is based on 14 interviews, not yet tested with a live product.

## Top five (this quarter)
| Initiative | Experience it serves | Target | Owner | Effort | Central dependency | Score |
|---|---|---|---|---|---|---|
| A. Local account details | Get paid in a local account | Setup first time above 90% (illustrative) | Market product lead | 3 | Payments platform | 13 |
| B. Same-day payout | Get paid the same day | 95% of payouts reach the seller within one hour, as in Part 6 (illustrative) | Market product lead | 4 | Payments platform | 12 |
| C. Fee preview | See every fee before paying | Fee-related contacts down 30% (illustrative) | Market product lead | 2 | None | 12 |
| E. Fast onboarding | Start selling quickly | Median under 10 minutes (illustrative) | Market product lead | 2 | Identity check service | 11 |
| F. Payout status view | Know where each payout is | Payout-timing contacts under 200 in 90 days (illustrative) | Support lead with market product lead | 2 | None | 11 |

## Next
- D. Invoicing lite (score 8)
- H. Sales data sync (score 7)

## Later
- G. Multi-currency wallet (score 5)

## Month one plan
| Initiative | Discovery | Test | Build | Release |
|---|---|---|---|---|
| A | Review 46 stalled sign-ups | Prototype with 12 sellers | Start with payments platform team | None |
| B | Confirm rails and cut-off times | Waits on rails | Agree central capacity | None |
| C | List five fee screens | Two-minute test, 8 sellers | Design and build preview | None |
| E | Time 15 sign-ups | Prototype, 10 sellers | Raise request with identity lead | None |
| F | Read 50 payout contacts | Mock status screen, 10 sellers | Build status screen | Month two |

## Risks
- Payments platform capacity is not confirmed, so B and G may slip. Owner: payments platform lead.
- Identity check service is shared, so E waits on its queue. Owner: identity lead.
- The right to win is untested. Owner: market product lead.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Onboarding target | Under 10 minutes | Placeholder ⚠ |
| Payout target | Under 1 hour | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns
- The 120,000 addressable market is a PM estimate. Run `opportunity-sizing` (Planning plugin) before the quarter.
- No baseline for sign-up time, payout timing, payout service uptime or release cycle. The goals above are illustrative.
- Central capacity for the payments platform and the identity check service is not confirmed.
- Right-to-win claim rests on 14 interviews. No live test yet.
- Fee-related contacts down 30% (illustrative) has no baseline. The 1,300 support contacts are split only for payout timing. Owner: support lead.
- Team of 9 and the people needed per initiative are illustrative. Owner: market product lead.
- Regulation check not done. Ask the compliance owner before launch.
- Team investment not allocated (use `headcount-allocation`, Planning plugin).
- Month one dates are proposals until the team agrees them.
```

## Try it yourself

1. **Segment roadmap:** "Build our roadmap for students in the new market for next year. We have a waitlist of 300 and no interviews yet."
2. **Established market:** "Our home market has run for four years. Build the roadmap for next year, focused on performance and depth for the best customers."
3. **Portfolio question:** "We have three markets: one entering, one growing, one established. Show me where to invest next year, and which shared capabilities to build first."
