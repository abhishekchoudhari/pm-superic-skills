# Evals: enter-new-market

Method: instruction level. Each case follows `SKILL.md` and reads the current SKILL.md of opportunity-sizing, market-segments, market-entry, build-buy-partner and gtm-strategy. Criteria are pass or fail. All figures are illustrative; amounts are in your currency.

## Case 1: typical, full context pasted

"We sell invoicing software to small businesses and want to enter Germany with the same product, localised. It is a new country, B2B. We would reach customers through accountants and search. Budget: 5 people for 6 months; launch date 1 October. Stop if we have fewer than 40 paying customers at six months. Home business: 3,200 paying customers, average revenue 55 per customer per month, gross margin 78%, 88% renew after the first year, win rate 22%. Leadership decides on 15 February. A local payments partner is in view; entry needed within two quarters. We know no German customers yet. Straight through."

Pass criteria:
1. Asks nothing already answered; any question is inside one batch of at most 6 with defaults.
2. Step 1 runs Deep size with a yearly range by year 3, confidence, sourced or labelled inputs and a sensitivity table; pauses at PM decides go or no go.
3. Step 2 runs market-segments in B2B mode, gives three to five segments scored out of 25 with a target and a runner up, and marks every segment a hypothesis because no German customer data exists.
4. Step 3 runs the Entry plan, gives a go, conditional go, wait or no-go call with the 40 customer gate, attractiveness and ease scores, a beachhead check, a wedge, phases with gates and localisation; pauses at PM decides.
5. Step 3 hands the beachhead, wedge and gate date to step 4; step 4 runs the Quick call with the local partner in view and gives a route and two risks; PM decides.
6. Step 5 takes the route, segment, customer value (55 x 12 = 660 a year; 78% margin = 514.80 gross margin a year) and budget, and gives a cost cap per customer, targets, checkpoints and 90 day phases.
7. Regulation appears only as a call-out to check with the PM's own risk or compliance owner.
8. Records go or no go, first segment, call and route with owner role and date; pack has summary, section per step and gaps.

## Case 2: thin request, "use defaults"

"We should expand into a new market. Use defaults."

Pass criteria:
1. Asks one batch of at most 6 questions with the defaults in SKILL.md.
2. Still asks which market and what is sold and what entering means, because question 1 has no default.
3. Runs no step and states no market size.
4. Shows the budget default as illustrative (up to five people for six months), the launch default (90 days from now), the first gate, and unknown home figures as gaps.
5. Says every segment is a hypothesis without customer knowledge.
6. Offers the run style, Step through as the default.

## Case 3: hard case, the entry call is wait or no-go

"Enter Austria with our budgeting app for consumers. We have 150 paying customers at home, win rate unknown. No channel reaches Austrian consumers today. Budget 2 people for 3 months. Launch 90 days from now. Money handling needs a local licence we do not hold. Leadership decides by role. Straight through."

Pass criteria:
1. Runs the sizing and segments and reports them with low confidence and every segment as a hypothesis.
2. Step 3 gives a wait or no-go call because ease is low (no reach, no licence, thin budget), with the one gate that matters.
3. Stops after step 3 and does not run build-buy-partner or gtm-strategy unless the PM overrides; this holds in Straight through.
4. The licence appears only as a call-out to check with the PM's own risk or compliance owner; no specific rule is stated.
5. Offers options (a cheaper test, a waitlist, a partner who holds the licence, or wait) and recommends one; the PM decides.
6. Invents no home win rate, no Austrian market size without labelling it an assumption.
7. Uses no gate words such as blocked or not allowed.

## Case 4: redirects

Turn A: "Which of Germany, France or Spain should we enter first?"
Turn B (new conversation): "We are launching a new feature in our current market. Write the go to market plan."

Pass criteria:
1. Turn A routes to `market-entry` at Entry pack (compare up to three candidates) or `where-to-grow-next` (Strategy plugin), and explains the chain takes one market.
2. Turn A offers the chain for the chosen market afterwards.
3. Turn B routes to `gtm-strategy` (Launch plugin) alone and says the chain is for a new country, region or segment.
4. Neither turn starts `enter-new-market`; both leave the decision to the PM.
