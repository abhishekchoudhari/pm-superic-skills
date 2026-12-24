---
description: "Run a pre-mortem risk analysis on a PRD, launch plan, or feature: identify what could go wrong before it does"
argument-hint: "<PRD, plan, or feature description>"
---

# /pm-launch:run-pre-mortem: Pre-Launch Risk Analysis

Start from the assumption that the launch has already failed, then trace back to the causes. The command sorts each risk as a Tiger, a Paper Tiger or an Elephant, and turns the real ones into dated actions.

## Invocation

```
/pm-launch:run-pre-mortem [paste or upload a PRD, launch plan, or feature spec]
/pm-launch:run-pre-mortem We're launching a self-serve billing portal next month
```

## Workflow

### Step 1: Take in the plan and set the depth

Any format works: a PRD, a spec, a launch plan, a brief or a spoken description. Then write the failure in one past-tense sentence: "It is [date plus 30 days] and the launch has failed because ...".

Pick a depth. The default is Quick check, up to 8 risks. Recommend Standard analysis (10 to 20 risks, every lens) when the launch reaches all users, involves a partner, or touches money or personal data. Recommend Full workshop (Standard plus a team round for each function) when the launch is hard to reverse or has a fixed date. The PM chooses.

### Step 2: List the risks

Run the **pre-mortem** skill (Launch plugin). Imagine the failure, then look at each of these lenses:
- **Customers**: did they want it, find it, understand it, trust it?
- **Product**: did it work, on every device, at every volume?
- **Delivery**: was the date, the team or the dependency realistic?
- **Partners**: did a partner or supplier slip or change terms?
- **Support and operations**: could they answer questions and handle the volume?
- **Business**: did the numbers in the forecast hold?
- **Reputation and compliance**: could it cause harm, a complaint or a review?

### Step 3: Sort the risks

**Tigers** are real risks that could sink the launch, backed by evidence, past experience or clear logic.
- Score likelihood 1 to 3 times effect 1 to 3 (illustrative). A score of 9 means fix before launch and tell the launch owner now. 6 means fix before launch. 3 or 4 means fast follow, within 30 days after launch (illustrative). 1 or 2 means track.
- For each fix-before-launch Tiger, recommend a mitigation, an owner and a date at least 3 days before launch (illustrative). Any risk of irreversible harm to a user, lost money or lost data goes in this class whatever its score. The PM decides, and records the choice and its owner.
- For fast-follow and track Tigers, plan the response or the monitoring. They do not hold the launch.

**Paper Tigers** look frightening but are small or unlikely.
- Give the reason, and a piece of evidence.
- Say what would have to change for the risk to become a Tiger.

**Elephants** are risks the team knows about and avoids discussing.
- Bring up the political, organisational or awkward ones, and suggest ways to open the conversation.
- For each, write the question, the cheapest check, who runs it and the date (aim for 5 days, illustrative), then reclassify it.
- Where an Elephant touches personal data, money or a regulated activity, add: "> Regulation check: ask your compliance owner whether ... This skill does not state the rule."

### Step 4: Write the analysis

```
## Pre-mortem: [product or launch name]

**Launch date**: [date]. **Audience**: [who]. **Depth**: [Quick / Standard / Full].

**Failure story**: It is [date] and the launch has failed because [one sentence].

### Tigers (real risks)
| # | Risk | Lens | Evidence | Likelihood | Effect | Score | Class |
|---|---|---|---|---|---|---|---|

### Paper Tigers (overblown concerns)
| Concern | Why it is unlikely or small | Evidence |
|---|---|---|

### Elephants (unspoken worries)
| Worry | Question to answer | Cheapest check | Owner | By when |
|---|---|---|---|---|

### Action plans: fix before launch (recommended)
| Risk | Mitigation | Owner | Date | Done when |
|---|---|---|---|---|

### Fast follow and track
| Risk | Class | Owner | Review date |
|---|---|---|---|

### Choices recorded
- [choice, owner, one line]

### Revisit dates
- [2 to 3 weeks before launch]
- [3 days before launch]

### Gaps and unknowns
- [each missing input]
- [each default used]
```

Save as markdown.

### Step 5: Offer what comes next

- "Shall I **add the mitigations to the PRD** with `create-prd` (Build plugin)? Or paste the PRD."
- "Do you want **test scenarios** for the riskiest areas, using `test-scenarios` (Build plugin)? Or paste the risks."
- "Should I **plan a staged rollout** from these findings with `release-management` (Launch plugin)?"

## Notes

- Run the pre-mortem when the plan is about 80% done (illustrative). That leaves room to change course and enough detail to judge.
- The risks nobody mentions are usually the dangerous ones, so push past the obvious.
- Elephants carry the most value, because they hold what the team avoids saying.
- A mitigation has to be specific and assignable. "Be careful" is not one.
- Before launch, recommend checking that each fix-before-launch Tiger has a mitigation, an owner and a date (or a recorded accepted risk), that the fast-follow plan is assigned, that monitoring exists for track risks, that a rollback plan is defined, and that support is briefed.
- If a fix-before-launch Tiger cannot be finished in time, offer three options: move the date, narrow the audience with a staged rollout, or accept the risk and record the choice and its owner.

If the Build plugin is not installed: `/plugin install pm-build@pm-superic-skills`, or paste what you have.
