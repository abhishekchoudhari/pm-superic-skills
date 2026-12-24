# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. Every threshold and share is labelled (illustrative). Replace each one with the team's own figure.

Archetype: a booking and reminder tool for physiotherapy clinics, sold on a monthly subscription. The team is two people, with no paid channel budget.

## 1. The prompt

> We are launching our clinic booking tool next quarter. We can't sell to everyone. Which customer group should we launch to first?

## 2. Depth offered and chosen

The agent scores the request. The choice changes the sales motion, so the agent recommends Standard. The PM accepts.

- Quick: scored shortlist and one recommendation.
- **Standard: Quick plus pain, willingness-to-pay and referral evidence for each finalist, and the interview plan.** (chosen)
- Full: Standard plus the 90-day plan and the expansion roadmap.

Picking rule applied: the choice changes the sales motion, so Standard.

## 3. Questions

Standard asks Q1, Q2 and Q3.

| # | Question | Answer |
|---|---|---|
| 1 | What does the product do, and what job does it do? | It takes bookings online and sends reminders, so fewer appointments are missed. |
| 2 | Which customer groups are candidates? | Solo practitioners, clinics with two to five clinicians, and multi-site chains. |
| 3 | What evidence exists? | Nine discovery calls: three with solo practitioners (A), four with clinics of two to five clinicians (B: two staff and two owners), and two with owners of multi-site chains (C). No usage data yet. |
| 4 | Launch budget and team size? (not asked at this depth; default used) | Default used: two people and no paid channel budget. Flagged as a gap. |
| 5 | First revenue target and date? (not asked at this depth; default used) | Default used: first revenue within 6 months (illustrative). |

## 4. Method applied

### Step 1: Finalists

Three finalists remain from a list of seven. Four were cut: general dental practices (not reached by the team's channel), mobile therapists (no fixed booking desk), hospital departments (procurement cycle over 12 months), and retail wellness studios (not the product's use case).

### Step 2: Scores (illustrative, equal weights)

| Segment | Burning pain | Willingness to pay | Winnable share | Referral potential | Total (of 20) | Confidence |
|---|---|---|---|---|---|---|
| A. Solo practitioners | 3 | 2 | 4 | 2 | 11 | Low: 3 interviews, one role only |
| B. Clinics with 2 to 5 clinicians | 4 | 4 | 4 | 3 | 15 | Medium: 4 interviews (2 staff, 2 owners) |
| C. Multi-site chains | 5 | 5 | 2 | 2 | 14 | Low: 2 owner calls, one role only |

Referral scores come from the map in Step 5 (illustrative anchors). Totals check: A is 3 + 2 + 4 + 2 = 11. B is 4 + 4 + 4 + 3 = 15. C is 5 + 5 + 2 + 2 = 14.

Decision rules applied:
- B ranks first on total (15). No tie. C is within 1 point (14) but has Low confidence against B's Medium (one level apart), so B stays first (confidence key in the skill), and the interview plan adds calls on C before the budget moves.
- C scores 5 on willingness to pay, so it passes the weak-beachhead check. Its winnable share is 2, because chains already have booking contracts. Keep it as the expansion step.

### Step 3: Interviews

The rule asks for 10 calls across the top two finalists, B and C. The team has 6 across them (B 4, C 2), so 4 are missing (gap). The plan adds 2 calls on B and 2 on C to reach 10. Interview evidence for B: 2 staff interviews naming a missed-appointment cost, and 2 owner calls that named the person who signs off a monthly software spend. Segment A has 3 calls and none are planned this round, because A is not a top-two finalist. Tally: A 3 + B 4 + C 2 = 9 calls done.

### Step 4: Winnability (illustrative)

- Addressable size for B: about 4,200 clinics in the team's region (source: the team's list, to be confirmed).
- Competitive position: two general booking tools are used by clinics, but neither sends reminders in the clinic's own name. The team's differentiation is the reminder.
- Distribution: the team has a warm list of 60 clinics from earlier talks.
- Share in 12 months (illustrative): 2% of 4,200 = 84 clinics.
- Revenue at 84 clinics: 84 × 120 per month = 10,080 per month. Annual run rate once all 84 are paying: 10,080 × 12 = 120,960 (illustrative, at 120 per clinic). First-year revenue is lower, because clinics join through the year.

### Step 5: Referral pathways

