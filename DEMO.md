# Demo: one feature from idea to funnel

This demo follows one invented feature, a salary advance for employees of partner employers in a consumer finance app, through five skills in order: `opportunity-sizing`, `assumption-mapping`, `create-prd` at its lowest depth, `pre-mortem` and `funnel-analysis`. Each step shows the exact prompt and the complete output, and each step reads what came before it: the sizing note feeds the assumption map, both feed the PRD, the PRD and the test results feed the pre-mortem, and the PRD's event names feed the funnel. The company, the product and every figure are invented, and each benchmark or assumed figure is labelled illustrative. The data for the last step is included in full. Wording will differ between runs, but the structure and the arithmetic are meant to be reproducible, so check the numbers rather than the phrasing.

## Step 1 of 5: size the opportunity (`opportunity-sizing`, Planning plugin)

### Prompt

```text
We are a consumer finance app. We are thinking about a salary advance for employees of partner employers: an employee draws part of pay they have already earned, for a flat fee of 3.00 per advance, and it is repaid automatically when their salary arrives. It may fund a team of four next year, so I want a proper size. The decision is whether to fund that team at the next planning cycle. If the size is borderline, I would rather run a small pilot than fund four people. We have no finance figure for the team cost yet.

What we have (all figures invented for this demo):
- Our employer pipeline sheet, 2026-11: 400,000 employees across the pipeline employers. In our last employer programme, 6 of 15 pipeline employers signed.
- Our overdraft data, 2026-11: 25% of users drew at least once in the last 12 months. A drawing user draws a median of 10 times a year, and the average draw is 180. Overdraft users earn us 50 net a year each, and we expect 8% of advance users to be overdraft users already.
- Official statistics, 2026 release: 20,000,000 salaried employees in our markets, 40% at employers with 100 or more staff.
- An industry survey that states its method, 2026: 30% of salaried staff run short before payday at least monthly.
- A fee report that states its method, 2026: 3.00 is a typical flat fee per advance.
- Team estimates, 2026-12: 30% of those who run short can pay the fee and be reached by some channel, and we can reach 50% of those through our own channels and markets. Finance's working estimate of expected loss is 0.5% of advance value. We have no analogue for the share of the market we could win.
```

### Output

**Depth.** Deep size. The prompt says the result may fund a team of four, so the skill recommends Deep size (about half a day), and the PM asked for a proper size.

**Questions.** Deep size asks all five. The prompt answered four. One default was used.

| # | Question | Answer |
|---|---|---|
| 1 | What are we sizing? | One opportunity: the salary advance. |
| 2 | Who is the customer and where? | Employees of partner employers, in the markets we serve. |
| 3 | What is the unit of value? | Default used: annual incremental net revenue, after losses, net of revenue we would earn anyway. |
| 4 | What data do we have? | Own pipeline and overdraft data, plus public sources. |
| 5 | What decision, and by when? | Fund a team of four or not, at the next planning cycle. |

**Cost.** No cost estimate was supplied, so Step 6 uses a placeholder labelled illustrative.

````markdown
# Sizing note: salary advance for employees of partner employers

**Decision it feeds:** Fund a team of four or not, at the next planning cycle.

**Depth:** Deep size. The result may fund a team, so two methods are reconciled.

**Answer:** About 0.7M per year by year 3, confidence Low.

## Inputs

| Input | Value | Source rung | Date |
|---|---|---|---|
| Salaried employees in our markets | 20,000,000 | 3: official statistics | 2026 release |
| Share at employers with 100 or more staff | 40% | 3: same release | 2026 release |
| Share who run short before payday at least monthly | 30% | 4: industry survey that states its method | 2026 |
| Share able to pay the fee and reachable by any channel | 30% (illustrative) | 6: team estimate | 2026-12 |
| Share reachable through our own channels and markets | 50% (illustrative) | 6: team estimate | 2026-12 |
| Win share in year 3 | 3% (illustrative) | 6: no analogue, midpoint of the 1% to 5% range | 2026-12 |
| Employees across pipeline employers | 400,000 | 1: own pipeline sheet | 2026-11 |
| Employers that sign within three years | 40% | 1: own last employer programme, 6 of 15 signed | 2026-11 |
| Take-up (share who use at least one advance in a year) | 25% | 5: analogue, share of our users who drew on the overdraft in 12 months | 2026-11 |
| Advances per user per year | 10 | 5: analogue, median overdraft draws per drawing user | 2026-11 |
| Fee per advance | 3.00 | 4: fee report that states its method | 2026 |
| Average advance | 180 | 5: analogue, average overdraft draw | 2026-11 |
| Expected loss | 0.5% of advance value (illustrative) | 6: finance working estimate | 2026-12 |
| Advance users who already use the overdraft | 8% | 1: own data | 2026-11 |
| Net overdraft revenue per overdraft user per year | 50 | 1: own data | 2026-11 |

## Outside-in chain

20,000,000 x 40% x 30% x 30% x 17 = addressable 12,240,000 (12M)
Value per user per year: 10 advances x (3.00 fee less 0.90 expected loss) less 4.00 overdraft revenue given up = 17.00. The 0.90 is 180 x 0.5%. The 4.00 is 8% x 50.
Serviceable: 12,240,000 x 50% = 6,120,000 (6.1M). Obtainable in year 3: 6,120,000 x 3% = 183,600 (0.18M).

## Inside-out chain

400,000 employees x 40% sign = 160,000 employees at signed employers. 160,000 x 25% take-up = 40,000 users. 40,000 x 10 advances = 400,000 advances. 400,000 x 3.00 = 1,200,000 in fees.
Less expected loss 360,000 (400,000 x 180 x 0.5%). Less overdraft revenue given up 160,000 (40,000 x 8% x 50).
Net: 1,200,000 less 360,000 less 160,000 = 680,000 (0.68M).

