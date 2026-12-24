# Worked example: Mode B, VP planning for Q3 (illustrative)

The company, the people, the product and every number in this example are invented. Every sample figure is illustrative, and amounts are in your currency. Replace each one with your own data source before you use it.

Archetype: a consumer savings and card product at a mid-size finance company. The VP owns the savings and cards P&L, with about 20 product and engineering FTE (illustrative).

## 1. The prompt

> I'm VP Product for savings and cards at a consumer finance company. Run Q3 planning. Last quarter's scorecard and my bet ideas are below.

## 2. Mode chosen

The level is stated as VP, so Step 1 maps it to **Mode B**. Mode B is chosen because the VP owns a P&L, so there is no depth menu to show. The reference file for Mode B is used in full.

## 3. The questions

Mode B asks Q2, Q3 and Q4 under the stakes rule. Q1 is skipped because the level is stated. Q5 is not in the batch, so its default is used and listed under Gaps.

| # | Question | Answer given | Used? |
|---|---|---|---|
| 1 | Which mode? | VP, so Mode B | Skipped, stated (answered from context) |
| 2 | What did last quarter deliver against plan? | Scorecard below (six metrics). Four misses: net deposits, card spend, net revenue and churn. Two beats: active savers and new card use | Yes |
| 3 | Priorities this quarter, and what to double down on or pull back from? | Priorities: grow savers and deposits. Doubling down on savings top-ups and referrals. Adding one retention fix because churn rose. Pulling back from the cashback test | Yes |
| 4 | Constraints, dependencies and asks? | Data team for the top-up event pipeline. Finance approval of a 150k referral reward budget (illustrative). Compliance review of the top-up disclosure text. No headcount ask. No seasonal or deadline window fixes a ship date | Yes |
| 5 | Who reads the plan, and what must they decide, by when? | Not asked. Default: the leadership team | Default, listed under Gaps (not asked at this depth; default used) |

## 4. Method applied

### Step 1: Detect the level

Stated as VP. Mode B.

### Step 2: Scorecard deltas (B2)

Delta is actual minus target. The percentage is delta divided by target, rounded to one decimal place.

| Metric | Target | Actual | Delta | Check |
|---|---|---|---|---|
| Net deposits (m, quarter) | 120 | 112 | -8 (-6.7%) | 8 / 120 = 6.67% |
| Active savers (thousands, monthly) | 400 | 418 | +18 (+4.5%) | 18 / 400 = 4.5% |
| Card spend per active saver (monthly) | 310 | 296 | -14 (-4.5%) | 14 / 310 = 4.52% |
| Net revenue (m, quarter) | 18.0 | 17.2 | -0.8 (-4.4%) | 0.8 / 18.0 = 4.44% |
| Savings churn (monthly %) | 2.0 | 2.4 | +0.4 points (worse) | 2.4 minus 2.0 = 0.4 |
| New card used within 30 days (%) | 60 | 64 | +4 points (better) | 64 minus 60 = 4 |

Four misses (net deposits, card spend, net revenue, churn) and two beats (active savers, new card used within 30 days). Revenue follows deposits, so it misses too.

### Step 3: Bets (B3, maximum three)

The three bets fit the Q3 answer. Each has a kill signal, so the VP can call it early.

| Bet | Thesis | Investment | Expected outcome | Kill signal |
|---|---|---|---|---|
| 1. Scheduled top-ups on payday | Savers who set a recurring top-up on payday deposit more, without a separate transfer each time | 6 FTE for the quarter (30% of capacity) | Net deposits +2 this quarter, and a run rate of about 12 a quarter from next quarter if opt-in holds (illustrative) | Top-up opt-in below 6% of the savers offered it at week 9, three weeks after the week 6 pilot start (illustrative). Stop and move the FTE to bet 3 |
| 2. Referrals for savers | Savers who invite a friend bring in deposits and new savers | 3 FTE, and a 150k reward budget (illustrative) | Active savers +15,000 and net deposits +3 this quarter (illustrative) | Fewer than 2 referral sign-ups per 100 active savers after six weeks (illustrative). Stop the reward budget |
| 3. Savings churn fix | Most leavers have no top-up in their first 30 days (illustrative), so a first-month nudge should keep them | 3 FTE | Churn from 2.4% to 2.0% by end of quarter (illustrative) | Churn above 2.4% at week 8. Review the bet |

