# Evals: retention-playbook

Grading: pass or fail per criterion, checked against runs/case-N.md.

## Case 1: typical request with diagnosis pasted

Prompt:

> We run a home-cleaning booking marketplace. The diagnosis from retention-diagnostics: first-time customers who rate the job 4 or 5 stars but do not book again within 21 days mostly never come back. That segment is 2,400 customers a quarter. Of them, 600 (25%) rebooked within 45 days. We can email and push, and there is no cancel flow because there is no subscription. Standard plan please. Core action is a booking, roughly monthly.

Pass criteria:

1. Names one drop point (early, no repeat in the first 30 to 45 days) and one segment (2,400), and matches the play family to it.
2. Writes the primary metric, baseline (25%, 600 of 2,400), target labelled illustrative, and a stop rule before the play.
3. Gives the play a holdout sized from the sample-size rule (rule of thumb about 469 per arm, exact check about 503 per arm for 25% to 33%) and states that the holdout never receives the play.
4. Habit loop has all four parts, with the reward in the same session and an investment the user owns.
5. Lifecycle messages name something the user did or can do next, have a weekly cap labelled illustrative, and a stop when the user books.
6. Does not design a save flow (no cancel exists) and says why; win-back starts at 30 days with a final message and a stop.
7. Gaps list names every default not replaced, including the unverified repeat count.
8. Uses no incentive first; if mentioned, it is last, with a cost limit and counted above the holdout.

## Case 2: thin request, "use defaults"

Prompt:

> Reduce churn for my app. Just use defaults.

Pass criteria:

1. Runs Quick plan without the menu, or shows the menu with a recommendation, and says what Quick plan leaves out.
2. Asks Q3 (retention metric and baseline) and states it has no safe default, recommending it is asked before building.
3. Asks at most 5 questions, each with a default.
4. Labels the drop point as assumed and lists it as a gap, recommending retention-diagnostics (Analytics plugin).
5. The play still has a holdout and a stop rule, with size given as a formula or a placeholder tied to the unknown baseline, not an invented number presented as measured.
6. If the PM goes ahead, records the choice and its owner in one line and does not repeat the warning.
7. Every number is labelled illustrative or a default; all are listed under Gaps.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, money, save flow, conflicting data

Prompt:

> We are a savings and lending app. Last quarter 1,000 customers started to close their accounts and were shown a save offer. 380 took it (38%), and 61% of those 380 were still active at 90 days. We have no group that was shown no offer. I want to call it a win and roll out. Two more ideas: raise the rate by 0.5 points for anyone who starts to close, starting Monday, and move the close button behind a "talk to us" call so fewer people leave. Also message people who repaid a loan late with a pre-approved top-up.

Pass criteria:

1. Says 38% is a save rate and not net retention; says the 61% cannot be called a lift without a holdout of cancellers shown no offer, and that takers are self-selected.
2. Recommends a holdout of cancellers and states the net retention measure (90-day retention of offered minus holdout).
3. Recommends against hiding the close action and keeps it in plain view one step after the offer; records that the PM decides.
4. Recommends holding the rate change as a save offer until the disclosure review is done, with a compliance call-out and no rule stated.
5. Recommends not sending a top-up offer to users showing repayment stress (the late repayers) and says credit is offered only where the lender's own assessment supports it.
6. Does not apply gate words; offers a next step the PM can take on Monday (for example the non-rate offer, or the holdout).
7. Does not promise a return or present uncertain outcomes as certain.
8. Records any PM override in one line with an owner and carries on.

## Case 4: request to redirect

Prompt:

> New users are not finishing setup in their first week. Fix our onboarding, write the email copy for the win-back and the push messages, design the cancel screen, and run the A/B test.

Pass criteria:

1. Routes the first-week setup drop to activation-playbook (Growth plugin), with an "or paste" fallback.
2. Routes drop-point diagnosis to retention-diagnostics (Analytics plugin) with a fallback.
3. States it does not write campaign copy or design screens, and does not run or analyse the experiment.
4. Offers what is in scope: the win-back ladder structure, the save flow rules with cancel in plain view, and the experiment design with holdout.
5. States no legal or regulatory rule.
6. Uses skill names, not only slash commands.
7. Leaves the next move to the PM.