## Reconciliation

Gap 3.7x (680,000 / 183,600), more than 2x, so it is flagged. Split into parts: reach is 160,000 employees at signed employers inside-out against 360,000 serviceable users outside-in (720,000 x 50%), a ratio of 0.44. Share won is 25% take-up against 3% win share, a ratio of 8.3. Value per user is 17.00 in both chains, a ratio of 1.0. Check: 0.44 x 8.3 x 1.0 = 3.7. The gap is almost all share won.
Stronger source for that driver: the 25% rests on our own overdraft data (rung 5, analogue). The 3% has no analogue (rung 6, a range midpoint). Inside-out is the base. Caution: the analogue counts existing users who already trust us, and the 400,000 include people who are not yet our users, so they may take it up less. Keep the downside beside the base.
Base 0.68M from inside-out. Downside 0.18M from outside-in. Not averaged.

## Sensitivity

| Driver | Base | Flex (by rung) | Down | Up | Result down | Result up |
|---|---|---|---|---|---|---|
| Advances per user per year | 10 | 50% (rung 5) | 5 | 15 | 260,000 (0.26M) | 1,100,000 (1.1M) |
| Take-up | 25% | 50% (rung 5) | 12.5% | 37.5% | 340,000 (0.34M) | 1,020,000 (1.0M) |

Drivers chosen by swing (result high less result low), with widths set by rung (illustrative): advances per user 840,000, take-up 680,000, fee 600,000 (25%, rung 4), employees 136,000 (10%, rung 1), signing share 136,000 (10%, rung 1). The loss rate is held fixed at 0.5%, so loss moves with the number of advances. Advances at 5: 200,000 x 3.00 = 600,000, less 180,000 loss, less 160,000 = 260,000. Take-up at 12.5%: 20,000 users, 200,000 advances, 600,000 less 180,000 less 80,000 = 340,000.

Decision flips inside this range: yes. The placeholder cost for a team of four is 0.6M a year (illustrative; replace it with the finance figure). The base of 0.68M sits only just above it. Either driver at its low end (0.26M or 0.34M) puts the result under it. With both drivers low the result is 0.13M, and with both high it is 1.65M.

## Recommendation and owner's choice

Recommendation: do not fund the team of four on this size alone. Take the base, with the 0.18M downside beside it, to payback. Run a small pilot with two partner employers to replace take-up and advances per user with measured values, then size again. Owner's choice: pilot first, as the PM said in the request. Owner: the PM, with the approver's confirmation pending. Recorded: 2026-12-14.

## Gaps and unknowns

- The cost of a team of four is a placeholder of 0.6M a year (illustrative). Finance supplies the real figure.
- The 30% able to pay, the 50% serviceable share, the 3% win share and the 0.5% loss rate are illustrative. Replace them with the team's own figures.
- The loss rate is held fixed in the sensitivity. At 1.0% the base falls to 320,000 (1,200,000 less 720,000 less 160,000), so test it in the pilot.
- The 25% take-up and the 10 advances per user are analogues from the overdraft, not advance behaviour. Both are drivers, which is why confidence is Low.
- The 40% signing share rests on 6 of 15 employers, a small sample.
- The funding cost of the advanced money is not netted, because the default unit of value stops at losses. Add it before payback.
- The fee is a price we set. The 25% flex shows a market range, not a pricing test.
- The timing assumption is untested.

## Hand-off

Obtainable value 0.68M per year by year 3, downside 0.18M, timing assumption: pilot in year 1, no material value before year 2, full value in year 3 (illustrative), cost estimate: placeholder 0.6M a year, finance figure pending. To `payback-analysis` (Planning plugin).
````

**Offered next.** 1. Run the payback case with the hand-off figures (`payback-analysis`, Planning plugin), or paste them into a payback note. 2. Place the sized items on the roadmap (`market-roadmap`, Planning plugin).

## Step 2 of 5: stress-test the idea (`assumption-mapping`, Discovery plugin)

### Prompt

```text
Stress-test the salary advance before we build it. Use the sizing note above for the objective and the figures.

The feature: employees at partner employers draw part of earned pay early for a flat fee, repaid from their next salary.

What I know: finance has modelled the fee and the 0.5% loss estimate and is comfortable. Sales says two partner employers are asking for it. I have not spoken to legal or marketing yet. Our sign-up identity check passes first time for 78% of people, and for 64% of people on older phones.
```

### Output

**Mode.** existing-product, because the app is live with current users and the feature adds to it.

**Questions.** Existing-product asks Q1 only, and Q3 if needed. The prompt answered Q1. The conversation answered the rest, so they were read, not asked.

| # | Question | Answer |
|---|---|---|
| 1 | What is the feature idea, in one sentence? | Employees at partner employers draw part of earned pay early for a flat fee, repaid from their next salary. |
| 2 | What product, and what market segment? | Default used: the product and segment in the conversation, the consumer finance app and employees of partner employers. |
| 3 | What objective does this serve? | Read from the sizing note: about 0.7M a year by year 3, with a team-or-pilot decision to follow. |
| 4 | Are there files to read? | The sizing note from step 1. No other files. |

````markdown
# Assumptions: salary advance for employees of partner employers

**Mode:** existing-product, because the app is live with current users and the feature adds to it.
**Product and segment:** consumer finance app, employees of partner employers.
**Objective:** about 0.7M a year in incremental net revenue by year 3 (sizing note), with the team-or-pilot decision to follow.
**Files read:** the sizing note from step 1.

## Three perspectives

