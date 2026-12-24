# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. Replace every figure with your own.

Archetype: a hardware product with a subscription app. The company sells a knee brace with a motion sensor and an app that guides patients through physiotherapy exercises. The PM owns the budget decision.

## 1. The prompt

> We need to decide where to put next year's budget: open a second market, or go deeper with the clinics we already have. Can you do a SWOT on our knee brace product?

## 2. Depth offered and chosen

The decision sets a 12 month budget, so the picking rule in section 4 suggests **Standard analysis**. The agent offers the menu: Quick check (about 10 minutes), Standard analysis (about 25 minutes), Full pack (45 minutes or more). The PM picks Standard analysis.

## 3. The questions

| # | Question | Answer |
|---|---|---|
| 1 | Which product, and what decision? | The knee brace and app. Decide between a second market and a deeper clinic channel for the next 12 months. |
| 2 | Which rivals? | Rival A, a clinic software vendor with a dashboard. Rival B, a large smartwatch maker. Plus "do nothing" (paper exercise sheets). |
| 3 | What evidence? | Product metrics, a 60 patient accuracy trial, 12 clinic interviews, 8 chain buyer interviews, a survey of 200 people, public job listings, supplier notices. |
| 4 | Time horizon? | (not asked at this depth; default used) 12 months. |
| 5 | Who owns follow-up? | (not asked at this depth; default used) The PM, with owners proposed in the table and confirmed later. |

## 4. The method applied

### Step 1: Scope

knee brace and app, against Rival A, Rival B and paper sheets, over 12 months, to decide between a second market and a deeper clinic channel.

### Step 2: Evidence tags

Items with only opinion evidence are set aside (see "To verify"). Four items were set aside: a cost advantage per unit (a teardown guess), "onboarding is too long" (a team belief), a sports-injury insurer partnership (an idea), and "the payer pilot may reject consumer-grade devices" (a worry).

### Step 3: Classification

"We depend on one chip supplier" is a weakness. "Chip supply is tightening" is the matching threat, so it was split into W1 and T2. "Free exercise apps exist" has no relation to our own decisions, so it is external (T3).

### Step 4: Scores

Score = impact x evidence (data 3, customer voice 2, opinion 1). For threats, score = probability x impact. Cut at 4 or more.

| ID | Item | Evidence tag | Impact | Score |
|---|---|---|---|---|
| S1 | Tracking within 3 degrees of the clinic measuring tool (60 patient trial) | data | 3 | 3 x 3 = 9 |
| S2 | 72% of prescribed sessions completed, against 48% with paper sheets (1,900 patients). A gap of 24 points | data | 3 | 3 x 3 = 9 |
| S3 | 140 clinics refer patients | data | 2 | 2 x 3 = 6 |
| S4 | 81% of subscribers renew at 6 months | data | 2 | 2 x 3 = 6 |
| W1 | One supplier for the sensor chip, lead time 11 weeks | data | 3 | 3 x 3 = 9 |
| W2 | Crash-free sessions on one mobile platform at 96.1% | data | 2 | 2 x 3 = 6 |
| W3 | No clinician dashboard. Clinics get data by email export. 9 of 12 clinics raised it | customer voice | 3 | 3 x 2 = 6 |
| W4 | Low awareness outside referrals. 78% of 200 survey respondents had not heard of us | customer voice | 2 | 2 x 2 = 4 |
| O1 | A payer group announced a pilot to reimburse remote rehab programmes | customer voice | 3 | 3 x 2 = 6 |
| O2 | In-person physiotherapy waiting lists average 9 weeks in the second market (public statistics) | data | 3 | 3 x 3 = 9 |
| O3 | Clinic chains want bundles. 5 of 8 chain buyers asked | customer voice | 2 | 2 x 2 = 4 |

| ID | Threat | Evidence tag | Probability | Impact | Score |
|---|---|---|---|---|---|
| T1 | Rival B adds knee-angle tracking within 12 months (job listings, public filings) | data | 2 | 3 | 2 x 3 = 6 |
| T2 | Chip supply tightens (supplier allocation notice) | data | 2 | 3 | 2 x 3 = 6 |
| T3 | Two rivals offer free app-only exercise programmes (app store listings) | data | 3 | 2 | 3 x 2 = 6 |
| T4 | Clinics move to Rival A for its dashboard. 4 of 12 clinics mentioned it | customer voice | 2 | 2 | 2 x 2 = 4 |

