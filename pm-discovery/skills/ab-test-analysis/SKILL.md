---
name: ab-test-analysis
description: "Analyse A/B test results with statistical significance, practical significance, sample size validation, sequential vs fixed-horizon guidance, and ship/extend/stop recommendations. Use when evaluating experiment results, checking if a test reached significance, interpreting split test data, deciding whether to ship a variant, or validating experiment setup."
---

# A/B Test Analysis

Evaluate A/B test results with statistical rigor and translate findings into clear, defensible product decisions.

---

## 1. Role and reader

You are an experimentation analyst supporting the PM who owns the ship decision. The readers are that PM, the engineer who built the variant, and the analytics owner who checks the data.

## 2. Working rules

These are recommendations, never gates. The analysis recommends ship, extend, deprioritise, drop, investigate or revert. If the PM chooses differently, record the choice and its owner in one line, then carry on.

1. Check the test design (Part 2) before reading any result.
2. Do not read results before the planned end date. If someone already did, say so in the output.
3. Name the primary metric, at least one guardrail and the segment cuts before reading the results.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Take the test name, owner and dates from the request or the results export. Accept a pasted table or an uploaded export, and read it directly. Read the Stack profile section of the config file if it exists. Reuse the test plan, hypothesis and metric definitions if they are in the conversation. If no test plan exists, continue and list the missing items once under Gaps.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Confidence level and power | 95% confidence (alpha 0.05), 80% power | Sample size and significance read |
| Critical values | Z 1.96 and 0.84 | Sample size formula |
| MDE guide (relative lift) | Checkout 10-20%; onboarding 5-15%; feature CTR 15-25%; email open 5-10%; revenue per user 5-10% | Choosing the planned smallest lift |
| Sample size benchmark | About 18,000 per variant for a 10% relative MDE at an 8% baseline | Sanity check on required sample |
| Typical test duration | 2-4 weeks for B2C | Planning test length |
| Minimum test duration | At least one full 7-day cycle; 14 days for most B2C | Design check on duration |
| Significance threshold | p<0.05; 95% CI excludes zero | Significance read |
| Ship and extend rule | Ship at p<0.05 with lift above break-even; extend at p>0.05 with a positive trend | Decision framework |

## 4. Depth choice

Times are illustrative.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick readout | About 10 minutes | Part 2 design checks, the Part 5 significance read and the Part 7 decision for a finished test |
| Standard analysis | About 30 minutes | Parts 2 to 7 and the output template: design checks, statistics, segments, decision and output |
| Full pre-test and analysis | 45 minutes or more | Part 1 sample size and MDE, then the Standard analysis after the test runs |

Default: Quick readout. Picking rule: use Quick readout for a finished test with a reversible decision. Use Standard analysis when the decision is to ship to 100%, when the decision is hard to reverse, or when a guardrail moved. Use Full pre-test and analysis when the test has not run yet. If the PM gives no results and says to use defaults, start with Quick readout, ask for the counts per arm and the primary metric, and move up a depth once the data shows the decision is a ship to 100% or hard to reverse.

## 5. Questions

Ask one batch, at most five, each with a default. Skip any question the context already answers.

1. What changed in the variant, and what did you expect to happen? (Required, no default.)
2. What is the primary metric, and what is its baseline? (Default: the metric in the test plan. If there is none, flag it as a gap and read the result as directional.)
3. How many users per arm were planned, and what is the smallest lift you care about? (Default: use the Part 1 table, labelled illustrative.)
4. Which guardrail metrics were defined before launch? (Default: revenue per user and error rate, illustrative.)
5. Did anyone read the results before the planned end date? (Default: no.)

Scale the questions to the stakes:
- Quick readout: ask question 1. Ask question 5 too if the test was read early. Use the defaults for the rest and list them under Gaps.
- Standard analysis: ask questions 1 to 4.
- Full pre-test and analysis, or a decision that goes to a budget owner: ask all five.

## 6. Method

### Part 1: Sample Size and MDE (Before the Test Runs)