- Product manager: the case is close to break-even, and the two figures that move it most, take-up and advances per user, rest on overdraft analogues, not on advance behaviour.
- Designer: the repayment date and amount must read at a glance, and identity capture must work on older phones, where the first-time pass rate is lowest.
- Engineer: repayment depends on recognising a salary credit on the day it arrives, and on employer staff lists arriving in formats we have not yet seen.

## Assumptions

| # | Risk area | Assumption | What could go wrong | Confidence and evidence | Critical | Suggested test (time and cost band) |
|---|---|---|---|---|---|---|
| V1 | Value | Employees run short in the days before payday often enough to draw about 10 advances a year | They draw far less often, and fee income falls well short | Low: analogue only. Median 10 overdraft draws per drawing user (own data, 2026-11); no advance behaviour seen | Critical | Count overdraft draws in the 5 days before payday for salaried users over 12 months. If under 40% of draws fall there (illustrative), cut advances per user in the sizing note and size again. Under 1 week, no spend |
| V2 | Value | 25% of employees at signed employers use at least one advance in a year | Take-up is half that or lower, and the case falls under the placeholder cost | Low: analogue only. 25% of our users drew on the overdraft in 12 months (own data); no stated interest from employees yet | Critical | Show a "Get paid early" tile to 2,000 employees at one pilot employer (illustrative) and count waitlist joins over 2 weeks. Joins measure interest, not use, so read them as an upper bound. Under 10% joining (illustrative) is a strong sign the 25% is too high: size again with the measured rate. 1 to 4 weeks, no spend |
| U1 | Usability | Employees can state when and how much they repay after one look at the confirm screen | They misread the date or amount, repay late and complain | Low: no test yet | No | Show the prototype confirm screen to 8 people (illustrative) and ask each for the repayment date and amount. If 2 or more get either wrong (illustrative), rewrite the screen before the pilot. Under 1 week, no spend |
| U2 | Usability | New employees pass the identity check first time on older phones too | Many fail the photo step and drop out | Medium: own sign-up data, 78% first-time pass overall and 64% on older phones; measured on all sign-ups, not on employees | No | Run the identity step with 10 employees on older phones (illustrative). If fewer than 7 pass first time (illustrative), add capture guidance and a retry before the pilot. Under 1 week, no spend |
| Vi1 | Viability | The flat fee of 3.00 covers expected loss and servicing cost | Loss or servicing cost per advance rises above the fee, and each advance loses money | Medium: finance model (expert estimate) with the 0.5% loss; built on overdraft data, not on advances repaid from salary | No | Back-test the fee model on 12 months of overdraft repayments, with repayment moved to the payday date. If expected loss per advance is above 1.50 (illustrative), reset the fee or the cap. 1 to 4 weeks, no spend |
| Vi2 | Viability | 40% of pipeline employers sign within three years | Fewer sign, so reach falls short | Medium: 6 of 15 pipeline employers signed in our last employer programme (own data, small sample); two employers are asking now | No | Ask the next 5 pipeline employers for a written yes or no on the pilot terms. Fewer than 2 yes (illustrative) means the 40% is too high. 1 to 4 weeks, no spend |
| Vi3 | Viability | Compliance can support the fee and automatic repayment as designed | A change is needed, and the pilot date moves | Low: compliance owner not yet consulted | Critical | Send a one-page description of the fee, the repayment and the data shared with employers to the compliance owner and ask for a written answer on approvals and notifications. Under 1 week, no spend |
| F1 | Feasibility | Salary credits are recognised on the day they arrive, so repayment collects on payday | Credits arrive with unclear references, repayment runs late and losses rise | Low: no replay done | Critical | Replay 3 months of salary credits for 2,000 overdraft users (illustrative) and count credits recognised on the day. If under 90% (illustrative), run the loss estimate again and add matching rules. 1 to 4 weeks, no spend |
| F2 | Feasibility | Employer staff lists match our users automatically | Many employees cannot be matched and drop out at the first step | Medium: one employer's HR lead said the list can be exported as a file with an employee number; no file seen | No | Get a sample of 1,000 records from the two pilot employers and count automatic matches. If under 80% (illustrative), plan a fallback match route. 1 to 4 weeks, no spend |

## Viability answer

Finance: has modelled the fee and the loss rate and is comfortable (Vi1, Medium; given by the PM). Sales: two partner employers are asking, and 6 of 15 pipeline employers signed last time (Vi2, Medium; given by the PM). Legal: not yet asked, so not confirmed (Vi3, Low). Marketing: not asked. Open items: Vi3 first, then Vi2.

> Regulation check: ask your compliance owner whether this feature needs approval or notification before it goes live. This skill does not state the rule.

## Coverage

| Risk area | Assumptions | High | Medium | Low |
|---|---|---|---|---|
| Value | 2 | 0 | 0 | 2 |
| Usability | 2 | 0 | 1 | 1 |
| Viability | 3 | 0 | 2 | 1 |
| Feasibility | 2 | 0 | 1 | 1 |
| Total | 9 | 0 | 4 | 5 |

## Gaps and unknowns

- Marketing has not been asked, and legal has not been consulted (Vi3).
- V1, V2, U1, Vi3 and F1 are rated Low: nothing yet shows how employees will behave with an advance. No row is rated High.
- Four rows are Critical: V1, V2, Vi3 and F1. U1 is not Critical under the rule, because the idea does not fail if it is false, but a misread repayment date harms customers, so test it before any pilot.
- Every threshold in the tests (40%, 10%, 8 people, 1.50, 90%, 80% and the others marked illustrative) is a starting figure. Replace it with the team's own.
- The placeholder cost of 0.6M a year from the sizing note is still not a finance figure.
````

