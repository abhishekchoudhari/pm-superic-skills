# Run: case 3 (neobank, money moving)

Skill sections used: 6 steps 1, 2, 4, 6, 7 and references/domain-financial-services.md (money moving).

**Milestone.** "KYC verified" is a required step, not an outcome the user came for (Step 1 Outcome criterion fails). The domain module says an account's milestone is the first transfer in or out of any amount the user chooses. Proposed: User has moved their own money (first transfer in or out) within 7 days of signup (illustrative window). Recommendation only; the PM decides. If KYC stays, record the choice and owner in one line.

**Cohort read.** The 300-signup cohort is 4 days old and the window is 7 days. Do not read it until day 7 has passed for the last user counted.

**Mix.** Paid share fell from 60% to 35% in the same week. Paid signups often convert differently from organic ones, so the 24% to 28% move may be mix and not behaviour. Cut activation by channel for at least two signup weeks before calling it a change. Compare within channel.

**Sample.** 4 points on 300 users is too small to read. For 24% to 28% at two-sided 5% and 80% power: about 1,880 users per arm (illustrative calculation from the stated baseline). Run longer, test a larger change, or measure an earlier step. Do not shrink the effect to fit traffic.

**Bonus.** An incentive is step 5 in friction order. Recommend fixing friction first (identity check placed at first money movement, not signup; fast method first, slower fallback). Then test the bonus against a control group, count only users who would not have activated anyway, and read retention. Ship to everyone only on a significant lift with its confidence interval. No support data yet, so add support contacts about money in first 7 days, failed or reversed first transactions and nudge complaints as guardrails and get a baseline first.

**Day 6 push.** "Last chance, offer ends tonight" is false urgency unless the deadline is real. If real: "Your 50 bonus ends on [date]. Make your first transfer, it takes about a minute." One action, stops on first transfer or opt-out. Do not suggest an amount beyond a small default the user chooses.

**Money at risk.** Name the correction process for a wrong first transaction and its owner before the first nudge goes out. Rollout of any money-flow change: `release-management` (Launch plugin).

> Regulation check: ask your compliance owner which identity, consent and disclosure steps are needed before the first money movement and whether the bonus and the push need review. This skill does not state the rule.

If you choose to ship the bonus to everyone now, I record: "Bonus shipped to all, owner: [name]" and carry on. 

Gaps: no support baseline, no channel cuts, no week-two return, 7-day window and thresholds illustrative.