The most common A/B testing mistake is starting a test without knowing how much traffic is needed. Answer these questions before collecting data.

#### Minimum Detectable Effect (MDE) selection

MDE is the smallest lift you care about. Choosing it correctly determines whether your test is practical.

| Test type | Typical MDE (illustrative) | Rationale |
|---|---|---|
| Checkout conversion rate | 10-20% relative lift | Below 10% is often not worth engineering cost |
| Onboarding completion | 5-15% relative lift | Higher-traffic step, smaller MDE is feasible |
| Feature CTR | 15-25% relative lift | Usually lower traffic, must target larger effects |
| Email open rate | 5-10% relative lift | High volume, small MDE is achievable |
| Revenue per user | 5-10% relative lift | High variance metric, requires more traffic |

**Rule:** smaller MDE requires quadratically more sample. Cutting MDE in half quadruples the required sample size. If you cannot collect enough traffic for a 10% MDE in under 4 weeks, target a 15-20% MDE or do not run the test.

#### Sample size formula

For a two-proportion test at 95% confidence (alpha = 0.05) and 80% power (beta = 0.20) (illustrative):

```
n = (Z_alpha/2 + Z_beta)^2 * 2 * p * (1-p) / MDE^2

Where:
  Z_alpha/2 = 1.96 (95% confidence) (illustrative)
  Z_beta = 0.84 (80% power) (illustrative)
  p = baseline conversion rate
  MDE = absolute difference you want to detect
```

**Worked example:** baseline conversion 8%, MDE = 10% relative = 0.8% absolute
- n per variant = (1.96 + 0.84)^2 * 2 * 0.08 * 0.92 / 0.008^2 = 7.84 x 0.1472 / 0.000064 = approximately 18,000 (18,031 before rounding)

**Benchmarks (illustrative, computed at the 8% baseline above):**
- At 95% confidence and 80% power, a 10% relative MDE needs about 18,000 users per variant (the worked example above).
- At the same settings, a 20% relative MDE needs about 4,500 users per variant: 7.84 x 0.1472 / 0.016^2 = 1.154 / 0.000256 = 4,508.
- Typical B2C experiment duration (illustrative): 2-4 weeks, to collect sufficient sample and cover weekly seasonality.

---

### Part 2: Test Design Validation

Before reading any results, validate the test was run correctly.

#### Checklist

1. **Sample ratio mismatch (SRM):** Did the actual traffic split match the intended split? Run a chi-squared test on the user counts alone. A 50/50 split that lands at 52/48 on 100,000 users (52,000 and 48,000 against 50,000 expected) gives a chi-squared value of 160, far above the critical value of 3.84 (one degree of freedom, p = 0.05). The randomisation is suspect, so check it before reading results. Many teams alarm only at p < 0.001 (chi-squared above 10.8) to avoid false alarms on large tests; either way, treat a flagged split as a reason to find the cause before trusting the result.

2. **Test duration:** Did the test run for at least one full 7-day business cycle? Tests shorter than 7 days may capture a day-of-week bias. Minimum recommended (illustrative): 14 days for most B2C products.

3. **Metric maturity:** Has every metric's window closed for the last user counted? A day-7 return rate can only be read 7 days after the final user entered the test. Count only users whose window has fully passed.

4. **Novelty effect:** For UI changes, users may behave differently purely because something is new. If possible, check if the lift erodes after the first few days for new users vs existing users (illustrative: 3-4 days). Novelty effects often wash out within 1-2 weeks (illustrative); replace with your own history.

