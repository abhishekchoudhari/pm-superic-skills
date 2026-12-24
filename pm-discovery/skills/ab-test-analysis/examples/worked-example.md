# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The 23% baseline is illustrative. Replace it with the team's own figure.

Archetype: a language-learning app tests one extra question in onboarding. The question asks what the learner's goal is (travel, work or school) before the first lesson.

## 1. The prompt

> The onboarding test finished on Monday. Control and variant each had 40,000 users. Can we ship?

## 2. Depth offered and chosen

The agent applies the picking rule in section 4 of SKILL.md before it asks any question, because the depth sets which questions are asked. It offers the menu:

- Quick readout, about 10 minutes (illustrative): the default.
- Standard analysis, about 30 minutes (illustrative).
- Full pre-test and analysis, 45 minutes or more (illustrative).

The prompt asks to ship to 100%, which the picking rule maps to Standard analysis. The PM accepts **Standard analysis**. The agent then asks the questions that this depth needs.

## 3. The five questions

The stakes block in section 5 of SKILL.md asks questions 1 to 4 for a Standard analysis. Question 5 is not asked at this depth.

| # | Question | PM's answer |
|---|---|---|
| 1 | What changed, and what did you expect? | One goal question added before the first lesson. Expected: more learners reach the first lesson. |
| 2 | What is the primary metric, and its baseline? | Onboarding completion (reached the first lesson). Baseline 23% from last month. |
| 3 | Planned users per arm, and the smallest lift you care about? | 40,000 per arm. Smallest lift: 2 percentage points. |
| 4 | Which guardrails were defined before launch? | Day-7 return rate. |
| 5 | Did anyone read results before the planned end date? | (not asked at this depth; default used: no) |

## 4. Design checks (Part 2)

- **SRM:** control 40,000 and variant 40,000. The split is exactly 50/50, so chi-squared is 0. Pass.
- **Duration:** 14 days, planned 14 days. Pass.
- **Maturity:** enrolment closed on day 14 and the day-7 return was pulled 7 days later, so every counted user had a full window. Pass.
- **Novelty:** week 1 lift about +2.4 points, week 2 about +1.7 points. Both positive, and the lift did not vanish, so novelty does not explain the result. Pass.
- **SUTVA:** onboarding is a single-user flow with no sharing between users. Pass.

## 5. Statistics (Part 5)

| Metric | Control | Variant | Absolute lift | Relative lift | p-value | 95% CI | Significant? |
|---|---|---|---|---|---|---|---|
| Onboarding completion (primary) | 9,200 of 40,000 = 23.0% | 10,000 of 40,000 = 25.0% | +2.0 pp | +8.7% (2.0 / 23.0) | p < 0.001 (z = 6.6) | +1.4 to +2.6 pp | Yes |
| Day-7 return (guardrail) | 19,200 = 48.0% | 19,240 = 48.1% | +0.1 pp | +0.2% | p = 0.78 (z = 0.28) | -0.6 to +0.8 pp | No |

Check: the primary CI is 2.0 plus or minus 1.96 x 0.30 pp, which gives 1.4 to 2.6. The guardrail CI is 0.1 plus or minus 0.7 pp, which gives -0.6 to +0.8.

**Practical significance:** the owner sets the break-even lift at 1.0 percentage point (illustrative), from the remaining rollout work and upkeep only; the build is already done and does not count. The 2.0 point lift is above it, and so is the lower end of its interval (1.4 points).

## 6. Sample size check (Part 1 logic, applied after the test)

- Required users per arm for a 2-point MDE at a 23% baseline: 7.84 x 2 x 0.23 x 0.77 / 0.02^2 = 7.84 x 0.3542 / 0.0004 = about 6,900.
- Actual users per arm: 40,000.
- Test powered? Yes. The planned sample is about 5.8 times the requirement.

## 7. Segmentation check (Part 6)

| Segment | Control | Variant | Lift | Consistent with overall? |
|---|---|---|---|---|
| Mobile (28,000 per arm, 70% of traffic) | 6,160 = 22.0% | 7,000 = 25.0% | +3.0 pp | Yes |
| Desktop (12,000 per arm, 30% of traffic) | 3,040 = 25.3% | 3,000 = 25.0% | -0.3 pp | No, opposite direction |

Checks: completions add up (control 6,160 + 3,040 = 9,200; variant 7,000 + 3,000 = 10,000). The traffic weights add up (70% + 30%). The weighted lifts give 0.7 x 3.0 + 0.3 x (-0.3) = +2.0 pp, which matches the overall result.

Desktop is flagged. Its 95% CI is -1.4 to +0.8 pp, which includes zero, so the desktop result is not conclusive. It is a monitoring item, not a reason to hold the ship.

New vs returning users were not cut, because the export has no new or returning flag. This goes under Gaps.

## 8. Decision (Part 7)

Statistically significant: yes. Practically significant: yes (2.0 pp against a 1.0 pp break-even, illustrative). Guardrail regression: no. The framework row is "Yes, Yes, no regression: ship to 100%."

## 9. Output

```
## A/B Test Results: Goal question in onboarding

**Hypothesis:** Asking the learner's goal before the first lesson makes the first lesson feel relevant, so more learners reach it.
**Variant:** One goal question (travel, work, school) added before the first lesson.
**Duration:** 14 days enrolment, day-7 return read 7 days later  |  **Sample:** 40,000 control / 40,000 variant
**Primary metric:** Onboarding completion
**Guardrail metrics:** Day-7 return rate

### Statistical results
[table from section 5]

### Sample size check
- Required sample (at planned MDE of 2 points): about 6,900 per arm
- Actual sample: 40,000 per arm
- Test powered? Yes

### Segmentation check
[table from section 7]

### Decision
**Recommendation:** Ship
**Reasoning:** The primary lift of 2.0 points is significant and above the 1.0 point break-even (illustrative). The guardrail shows no regression. The desktop result is opposite in direction but not conclusive.
**Next step:** Ship to 100% by the planned release date (owner: product manager). Monitor desktop completion for 2 weeks after launch (owner: analytics owner).

## Numbers used
| Number | Value | Source |
|---|---|---|
| Confidence level and power | 95% confidence, 80% power | Placeholder ⚠ |
| Minimum test duration | 14 days | Placeholder ⚠ |
| Significance threshold | p<0.05 | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

**Gaps and unknowns:**
- The 1.0 point break-even is illustrative. The owner must set it from the team's own forward-looking costs.
- New vs returning users were not cut. The export has no flag.
- The desktop result is inconclusive. Two weeks of post-launch monitoring would test it.
- The baseline of 23% is illustrative and must be replaced with the team's figure.
- Question 5 used its default. The PM has not confirmed that nobody read results early.
```

## 10. Try it yourself

Paste any of these prompts to run the skill.

1. **Quick readout:** "We tested a new checkout button colour for 2 weeks: 3,000 users per arm, click-through 1.2 points higher in the variant, p = 0.31. Should we ship?"
2. **Full pre-test and analysis:** "We plan to test a new price page. Baseline conversion is 4%. How many users per variant do we need to detect a 15% relative lift?"
3. **Guardrail regression:** "The checkout variant lifts conversion 4% with p = 0.01, but refund requests rose 12%. What should we do?"