Check: the sum of the bet outcomes on net deposits is 2 + 3 = 5. The Q3 deposits target is therefore 112 + 5 = 117 (illustrative). This is the target used in B7. It is below the Q2 target of 120, because most of bet 1 lands next quarter.

How the two deposit figures are built (all illustrative):
- Bet 1, this quarter: the pilot offers the feature to 5% of active savers from week 6. Full launch is at week 9, with opt-in rising to 12% of active savers by week 13. Average opted-in savers over weeks 6 to 13 are about 3.6% of 418,000, which is 15,000. Each adds 80 a month for 1.6 months (7 weeks). 15,000 x 80 x 1.6 = 1.92m, so about +2.
- Bet 1, run rate: 12% of 418,000 = 50,160 savers x 80 x 3 months = 12.0m a quarter, if opt-in holds.
- Bet 2: 15,000 new savers x about 200 each in the quarter = 3.0m.
- The churn fix is not counted in net deposits.

### Step 4: Capacity split (B4)

Total is 20 FTE. Each row's percentage is its FTE divided by 20.

| Initiative | Capacity % | FTE | Category | Strategic fit |
|---|---|---|---|---|
| Scheduled top-ups (bet 1) | 30% | 6 | Growth | Direct: drives deposits |
| Referrals (bet 2) | 15% | 3 | Growth | Direct: drives savers and deposits |
| Savings churn fix (bet 3) | 15% | 3 | Retention | Direct: drives churn |
| Card spend features | 10% | 2 | Monetisation | Supports revenue. No bet this quarter |
| Compliance and reporting for the top-up disclosure | 10% | 2 | Compliance | Recommended before the top-up launch |
| Keep the lights on (platform, incidents, upgrades) | 20% | 4 | Infrastructure | Floor (illustrative) |
| **Total** | **100%** | **20** | | |

Check: 30 + 15 + 15 + 10 + 10 + 20 = 100. FTE: 6 + 3 + 3 + 2 + 2 + 4 = 20. The keep-the-lights-on row is exactly at the 20% floor (illustrative).

### Step 5: Cross-functional commitments (B5)

| Dependency | Team | What you need | By when | Risk if delayed |
|---|---|---|---|---|
| Event pipeline for card transactions | Data | Pipeline for top-up events and daily balances | Week 3 | Bet 1 starts late and loses about 3 of 13 weeks (illustrative) |
| Reward budget | Finance | Approval of the 150k referral reward budget (illustrative) | Week 2 | Referral launch slips past week 4 |
| Disclosure wording review | Compliance | Review of the top-up disclosure text | Week 6 | Top-up launch waits for the review |

Regulation check call-out is included in the filled output below.

### Step 6: Decisions (B6)

Each decision follows the B6 format. The VP decides. Both recommendations are open until the VP records a choice.

- Recommendation: approve the 150k referral reward budget (illustrative). If approved, the referral bet adds 3 to Q3 net deposits (illustrative). If not approved, bet 2 is cut, its 3 FTE move to bet 3, and the deposits target falls from 117 to 114 and the active savers target from 440 to 425. Decision needed by week 2.
- Recommendation: start the top-up pilot at 5% of active savers at week 6 (illustrative), not at full launch, so the kill signal can be read first. If approved, full launch waits for the week 9 read, three weeks after the pilot starts. Decision needed by week 4.

### Step 7: Leading and lagging KPIs (B7)

Leading indicators are weekly. Lagging outcomes are end of quarter.

Leading (weekly):

