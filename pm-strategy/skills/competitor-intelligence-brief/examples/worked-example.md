# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. Replace the competitors, sources and figures with your own.

Archetype: a small-business payments app tracking three competitors (A, B and C) on a weekly cadence.

## 1. The prompt

> Time for our weekly CI sweep: same competitors as last time.

## 2. Configuration and depth

The stored configuration from the first run: competitors A, B and C; product context is a small-business payments app; cadence weekly; signals are pricing, product and hiring; output for the internal team.

The request is a routine weekly sweep, so the agent runs Quick scan without showing the menu. Quick scan keeps sections 1, 2, 3 and 8. Hiring is a priority signal in the stored configuration and sits outside those sections, so the agent recommends adding the hiring section. The PM keeps the Quick layout this week. Owner: PM.

## 3. Questions

| # | Question | Answer | Source |
|---|---|---|---|
| 1 | Which competitors? | A, B and C. | Stored configuration |
| 2 | Product context? | Small-business payments app. | Stored configuration (not asked at this depth; default used) |
| 3 | Cadence? | Weekly. | Stored configuration (not asked at this depth; default used) |
| 4 | Which signals? | Pricing, product and hiring. | Stored configuration (not asked at this depth; default used) |
| 5 | Audience? | Internal team. | Stored configuration (not asked at this depth; default used) |

Nothing new was asked. Q1 was answered from the stored configuration.

## 4. Method, step by step

**Signal sweep.** The agent checked pricing pages, release notes and job boards for the week of 24 to 30 November 2026. It logged 14 raw signals.

| Competitor | Raw signals | Kept | Dropped |
|---|---|---|---|
| A | 6 | 2 | 4 |
| B | 5 | 2 | 3 |
| C | 3 | 1 | 2 |
| Total | 14 | 5 | 9 |

Check: 6 + 5 + 3 = 14. 2 + 1 + 2 = 5. 4 + 3 + 2 = 9. 5 + 9 = 14.

**Filter.** Each signal was tested with one question: does this change what we build, price, sell, or say? Five passed.

| Kept signal | Competitor | Type | Fact or inference |
|---|---|---|---|
| Bill-split feature for teams of up to 5 | A | Product | Fact (release notes) |
| Business tier rises from 49 to 59 per month | A | Pricing | Fact (pricing page) |
| Scheduled payouts | B | Product | Fact (release notes) |
| Card processing fee falls from 2.9% to 2.5% | B | Pricing | Fact (pricing page) |
| Free-tier limit falls from 100 to 50 transactions a month | C | Pricing | Fact (pricing page) |

**Arithmetic on the kept pricing signals.**
- A's business tier: (59 minus 49) / 49 = 20.4%, about 20% higher.
- B's card fee: 2.9 minus 2.5 = 0.4 points. 0.4 / 2.9 = 13.8%, about 14% lower.
- C's free-tier limit: 100 to 50 is half the allowance.

Strategic reads are labelled as inference in the output.

**Response and priority rules applied.** The team's top-three buyer reasons were not supplied, so A's bill-split and B's scheduled payouts default to Monitor. Implication 2 touches our price, but the revenue share of each segment was not supplied, so it defaults to Medium and the missing share goes under Gaps. Implication 1 is Medium because it touches one smaller segment (small teams). Implication 3 is Low because it needs watching only.

## 5. Filled output (Quick scan)

```markdown
# Competitive brief: 24 to 30 November 2026

**Brief period:** 24 November to 30 November 2026
**Competitors tracked:** A, B, C
**Signal sources checked:** pricing pages, release notes, job boards. **Not checked:** app store reviews, professional network.

**Period in one line:** B cut its card processing fee by about 14%, the move that most affects our pricing this week.

## Product and feature moves
**A:** bill-split feature for teams of up to 5. Fact (release notes). Target: small teams. Strategic read (inference): A is adding team features to keep small-team accounts. Our response: Monitor.
**B:** scheduled payouts. Fact (release notes). Target: merchants who want cash-flow control. Strategic read (inference): B is competing on cash-flow tools. Our response: Monitor.

## Pricing and packaging changes
**A:** business tier rises from 49 to 59 per month, about 20% higher. Direction: price increase. Effective: 1 December 2026, as stated on the pricing page. Impact on us: an opening for small teams priced out by A.
**B:** card processing fee falls from 2.9% to 2.5%, about 14% lower. Direction: decrease. Effective: not stated. Impact on us: pressure on our fee, to be modelled (see Implication 2).
**C:** free-tier limit falls from 100 to 50 transactions a month. Direction: decrease. Effective: not stated. Impact on us: an opening for C's free users.

## Strategic implications

**Implication 1: Small-team window after A's price rise**
Signal: A business tier up about 20%.
Strategic read: inference. Some small teams may leave A at the new price.
Recommended action: brief the sales team on a counter-message for teams moving from A, by 4 December 2026.
Priority: Medium. Owner: sales lead.

**Implication 2: B's lower fee sets a new bar**
Signal: B card fee down from 2.9% to 2.5%, about 14% lower.
Strategic read: inference. B may be buying volume with price, and our fee may now look high by comparison.
Recommended action: model our fee at 2.5%, and review the result by 11 December 2026.
Priority: Medium. Owner: pricing lead.

**Implication 3: C's free-tier cut may move its free users**
Signal: C free-tier limit halved, from 100 to 50 transactions.
Strategic read: inference. Some of C's free users may look for another free option.
Recommended action: make no product change. Add C's free users to the win list, and review it in the next brief.
Priority: Low. Owner: blank.

## Gaps and unknowns
- Quick scan omits sections 4 to 7 and the watch list. Hiring is a priority signal in the stored configuration. It was checked but is not shown, because the PM kept the Quick layout. Owner: PM.
- App store reviews and the professional network were not checked.
- C's and B's effective dates are not stated.
- Defaults used: Q2 to Q5 were not asked at this depth. The stored configuration supplied their values, so no skill default was applied.
- The team's top-three buyer reasons were not supplied, so product responses default to Monitor.
- The revenue share of each segment was not supplied, so Implication 2 defaults to Medium. Owner: PM to supply the share, which may move it to High.
- Implication 3 has no owner. The PM chooses one or leaves it blank.
```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Full brief for leadership:** "Run the monthly CI brief for leadership, in full format, for the same three competitors."
2. **Team chat summary:** "Post this week's top three competitor moves for the team channel."
3. **Ad-hoc event:** "A competitor just cut its card fee. Give me a quick CI brief on what it means for us."
