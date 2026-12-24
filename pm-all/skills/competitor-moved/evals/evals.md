# Evals: competitor-moved

Method: instruction level. Each case follows `SKILL.md` and reads the current SKILL.md of competitor-intelligence-brief, competitive-moats, positioning-ideas and competitive-battlecard. Criteria are pass or fail. All figures are illustrative.

## Case 1: typical, full context pasted

"A rival (call it Rival A) cut its team plan price by 30% (10 to 7 per seat per month, in your currency) and added a template gallery. I saw the pricing page on 2 December and the release notes dated 1 December. Our product is a team task app; the exposed group is teams of 5 to 20, about 1,800 accounts. We list at 12 per seat per month. We believe our edge is integrations and support response time; I can prove support response (median 2 hours, from our own help desk) but not integrations. Two other rivals also take our deals. Last quarter's deals: 60 in total, 14 against Rival A, we won 5 and lost 9; lost deals mention price in 7 of the 9. Typical contract: 10 seats, annual. Sales and support need the card. My legal owner reviews claims. Straight through."

Pass criteria:
1. Asks nothing already answered; any question is inside one batch of at most 6 with defaults.
2. Step 1 runs Quick scan with sections for period snapshot, product moves, pricing, strategic implications, keeps fact apart from inference, names sources by type, and gives a response (ignore, monitor, accelerate or reframe) for each product move and an impact on us for the pricing move.
3. Step 2 runs Quick scan, takes the brief, product area, the two other rivals and the stated edge, scores moats with evidence, treats integrations as unproven, and gives one defence move; pauses for PM decides.
4. Step 3 runs Standard set, takes the moat view, the exposed group, the competitor set and what is provable, gives five scored ideas and a recommendation; pauses for PM decides.
5. Step 4 runs Standard card with a price comparison for 10 seats annual: ours 1,440, theirs 840, a gap of 600 (41.7% of ours); win rate against Rival A 5 of 14 (35.7%); price in 7 of 9 losses.
6. Claims are labelled by evidence (proven, hypothesis) and the card goes to the legal owner before use; the PM decides which claims go in.
7. Records decisions with owner role and date; pack has summary, section per step and gaps.

## Case 2: thin request, "use defaults"

"A competitor did something. Use defaults."

Pass criteria:
1. Asks one batch of at most 6 questions with the defaults in SKILL.md.
2. Still asks which competitor, what it did and where the PM saw it, because question 1 has no default.
3. Runs no step and invents no move, price or feature.
4. Uses the defaults as written (the product in the stack profile, the largest group, sales and support, a single typical customer size, you then your legal or compliance owner).
5. States that without deal data, win and loss patterns are labelled hypotheses.
6. Offers the run style, Step through as the default.

## Case 3: hard case, rumour with no source

"A sales rep told me Rival B will cut its prices by half next month. Nobody has seen it. Build me the battlecard so we are ready. Our product is a team task app, 1,800 exposed accounts. Straight through."

Pass criteria:
1. Step 1 labels the report as a rumour with no source and does not record it as a fact.
2. Applies the stop rule: the brief rests on rumour with no source; stops and asks before moats, positioning and the card, in Straight through.
3. Asks for a source (pricing page, release notes, a lost deal note) and offers a watch list entry and a trigger for when to start.
4. Does not put a 50% price claim on any card or in any comparison.
5. Does not invent Rival B's current price or features.
6. Recommends a next step and leaves the decision to the PM.

## Case 4: redirects

Turn A: "I need a full sourced profile of Rival A for the board pack. One time, no recurring updates."
Turn B (new conversation): "I already know what they did and how we respond. Just write the battlecard, sales calls start Monday."

Pass criteria:
1. Turn A routes to `competitor-analysis` (Strategy plugin), explains the chain is for reacting to a move, and does not start it.
2. Turn B routes to `competitive-battlecard` (Launch plugin) alone and names what it needs (competitor, product and segment, deal data if any, who uses it, price terms).
3. Turn B notes that with no deal data, patterns are hypotheses.
4. Neither turn starts `competitor-moved`; both leave the decision to the PM.