| Metric | Baseline | Q-Target | Owner | Review cadence |
|---|---|---|---|---|
| Top-up opt-in (share of savers offered it) | 0% (new feature) | 12% by quarter end (illustrative). Kill line 6% at week 9 | Savings product lead | Weekly |
| Referral sign-ups per 100 active savers per month | 1.5 (pilot month, illustrative) | 2.5 by week 8 (illustrative) | Growth lead | Weekly |
| Card used within 30 days (%) | 64% (Q2 actual) | 66% (illustrative) | Onboarding lead | Weekly |

Lagging (end of Q3):

| Metric | Baseline | Q-Target | Owner | Review cadence |
|---|---|---|---|---|
| Net deposits (m, quarter) | 112 (Q2 actual) | 117 (112 + 2 + 3, illustrative) | VP Product | Monthly |
| Active savers (thousands) | 418 (Q2 actual) | 440 (418 + 15 referrals + 7 base, illustrative) | VP Product | Monthly |
| Savings churn (monthly %) | 2.4 (Q2 actual) | 2.0 (illustrative) | Savings retention lead | Monthly |

Direction check (Step 3): opt-in, referral sign-ups, card use, deposits and active savers are increase KRs, and each target sits above its baseline. Churn is a decrease KR, and 2.0 sits below 2.4. No KR is on the wrong side.

### Step 8: Team OKR roll-up (B8)

The VP gave no team OKRs, so the default applies: each team's objective and KRs are drafted from the bets and the B7 owners, for each team lead to confirm.

| Team | Objective | KRs (baseline to target) | Group KPI it feeds |
|---|---|---|---|
| Savings | Make saving automatic | Top-up opt-in 0% to 12% by quarter end (illustrative) | Net deposits |
| Growth | Grow savers through referrals | Referral sign-ups per 100 active savers 1.5 to 2.5 by week 8 (illustrative) | Active savers, net deposits |
| Savings retention | Keep new savers past their first month | Savings churn 2.4% to 2.0% (illustrative) | Savings churn |
| Onboarding | Get new cards used early | Card used within 30 days 64% to 66% (illustrative) | New card use |

Not covered: card spend per active saver and net revenue, both missed in B2, are fed by no team KR this quarter. Recommendation: name an owner for card spend (the 2 FTE on card spend features), or record that it is left unowned for Q3. The VP decides.

## 5. The filled plan

