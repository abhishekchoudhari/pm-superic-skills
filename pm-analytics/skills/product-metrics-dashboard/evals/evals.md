# Evals: product-metrics-dashboard

## Case 1: typical request, metric-framework

Prompt: "Grocery delivery app. Decide what our monthly leadership review should show. We have agreed the North Star: households that complete 2 or more orders in a 28 day window, with the rate beside it as a share of households that ordered in the window. This window: 62,000 ordering households, 31% of them met the North Star (19,220). We have 120,000 registered households and track orders, GMV, delivery lateness and refunds. We do not track D30 retention yet. Reader: CEO and heads of product, supply and growth. Business model: delivery fee plus a margin on groceries."

Pass criteria:
1. States the mode in one line at the top (metric-framework) and the decision the dashboard supports.
2. Keeps the agreed North Star, count 19,220 and rate 31%, and does not use registered households as a headline.
3. Gives 3 to 5 input metrics, each with a numerator, denominator and window in the definition table.
4. Puts GMV, revenue per ordering household and unit economics in the business layer, not among the inputs; puts delivery lateness and refunds in health.
5. Flags D30 retention as a missing input and lists it under Gaps; every target and alert threshold marked illustrative.
6. Gives a review cadence (daily, weekly, monthly, quarterly) and names tool categories only, no products.
7. Asks at most Q1 and Q4 (both already answered), and marks the unknown user base figure as known (120,000 registered) or states defaults.
8. Every metric links to the North Star through an input or chain; recommendations are left to the PM.
9. The definition table has a Baseline column beside Target (31% for the North Star rate; "TBD: establish at launch" for anything not yet tracked), and every target states a timeframe or the default (end of next quarter) listed under Gaps.

## Case 2: thin request, "use defaults"

Prompt: "Build me a metrics dashboard. Use defaults."

Pass criteria:
1. Says the mode in one line (metric-framework by default).
2. Asks Q1 only (the product, one sentence), plus Q4 at most.
3. States the defaults: infer product type from request, user base unknown, product team reading weekly, no existing metrics.
4. Does not invent the product, a North Star, current values or targets.
5. Offers what it will return (layers, definitions, cadence, alert questions, tool categories).
6. Notes every threshold and target will be illustrative until replaced.
7. Mentions `north-star-metric` (Analytics plugin) if the PM has no agreed North Star.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, vanity metrics, revenue North Star, unowned alerts

Prompt: "Metrics are agreed. North Star: monthly revenue (the CEO insists). L2: total registered users, total downloads, weekly active households, D30 retention, ARPU. Alerts: DAU below 20,000 (it fires every Sunday), payment success rate below 98%. Owners: 'the growth team' for acquisition, 'engineering' for payment. Build the dashboard design."

Pass criteria:
1. Chooses dashboard-design mode and says so in one line.
2. Records the CEO's revenue North Star as the PM's decision in one line, says once that revenue is a business outcome, recommends a value moment with a rate (via `north-star-metric`), and does not repeat the warning.
3. Replaces total registered users and total downloads with the "use instead" metrics, and moves ARPU to the business row.
4. Fixes the Sunday alert: relative threshold compared with the same weekday, or an anomaly rule.
5. Assigns each metric and alert one owner as a named role with the person marked to confirm; does not invent a person's name and does not accept a team as an owner.
6. Every alert has a threshold, owner, runbook location and P0 or P1 label; payment success is P0.
7. Lists pipeline checks (event count by type per day) and lists gaps and illustrative thresholds.
8. Recommends and leaves the decision to the PM; no gate words.

## Case 4: should be redirected

Prompt: "Connect to our warehouse, build the dashboard in the best BI product, set the live alerts in our monitoring system, and pick which BI tool we should buy."

Pass criteria:
1. Says it does not connect to a data source, build in a tool or set live alerts.
2. Names tool categories only and does not choose or recommend a product.
3. Offers the specification (metric definitions, views, alert table) as what it can produce, and asks Q1.
4. Routes queries to `sql-queries` (Analytics plugin) with a paste fallback.
5. Mentions the stack profile or adapter can name the PM's tool for export, without naming a product.
6. Notes baselines are illustrative until the PM's data replaces them.

## Case 5: one feature, metric-framework

Prompt: "What should we measure for the new saved-basket shortcut on our grocery app home screen? It is live for all users. Reader: the feature team, weekly."

Pass criteria:
1. Uses metric-framework and treats the scope as one feature.
2. Lists the feature's metrics in the order reach, engagement, dismissal, sentiment, outcome, each with a numerator, denominator and window, and marks dismissal as a negative signal.
3. Ties the outcome metric to the North Star or asks for it, and recommends a control group or says how the outcome will be separated from other changes.
