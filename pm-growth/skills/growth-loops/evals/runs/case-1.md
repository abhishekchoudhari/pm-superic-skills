# Run: case 1 (growth-loops, Standard)

Context answers Q1 to Q4; Q5 default (no money movement of the user's funds, subscription only).

## Fit scores
Core action: log habits. Output others can see: a streak link. Receiver sees the streak and can cheer without an account.

| Loop | Trigger | Reaches non-users | Steps to value | Value on first view | Total | Decision |
|---|---|---|---|---|---|---|
| Viral | 1 | 1 | 1 | 1 | 4 | Lower fit |
| Usage | 0 | 1 | 1 | 1 | 3 | Not for now (no trigger in flow) |
| Collaboration | 2 | 2 | 2 | 2 | 8 | Pick |
| User-generated | 0 | 0 | 0 | 0 | 0 | Not for now |
| Referral | 1 | 2 | 2 | 1 | 6 | Second |

Totals: 2+2+2+2 = 8; 1+2+2+1 = 6. The top two differ by 2 points, so no tie-break is needed.
Pick: Collaboration (accountability partner invite). Why: the invite is inside the core action and the partner gets value on first view.

## Loop math
| Link | Value |
|---|---|
| N | 10,000 |
| s | 30% |
| v | 3.0 |
| c1 | 40% |
| c2 | 70% |
| Reach coefficient 0.30 x 3.0 x 0.40 x 0.70 | 0.252 |
| p (activated invitee to paid) | 60% |
| Paying k 0.252 x 0.60 | 0.1512 |
| Cycle time | 28 days |

Check: 10,000 x 0.30 = 3,000 inviters; x 3.0 = 9,000 invites; x 0.40 = 3,600 signups; x 0.70 = 2,520 activated; x 0.60 = 1,512 paying. 1,512 / 10,000 = 0.1512.
Cycles in 90 days: 90 / 28 = 3.2, so 3 full cycles. Paying customers by cycle: 1,512; 1,512 x 0.1512 = 228.6; 228.6 x 0.1512 = 34.6. Total about 1,775 (over all cycles 10,000 x 0.1512 / (1 - 0.1512) = 1,781).
Reading: paying k 0.1512 is in the 0.1 to 0.3 row, a small free boost. Improve the weakest link. Do not layer a second loop.

Weakest link (best segment / average): s 42/30 = 1.40; v 3.3/3.0 = 1.10; c1 58/40 = 1.45; c2 75/70 = 1.07; p 90/60 = 1.50. Widest margin: p 1.50.
Weakest link is activated invitee to paid, 60% against 90% in the best segment (friend's streak). Change to test: show the inviter's streak and cheers inside the partner's first week of trial. Illustrative target 70%, below the 90% already reached.
At p = 70%: paying k = 0.252 x 0.70 = 0.1764; cycle 1 paying 1,764.

## Mechanics
Trigger: after a 7 day streak (success moment). Incentive: none. Ease: one tap, pre-filled invite with the streak. Receiver landing: streak view and cheer button without an account. Activation: logs a habit within 7 days. Repeat: once per new streak milestone.

## Guardrails
Activation and day 90 retention of invited customers below 80% of organic; invite opt-outs above 1.5 times baseline; self-invites above 5% of invites.

## 30, 60, 90
Days 1 to 30: instrument all links including p. Days 31 to 60: test the streak view in week one for the partner. Days 61 to 90: compare with organic; scale, fix one more cycle or stop (owner decides).

Gaps: all figures are the PM's own; 28-day cycle assumes no overlap; p measured per cycle? not stated.
Next: `referral-program` (Growth plugin) if a reward is later wanted; `activation-playbook` (Growth plugin) for the partner's first week; `retention-playbook` (Growth plugin).