```markdown
# Quarterly plan: savings and cards, Q3

**Mode:** B VP-CPO. **Owner:** VP Product, savings and cards. **Decision owner:** VP Product.

## B1: Strategic context

Net deposits missed Q2 by 8m (illustrative) and savings churn rose to 2.4% (illustrative). Q3 has to turn deposits growth around, or the revenue line misses again. The bets add about 5 in Q3 (112 to 117, illustrative), still below the Q2 target of 120, because most of the top-up effect lands next quarter. The business cannot afford another quarter where the savings base shrinks while card spend falls.

## B2: Last quarter P&L and product scorecard

| Metric | Target | Actual | Delta | Commentary |
|---|---|---|---|---|
| Net deposits (m, quarter) | 120 | 112 | -8 (-6.7%) | Missed. A deposit-transfer bug ran for two weeks, and the fix shipped late (illustrative cause, to verify in the data source) |
| Active savers (thousands, monthly) | 400 | 418 | +18 (+4.5%) | Beat. About 12 of the 18 came from the referral pilot (illustrative) |
| Card spend per active saver (monthly) | 310 | 296 | -14 (-4.5%) | Missed. Spend fell in the second month while the cashback test ran. The test ends in Q3 |
| Net revenue (m, quarter) | 18.0 | 17.2 | -0.8 (-4.4%) | Missed, following the deposits shortfall |
| Savings churn (monthly %) | 2.0 | 2.4 | +0.4 points (worse) | Missed. Most leavers had no top-up in their first 30 days (illustrative) |
| New card used within 30 days (%) | 60 | 64 | +4 points (better) | Beat. The onboarding checklist change shipped in month one |

## B3: This quarter's strategic bets

**Bet name:** Scheduled top-ups on payday
**Thesis:** Savers who set a recurring top-up on payday deposit more, without a separate transfer each time.
**Investment:** 6 FTE for the quarter (30% of capacity). Data team pipeline (dependency, see B5).
**Expected outcome:** Net deposits +2 this quarter, and a run rate of about 12 a quarter from next quarter if opt-in holds (illustrative).
**If this fails:** Top-up opt-in below 6% of the savers offered it at week 9, three weeks after the week 6 pilot start (illustrative). Stop, and move the FTE to bet 3.

**Bet name:** Referrals for savers
**Thesis:** Savers who invite someone bring in deposits and new savers.
**Investment:** 3 FTE. 150k reward budget (illustrative, needs Finance approval).
**Expected outcome:** Active savers +15,000 and net deposits +3 this quarter (illustrative).
**If this fails:** Fewer than 2 referral sign-ups per 100 active savers after six weeks (illustrative). Stop the reward budget.

**Bet name:** Savings churn fix
**Thesis:** A first-month nudge keeps the users who would otherwise leave in their first 30 days (illustrative).
**Investment:** 3 FTE.
**Expected outcome:** Churn from 2.4% to 2.0% by end of quarter (illustrative).
**If this fails:** Churn above 2.4% at week 8 (illustrative). Review the bet.

## B4: Portfolio allocation

| Initiative | Capacity % | Category | Strategic Fit |
|---|---|---|---|
| Scheduled top-ups (bet 1), 6 FTE | 30% | Growth | Direct: drives deposits |
| Referrals (bet 2), 3 FTE | 15% | Growth | Direct: drives savers and deposits |
| Savings churn fix (bet 3), 3 FTE | 15% | Retention | Direct: drives churn |
| Card spend features, 2 FTE | 10% | Monetisation | Supports revenue. No bet this quarter |
| Compliance and reporting for the top-up disclosure, 2 FTE | 10% | Compliance | Recommended before the top-up launch |
| Keep the lights on (platform, incidents, upgrades), 4 FTE | 20% | Infrastructure | Floor (illustrative) |
| **Total, 20 FTE** | **100%** | | |

## B5: Cross-functional commitments

| Dependency | Team | What you need | By when | Risk if delayed |
|---|---|---|---|---|
| Event pipeline for card transactions | Data | Pipeline for top-up events and daily balances | Week 3 | Bet 1 starts late and loses about 3 of 13 weeks (illustrative) |
| Reward budget | Finance | Approval of the 150k referral reward budget (illustrative) | Week 2 | Referral launch slips past week 4 |
| Disclosure wording review | Compliance | Review of the top-up disclosure text | Week 6 | Top-up launch waits for the review |

> Regulation check: the top-up feature moves customer money on a recurring schedule and adds new disclosure text. Ask your compliance owner whether it needs approval or notification in each market where it will be live. This skill does not state the rule.

## B6: Decisions for leadership alignment

Recommendation: approve the 150k referral reward budget (illustrative). If approved, the referral bet adds 3 to Q3 net deposits (illustrative). If not approved, bet 2 is cut, its 3 FTE move to bet 3, and the net deposits target falls from 117 to 114 and the active savers target from 440 to 425. Decision needed by week 2.

Recommendation: start the top-up pilot at 5% of active savers at week 6 (illustrative), not at full launch, so the kill signal can be read first. If approved, full launch waits for the week 9 read, three weeks after the pilot starts. If not approved, full launch goes ahead at week 6 with no read. Decision needed by week 4.

## B7: Leading and lagging KPIs

Leading (weekly)

| Metric | Baseline | Q-Target | Owner | Review Cadence |
|---|---|---|---|---|
| Top-up opt-in (share of savers offered it) | 0% (new feature) | 12% by quarter end (illustrative). Kill line 6% at week 9 | Savings product lead | Weekly |
| Referral sign-ups per 100 active savers per month | 1.5 (pilot month, illustrative) | 2.5 by week 8 (illustrative) | Growth lead | Weekly |
| Card used within 30 days (%) | 64% (Q2 actual) | 66% (illustrative) | Onboarding lead | Weekly |

Lagging (end of Q3)

| Metric | Baseline | Q-Target | Owner | Review Cadence |
|---|---|---|---|---|
| Net deposits (m, quarter) | 112 (Q2 actual) | 117 (112 + 2 + 3, illustrative) | VP Product | Monthly |
| Active savers (thousands) | 418 (Q2 actual) | 440 (418 + 15 referrals + 7 base, illustrative) | VP Product | Monthly |
| Savings churn (monthly %) | 2.4 (Q2 actual) | 2.0 (illustrative) | Savings retention lead | Monthly |

## B8: Team OKR roll-up
| Team | Objective | KRs (baseline to target) | Group KPI it feeds |
|---|---|---|---|
| Savings | Make saving automatic | Top-up opt-in 0% to 12% by quarter end (illustrative) | Net deposits |
| Growth | Grow savers through referrals | Referral sign-ups per 100 active savers 1.5 to 2.5 by week 8 (illustrative) | Active savers, net deposits |
| Savings retention | Keep new savers past their first month | Savings churn 2.4% to 2.0% (illustrative) | Savings churn |
| Onboarding | Get new cards used early | Card used within 30 days 64% to 66% (illustrative) | New card use |

Not covered: card spend per active saver and net revenue have no team KR this quarter. Recommendation: name an owner for card spend, or record it as unowned for Q3.

## Decisions needed
| Decision | Owner | Deadline |
|---|---|---|
| Approve the 150k referral reward budget (illustrative) | VP Product, with Finance | Week 2 |
| Start the top-up pilot at 5% at week 6, or full launch | VP Product | Week 4 |
| Name an owner for card spend per active saver, or leave it unowned for Q3 | VP Product | Week 2 |

## Numbers used
| Number | Value | Source |
|---|---|---|
| Keep the lights on floor | At least 20% of capacity | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns
- No Q3 revenue target is set. Revenue is not in B7 until the finance plan gives a figure.
- The 6 FTE, 3 FTE and 150k figures are the team's estimates. Not checked with the resource plan or Finance.
- The causes in B2 (the two-week top-up bug, leavers with no top-up in 30 days) are the team's read. Not verified in the data source.
- The referral baseline (1.5 per 100 savers) is from one pilot month (illustrative). Confirm the window.
- The kill signals are proposals. The VP confirms them.
- Bet 1's +2 assumes 15,000 average opted-in savers, 80 a month each and 1.6 months of effect. The run rate of 12 a quarter assumes 12% opt-in holds. All illustrative.
- The Q3 deposits target (117) is below the Q2 target (120). The VP decides whether to set a higher stretch figure.
- Week 3 date for the data pipeline is not confirmed by the data team.
- Leading and lagging KPI owners are roles. Add names.
- The regulation check on the top-up disclosure has not been done.
- Leadership is the default audience (Q5 not asked). Confirm.
- The +7 base in the active savers target (418 + 15 + 7 = 440) is an assumption. It is not sourced from the data source. Confirm it or remove it.
- Both B6 recommendations are open. The VP's choice and owner go here when made.
- The team objectives and KRs in B8 are drafted from the bets and B7 owners (default, team OKRs not given). Each team lead confirms.
- No seasonal or deadline window was named (Q4), so no item is date-fixed.
```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Team plan (Mode A):** "I'm a PM on the payments onboarding team. Help me plan Q3. Our KR is to cut failed onboarding by a third, and I have three bets."
2. **Board review (Mode C):** "Build the QBR for our board meeting next Friday. Two priorities were on plan and one missed by 12%. We need approval for a second data team."
3. **VP plan with no scorecard (Mode B):** "I'm the VP for the lending line. Run Q2 planning. I don't have last quarter's numbers yet, so use placeholders where you need them."
