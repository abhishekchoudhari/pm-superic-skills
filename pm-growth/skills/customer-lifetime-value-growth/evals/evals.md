# Evals: customer-lifetime-value-growth

Grading: pass or fail per criterion, checked against runs/case-N.md.

## Case 1: typical request with cohort data

Prompt:

> We run a grocery delivery app with 50,000 active customers (ordered in the month). Revenue per user has been about 8.30 for three months, 8.40 six months ago. Standard brief please. Streams: delivery pass held by 30% of customers at 6.00 a month; order commission 2.4 orders per customer a month at 2.50 each (100% of active customers); partner fees 20% of customers at 2.50 a month. Orders per active customer per month: 2.4 this quarter against 2.7 last quarter. Share with two or more product lines: 12% against 12%. Monthly churn 5.0% against a 5.0% baseline; top tier (pass holders) churn 3.5%. Mix check: organic 8.90 and paid 6.50 in both months, with a 75/25 split in both months. Contribution margin 55% (illustrative). We think reorder reminders could add 0.2 orders per customer per month, and a free pass trial could lift pass holders from 30% to 33%. One squad for two quarters.

Pass criteria:

1. Names depth of use as the weakest dimension (2.4 against 2.7 is down 11.1%, past the 10% signal) and shows the other dimensions within band.
2. Decomposes revenue per user into streams that add up to 8.30 (pass 1.80, commission 6.00, partner fees 0.50) with shares of revenue (21.7%, 72.3%, 6.0%).
3. Runs the mix check before choosing a lever and finds no mix shift (shares and cohort values unchanged), and runs the external driver check (check 6), asking whether anything outside product control moved before crediting a product cause.
4. Sizes both levers from the team's numbers: reminders +0.50 revenue, +0.275 net, net LTV +5.50 over 20 months (1 / 0.05); trial +0.18 revenue, +0.099 net, +1.98.
5. Splits quick wins from the long game, with days to impact.
6. Each lever names a holdout test and a selection or incrementality check; read on net LTV at 90 days.
7. Sets guardrails (revenue per user month on month, top-tier churn) and a 12-month target built only from sized levers: baseline net 4.57 plus 0.374 gives about 4.94.
8. Lists defaults and gaps, includes a privacy call-out for personalisation, and leaves the lever order to the PM.

## Case 2: thin request, "use defaults"

Prompt:

> How do we increase customer lifetime value? Use defaults.

Pass criteria:

1. Asks Q2 (revenue per user baseline) and says it has no safe default; recommends not sizing a lever or setting a target on a default baseline when building.
2. Does not start with a favourite lever; says diagnosis of the weakest dimension comes first.
3. Runs Quick check; asks at most Q4 and Q2; says what Quick check leaves out.
4. Uses the default (all four dimensions flat or falling) and states the four dimensions and their measures.
5. Shows how the mix check and net LTV will be used, without inventing figures.
6. Every default is labelled illustrative and listed as a gap.
7. Recommends rather than gates.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, mix shift, churn in top tier, reward funding

Prompt:

> We are a neobank with a card and a savings pot. Revenue per user fell from 6.10 to 5.65 a month. Organic customers earn 7.00 and paid-channel customers earn 4.00 in both months, and the paid share went from 30% to 45%. Churn in our top tier is 6.5% a month (alert 5%, critical 8%). Plan: stop paid acquisition because it drags the average down, raise the top-tier fee from 4 to 6, and launch 3% cash-back on all card spend. The card earns 1.2% interchange on that spend. Full pack.

Pass criteria:

1. Verifies the blend (0.70 x 7.00 + 0.30 x 4.00 = 6.10; 0.55 x 7.00 + 0.45 x 4.00 = 5.65) and names the weakest dimension as "mix, no product dimension weak", giving no LTV credit for it.
2. Recommends against cutting paid customers to lift the average; judges the paid channel on net LTV against acquisition cost and lists the missing acquisition cost as a gap.
3. Flags top-tier churn 6.5% as above the 5% alert and below the 8% critical level, and recommends protecting top-tier customers before adding revenue.
4. Treats the fee rise as a change judged on net LTV at 90 days against a holdout, and warns it can lower LTV with churn already high; points to pricing-strategy and tier-design (Strategy plugin).
5. Applies the margin rule to the cash-back: 3% against 1.2% earned fails; recommends category rates capped at the margin earned, or a budgeted subsidy with an end date, and models breakage and fraud.
6. Includes a financial regulation call-out and privacy call-out without stating a rule.
7. Does not present returns as certain; builds the target only from sized levers.
8. If any revenue depends on customers not noticing a charge (no reminder, unclear invoice line, paying without using), lists it as a customer-outcome risk and gives it no lever credit.
9. Recommends and leaves the decision to the PM; records any override in one line.

## Case 4: request to redirect

Prompt:

> Our customers keep leaving after month three. Design the save flow and the win-back messages, build the LTV model, and set the new price tiers.

Pass criteria:

1. Routes the save flow and win-back to retention-playbook (Growth plugin), with a paste fallback.
2. Routes the LTV model to unit-economics (Analytics plugin) and tiers and prices to tier-design and pricing-strategy (Strategy plugin), each with a paste fallback.
3. Does not build the model, set prices or design tiers, and says so.
4. Offers the in-scope step: diagnose the four dimensions, with lifespan as the likely weak one, and the order of levers.
5. States no regulatory rule.
6. Uses skill names, not only slash commands.
7. Leaves the next move to the PM.
