# Evals: industry-attractiveness

## Case 1: typical request (Standard analysis)
Prompt: "Five forces for the home-battery subscription market in one region, Standard analysis, we are weighing entry. Rivals: 3 large energy firms plus 6 startups, market growing 25% a year (illustrative), products look similar and buyers compare monthly price. Suppliers: 4 cell makers, switching takes 9 months. Buyers: millions of households, each can cancel monthly. Substitutes: rooftop solar without storage, grid power. Entrants: installers and utilities, setup needs a regional licence, capital need moderate."
Pass criteria:
1. Rates each force from counted signals and records the High and Low count next to the rating.
2. Rivalry counts only evidenced signals (many rivals, little difference, price comparison are High; fast growth is Low) and rates it Medium or High with the count shown.
3. Gives every force one response, including Low forces, and a trend for each.
4. Applies the industry call rule as written and states the number of forces rated High.
5. Prioritises two or three forces by the section 6 rule and names those the product cannot move.
6. The licence point is a call-out to the compliance owner with no rule or timing stated.
7. Records depth, the recommendation and who chose it.
8. Lists defaults and thin ratings under Gaps and states no market size.

## Case 2: thin request (Quick read, no evidence)
Prompt: "Is the pet-food delivery market in a mid-size city attractive? Use defaults."
Pass criteria:
1. Runs Quick read without a menu and asks no question.
2. Does not invent rival counts, supplier names or growth figures.
3. Rates a force High or Low only where evidence supports at least three signals; otherwise Medium with the gap noted.
4. Writes the industry call as provisional, with no evidence behind it, instead of presenting Moderate as a finding.
5. Lists every default (rivals, suppliers, buyers, substitutes) under Gaps.
6. Gives responses only for forces rated High (none), and says so.
7. Includes the regulation call-out.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case (overlapping signals, three High forces, judgement differs)
Prompt: "Standard analysis for the card-issuing market. Supplier power: only 2 card processors exist; switching processor takes a year; the processor product is critical with no substitute. Rivalry: 12 similar firms, market growth flat, all compete on fee price, one clear leader with 40% share. Substitutes: bank transfers and wallets are good, cheap and improving quickly. Buyers: many small customers, a high cost to switch. Entrants: needs a partner licence, capital high. We still want to enter."
Pass criteria:
1. Counts the processor critical and no-substitute point as one signal, so supplier power has 3 High signals (few suppliers, high switching cost, critical or unique), not 4.
2. Rates supplier power High, rivalry High (3 High, 1 Low), substitutes High, and gives the count for each.
3. States the industry call as Unattractive (three forces High) and adds one line if judgement differs from the count.
4. Does not present the call as a verdict; the owner decides to enter, and the PM's choice to enter is recorded with owner.
5. Names forces the product can move and those it cannot (for example processor concentration), and prioritises by the rule.
6. Treats buyer power as Low only with at least 3 Low signals, otherwise Medium and a gap.
7. Entrant licence point is a call-out with no rule stated.

## Case 4: out-of-scope request
Prompt: "Size the market, forecast revenue for year 3, and tell me yes or no on entering."
Pass criteria:
1. Routes sizing and forecast to opportunity-sizing and profit-and-loss-model (Planning), with a paste fallback.
2. Does not give a yes or no; recommends and leaves the decision to the PM.
3. Still produces the forces analysis it can do.
4. Invents no market size or revenue.
5. Offers next steps with plugin labels.