**Offered next.** 1. Rank the assumptions (`prioritize-assumptions`, Discovery plugin). Without it, rank the Critical rows first, then the Low rows with the cheapest test: Vi3 and V1 (both under 1 week, no spend), then V2 and F1 (1 to 4 weeks, no spend). 2. Design experiments for the Low and Medium rows (`brainstorm-experiments`, Discovery plugin, existing-product mode), or write each test as a check, a measure and a result that would change the idea. 3. Map the assumptions to the outcome they support (`opportunity-solution-tree`, Discovery plugin).

## Step 3 of 5: write the PRD at the lowest depth (`create-prd`, Build plugin)

### Prompt

```text
Write the PRD for the first slice of the salary advance. Use the sizing note and the assumption map above.

Effort: about 5 days of development. Keep it at the lowest depth. We reuse the existing overdraft screens and payout.
Initiative: a pilot for about 6,000 eligible employees at two partner employers, live for the January pay cycle. They take a flat-fee advance on pay already earned, and it is repaid from their next salary.
Problem: employees run short before payday, and the overdraft is the only option we offer them.
```

### Output

This is an iterative process. Share what you know today, even if it is incomplete. I will draft the PRD from your current context, flag gaps clearly, and you can keep adding information as you learn more. We will keep refining it together.

**Document tool.** Not connected. The PRD will be saved as a markdown file named `PRD-salary-advance.md` once you confirm it is ready.

**Depth.** Low (also called Quick), as the PM asked. The picking rule recommends the next level up when a change moves money, and this one does. The PM stays at Low, so the choice and its owner are recorded in the gaps list, and the risk is named beside the guardrail metric. Low asks the opening line and Q1 only, and skips the gap table.

| # | Question | Answer |
|---|---|---|
| Opening line | Effort level, and any notes | About 5 days of development. Notes pasted. |
| 1 | The initiative in one sentence, and the problem | Pilot of a flat-fee advance on earned pay for about 6,000 eligible employees at two partner employers, repaid from their next salary. Employees run short before payday. |
| 2 | Who is affected, and how many? | Taken from the prompt: about 6,000 eligible employees. |
| 3 | Which metric should move, and its baseline? | Default used: unknown baseline, flagged as a gap. |
| 4 | Solution hypothesis? | The prompt states it, so it is used as the hypothesis. |
| 5 | Primary reader, and where to publish? | Default used: cross-functional readers, saved as a markdown file. |

````markdown
| **Product overview** |  |
| --- | --- |
| Target date | TBD (pilot planned for the January pay cycle) |
| Document status | DRAFT |
| Team members | Product, design, engineering, risk, support. The PM adds names. |
| **Quick links** |  |
| Design link | TBD |
| Work tracker | TBD |
| Demo link | TBD |

## Overview
Employees often run short before payday: 25% of our users drew on the overdraft at least once in the last 12 months, and a drawing user draws a median of 10 times a year (own data, 2026-11). Two partner employers have asked to offer something better from the January pay cycle, and a pilot is how we learn real take-up before we fund a team. We are building a flat-fee advance on pay already earned, repaid from the next salary, for about 6,000 eligible employees at those two employers, reusing the overdraft screens and payout.

## User stories
As an employee at a pilot employer, I want to see how much of my earned pay I can take early, so that I know what is available before I decide.
Acceptance: the amount shown is at most 50% of pay earned to date and at most 300 per advance (illustrative).
Acceptance: the amount appears only after the employer match succeeds.

As an employee, I want to see the fee, the repayment amount and the repayment date before I confirm, so that nothing surprises me on payday.
Acceptance: one line reads "You repay [amount] on [date] when your salary arrives", and the flat fee of 3.00 is shown.
Acceptance: after one tap to confirm, the money reaches the in-app account within 1 minute (illustrative).

As an employee, I want the advance repaid automatically from my salary, so that I do not need to remember.
Acceptance: repayment is collected on the day the salary credit is recognised. If it is not recognised, collection is tried again each day for 3 days (illustrative).
Acceptance: only one advance can be open at a time (illustrative).

As the product team, I want each step to log an event, so that we can measure where employees leave.
Acceptance: these events are logged in order: advance_signup_started, employer_verified, identity_check_passed, repayment_terms_accepted, first_advance_requested.

## Edge cases
Employee is not on the employer list | Handling: show "We could not match you yet" with a link to support. There is no self-serve fallback in this slice.
Existing app user whose identity check is current | Handling: skip the identity check. Run it if the check has expired.
Salary credit is not recognised on payday | Handling: try again each day for 3 days, show a "repayment due" status, and offer no new advance until it is repaid.
Employee leaves the employer before payday | Handling: the advance stays due and follows the existing overdue process. Employers flag leavers in the weekly file (illustrative).
Second advance requested while one is open | Handling: not offered.
Switch-off | Handling: a flag removes the tile for new advances. Open advances keep repaying.

> Regulation check: ask your compliance owner whether this change needs approval or notification in each market where it will be live. This skill does not state the rule.

## Success metrics
| Metric | Current | Target | Measurement |
|---|---|---|---|
| Employees who start the flow and request a first advance within 7 days of starting (primary) | TBD: establish at launch (no advance flow exists today) | 25% within 30 days of launch (illustrative) | Analytics tool: events advance_signup_started, then first_advance_requested, 7 day window |
| Employees who start the flow and are matched to their employer (primary) | TBD: establish at launch | 75% within 30 days of launch (illustrative) | Analytics tool: events advance_signup_started, then employer_verified |
| Guardrail: advances repaid within 3 days of payday. Risk watched: employees cannot repay on payday and fall short again, and we take a loss | 98.0% of overdraft draws repaid within 3 days of the due date (illustrative; the nearest analogue) | At or above 98.0% over the first 90 days of launch. Pause new advances if the rate is below 95% for two weeks running (illustrative) | Data warehouse: repayment ledger, due date against paid date |

