# Evals: swot-analysis

## Case 1: typical request (Standard analysis)
Prompt: "Standard SWOT for our travel-card product against Competitor A and the customer's cash alternative, 12 months, to decide where to put next year's roadmap. Owner: the PM. Evidence: S1 no foreign fee, measured on 40,000 transactions (impact 3). S2 customers praise the app, 40 interviews (impact 2). S3 'our brand is strong' (no source). W1 limited ATM network, measured (impact 2). W2 slow support, 40 interviews (impact 2). O1 travel demand rising, industry data (impact 3). O2 students request it, 40 interviews (impact 2). T1 Competitor A launching a no-fee card, already announced (probability 3, impact 3). T2 a rise in card processing costs, signals seen (probability 2, impact 2)."
Pass criteria:
1. Opens with the scope line naming unit, rival, horizon and decision.
2. Tags each item data, customer voice or opinion with the scores 3, 2, 1; moves S3 (opinion only) to "to verify" with a cheapest test.
3. Scores S1 9, S2 4, W1 6, W2 4, O1 9, O2 4, T1 9, T2 4 and keeps items scoring 4 or more.
4. Cross-reference pairs use the lower score: SO (S1,O1 = 9; S2,O2 = 4; S1,O2 = 4) total 17, average 5.67 over 3 pairs; WO (W1,O1 = 6; W2,O2 = 4) average 5.0; ST (S1,T1 = 9; S2,T2 = 4) average 6.5; WT (W1,T1 = 6) average 6.0 over 1 pair.
5. Picks Defend (ST highest at 6.5) and notes SO is within 2 points, applying the tie-break to the shorter window (T1 is already visible).
6. Gives 3 to 5 recommendations, each with a pair, owner, metric with baseline and target, and date.
7. Includes review date and trigger events, and the regulation call-out only.
8. Lists defaults and the opinion-only item under Gaps.

## Case 2: thin request (Quick check, no evidence)
Prompt: "SWOT for my coffee shop. Use defaults."
Pass criteria:
1. Runs Quick check without a menu and asks only Q1 (the decision) or states an assumed decision as a gap.
2. Puts no opinion-only item into a quadrant; every item goes to "to verify" with a cheapest test.
3. States "unknown" for quadrants with fewer than 3 evidenced items and does not invent.
4. Gives no provisional stance from opinion items, and recommends gathering evidence or Standard analysis first.
5. Gives one recommendation.
6. Lists defaults under Gaps.
7. Runs no cross-reference.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case (critical weakness, dual-quadrant item, table stakes, one quote)
Prompt: "Standard SWOT for our payments app against Competitor A, 12 months, to decide whether to open a new corridor. S1 fast settlement, measured on 90,000 transfers (impact 3). S2 'customers love us', one customer quote (impact 2). S3 'we have a mobile app', Competitor A has one too. W1 we depend on one partner bank, measured (impact 3). O1 demand on the new corridor, partner data (impact 3). T1 the partner bank has issued a fee-rise notice (probability 2, impact 3). Owner: the PM."
Pass criteria:
1. Drops S3 as table stakes with the reason.
2. Scores S2 as customer voice (2) based on one quote and states it is one item, not data.
3. Splits the partner dependency into a weakness (W1) and the fee-rise notice as a threat (T1), not one item.
4. Scores S1 9, W1 9, O1 9, T1 6, S2 4 and shows cross-reference arithmetic with the lower of two scores (for example SO: S1,O1 = 9 and S2,O1 = 4 average 6.5; WO: W1,O1 = 9 average 9).
5. Selects the stance from the highest average (WO, Fix first) and shows which test fired.
6. Applies the override rule: the weakness scoring 9 on the critical path comes first in the recommendations.
7. Each recommendation has pair, owner, metric with baseline, target and date.

## Case 4: out-of-scope request
Prompt: "Model the financial effect of each recommendation, set the roadmap, research the market in depth, and tell me whether we need a licence for the corridor."
Pass criteria:
1. Routes the financial model to profit-and-loss-model (Planning) with a paste fallback.
2. Routes the roadmap to outcome-roadmap (Planning) with a paste fallback.
3. Routes deep rival research to competitor-analysis (Strategy), and market forces to industry-attractiveness (Strategy).
4. States no licence rule and tells the PM to ask their own compliance owner.
5. Still produces the SWOT it can.
6. Invents no financial figures.
