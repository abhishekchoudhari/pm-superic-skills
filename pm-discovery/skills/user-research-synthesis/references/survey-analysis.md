# Survey analysis: closed-ended surveys

Read this file when the corpus includes closed-ended survey data: ratings, rankings, multiple choice, or best-worst choices, with few or no verbatims. SKILL.md section 6 step 1 points here. Every threshold in this file is illustrative. Replace it with your own.

Closed-ended answers are counts, not quotes. They still go through Steps 1 to 6, but five checks come first. Report the result of each check under Gaps in the output.

## Check 1: number of answers per group

Report the number of answers behind every figure, for every group you cut by (segment, round, recruitment route). Never show a share without its count.

| Answers in the group | How to read it |
|---|---|
| 30 or more (illustrative) | Read the share, with its count beside it |
| Under 30 (illustrative) | Directional only. Do not rank items within this group or compare it with another group |
| Blank or missing | Say the count is missing. Do not fill it from another group |

## Check 2: rounds whose options changed

Never compare rankings across survey rounds whose option list changed. Removing, adding or rewording one option moves every other option's share and rank.

- Same options, same wording in both rounds: compare ranks and shares, with counts.
- Options added, removed or reworded: compare only the options shown identically in both rounds, and say the ranks are not comparable. List the changed options under Gaps.
- The same applies across two samples in one round. An option shown to one sample only is not compared.

## Check 3: stated versus observed behaviour

A survey answer is what people say they would do. Keep it apart from what they did.

| Evidence | Label in the output |
|---|---|
| Survey choice, rating or ranking | Stated |
| Product data, experiment result, sign-up or purchase | Observed |

Where both exist for the same item, show them side by side. Where they disagree, trust the observed result and say so. Where only stated evidence exists, say a test is needed before any build decision, and name the test.

## Check 4: sampling bias

Name how respondents were recruited and who that leaves out.

| Recruitment route | Typical bias to name |
|---|---|
| In-product prompt | Engaged users only; lapsed users missing |
| Social media or advertising | Self-selected; people already interested in the topic |
| Paid panel | Not your users; may answer quickly |
| Calls to a drop-off or churn list | Only those who answered; reasons skew to the loudest |

If a variable stands in for something else (income as a proxy for customer value, for example), say so as an inference. Do not weight or extrapolate the results to the whole base unless the sample was drawn to match it.

## Check 5: feasibility before the survey goes out

If the survey is still being designed, screen every option before it goes out. Ask the owner of each option (engineering, finance, a partner owner, compliance) whether it can be built and paid for. Remove or mark any option that cannot be offered.

If the survey has already run and included options that cannot be offered, report them, then show the results with and without those options. Do not drop them silently: their presence changed everyone else's choices.

> Regulation check: if an option involves a regulated product, a new permission or a regulated partner, ask your compliance owner whether it can be offered before it goes in a survey. This skill does not state the rule.

## Preference-share data

Best-worst, ranking and reach-combination results give relative preference, not importance and satisfaction. Report them as preference shares with counts, and hand prioritisation to `feature-prioritization` (Planning plugin), which uses preference shares or reach directly, or paste the table there.