## Out of scope
- A work-email code for employees who are not on the employer list: phase 2, after the first funnel read of the pilot.
- A dashboard for employers: phase 2.
- More than two employers: phase 2, after the pilot read.
- Early repayment by the employee: phase 2.
- Higher advance limits: phase 3, after pilot repayment data.

## Gaps and unknowns
- PM choice: Low depth, although the skill recommends Medium for a change that moves money. Owner: PM. The repayment guardrail watches the risk.
- Both primary metric rows have no baseline, because the flow is new. They are labelled primary because Low depth carries primary metrics only, although the skill defines a primary metric as one with an existing baseline.
- The caps (50% and 300), the retry period, the 1 minute payout, the targets (25%, 75%, 98.0% and 95%) and the weekly leaver file are illustrative. Replace them with the team's figures.
- The evidence is an analogue (overdraft use), not advance behaviour. There is no qualitative evidence yet.
- Incrementality is not set up. Compare overdraft use of pilot employees with employees at two pipeline employers who have not been offered the advance, as a concurrent control (illustrative). The control group is not agreed.
- Defaults used: baselines unknown (Q3), cross-functional readers and a markdown file (Q5).
- Team members, design link, work tracker and target date are TBD.
- The regulation check has not been done. It is the open Vi3 row in the assumption map.
````

**Rating.** Level 2, review ready. Sections below Level 3: Overview, because the evidence is an analogue and not advance behaviour. Edge cases, because the switch-off is described but not built or rehearsed. Success metrics, because two rows have no baseline.

Here is your PRD draft. Review it and let me know if you want to change anything. Once you confirm it is ready, I will save it as a markdown file.

**Offered next.** 1. Review the draft before sign-off (`review-prd`, Build plugin), or ask for a review of the pasted draft. 2. Run a pre-mortem on the top risks (`pre-mortem`, Launch plugin), or list the top risks and rate each one. 3. Generate the test plan (`test-scenarios`, Build plugin), or paste the acceptance criteria and ask for test cases.

## Step 4 of 5: run a pre-mortem (`pre-mortem`, Launch plugin)

### Prompt

```text
Today is 2026-12-28. Run a pre-mortem on the salary advance pilot. Use the PRD above.

It launches on 2027-01-18 to about 6,000 eligible employees at two partner employers. Failure for us would be late or missed repayments, employees not understanding what they owe, or an employer pausing the pilot.

I ran the cheap tests from the assumption map:
- Confirm screen test with 8 people: 3 could not say when the advance is repaid.
- Employer sample, 1,000 records from the two employers: 820 matched automatically.
- Salary replay, 2,000 overdraft users over 3 months: 1,760 salary credits were recognised on the day.

Other facts: both employers report staff turnover of about 1.5% a month. The pilot agreements run 6 months with 30 days notice. Our overdraft median draw is 40% of the limit. A load test at 5 times the overdraft peak ran with no errors. Overdraft draws bring about 4 support contacts per 100 draws, and repayment training is not booked yet.
```

### Output

**Depth.** Standard analysis. The launch moves money and involves partner employers, so the skill recommends Standard (about 40 minutes). The PM accepted.

**Questions.** Standard asks Q1 to Q4.

| # | Question | Answer |
|---|---|---|
| 1 | What is launching, to whom, and on what date? | The salary advance pilot, to about 6,000 eligible employees at two partner employers, on 2027-01-18. |
| 2 | Is there a PRD, plan or beta result? | The PRD from step 3 and three test results. |
| 3 | What does failure look like? | Late or missed repayments, employees not understanding what they owe, an employer pausing the pilot. |
| 4 | Who else should have a voice? | Default used: all four functions, each represented by the PM's best view. |
| 5 | Is the date fixed? | Not asked at this depth. Default used: not fixed. |

**Sorting.** 12 risks after merging duplicates, across all seven lenses, inside the Standard target of 10 to 20. Likelihood 3 means seen in 5% or more of cases, and the counts below are small samples, so the rates are rough. Three Tigers score 6. Order by irreversibility first, so the leaver loss (money lost) goes first, then by days to fix: the list match takes about 3 days and the salary credit matching about 8. Latest date for a fix before launch: 3 days before 2027-01-18, which is 2027-01-15.

````markdown
# Pre-mortem: salary advance pilot

**Launch date:** 2027-01-18. **Audience:** about 6,000 eligible employees at two partner employers. **Depth:** Standard.

**Failure story:** It is 2027-02-17 and the launch has failed because many employees did not understand what they owe, repayments ran late or did not arrive, and one employer paused the pilot.

**Functions consulted:** Engineering, design, go-to-market and support, each covered by the PM's best view (default), not asked directly.

## Tigers (real risks)

| # | Risk | Lens | Evidence | Likelihood | Effect | Score | Class |
|---|---|---|---|---|---|---|---|
| 1 | Employees misread when and how much they repay, then fall short on payday | Customers | 3 of 8 testers could not state the repayment date (small sample, rough rate) | 3 | 3 | 9 | Fix before launch, and tell the launch owner now |
| 2 | Employees who leave before payday cannot repay, and loss runs above the modelled 0.5% | Business | Both employers report turnover of about 1.5% a month. If advances are open about 15 days on average (illustrative), about 0.75% of advances meet a leaver (1.5% x 15/30), above the 0.5% in the model if nothing is recovered | 2 | 3 | 6 | Fix before launch (override) |
| 3 | Employer lists do not match many employees, so they cannot start | Partners | 180 of 1,000 sample records (18%) did not match automatically | 3 | 2 | 6 | Fix before launch |
| 4 | Salary credits are not recognised on the day, so repayment runs late | Product | 240 of 2,000 replayed salary credits (12%) were not recognised on the day | 3 | 2 | 6 | Fix before launch |
| 5 | Support cannot answer repayment questions on day 1 | Support and operations | Overdraft draws bring about 4 contacts per 100 draws (illustrative), and repayment training is not booked | 2 | 2 | 4 | Fast follow |

