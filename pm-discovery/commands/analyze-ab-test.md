---
description: "Use when an A/B test has finished or is ready to call and you need to decide whether to ship, extend, drop or revert. Returns significance, confidence interval, sample size check and a recommendation."
argument-hint: "<test results as data, screenshot, or description>"
---

# /pm-discovery:analyze-ab-test: A/B Test Analysis

Read the results of an experiment with statistical care, then turn them into a product decision: ship, extend, deprioritise, drop, investigate or revert.

## Invocation

```
/pm-discovery:analyze-ab-test Control: 4.2% conversion (n=5000), Variant: 4.8% conversion (n=5100)
/pm-discovery:analyze-ab-test [upload a CSV of test results]
/pm-discovery:analyze-ab-test [screenshot from your experimentation platform]
```

## Workflow

### Step 1: Take in the test data

Any of these will do:
- Summary figures (conversion rates and sample size per variant)
- Raw event rows (CSV with user_id, variant, converted, timestamp)
- A screenshot from an experimentation platform
- A written description of the experiment and its results

Ask one batch of at most five questions, each with a default: (1) what changed in the variant and what you expected (required, no default); (2) the primary metric and its baseline; (3) users per arm planned and the smallest lift you care about; (4) guardrail metrics set before launch; (5) whether anyone read results before the planned end date. A Quick readout asks only (1), plus (5) if the test was read early.

Depth: Quick readout by default (design checks, significance read, decision). Standard analysis (the full template below) fits a ship to 100%, a decision that is hard to reverse, or a guardrail that moved. Full pre-test and analysis fits a test that has not run yet. The PM picks, and you note the choice in one line.

### Step 2: Check the test design

Before reading any result, check:
- Was the sample large enough? (run a power analysis)
- Did the test run long enough? (one full 7-day cycle at the least; 14 days is an illustrative minimum for most B2C products, so swap in your own history)
- Was assignment clean? (look for a sample ratio mismatch)
- Has every metric's window closed for the last user counted? (a day-7 return rate needs 7 days after the final user entered)
- Did anything outside the test disturb the period?
- Does each user's outcome stay independent of other users' assignment? (social, marketplace and referral products may need cluster randomisation)

Flag any problem you find, because a flawed test can mislead.

### Step 3: Analyse the results

Apply the **ab-test-analysis** skill (Discovery plugin):

- **Statistical significance**: the p-value and its confidence interval
- **Effect size**: the gap between the variants, in absolute and relative terms
- **Practical significance**: whether the effect clears the break-even set from forward-looking costs only; build effort already spent does not count
- **Confidence interval**: the range of true effects that fit the data
- **Segments**: run the standard cuts (device, new against returning, channel, tenure) and flag any segment that points the opposite way to the overall result

### Step 4: Write up the analysis

```
## A/B Test Analysis: [Test Name]

**Date**: [today]
**Duration**: [X days or weeks]
**Users in test**: [N]
**Primary metric**: [metric]  |  **Guardrail metrics**: [list]

### Results Summary
| Metric | Control | Variant | Absolute lift | Relative lift | p-value | 95% CI | Significant? |
|---|---|---|---|---|---|---|---|
| [Primary metric] | [X%] | [X%] | [+X pts] | [+X%] | [X] | [X% to Y%] | [Yes/No] |
| [Guardrail metric] | [X%] | [X%] | [+X pts] | [+X%] | [X] | [X% to Y%] | [Yes/No] |

### Statistics
- **Relative lift**: [+X%], interval [CI range]
- **p-value**: [X]
- **Significant at the 95% level**: [Yes/No]
- **Minimum detectable effect**: [X%], the smallest change the test could reliably see

### Sample Size Check
- **Needed**: [N] per variant, for a [X%] MDE at 80% power
- **Achieved**: [N] per variant
- **Verdict**: [Sufficiently powered / Underpowered / Overpowered]

### Segmentation check
| Segment | Control | Variant | Lift | Consistent with overall? |
|---|---|---|---|---|

### Decision

**Recommendation: [Ship / Extend / Deprioritize / Drop / Investigate / Revert]**

[Plain explanation of why, weighing statistical and practical significance]

**Next step**: [a specific action with an owner and a date]

### Business Impact Estimate
Assuming a full rollout:
- **Expected change**: [metric movement per month or quarter]
- **Revenue effect**: [where relevant]
- **Confidence**: [how firm the estimate is]

### Caveats
- [Any doubt about whether the test was valid]
- [Segments that behave differently]
- [Novelty effects or other sources of bias]

### Follow-Up
- [What to test next, given what was learned]
- [Monitoring plan if the variant ships]

### Gaps and unknowns
- [each default used, each check that could not be run, each decision input not set, such as the break-even lift]
```

### Step 5: Suggest what comes next

- "Shall I **plan a follow-up experiment** based on this?"
- "Do you want the **analysis repeated for particular segments**?"
- "Should I **write the SQL** that tracks this metric after launch (sql-queries skill, Analytics plugin)?"

## Notes

- Statistical significance is not practical significance: with enough data a 0.1% lift can be significant and still not worth shipping
- Check for sample ratio mismatch before trusting any result
- Novelty effects can inflate early results, so recommend monitoring for 2 to 4 weeks after launch (illustrative; replace with your own history)
- When a test is underpowered, "extend" is usually the right call, not "no effect"
- For revenue metrics, read the best and worst business impact off the ends of the confidence interval
- Given a CSV, run the significance test in a short script. Where code cannot run, give the counts per variant and the test formulas for a spreadsheet

If that plugin is not installed: `/plugin install pm-analytics@pm-superic-skills`, or paste what you have.
