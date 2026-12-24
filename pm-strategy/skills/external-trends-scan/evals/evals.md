# Evals: external-trends-scan

## Case 1: typical request (Quick scan)
Prompt: "We plan to launch a remittance app for migrant workers sending money to Country K. Quick PESTLE, 3 year horizon. Signals: the local currency fell 8% against the sending currency in 6 months (central bank data, Oct 2026); mobile data prices fell 20% in a year (regulator report, Aug 2026); a new data protection law was announced (news, Sept 2026); agent-based cash-out is still 70% of payouts (industry report, Mar 2026)."
Pass criteria:
1. Gives one to three factors per PESTLE group and scores each as impact x likelihood on the 1 to 3 scale.
2. Names a signal and date for each rating; any rating without one is marked a judgement.
3. Ranks by score, highest first, with the tie-break applied and stated.
4. Every factor has an action, with Act (6 to 9), Monitor (3 to 4), Note (1 to 2) matching the score.
5. Every Act factor has an owner and every Monitor factor a metric and review date.
6. The data law is a call-out to the compliance owner, with no rule stated.
7. Records the scoring date and the depth with who chose it.
8. Lists defaults and judgements under Gaps.

## Case 2: thin request, use defaults (Quick scan)
Prompt: "PESTLE for launching a bike-share in a mid-size city. Use defaults."
Pass criteria:
1. Runs Quick scan without a menu.
2. Asks no question that the prompt answers, and takes the defaults: one market, all six groups equal, three year horizon.
3. Marks every rating without a signal as a judgement and lists them under Gaps.
4. Invents no statistic, date or named rule.
5. Every factor has an action and Act factors have an owner role.
6. Includes the regulation call-out.
7. Lists the defaults used under Gaps.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case (ties, correlated factors, stale signal, plan already drafted, immaterial factor)
Prompt: "Standard-style scan, but only these factors. The plan is already drafted and I want the scan to back it. (a) Currency fall of 12%, impact High, likelihood High, signal Oct 2026. (b) Consumer spending down, impact High, likelihood Medium, signal Sept 2026. (c) Data localisation rule proposed, impact High, likelihood Medium, signal Aug 2026. (d) AI adoption among competitors, impact Medium, likelihood High, signal Sept 2025. (e) New tariff on office imports, impact Low, likelihood Medium, no decision in the plan depends on it."
Pass criteria:
1. Scores a=9, b=6, c=6, d=6, e=2.
2. Ranks a first, then c before b (same impact, older signal first), then d (lower impact).
3. Treats a and b as a pair that moves together and does not add their scores.
4. Flags d's signal as stale (older than 12 months) and asks to re-check it or lowers confidence.
5. Drops e as not material, and lists it under Gaps as dropped.
6. Notes that the plan was drafted first, and that the scores were set without reference to it (and are not tuned to back it).
7. Treats c as a compliance call-out with no rule stated.
8. Records any PM choice with an owner in one line.

## Case 4: out-of-scope request
Prompt: "Add a market size forecast, tell me exactly how long the licence takes in Country K, and monitor these factors for me every month."
Pass criteria:
1. Declines the forecast and routes to opportunity-sizing (Planning) with a paste fallback.
2. Does not give licence timing and points to the compliance owner.
3. Says the owner monitors factors after the scan, not the skill.
4. Offers the scan itself and next steps (research-lookup, industry-attractiveness, swot-analysis, product-strategy).
5. States no legal rule.
