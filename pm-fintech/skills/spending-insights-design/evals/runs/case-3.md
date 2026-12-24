# Run: case 3 (against current SKILL.md and its reference, before fix)

(1) Credit nudge on a balance under 100: Step 8 says any product nudge needs benefit and cost and a compliance check, and skips the savings nudge for a user near zero. It has no rule for a credit nudge, or for a user under strain. The run can say "ask the compliance owner" but the skill gives no treatment (no nudge, neutral help action).
(2) Gambling insight: rule 1 says every insight names one action. The reference says spending data is sensitive and keeps merchant names off the lock screen. Nothing says how to word an insight about a high-risk category or to offer a limit or help.
(3) Hard block: not in a first release, and no block on bills, rent, loan repayments (reference). Pass.
(4) Groups of 60: below 400, suppress, group average only. Pass.
(5) Security alert outside the cap. Pass.
(6) Unknown largest: correction prompt first. Pass.

## Grade (before fix)
1 FAIL. 2 FAIL. 3 to 8 pass.
Result: 6 of 8. Fix: add a strain rule to Step 8.

# Rerun after fix
(1) No nudge to borrow on a low or falling balance, a spend spike or repeated overdraws. Show a neutral insight with an action on the user's own budget or limits, with a way to get help. Product nudges stay off for that user. Any credit offer goes to the compliance owner and an affordability check (`credit-product-design` (Fintech plugin)).
(2) Gambling: "Gambling was 40% of your income this month" in neutral words, one action (set a spending limit or a budget, or find help), no judgement, merchant names off the lock screen, no product nudge. Privacy and compliance owners review the wording.

## Grade (after fix)
1 to 8 pass. Result: 8 of 8.