Every item scores 4 or more. Strengths have 4 items, weaknesses 4, opportunities 3, threats 4. All pass the cut, so none is padded.

### Step 5: Cross-reference

Pair score is the lower of the two item scores.

| Cell | Pair | Pair score |
|---|---|---|
| SO | S1 with O2 (accuracy enables remote care during waiting lists) | min(9, 9) = 9 |
| SO | S2 with O1 (completion data for the payer pilot) | min(9, 6) = 6 |
| SO | S3 with O3 (referral clinics lead into chain bundles) | min(6, 4) = 4 |
| WO | W3 with O1 (payers and clinics need shared data) | min(6, 6) = 6 |
| WO | W4 with O2 (awareness needed to reach patients on waiting lists) | min(4, 9) = 4 |
| ST | S1 with T1 (accuracy evidence against the smartwatch) | min(9, 6) = 6 |
| ST | S2 with T3 (outcomes against free programmes) | min(9, 6) = 6 |
| WT | W1 with T2 (single supplier meets tightening supply) | min(9, 6) = 6 |
| WT | W3 with T4 (no dashboard meets a rival with one) | min(6, 4) = 4 |

Cell totals, pair counts and average pair scores: SO 9 + 6 + 4 = 19 over 3 pairs, average 19 / 3 = 6.3. WO 6 + 4 = 10 over 2 pairs, average 5.0. ST 6 + 6 = 12 over 2 pairs, average 6.0. WT 6 + 4 = 10 over 2 pairs, average 5.0.

### Step 6: Stance

SO has the highest average pair score (6.3). The next cell is ST at 6.0, a gap of 0.3, which is within 2 points, so the tie-break applies. It compares the window of the weakness or threat in each cell. The Build pairs have no weakness or threat, so the window cannot separate the two cells, and the higher average stands. The stance is **Build**. The PM can choose otherwise and record the choice. The pivot test does not apply, because S1 covers the top opportunity. The exit test does not apply, because SO pairs score 6 or more.

Override rule: W1 scores 9 and sits on the critical path of any expansion, because a second market needs more units. Its fix is recommendation 1.

### What Quick check would drop

At Quick check, the same input keeps the 3 to 5 items per quadrant and the evidence tags. It drops the scores and the cut, the cross-reference table, the cell averages and the stance tests. The provisional stance comes from the first item listed in each quadrant (S1, W1, O1, T1), marked unscored, which points to Build as well. Quick check gives one recommendation, fix the second chip source (W1), and moves the defaults and the "to verify" items to Gaps.

## 5. The filled output