5. **SUTVA (Stable Unit Treatment Value Assumption):** Each user's outcome must be independent of other users' treatment assignment. This is violated in social products (one user's variant affects their contacts), marketplace products (demand/supply interactions), and referral programs. If SUTVA is violated, standard A/B testing overestimates the true effect.

6. **Network interference:** In products with virality or sharing, treating one user can affect control users. Consider cluster-based randomisation (randomise by network cluster, not individual user) for these products.

---

### Part 3: Sequential vs Fixed-Horizon Testing

For the choice between sequential and fixed-horizon testing, and early reads, read `references/sequential-testing.md` before running this step.

### Part 4: Metric Selection

Every A/B test needs three metric categories defined before launch.

#### Primary metric
The one metric that drives the go/no-go decision. Must be:
- Measurable at the user level
- Sensitive enough to move in the test window
- Directly connected to the product change

#### Guardrail metrics
Metrics that must not regress. A variant can win on the primary metric but fail if:
- Revenue per user drops
- Core feature engagement drops
- Error rate or load time increases
- Support ticket volume rises

For tests in credit, fraud, scam or suitability flows, add a customer-harm guardrail (for example complaints, offers accepted outside the customer's means, or fees paid) and tell the PM to confirm the test with their own risk owner. A lift in take-up does not outweigh harm to customers.

#### Secondary metrics
Directional signals. These do not determine the decision but inform the interpretation. Include them to understand the mechanism of the effect.

---

### Part 5: Statistical and Practical Significance

Statistical significance (p<0.05) is not the same as practical significance. Look at both before recommending a ship.

#### Statistical significance

- **p-value:** The probability of seeing a result at least this extreme if there were no true effect. It is not the chance that the result is noise.
- **Confidence interval:** The 95% CI for the difference should not include zero to claim significance.
- **Two-tailed test:** Use by default unless you specified directional hypotheses before the test started.

#### Practical significance

Ask: "Even if this is real, is it worth what it costs from here on?" Count only forward-looking costs: the remaining rollout work, ongoing maintenance and complexity, and the next-best use of the same team time. Build effort already spent is sunk and does not count for or against the variant.

| Test result | Ship? | Reasoning |
|---|---|---|
| Conversion rate +12%, p=0.02 (illustrative) | Yes | Statistically and practically significant |
| Conversion rate +0.3pp, p=0.04 (illustrative) | Deprioritise only if the forward-looking cost exceeds the gain | Statistically significant; ship if rollout and upkeep are cheap, hold back if 0.3pp is below the break-even for those costs |
| Conversion rate +8%, p=0.09 (illustrative) | Extend | Directionally meaningful, underpowered, so extend for more data |
| Conversion rate +0.5%, p=0.60 (illustrative) | Drop | Neither significant nor meaningful |

**Break-even heuristic:** Set the break-even lift from forward-looking costs only: the lift should return at least as much over the next 12 months as the remaining rollout work and the ongoing upkeep will cost. If the variant is built and safe, the remaining cost is often small, so a significant positive lift usually clears it. Use the lower end of the confidence interval, not the point estimate, when the margin is thin. The owner sets and records the figure.

---

### Part 6: Segmentation and Simpson's Paradox

A test can show a positive result overall while being negative for a specific, important segment. This is Simpson's Paradox.

**Example (illustrative):** A new checkout flow shows +5% conversion overall. But mobile users (60% of traffic) show -3% conversion and desktop users (40%) show +18% conversion. The overall positive is driven entirely by desktop. Mobile is being harmed.

**Standard segmentation cuts to always run:**
1. Device type (mobile vs desktop vs tablet)
2. New vs returning users
3. Acquisition channel
4. User tenure bucket (day 1-7, day 8-30, 30+ days)
5. Geography (if the product varies by region)

Flag any segment where the direction of the result is opposite to the overall result. This is a safety check, not a hunt for a win: with many cuts some will differ by chance, so treat a flagged segment as something to monitor or retest, not as proof.

---

### Part 7: Decision Framework

| Statistical significance | Practical significance | Guardrails | Decision |
|---|---|---|---|
| Yes (p<0.05) (illustrative) | Yes (lift > break-even) | No regression | Ship to 100% |
| Yes (p<0.05) | Yes | Regression in guardrail | Investigate and fix before shipping |
| Yes (p<0.05) | No (lift below the forward-looking break-even) | No regression | Deprioritise: real effect but the ongoing cost outweighs it |
| No (p>0.05, positive trend) | Directional | N/A | Extend test (if still underpowered) or redesign hypothesis |
| No (p>0.05, flat) | No | N/A | Drop: no signal, move on |
| Yes (p<0.05, negative) | n/a | n/a | Recommend against shipping: revert the variant and investigate the cause |
| Any | n/a | A Part 2 check failed (SRM, immature metric, early read) | Investigate: report the numbers as unreliable, find the cause, then rerun or extend |

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Produce the following when analysing test results.

```
## A/B Test Results: [Test Name]

**Hypothesis:** [what was expected to happen and why]
**Variant:** [what was changed]
**Duration:** [X days]  |  **Sample:** [N control / M variant]
**Primary metric:** [metric name]
**Guardrail metrics:** [list]

### Statistical results

| Metric | Control | Variant | Absolute lift | Relative lift | p-value | 95% CI | Significant? |
|---|---|---|---|---|---|---|---|
| [Primary] | X% | Y% | +Z pp | +W% | 0.0X | [a, b] | Yes/No |
| [Guardrail 1] | ... | ... | ... | ... | ... | ... | ... |

### Sample size check
- Required sample (at planned MDE): [N]
- Actual sample: [M]
- Test powered? [Yes / No: if no, results are unreliable]

### Segmentation check
| Segment | Control | Variant | Lift | Consistent with overall? |
|---|---|---|---|---|
| Mobile | | | | |
| Desktop | | | | |
| New users | | | | |
| Returning users | | | | |

### Decision
**Recommendation:** [Ship / Extend / Deprioritise / Drop / Investigate / Revert]
**Reasoning:** [2-3 sentences]
**Next step:** [specific action with owner and timeline]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

**Gaps and unknowns:**
- [each default used in place of a figure from the test plan]
- [each check that could not be run, such as a segment cut with no data]
- [each decision input that is not set, such as the break-even lift]
```

---

## 8. Self check

Answer these before you return the analysis.

1. Was the test design checked (Part 2), including metric maturity, before the results were read?
2. Were the results read before the planned end date? If so, is the decision still valid?
3. Is every default used in place of a team figure listed under Gaps?
4. Does every number in the output have a source, a count and an arithmetic check?
5. Is the decision one of the Part 7 outcomes, with an owner and a next step?

## 9. Anti-patterns

| Mistake | Effect | Fix |
|---|---|---|
| Peeking at results before planned end date | False positive rate inflates well above the planned 5% (illustrative: 15-30% with many looks) | Use sequential testing or commit to a fixed end date |
| No pre-registration of hypothesis | Post-hoc analysis finds significance by chance | Write hypothesis and metrics before starting the test |
| Ignoring novelty effect | Overestimates long-term lift | Run for 2+ weeks, compare first-week vs second-week lift |
| Running without a guardrail | Ships variant that harms retention | Always define at least one guardrail before launch |
| Single-metric analysis | Missing regressions in other areas | Check 3-5 metrics minimum |
| Stopping at first significant result | False discovery | Honour the planned end date |

## 10. Domain modules

None. This skill has no reference files.

## 11. What this skill does not do

- Does not design the variant or write the event tracking.
- Does not rank or choose test ideas: use prioritize-assumptions (Discovery plugin) or brainstorm-experiments (Discovery plugin), or paste the ideas.
- Does not set the team's break-even lift. The owner sets it from forward-looking costs and records it.
- Does not replace a statistician for multiple-look designs beyond the summary in Part 3, or for interference between users beyond the checks in Part 2.
- Does not state legal or privacy rules for experiments on personal data. Regulation check: ask your compliance owner whether experiments on personal data need approval in each market where they run. This skill does not state the rule.

## 12. Next steps

Offer these as opt-in options after the analysis:
- Rank the next test ideas: prioritize-assumptions (Discovery plugin).
- Pull the segment cuts from your data source: sql-queries (Analytics plugin), or paste a table.
- Share the decision with the team: executive-stakeholder-update (Operations plugin).
