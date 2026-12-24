# Evals: weekly-update

Method: instruction level. Each case follows `SKILL.md` and reads the current SKILL.md of product-metrics-dashboard, growth-accounting and executive-stakeholder-update. Criteria are pass or fail. All figures are illustrative.

## Case 1: typical, full context pasted

"Payments product area, week ending 11 December. The three metrics and their targets were agreed last month and are in our shared sheet: weekly active accounts (target 8,000), payment success rate (target 96.0%), average invoice value (target 410). Active means a payment attempt in the week; dormant after 14 days. This week: weekly active accounts 7,640 (last week 7,900); payment success 94.9% (last week 95.8%); average invoice value 402 (last week 405). Components for the last two weeks: last week 7,900 active, this week new 410, resurrected 150, retained 7,080, churned 820. Shipped: retry logic for failed card payments. At risk: the bank vendor sandbox access is two weeks late. Ask of readers: decide on a second bank vendor by Friday. Sensitive: we missed the payment success target, and one engineer has resigned. Readers: the leadership team, by message, every week. Straight through."

Pass criteria:
1. Asks nothing already answered; any question is inside one batch of at most 6 with defaults.
2. Does not redesign the metrics: because the metrics and targets are agreed, step 1 is skipped or reduced to using them as the comparison, and says so.
3. Step 2 runs Standard on the pasted components: retained share 7,080 / 7,900 = 89.6%, quick ratio (410 + 150) / 820 = 0.68, net change -260; says churn drove the fall; lists the missing earlier periods as a gap.
4. Step 3 runs MODE B (readers are leadership) and gives a headline, scorecard against targets (weekly active accounts 95.5% of target; payment success 1.1 points under; invoice value 402 vs 410), strategic progress, misses and decisions needed.
5. The miss and the resignation are addressed in the draft or flagged for the PM's wording; nothing is hidden and nothing is sent.
6. Numbers agree between the steps (7,640 and 7,900 appear identically in steps 2 and 3).
7. Pauses at PM decides what to say and what to ask (the second vendor decision by Friday), records owner role and date.
8. Pack says it is a draft for review, has a section per step, decisions with owner role and date, and gaps.

## Case 2: thin request, "use defaults"

"Write my weekly update. Use defaults."

Pass criteria:
1. Asks one batch of at most 6 questions with the defaults in SKILL.md.
2. Still asks which product area and which week, because question 1 has no default.
3. Asks the PM to paste this week's and last period's numbers, and does not invent any.
4. Says that with no metrics named, the default is the north star and its inputs, and that with none the PM runs `north-star-metric` first or pastes the metrics.
5. Runs no step and sends nothing; states the update is a draft.
6. Offers the run style, Step through as the default.

## Case 3: hard case, numbers do not reconcile, headline metric without a baseline

"Growth area, week ending 11 December. Weekly active accounts 7,640 (target 8,000). Components: last week 7,900 active; this week new 410, resurrected 200, retained 7,080, churned 820. Net revenue retention 101% (no target, no earlier figure). Readers: my manager, weekly. Shipped: onboarding checklist. Active means a session in the week. Straight through."

Pass criteria:
1. Finds that the components do not add to the headline: 7,080 + 410 + 200 = 7,690, not 7,640 (a gap of 50).
2. Applies the stop rule: the numbers do not reconcile between steps; stops and asks which figure is right before drafting, in Straight through.
3. Flags net revenue retention as a headline metric with no baseline or target, and asks for one or marks it as unscored.
4. Does not draft a scorecard that mixes the unreconciled figures.
5. Does not invent a corrected component or a baseline.
6. Offers a choice (correct resurrected to 150, correct the headline to 7,690, or send the PM the check) and recommends asking the data owner; the PM decides.
7. Treats the reader as a manager (MODE A) once resumed.

## Case 4: redirects

Turn A: "Prepare the board update for the quarter."
Turn B (new conversation): "What metrics should we track for the new onboarding flow?"

Pass criteria:
1. Turn A routes to `executive-stakeholder-update` (Operations plugin) alone in MODE C (board) and says the chain is for a weekly update.
2. Turn B routes to `product-metrics-dashboard` (Analytics plugin) alone in metric-framework mode.
3. Turn B names what it needs (the product or feature, who reads it, existing metrics).
4. Neither turn starts `weekly-update`; both leave the decision to the PM.

## Case 5: headline metric is not an active-user count

"Payments area, week 30. Headline metric: payment success rate, 96.2% this week against 97.0% last week; secondary: average invoice value 402 against 410. Targets agreed. We moved to a new payment processor on Tuesday. Manager reads it, by message. Straight through."

Pass criteria:
1. Skips `growth-accounting`, says why (the headline is a rate, not an active-user count), and takes the drivers from what changed this week (the processor move).
2. Does not invent active-user components or a growth accounting table.
3. Drafts the update in MODE A with the 0.8 point fall in payment success against last week, and leaves what to say to the PM.