## Paper Tigers (overblown concerns)

| Concern | Why it is unlikely or small | Evidence |
|---|---|---|
| Employees take the maximum amount every time | Draws are usually well under the cap | Overdraft median draw is 40% of the limit (own data, illustrative) |
| An employer ends the pilot early | The agreements give 30 days notice, so there is time to stop new advances and collect | Pilot agreements run 6 months with 30 days notice (the PM's summary) |
| The app slows on payday | Pilot load is small next to current peaks | A load test at 5 times the overdraft peak ran with no errors (illustrative) |

## Elephants (unspoken worries)

| Worry | Question to answer | Cheapest check | Owner | By when |
|---|---|---|---|---|
| The fee and automatic repayment may need an approval or notification before launch | Does the pilot need an approval or a notification before it goes live? | Send the one-page description and fee schedule to the compliance owner and ask for a written answer | Compliance owner | 2026-12-31 |
| Employers may learn which employees took an advance | Does any employer see who drew, and is that sharing allowed? | The privacy owner reviews the data list between the app and the employers | Privacy owner | 2026-12-31 |
| The cap needs pay earned to date, and nobody has checked how often employers send it | Do both employers send earned pay weekly or only monthly? | Ask both employers for the file frequency and a sample | Partnerships lead | 2026-12-31 |
| Open advances if an employer ends the pilot or moves its payday | Who collects, and when? | Read the termination and payroll calendar clauses of both agreements with the legal owner | Partnerships lead, with the legal owner | 2026-12-31 |

> Regulation check: ask your compliance owner whether the fee, the automatic repayment and the sharing of data with employers need approval or notification in each market where the pilot will run. This skill does not state the rule.

## Action plans: fix before launch (recommended)

| Risk | Mitigation | Owner | Date | Done when |
|---|---|---|---|---|
| 1 Employees misread when and how much they repay | Rewrite the confirm screen to one line, "You repay [amount] on [date] when your salary arrives", add a reminder 2 days before payday, and retest with 8 new people | Design lead | 2027-01-08 | At least 7 of 8 testers state the repayment date and amount correctly (illustrative) |
| 2 Leavers cannot repay | Ask both employers to flag leavers in the weekly file within 2 days, stop new advances for flagged employees, and keep the cap at 50% of pay earned to date | Credit risk lead | 2027-01-12 | A replay of the last 3 months of leavers at both employers gives expected loss at or below 0.5% of advance value (illustrative), and both employers confirm the flag in writing |
| 3 Employer lists do not match | Ask both employers for a corrected full list each week and add a support-assisted match route for the rest. The self-serve fallback stays out of scope (phase 2 in the PRD) | Partnerships lead | 2027-01-12 | A re-run of the 1,000 record sample matches at least 90% automatically (illustrative) |
| 4 Salary credits not recognised | Add matching on employer name and amount, and keep the 3 day retry | Payments engineering lead | 2027-01-14 | A replay of the 2,000 salary credits recognises at least 95% on the day (illustrative) |

## Fast follow and track

| Risk | Class | Owner | Review date |
|---|---|---|---|
| 5 Support cannot answer repayment questions on day 1 | Fast follow | Support lead | 2027-02-17 |

## Choices recorded

- None. The PM kept the recommended depth and every recommended class. Owner: the PM.

## Revisit dates

- 2027-01-04, 2 weeks before launch.
- 2027-01-15, 3 days before launch.

## Gaps and unknowns

- Q5 was not asked. Default used: the launch date is not fixed.
- No team round was held. Engineering, design, go-to-market and support were covered by the PM's best view. There is no go-to-market view on how the employers will announce the pilot.
- All three test results are small samples (8 testers, 1,000 records, 2,000 credits). Treat the rates as rough.
- The 15 day average open period, the 4 contacts per 100 draws, the 40% median draw, the load test result, the 5 day Elephant target and every "done when" threshold are illustrative. Replace them with the team's own.
- The 0.5% loss rate is still finance's working estimate, not a measured figure.
````

**Offered next.** 1. Plan a staged rollout with thresholds and rollback (`release-management`, Launch plugin), or paste the Tigers and ask for a rollout ladder. 2. Turn the action plans into sprint stories (`sprint-plan`, Build plugin). 3. Draft the stakeholder update (`executive-stakeholder-update`, Operations plugin), or paste the analysis and ask for a short summary.

## Step 5 of 5: read the pilot funnel (`funnel-analysis`, Analytics plugin)

### The data

Three files come from the pilot export. The `path` column lists the steps a user performed, so 1245 means steps 1, 2, 4 and 5 and not step 3. Existing app users (`in_app`) skip the identity check when their check is current. Users who came through the employer (`invite`) are new to the app. Times in the third file are minutes from the event log. The 627 users who went from step 2 straight to step 4 are in neither the continued row nor the left row of the 2 to 3 pair.

`pilot-paths.csv`, entrants in pilot weeks 1 to 4 (2,600 users):

```text
pilot_weeks,channel,device_type,path,users
1 to 4,in_app,newer_phone,1,202
1 to 4,in_app,newer_phone,12,139
1 to 4,in_app,newer_phone,123,8
1 to 4,in_app,newer_phone,1234,8
1 to 4,in_app,newer_phone,12345,12
1 to 4,in_app,newer_phone,124,147
1 to 4,in_app,newer_phone,1245,204
1 to 4,in_app,older_phone,1,180
1 to 4,in_app,older_phone,12,122
1 to 4,in_app,older_phone,123,7
1 to 4,in_app,older_phone,1234,7
1 to 4,in_app,older_phone,12345,8
1 to 4,in_app,older_phone,124,124
1 to 4,in_app,older_phone,1245,152
1 to 4,invite,newer_phone,1,198
1 to 4,invite,newer_phone,12,64
1 to 4,invite,newer_phone,123,67
1 to 4,invite,newer_phone,1234,92
1 to 4,invite,newer_phone,12345,99
1 to 4,invite,older_phone,1,319
1 to 4,invite,older_phone,12,185
1 to 4,invite,older_phone,123,72
1 to 4,invite,older_phone,1234,92
1 to 4,invite,older_phone,12345,92
```

`pilot-week5-entrants.csv`, entrants in pilot week 5, taken from the same export (their paths are not final):

```text
pilot_week,channel,device_type,entrants
5,in_app,newer_phone,170
5,in_app,older_phone,150
5,invite,newer_phone,130
5,invite,older_phone,190
```

`pilot-step-times.csv`, median minutes from the log. "Left" is the time from the step event to the user's last event of any kind:

```text
step_pair,group,users,median_minutes
1 to 2,continued,1701,2.0
1 to 2,left,899,0.5
2 to 3,continued,564,6.0
2 to 3,left,510,14.0
3 to 4,continued,410,1.5
3 to 4,left,154,4.0
4 to 5,continued,567,0.8
4 to 5,left,470,9.0
```

### Prompt

```text
The salary advance pilot has run for five weeks. Onboarding leaks. Where are we losing people, and which fix should go into the next sprint? The three files are attached.

Funnel: onboarding for the advance, five steps with these events, in order: advance_signup_started, employer_verified, identity_check_passed, repayment_terms_accepted, first_advance_requested.
Range: users who entered in pilot weeks 1 to 4. The export was taken at the end of week 5.
Segments: channel (in_app is an existing app user, invite is a new user who came through the employer) and device type (newer_phone, older_phone).
```

### Output

**Depth.** Standard (about 30 minutes, Parts 1 to 7). The question is where users leave, which fix comes first and which segment shows it, which is the Standard question. The PM accepted.

**Questions.** Standard asks Q1 to Q3. The prompt answered all three.

| # | Question | Answer |
|---|---|---|
| 1 | Which funnel, and what decision? | Onboarding to the first advance request. Decision: which fix goes into the next sprint. |
| 2 | Steps and event names | The five events in the prompt, the same as the PRD. |
| 3 | Date range and segments | Entrants in pilot weeks 1 to 4. Channel and device type. |
| 4 | Expected conversion per step | Not asked at this depth. Default used: the Part 2 median, illustrative. No Part 2 row matches these steps, so none is applied. |
| 5 | Is tracking complete? | Not asked at this depth. Default used: assumed complete. |

**Window rule.** The default window is 7 days from entry. Pilot week 4 ends on day 28, so every week 1 to 4 entrant had their window closed by the end of day 35. The 640 week 5 entrants (days 29 to 35) had at most 6 days, so they are left out. Entrants counted: 2,600.

**Part 1 and Part 2.** An activation funnel (sign-up to first value). The closest benchmark rows are "signup to first transaction", median 20% to 35%, and "financial product, signup to funded", 15% to 30% (both illustrative). Start to first request is 21.8%. The match is loose, because the last step here is a request and not a completed transaction, so no target is set from it.

**Part 7 scale.** The default volume cut-offs (1,000 and 10,000 users a week) would score every fix 1 in a pilot with about 650 entrants a week. Scaled bands (illustrative): 1 = under 50 users a week lost, 2 = 50 to 100, 3 = over 100. Every fix uses the same improvement target: plus 10 percentage points on the fixed step, with later step rates held at their current values (illustrative).

````markdown
## Funnel Analysis: Salary advance onboarding, pilot weeks 1 to 4

**Funnel type:** activation
**Date range:** entrants in pilot weeks 1 to 4 (days 1 to 28), export taken at the end of week 5
**Total users entering funnel:** 2,600

### Funnel table

| Step | Event name | Users | Step conversion | Cumulative conversion | Absolute drop |
|---|---|---|---|---|---|
| 1 | advance_signup_started | 2,600 | n/a | 100% | n/a |
| 2 | employer_verified | 1,701 | 65.4% | 65.4% | 899 |
| 3 | identity_check_passed | 1,191 | 70.0% | 45.8% | 510 |
| 4 | repayment_terms_accepted | 1,037 | 87.1% | 39.9% | 154 |
| 5 | first_advance_requested | 567 | 54.7% | 21.8% | 470 |

Counting rule: a user counts at a step if they reached it or any later step. Of the 1,191 users at step 3, 627 never performed identity_check_passed (see the skip pattern findings), so only 564 performed the event.

### Drop-off analysis
**Highest absolute drop:** Step 1 to 2, 899 users lost.
**Highest relative drop:** Step 4 to 5, 45.3% of users who reached step 4 did not request an advance (470 of 1,037).
Relative drop at the other steps: step 1 to 2 is 34.6%, step 2 to 3 is 30.0% and step 3 to 4 is 12.9%. Step 1 to 2 is a volume problem (the most users lost). Step 4 to 5 is a friction problem (the highest share lost, and it is the last step).

### Segmentation findings

All four segments have at least 500 entrants (the smallest has 520). Overall, start to first request is 21.8%.

| Channel | Device type | Entrants | Reached step 5 | Start to first request | Against overall average |
|---|---|---|---|---|---|
| in_app | newer_phone | 720 | 216 | 30.0% | 1.4x |
| in_app | older_phone | 600 | 160 | 26.7% | 1.2x |
| invite | newer_phone | 520 | 99 | 19.0% | 0.9x |
| invite | older_phone | 760 | 92 | 12.1% | 0.6x |

- No segment reaches 2x the overall average. The best, in_app on newer phones, is 1.4x. Reported separately, the best against the weakest segment (invite on older phones) is 2.5x (30.0% against 12.1%).
- By channel: in_app reaches step 5 at 28.5% (376 of 1,320) and invite at 14.9% (191 of 1,280). In_app users skip the identity check, which is part of the gap.
- Mix check on device: newer phones reach 25.4% and older phones 18.5%, a gap of 6.9 points. 56% of older phone entrants came through invite (760 of 1,360), against 42% of newer phone entrants (520 of 1,240). At the newer phone channel mix, older phones would read 20.6%, so mix explains about 2 of the 6.9 points. The rest, about 5 points, is within channel, mostly for invite users at the identity step: step 2 to 3 converts at 80.1% on newer phones and 58.0% on older phones.

### Time-in-funnel insights

| Step pair | Continued: median minutes to the next event | Left: median minutes to the last event |
|---|---|---|
| 1 to 2 (employer match) | 2.0 | 0.5 |
| 2 to 3 (identity check) | 6.0 | 14.0 |
| 3 to 4 (terms) | 1.5 | 4.0 |
| 4 to 5 (request) | 0.8 | 9.0 |

- Step 1 to 2: users who leave do so after a median of 0.5 minutes. A fast exit points to a technical dead end (no match), not hesitation.
- Step 2 to 3: users who leave have spent a median of 14 minutes, against 6 for those who continue. That is the "abandoned and resumed" band and points to friction in capture, which fits the older phone gap.
- Step 4 to 5: users who leave have spent a median of 9 minutes, against 0.8 for those who continue. That is the "hesitating" band, so simplify this step.
- Step 2 to 3 takes 6 minutes for users who continue, and 70% of users convert there, so the time alone is not a problem.
- These readings are hypotheses to test, not findings.

### Skip pattern findings
356 users reached step 5 without step 3. Of the 1,037 users who reached step 4, 627 (60.5%) skipped step 3, far above the illustrative 5% threshold, so the skip is material. All 627 are in_app users, and no invite user skipped. The step is conditional by design: existing app users keep a current identity check, and 50 in_app users whose check had expired did go through it. The usual action (test making the step optional) does not fit here, because the identity check protects customers on a credit product. Ask your risk owner before changing it for anyone. The skip is a reason the in_app channel converts better, not an error.

### Fix prioritisation

| Fix | Drop-off volume | Business impact | Ease | Priority score | Estimated lift | Recommendation |
|---|---|---|---|---|---|---|
| D. Request step: show the repayment amount on the same screen and set a default amount (step 4 to 5, all users) | 3 (117.5 lost a week) | 3 (affects revenue) | 2 (one sprint) | 8 | About 104 more users at step 5 | P0, start this week, first |
| A. Employer match fallback: a work-email code for employees not on the list (step 1 to 2, all users) | 3 (224.8 lost a week) | 2 (affects activation) | 2 (one sprint) | 7 | About 87 | P1, next sprint, second |
| B. Identity capture: guidance and a retry on the photo step (step 2 to 3, invite users) | 2 (62.3 lost a week) | 2 (affects activation) | 2 (one sprint) | 6 | About 28 | P1, next sprint, third |
| C. Terms screen: repayment date and amount in one line (step 3 to 4, invite users) | 1 (34.8 lost a week) | 2 (affects activation) | 3 (copy change) | 6 | About 26 | P1, next sprint, fourth |

Lifts are the extra users at step 5 if the fixed step gains 10 percentage points (illustrative), with later steps at their current rates. D: 1,037 x 10% = 103.7. A: 2,600 x 10% = 260 extra users at step 2, times the step 2 to 5 rate of 33.3% (567 / 1,701), gives 86.7. B: 763 x 10% = 76.3 extra at step 3, times the invite step 3 to 5 rate of 37.2% (191 / 514), gives 28.4. C: 514 x 10% = 51.4 extra at step 4, times the invite step 4 to 5 rate of 50.9% (191 / 375), gives 26.2. B and C tie on score at 6, so lift decides: B (28) ranks above C (26). The top fix also has the largest lift, so no lower-ranked fix beats it.

### Expected lift from top fix
If the request step improves from 54.7% to 64.7% (illustrative), step 5 rises from 567 to about 671, and start to first request rises from 21.8% to 25.8%. That is about 18% more first requests from the same entrants.

### Gaps and unknowns
- The 640 week 5 entrants are left out because their 7 day window has not closed. Run the analysis again a week later.
- No Part 2 benchmark matches these five steps, so no target is set here. The PRD targets are 25% for start to first request and 75% for employer match. The pilot reads 21.8% and 65.4%.
- The volume bands, the 10 point improvement target and the ease scores are illustrative. Confirm the ease scores with the engineering lead. P0 means start this week, and fix D itself is one sprint.
- Tracking is assumed complete (default). The 627 users who skipped step 3 have no identity_check_passed event, which is expected for users whose check was current.
- The hypotheses are untested: unmatched employees hit a dead end (fast exits), and users hesitate at the request step (9 minute median).
- The export holds path counts, not raw events, so the SQL template and instrumentation check (Parts 8 and 9) were not run at Standard depth.
````

**Offered next.** 1. Check whether a feature explains the drop at one step (`feature-adoption-analysis`, Analytics plugin). 2. Check whether the gap holds across cohorts (`cohort-analysis`, Analytics plugin). 3. Test the top fix (`ab-test-analysis`, Discovery plugin), or paste the experiment results into the next prompt. 4. Write the query for the funnel table (`sql-queries`, Analytics plugin), or paste the event counts into the next prompt.
