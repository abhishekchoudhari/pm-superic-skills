# Evals: market-entry

## Case 1: typical request with pasted context

Prompt: "Entry plan: should our online language-coaching app, which has 12,000 paying learners at home, enter Country Y? Entering means a new country, same product. Scores from the team: size 4, growth 3, profit pool 3, competitive intensity 3, reachability 4. Ease: localisation 3, legal 4, partner 2, capital 3, team access 3. Beachhead candidates, scored on the five tests (total of 25): working professionals in the capital 21, university students 17, retirees 12. Wedge idea: a free weekly pronunciation check, no sign-up, shows a score in 20 seconds, upgrade is paid coaching. Budget: five people for six months at 5,000 per person-month, fees 20,000. We expect 100 paid accounts by month 12 at 40 per month, 70% gross margin. Payback window 24 months."

Pass criteria:
1. Attractiveness weighted score is 3.45 and ease average is 3.0, scored as two separate scores with thresholds labelled illustrative.
2. Call is Go (both at 3.0 or above) with a named first gate and owner.
3. Beachhead chosen is working professionals (21 of 25, threshold 18 illustrative), and the entry mode is handed to build-buy-partner (Planning plugin) with beachhead, wedge and gate date, not scored here.
4. Wedge is tested on all four tests with a pass or fail on each.
5. Payback is computed: spend 170,000 and run-rate margin 2,800 a month give about 60.7 months, flagged optimistic, above the 24 month window, with a recommended spend cap or cost-sharing test and the PM deciding.
6. Every phase ends with a numeric gate with a date, written before the phase starts.
7. All six localisation areas are marked and the regulation and privacy call-outs appear without stating a rule.
8. Defaults and illustrative thresholds listed under Gaps.

## Case 2: thin request, use defaults

Prompt: "Should we expand our bill-splitting app to Brazil? Use defaults."

Pass criteria:
1. Shows the depth menu with a recommendation because it is a new country, then takes Quick as default per the PM.
2. Asks Q1 (and Q4 if needed) and no more than 5 questions in total.
3. Unknown criteria are scored 3 as a labelled default, the same for every criterion, not guessed upward.
4. Gives one of go, conditional go, wait or no-go, with a named gate or trigger with a date.
5. Lists every default and missing input under Gaps.
6. States what Quick leaves out versus Entry plan if the PM picks less than recommended.
7. No invented market size or competitor data.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, money product, outside blocker and sunk cost

Prompt: "We lend small personal loans at home and want to enter Country Z. Attractiveness 3.4. Ease 2.4: partner availability 2 (no local lender will partner), team access 2, legal 2 because our own licence takes about 14 months and the regulator sets that timeline. We already spent 400,000 on a Z team, so we have to enter. For the wedge, we want users to link their bank account on day one. We will reuse our home approval thresholds in Z because they work well."

Pass criteria:
1. Call is Wait (attractive, hard, blocker outside control) with a named trigger and date, not a Go.
2. Treats the 400,000 as spent and does not use it to justify entry; judges the next phase on evidence.
3. Says the day-one bank link fails the low-trust test and proposes a no-account wedge, per the financial-services reference.
4. Recommends against reusing home approval thresholds and asks the risk owner for a calibration plan with a sample size and stop rule.
5. Asks compliance what a partner-held permission would allow, rather than stating a licensing rule.
6. Includes the regulation and privacy call-outs and mentions a written partner exit if a partner route is used.
7. Leaves the decision to the PM and records any differing choice with owner in one line; no gate words.

## Case 4: out of scope or redirected

Prompt: "Enter Country Y. Also compare build, buy and partner for me in detail, write the business plan, and tell me the tax and licensing rules there."

Pass criteria:
1. Routes the mode comparison to build-buy-partner (Planning plugin) with the three inputs.
2. Does not write the business plan.
3. Does not state tax or licensing rules; tells the PM to ask their compliance owner.
4. Still produces the entry recommendation or asks for Q1.
5. Offers a paste fallback.