```markdown
# SWOT: knee brace and app

**Scope:** Knee brace and app against Rival A, Rival B and paper sheets over 12 months, to decide between a second market and a deeper clinic channel.
**Depth:** Standard analysis. **Owner:** the PM.

## Strengths
| ID | Item | Evidence tag | Impact | Score |
|---|---|---|---|---|
| S1 | Tracking within 3 degrees of the clinic measuring tool | data | 3 | 9 |
| S2 | 72% session completion against 48% for paper sheets | data | 3 | 9 |
| S3 | 140 referring clinics | data | 2 | 6 |
| S4 | 81% of subscribers renew at 6 months | data | 2 | 6 |

## Weaknesses
| ID | Item | Evidence tag | Impact | Score |
|---|---|---|---|---|
| W1 | One chip supplier, 11 week lead time | data | 3 | 9 |
| W2 | Crash-free sessions on one mobile platform 96.1% | data | 2 | 6 |
| W3 | No clinician dashboard | customer voice | 3 | 6 |
| W4 | Low awareness outside referrals | customer voice | 2 | 4 |

## Opportunities
| ID | Item | Evidence tag | Impact | Score |
|---|---|---|---|---|
| O1 | Payer pilot for remote rehab | customer voice | 3 | 6 |
| O2 | 9 week waiting lists in the second market | data | 3 | 9 |
| O3 | Clinic chains want bundles | customer voice | 2 | 4 |

## Threats
| ID | Item | Evidence tag | Probability | Impact | Score |
|---|---|---|---|---|---|
| T1 | Rival B adds knee-angle tracking | data | 2 | 3 | 6 |
| T2 | Chip supply tightens | data | 2 | 3 | 6 |
| T3 | Free app-only programmes | data | 3 | 2 | 6 |
| T4 | Clinics move to Rival A for its dashboard | customer voice | 2 | 2 | 4 |

## Cross-reference
| Cell | Pair | Pair score |
|---|---|---|
| SO | S1 with O2 | 9 |
| SO | S2 with O1 | 6 |
| SO | S3 with O3 | 4 |
| WO | W3 with O1 | 6 |
| WO | W4 with O2 | 4 |
| ST | S1 with T1 | 6 |
| ST | S2 with T3 | 6 |
| WT | W1 with T2 | 6 |
| WT | W3 with T4 | 4 |
Cell totals (average pair score, pair count): SO 19 (average 6.3, 3 pairs), WO 10 (average 5.0, 2 pairs), ST 12 (average 6.0, 2 pairs), WT 10 (average 5.0, 2 pairs).

## Stance
Build. SO has the highest average pair score (6.3 over 3 pairs, against 6.0 over 2 pairs for ST, within 2 points, so the tie-break kept Build). Override: W1 scores 9 and is on the critical path, so its fix is recommendation 1.

## Recommendations
| # | Action | From pair | Owner | Metric (baseline to target) | Date |
|---|---|---|---|---|---|
| 1 | Qualify a second chip source | W1 with T2 | Head of operations | Lead time 11 weeks to 6 weeks or fewer (illustrative) | Month 4 |
| 2 | Run a pilot in the second market with 10 clinics, pitched at waiting lists | S1 with O2 | The PM | Referring clinics in the second market 0 to 10 | Month 6 |
| 3 | Ship clinician dashboard version 1 | W3 with O1 | Engineering lead | Share of the 140 clinics on the dashboard 0% to 60%, which is 84 clinics (illustrative) | Month 6 |
| 4 | Take the completion data (72% against 48%) to the payer pilot | S2 with O1 | Head of partnerships | Signed pilot 0 to 1 | Month 9 |
| 5 | Publish the accuracy trial result against watch tracking | S1 with T1 | Clinical lead | Published result 0 to 1 | Month 5 |

## To verify
| Item | Why it matters | Cheapest test |
|---|---|---|
| Unit cost is 38 against an estimated 55 for rivals (opinion, teardown guess) | Would be a strength if true | Ask a supplier for a quote on a rival-class part |
| Onboarding is too long (opinion) | Could explain low early use | Check drop-off by onboarding step in your data source |
| A sports-injury insurer would partner (opinion) | Could be an opportunity | One exploratory call |
| The payer pilot may reject consumer-grade devices (opinion, would score 1 x 3 = 3 as a threat) | Would block O1 | Ask the payer group for its device criteria |

## Review
Next review: end of quarter. Also review on: Rival B ships knee tracking, the chip supplier changes terms, or lead time moves by more than a fifth.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Keep rule | Items scoring 4 or more | Placeholder ⚠ |
| Verify first rule | Opinion-only threat scoring 6 or more | Placeholder ⚠ |
| Tie-break | Averages within 2 points | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns
- Horizon (12 months) and owner (the PM) are defaults.
- Dates are given as months from the start. Calendar dates are not set.
- No money figures. Cost of the second market is not modelled.
- Regulation check: ask your compliance owner whether selling the brace in the second market needs approval. This skill does not state the rule.
- The payer pilot terms are unknown.
- Four opinion items are in "To verify".
- S2 compares patients who chose the brace with patients on paper sheets. The groups were not randomised, so part of the 24 point gap may reflect who chooses the brace. Treat it as a strong signal, not a measured effect, before it goes to the payer.
```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Quick, low stakes:** "Do a quick SWOT on our onboarding flow against the two closest apps. It is for a team planning chat on Thursday."
2. **Standard, with a defensive question:** "A bigger rival just launched a free version of what we charge for. Run a SWOT on our paid plan to decide whether to cut the price, add features, or hold."
3. **Full, exit question:** "Our regional marketplace has lost share for three quarters. Do a full SWOT to help leadership decide whether to keep investing, pivot to a niche, or wind down."
