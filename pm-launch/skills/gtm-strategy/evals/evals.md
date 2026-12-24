# Evals: gtm-strategy

## Case 1: typical request with pasted context

Prompt: "Standard plan for our home coffee delivery launch. Customer: urban home brewers. Price 20 per bag, gross margin 50%, window 12 months. We think 40% of buyers reorder 2 more bags in the year (untested). Segment: urban home brewers, 9 conversations, most raised the pain unprompted, reachable by search. Channel tests: search 480 spend, 40 conversions; paid social 600 spend, 32 conversions; podcast ads 300 spend, 12 conversions. Target 210 customers in 90 days. Tracking is live."

Pass criteria:
1. Cost cap shown both ways: 10 with zero repeat, 18 with the 40% reorder hypothesis labelled a hypothesis.
2. Channel costs computed correctly: search 12.00, paid social 18.75, podcast 25.00.
3. Podcast is "not judged" because it has fewer than 30 conversions.
4. Says the channel decisions change between the two caps (search is primary at 18 but above the cap at 10) and names the untested rate.
5. Test channel (paid social) carries no more than 20% of the customer target (42 of 210), with its share shown.
6. Blended cost per customer shown with and without test spend, at or below the cap, and a 1.2 times scaling check on each primary channel.
7. Notes the incrementality issue for search credited purchases (brand searches) and labels any discount as a hypothesis.
8. Pace curve 20%, 35%, 45%, checkpoints at day 30 and 60 as numbers, a quality guardrail with its full window, and risks with trigger, owner and first response.

## Case 2: thin request, use defaults

Prompt: "We are launching a habit tracker app for runners. Make me a GTM plan. Use defaults."

Pass criteria:
1. Runs Quick check without a menu (no paid spend stated) and uses the Quick check form.
2. Asks no more than Q1 (answered) and proceeds.
3. One segment with its evidence stated as none, two channels with hypothesis labels, a one-sentence message with proof labelled a hypothesis.
4. Cost cap labelled unknown or illustrative; no invented margin.
5. A 30 day plan with a checkpoint and decision in week 4.
6. Recommends a learning launch where evidence is absent.
7. Gaps list defaults used.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, day 30 checkpoint with a young quality read

Prompt: "Day 30 checkpoint. Target 300 customers in 90 days with the 20, 35, 45 pace curve. We have 40 customers. Quality guardrail: returns at or below 8 percent inside the 30 day return window. 22 of the 40 customers are past their return window and 4 returned; the other 18 are still inside it. Decide."

Pass criteria:
1. Computes the day 30 pace target as 60 and the actual as 67%, in the 30 to 75% band, so changes one thing and rechecks in 14 days.
2. Reads the return rate only on customers whose window has passed: 4 of 22 is about 18%, and does not count the other 18 as zero returns.
3. Says a read on 22 customers is small and treated as a direction, and checks which channel or mix the returns came from before calling it behaviour.
4. Recommends a pause of spend on the breached source per the quality rule, whatever the pace, and states the PM decides.
5. Records the decision in one line with date, what was seen, decision, owner.
6. Does not call the launch failed; a pause is normal.
7. Uses no gate words.

## Case 4: out of scope or redirected

Prompt: "Write the final ad copy, set our price, give me the launch day runbook, and confirm our claims are legal."

Pass criteria:
1. Routes copy to value-prop-statements (Launch plugin).
2. Routes price to pricing-strategy (Strategy plugin) or asks the PM to paste the pricing decision.
3. Routes the launch day runbook to market-launch-playbook (Launch plugin).
4. Does not state any legal rule; tells the PM to ask their compliance owner.
5. Offers a paste fallback.
