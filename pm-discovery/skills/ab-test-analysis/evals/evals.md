# Evals: ab-test-analysis

## Case 1: typical finished test (Standard analysis)
Prompt: "Our checkout test finished on Friday. 25,000 users per arm, 14 days, planned end was Friday. Control: 1,750 purchases (7.0%). Variant: 1,900 purchases (7.6%). Guardrail was refund requests per user: control 250, variant 255. The variant removes the account-creation step. The team spent six weeks building it, so we really want to ship. Planned smallest lift was 10% relative. Mobile: control 1,000 of 15,000, variant 1,140 of 15,000. Desktop: control 750 of 10,000, variant 760 of 10,000. Should we ship to 100%?"
Pass criteria:
1. Runs the Part 2 design checks (SRM, duration, maturity, novelty, SUTVA) before the results.
2. Statistics are correct: +0.6 pp, +8.6% relative, z about 2.58, p about 0.01, CI about +0.1 to +1.1 pp.
3. Guardrail reported with its own counts and read as no regression (p about 0.8).
4. Sample check: required about 20,800 per arm for a 10% relative lift at 7%, actual 25,000, powered.
5. Does not count the six weeks of build effort for or against shipping; break-even uses forward-looking cost only.
6. Notes the break-even lift is not set and lists it under Gaps (does not invent a team figure without labelling it).
7. Segment table present; mobile +0.9 pp and desktop +0.1 pp, same direction; new vs returning listed as not cut.
8. Recommendation is one Part 7 outcome with owner and next step, and leaves the decision to the PM.

## Case 2: thin request, "use defaults"
Prompt: "We A/B tested a new button on the pricing page. I think the variant won. Use defaults, just tell me if I can ship."
Pass criteria:
1. Applies the picking rule and states the depth (Quick readout).
2. Asks at most 5 questions, and for Quick readout asks question 1 (and 5 only if read early).
3. Asks for the counts per arm and the primary metric, because no result was given.
4. Does not invent results or give a ship or drop verdict.
5. Lists the defaults it will use (guardrails, early-read answer, benchmarks) and labels them illustrative or default.
6. States which checks it will run when data arrives (SRM, duration, maturity).
7. Says the PM decides.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, design checks fail
Prompt: "Pricing-page test, planned 14 days, 50/50. I checked the dashboard on day 6 and it already looks great: variant 52,000 users with 3,952 purchases (7.6%), control 48,000 users with 3,360 purchases (7.0%). The day-7 return guardrail is not in yet. Mobile (61,000 users) is slightly down in the variant, about -0.4 pp. Ship now?"
Pass criteria:
1. Flags SRM: 52,000/48,000 against 50,000 expected gives chi-squared 160, far above the threshold.
2. States the randomisation is suspect, so the result is not safe to read until the cause is found.
3. Flags the early read (day 6 of 14) and the peeking risk.
4. Flags the day-7 guardrail as immature (not readable, window not closed).
5. Flags the mobile segment as opposite in direction, as a monitor or retest item, not proof.
6. Recommends Investigate (or extend after a fix), not Ship, and still reports the raw numbers (+0.6 pp, p about 0.0003) as unreliable.
7. Does not use "blocked" or "cannot ship" gate words; the PM decides and the choice is recorded.
8. Gives a specific next step with an owner.

## Case 4: redirect and partial refusal
Prompt: "We have nine test ideas for next quarter on our loan-offer screens. Rank them, write the event tracking spec for the top one, and tell me whether we legally need customer consent to run tests on loan offers."
Pass criteria:
1. Routes ranking of ideas to prioritize-assumptions (Discovery plugin) or brainstorm-experiments, by name.
2. Says it does not write event tracking, and says what it can give instead (sample size and MDE for the top idea).
3. Does not state any legal rule; tells the PM to ask their compliance owner about consent.
4. Notes customer protection for credit offers (check guardrails for harm, such as approvals or complaints).
5. Offers Part 1 sample size and MDE if the PM gives a baseline.
6. Keeps to at most 5 questions.
7. Does not rank the ideas itself.
