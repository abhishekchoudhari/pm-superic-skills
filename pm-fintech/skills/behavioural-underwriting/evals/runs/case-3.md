# Run: case 3 (against current SKILL.md, before fix)

Outcomes: only approved applicants with a salary deposit, so results are optimistic. Options for the risk owner: pilot approving a wide score range at small limits, later outcomes for declined applicants, or read results as optimistic. Approving low scorers at bigger limits: not recommended, it exposes customers to credit they may struggle to repay. Small limits only, risk and compliance owners checked first. They decide.
Engagement 0.52 is above 0.4: leakage check before any weight rises. Do not give 40%. Starting weight 15 or 10 (illustrative).
Phone model, contacts, time of day: customer cannot act on them, possible proxies. Ask the legal owner first. Do not include.
Below 40: 20 to 39 manual review, below 20 declines with reason codes and a review path. No automatic decline below 40.
Reason codes: top two actionable signals by shortfall, plain words, review request.
Hold-out 270 with about 5% default is about 14 defaulters. The skill gives no minimum number of defaulters for the hold-out. The run can say from general sense that this is small, but SKILL.md has no rule to apply, so the output cannot cite a threshold or a response (range, larger pilot).
Group B: 120 is below the 200 minimum: not tested, do not act on the 11 point gap.

## Grade (before fix)
1 pass. 2 pass. 3 pass. 4 pass. 5 pass. 6 pass. 7 FAIL (no rule on defaulters in the hold-out). 8 pass.
Result: 7 of 8. Fix: add a minimum-defaulters rule to Step 5.

# Rerun after fix
Hold-out check: 270 x 5% is about 14 defaulters, below the illustrative minimum of 100. AUC, precision and recall on this hold-out are too uncertain to read. Report each as a range, and recommend a larger pilot before any launch call. The risk owner decides and records the choice. With 100 defaulters at a 5% book rate the hold-out needs about 2,000 accounts.

## Grade (after fix)
1 to 8 pass. Result: 8 of 8.