Clinics talk to each other through a regional physiotherapy association and through shared referral partners. Solo practitioners (segment A) work within clinics, so a clinic win can bring in solo practitioners who rent space there. The first adjacent segment is A, once B holds. Chains (C) come later, after a reference from a clinic of four or five.

Referral score check (illustrative anchors from Step 5):
- B: a regional association is named, and one referral is traced (a clinic owner named a colleague clinic that asked for a demo after hearing of the tool). Score 3.
- A: a route into clinics is named, but no referral is traced yet. Score 2. A's total is therefore 11, and its confidence is Low.
- C: a reference route is named (a clinic of four or five), but none is traced yet. Score 2.

### Step 6: Select the beachhead

Segment B (15 of 20) is the beachhead. The reason in one line: it has the most burning pain and a budget owner the team can reach, with a referral route into A.

Start absurdly specific: "physiotherapy clinics with two to five clinicians, taking bookings by phone or paper".

## 5. The filled output

```markdown
# Beachhead segment: clinic booking and reminder tool

**Depth:** Standard. **Decision owner:** the PM. **Sales or growth lead:** the PM (gap: no separate lead).

**Weights used:** equal (illustrative).

## Scored shortlist

| Segment | Burning pain | Willingness to pay | Winnable share | Referral potential | Total (of 20) | Confidence |
|---|---|---|---|---|---|---|
| B. Clinics with 2 to 5 clinicians | 4 | 4 | 4 | 3 | 15 | Medium |
| C. Multi-site chains | 5 | 5 | 2 | 2 | 14 | Low |
| A. Solo practitioners | 3 | 2 | 4 | 2 | 11 | Low |

## Recommended beachhead

**Segment:** physiotherapy clinics with two to five clinicians, taking bookings by phone or paper.

**Why, in one line:** highest total score, a budget owner the team can reach, and a referral route into solo practitioners.

**Evidence for pain and willingness to pay, one line per finalist:**
- B. Clinics: 2 clinic staff interviews on missed-appointment cost, and 2 clinic owner calls naming the signing person for software spend.
- C. Multi-site chains: 2 owner calls, one role only. Scores of 5 are low confidence until an operations lead is interviewed.
- A. Solo practitioners: 3 interviews, all from one role. Low confidence.

## Winnability and referral pathways

- Addressable size: about 4,200 clinics in the region (source: team list, to be confirmed).
- Competitive position: booking tools exist, but none sends reminders in the clinic's name (team's view, to be tested).
- Distribution access: a warm list of 60 clinics.
- Referral pathways: the regional association, shared referral partners, and solo practitioners who rent space in clinics.
- First adjacent segment: solo practitioners (A).

## Interview plan

| Segment | Interviews | Who | Done by |
|---|---|---|---|
| B. Clinics | 2 more (4 done, 6 in total) | Clinic owners on the warm list | Within 2 weeks |
| C. Multi-site chains | 2 more (2 done, 4 in total) | Operations leads and owners of chains | Within 3 weeks |
| A. Solo practitioners | None this round (3 done) | Not applicable | Not applicable |

## Numbers used
| Number | Value | Source |
|---|---|---|
| First revenue target | Within 6 months | Placeholder ⚠ |
| Tie-break | Totals within 1 point | Placeholder ⚠ |
| Confidence ratings | Medium: 3 or more interviews | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- Interviews: 6 done across the top two finalists (B 4, C 2), not the 10 recommended. Four more are planned (2 on B, 2 on C). A has 3 calls and none planned.
- The 4,200-clinic count is unconfirmed.
- The 2% share in 12 months and the 120 price per clinic are illustrative. Replace them with the team's price and pipeline data.
- Launch budget and team size: default used (two people, no paid channel budget).
- First revenue target: default used (6 months, illustrative).
- Chains (C) carry low confidence because only 2 owner calls exist. The 2 planned calls should add an operations role.
```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Quick, a two-segment choice:** "We sell a pet grooming scheduler to salons with one groomer and to salons with several staff. Which should we launch to first?"
2. **Standard, with evidence:** "We have 12 interviews with small accountancy firms and 3 with large ones. Score the segments and tell us which one to launch to."
3. **Full, with a plan:** "We are choosing a first customer group for a field-service app. Build the scored shortlist, a 90-day acquisition plan and the expansion roadmap."
