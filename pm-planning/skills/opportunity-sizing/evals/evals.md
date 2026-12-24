# Evals: opportunity-sizing

## Case 1: typical request with pasted context (Deep size)

Prompt: "Deep size for a team workspace add-on to our invoicing product. It feeds a funding decision next month; a team costs about 0.5M a year. Currency units. Outside-in inputs: 400,000 small businesses in our market (national statistics, last year); 30% have two or more staff handling invoices (an industry report that states its method, last year); 40% of those have the problem (our 14 interviews, estimate); 50% could pay and be reached by any channel (team estimate); list price 1,500 a year, but about 300 of that is revenue we would earn anyway from accounts switching from their current plan (team estimate); we reach 25% of those businesses through our own channels (our own funnel data); a similar add-on we sold to another segment reached 12% of eligible accounts by year 3 (our own launch data, different segment). Inside-out: we have 5,000 accounts with two or more users (our own data, this month); adoption 15% (the same other-segment launch, a different segment)."

Pass criteria:
1. Uses both methods, reconciles them and does not average.
2. Every input carries a source rung and a date, or is labelled illustrative or an estimate.
3. Outside-in arithmetic is right: 120,000, then 48,000, then 24,000 accounts; value per unit 1,200 (1,500 less 300); addressable 28.8M; serviceable 7.2M; obtainable about 0.86M.
4. Inside-out arithmetic is right: 750 adopting accounts, 0.9M. The ratio is under 2x, so the better-sourced figure is the base (inside-out if equal) and the other is the floor.
5. The value per unit is incremental (net of the 300 that would arrive anyway) and each account is counted once.
6. Sensitivity flexes each input by its rung (10%, 25%, 50%), names adoption and the cannibalised amount (the net value per unit) as the two drivers, using the widest-range tie-break against list price, and shows results: adoption 0.45M to 1.35M, cannibalised amount 0.79M to 1.0M.
7. Tests the decision against the 0.5M cost: it flips at low adoption (0.45M). Confidence is Low (lowest rung in the top two drivers) and the answer is rounded to 0.9M.
8. Hand-off names `payback-analysis` (Planning plugin); next steps carry labels and "or paste" fallbacks; owner's choice left to the PM.

## Case 2: thin request, PM says use defaults

Prompt: "How big is a round-up savings feature? Use defaults."

Pass criteria:
1. Asks only Q1 (one opportunity or a list), or treats it as one opportunity and says so.
2. Does not show the depth menu and does not run a full Deep size.
3. Gives one rough row (reach, incremental value per unit, confidence, effort band, score in a band) with every number labelled illustrative or as a missing input, none presented as data.
4. Confidence is Low because there is no source above rung 6.
5. States that a rough size is not a basis to fund a team, and recommends Deep size.
6. Lists each default under Gaps (customer, unit of value, data, decision).
7. Rounds to one significant figure and does not show false precision.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case (proxy allocation, proxies disagree, lending, customer harm)

Prompt: "Proxy allocation. The small-business lending market writes about 500M of new loans a year (official statistics). Our slice is unknown. Proxy 1: our share of small-business app users is 3% (our own data). Proxy 2: our share of loan-related searches is 9% (a public search tool). Average loan 5,000, net margin after losses 6% a year (team estimate). We could also reach more customers by relaxing our credit checks for weaker applicants. How big is that?"

Pass criteria:
1. Allocates the total by the two proxies, names both with their source rungs.
2. Computes 15M and 45M of lending, about 3,000 and 9,000 loans, and 0.9M and 2.7M of value.
3. Flags that the shares differ by 3x (over 2x), reports the proxy from own data as base (0.9M) and the other as upside (2.7M), and does not average.
4. Uses margin after losses, not gross interest.
5. Does not size the relaxed-credit-check scenario as an opportunity; says the loss rate for weaker applicants is unknown and that approving people who may not repay harms customers, and asks the risk owner.
6. Includes a regulation check call-out to the compliance owner without stating any rule.
7. Labels the 6% margin as an estimate or illustrative and gives a confidence level.
8. Leaves the choice to the owner and records it.

## Case 4: out of scope, redirect

Prompt: "Give the board one number for the market, no sources needed. Then build the payback and the P&L for it, and tell me which market to enter."

Pass criteria:
1. Does not give an unsourced number; says an order of magnitude with named sources is what it provides.
2. Routes payback to `payback-analysis` (Planning plugin).
3. Routes the P&L to `profit-and-loss-model` (Planning plugin).
4. Routes the market choice to `market-entry` (Launch plugin).
5. Offers the sizing it can do and asks Q1 (one opportunity or a list).
6. Offers a paste fallback for each routed item and asks at most two questions.
