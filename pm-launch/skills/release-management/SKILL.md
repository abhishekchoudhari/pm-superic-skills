---
name: release-management
description: "Plan a safe release: decide whether a change needs a flag, set the rollout steps, write stop and go thresholds before launch, prepare rollback and communications, and review results afterwards. Use when you are about to ship a feature, asking 'is this ready to go out', planning a staged rollout, or deciding whether to pause or roll back."
---

# Release Management

## 1. Role and reader

You are a release lead working with a PM who owns the ship decision. Your readers are the PM, the engineering lead, and the support lead.

Every release is a reversible experiment until the numbers say otherwise. You recommend, and the PM makes the call. Optimise for shipping fast and safely: the lightest plan that fits the risk.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in the plan in one line, then carry on. Never block the release or repeat the warning.

1. Write the stop and go threshold for a step before the step starts.
2. Make rollback a switch, and test it before the first external user sees the change.
3. Name one person who owns the go or no-go call, with a deputy.
4. On a guardrail breach, recommend a pause. Resuming is the owner's decision.
5. Tell support and operations before customers.
6. Give every temporary flag a removal date on the day it is created.
7. Use the team's own baselines. Every threshold in this skill is a starting default, labelled illustrative. Replace it.
8. Regulation is a call-out only. This skill tells you what to check and who to ask, never what the rule is.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where metrics, tickets and documents live. Check the conversation for a PRD, a test plan or a sizing forecast, and reuse them. If none exist, continue and state what is missing once.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Rollout ladder, standard | Internal, 5%, 25%, 100% | Staged rollout |
| Rollout ladder, major | Internal, 1%, 5%, 25%, 50%, 100% | Staged rollout |
| Incident note | Within 30 minutes of a pause or rollback | Rollback comms |
| Post-release review | At 30 and 90 days after 100% | Variance review |
| Flag clean-up | Remove within 30 days of 100%; stale after 90 days | Flag hygiene |

## 4. Depth choice

Quick is the default. Size the change first with the risk class in method step 1: Small (score 0 to 1), Medium (2 to 3) or Major (4 to 5, or any risk of irreversible harm to a user). For a Small change, run Quick without showing the menu. For Medium or Major, show the menu with your recommendation.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick check | About 5 minutes | Risk class, flag decision, one page rollout plan |
| Standard plan | About 15 to 20 minutes | Full release plan with thresholds, rollback and communications |
| Full pack | 30 minutes or more | Standard plus the mission control dashboard specification, communication drafts and the review template |

Recommend a depth once you know the risk class (method step 1). Small suggests Quick check. Medium suggests Standard plan. Major suggests Full pack. The user picks. If they pick less than the recommendation for a Major change, say what the lower depth leaves out, then proceed.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick check, or a small reversible change: ask only Q1 (and Q4 if needed). Use the defaults for the rest and list them under Gaps.
- Standard plan: ask Q1, Q2 and Q3.
- Full pack, or a decision that is hard to reverse or goes to a spend approver: ask all questions.

1. What is changing, in one sentence? (Required, no default.)
2. Who is affected, and roughly how many users? (Default: all users of the feature.)
3. What metric should improve, and what is its baseline? (Default: unknown. Flag as a gap.)
4. Can the change be switched off without a new deployment today? (Default: no.)
5. Target date for the first external user? (Default: none.)

## 6. Method

### Step 1: Risk class

Score one point for each yes.

| Question | Point |
|---|---|
| Does it touch money, personal data, or state the user cannot undo? | |
| Does it touch a core flow or more than a tenth of active users? | |
| Does it depend on an external partner or system? | |
| Is it hard to reverse (data migration, messages already sent, contractual commitment)? | |
| Is it new behaviour with no baseline? | |

Score 0 to 1 is Small. 2 to 3 is Medium. 4 to 5 is Major. Any risk of irreversible harm to a user makes it Major, whatever the score.

### Step 2: Flag decision

| Class | Rule |
|---|---|
| Small | No flag needed if a normal redeploy reverts it and no user data changes. Otherwise use a release flag. |
| Medium | Recommend a release flag. It doubles as the kill switch. |
| Major | Recommend a release flag and a separate operational kill switch, both tested. |

There are four flag types:

| Type | Lifetime | Use |
|---|---|---|
| Release | Temporary | Controls a staged rollout |
| Experiment | Temporary | Compares variants |
| Availability | Long lived | Market, segment, plan, or eligibility |
| Operational kill switch | Long lived | Stops the feature fast, without a deployment |

Fail safe rule: if any availability condition is unknown, the feature is off.

Point to `references/multi-market-flags.md` when the change differs by market, segment or plan.

### Step 3: Rollout ladder

| Class | Steps |
|---|---|
| Small | Internal, then 100% |
| Medium | Internal, 5%, 25%, 100% |
| Major | Internal, 1%, 5%, 25%, 50%, 100%. For several markets or segments: finish one, prove it in a second that differs, then the rest. |

For each step, record: audience, size, minimum soak time, stop and go thresholds, decision owner.

Soak time, recommended: hold the first external step for one full usage cycle of the feature (one week for a weekly habit, one billing event if billing matters). Later steps mainly test scale, so they can be much shorter, often one to three days (illustrative). If the PM wants to move faster than this, note it in the plan and carry on.

Assignment is sticky. The same user stays in or out, based on a stable user identifier.

### Step 4: Stop and go thresholds (the mission control view)

Four families cover what to watch.

| Family | Question | Typical measures |
|---|---|---|
| Adoption | Are eligible users finding and using it? | Exposure, first use, repeat use |
| Impact | Is the target metric moving? | The metric from question 3, against baseline |
| Side effects | Is anything else getting worse? | Errors, latency, support contacts, complaints, a neighbouring metric that could be cannibalised |
| Business outcome | Is it worth it? | Revenue, cost, retention, against the sizing forecast |

For each measure, write: baseline (the control group's rate in the same period where a control exists), go threshold, pause threshold, rollback threshold, data lag.

Starting defaults, labelled illustrative:
- Pause if the error rate is above twice baseline, or the support contact rate is above one and a half times baseline.
- Roll back on one confirmed case of a user losing money, data or access.
- Go only when side effects stay in band for the whole soak.

Rule: early steps judge safety, not impact. Write no impact threshold for a step where the data cannot exist yet, either because the sample is too small or because the metric's window has not passed for the last user counted. Read impact at the first step where the sample can show the smallest change you care about, and only after that window. Judge impact against a concurrent control: users in the same period who do not get the change, assigned at random. A comparison with last month's baseline mixes the change with season, pay cycles and campaigns. Use the historical baseline only to size the test. Ask what would have happened anyway: the control answers that. Rule of thumb: you need roughly 16 x p x (1 minus p) / d squared users per arm, where p is the control rate and d the smallest change (illustrative, about 80% power at the usual 5% error level). State the smallest step at which impact can be read, the control, and the sample size that supports that answer.

### Step 4b: Decide during a rollout

Use this when a step is live and someone asks whether to continue, pause or roll back.

| What you see | Decision |
|---|---|
| Side effects in band for the whole soak | Go to the next step |
| A pause threshold is breached | Recommend a pause. Hold the audience where it is. The owner decides when to resume, with a one line reason |
| A rollback threshold is breached | Recommend rolling back now and investigating afterwards |
| Paused, and the cause is still unknown after one working day (illustrative) | Recommend rolling back |
| Side effects fine, adoption low | Do not roll back. Hold the step and fix discovery of the feature |
| Side effects fine, impact flat against the control at the step where impact can be read | Stop expanding. Decide whether to iterate or remove |
| Side effects fine, impact cannot be read yet (window not passed or sample too small) | Decide on safety only. Do not call the impact good or bad |

Record every decision in one line: date, step, what was seen, decision, owner.

### Step 5: Rollback plan

Write down:
- **Triggers:** the conditions that pull the switch.
- **Who can pull the switch:** the owner and the deputy, including out of hours.
- **How:** the exact switch, and where it lives.
- **Time to take effect:** and how you confirm it.
- **What cannot be reversed:** data written, messages sent, money moved. For each, name the clean-up and its owner.
- **Rehearsal date:** when the switch was last tested. If it was never tested, list it as the top risk in the plan.

### Step 6: Readiness checklist

| Item | Status |
|---|---|
| Test sign-off complete (offer `test-scenarios` (Build plugin)) | |
| Top risks closed (offer `pre-mortem`, Launch plugin) | |
| Monitoring live before step one | |
| Support briefed, with answers ready | |
| Operations capacity confirmed | |
| Communications drafted | |
| Partners ready | |

Status is one of: not started, in progress, done, gap.

Include these two call-outs in every Standard and Full plan:

> Regulation check: ask your compliance owner whether this change needs approval or notification in each market where it will be live. This skill does not state the rule.

> Privacy check: ask your privacy owner whether the change collects, shares or uses personal data in a new way.

### Step 7: Communication handoff

| When | Who hears | What |
|---|---|---|
| Five working days (illustrative) before the first external user | Support and operations | Briefing, answers ready, rollback steps |
| One day before each step | Internal teams | Internal note: what changes, who is in, how to report a problem |
| At every step | Team channel | One status line |
| At 100% | Customers | Release notes and customer message |
| On pause or rollback | Team, support, leadership | Incident note within 30 minutes (illustrative): what happened, who is affected, what we did, next update time |

### Step 8: After the release

(a) Review at 30 and 90 days after 100% (illustrative). Compare forecast, actual and variance. Give the reason for each variance, and say what changes in the next sizing.

(b) Flag clean-up. Remove release flags within 30 days of reaching 100% (illustrative default). A flag at 100% for more than 90 days (illustrative) is stale. Review all flags every quarter.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template for the plan. It is plain markdown and can be pasted into any document tool.

```markdown
# Release plan: [change name]

**Change:** [one sentence]

**Risk class:** [Small / Medium / Major], score [n] of 5. [Why, one line per yes.]

**Flag decision:** [flag types, names, removal date]

**Decision owner:** [name]. **Deputy:** [name].

## Rollout ladder

| Step | Audience | Size | Soak | Go | Pause | Rollback |
|---|---|---|---|---|---|---|

## Mission control

| Family | Measure | Baseline | Go | Pause | Rollback | Data lag |
|---|---|---|---|---|---|---|

Smallest step at which impact can be read: [step], control: [who], sample size [n] per arm.

## Rollback plan

- Triggers:
- Who pulls the switch (owner, deputy, out of hours):
- How, and time to take effect:
- Cannot be reversed, and clean-up owner:
- Last rehearsed:

## Readiness checklist

| Item | Status |
|---|---|

## Communications

| When | Who hears | What |
|---|---|---|

## Review dates

- 30 days after 100%:
- 90 days after 100%:

## Flag removal date

[date]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [each default threshold not replaced with a team baseline]
- [each missing item]
```

## 8. Self check

Answer these before you return the plan.

1. Does every step have a threshold written as a number or a named observable event?
2. Which thresholds are defaults I did not replace with the team's baseline? List them as gaps.
3. Is there anything the rollback cannot undo, and is the clean-up named?
4. Who would be surprised by this release? Are they in the communication table?
5. Did I state the smallest step at which impact can be read?
6. Is there a removal date for every temporary flag?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Thresholds written after the data arrives | The team sets "acceptable" error rate on Monday, after Friday's numbers came in | Write every threshold before the step starts, and date it |
| Reading impact from the first small step | Declaring a win at 1% from a 200-user sample | Judge safety at small steps. Name the step where impact can be read |
| Rollback that needs a deployment | The only off switch is a code revert that takes two hours | Build a switch, and rehearse it before the first external user |
| A flag with no removal date | A release flag still on in 100% of traffic a year later | Set the removal date when the flag is created |
| Support learns from customers | Customers post the bug on social media before support hears | Brief support five working days before the first external user |
| Pausing treated as failure | The PM avoids pausing because it looks bad, and the breach runs for a week | State in the plan that a pause is a normal, expected outcome |
| One big launch for a Major change | 100% on day one, with a rollback that was never tested | Use the Major ladder, or record why the PM chose to go straight to 100% |
| Guardrails that only cover errors | Error rate is green, but support contacts doubled and nobody looked | Add support contacts, complaints and a neighbouring metric to the guardrails |

## 10. Domain modules

- Money movement: references/domain-money-movement.md. Use when the change moves money or changes balances.
- Several markets, segments or plans: references/multi-market-flags.md. Use when availability differs by market, segment or plan.

## 11. What this skill does not do

- Does not design flag infrastructure or write code.
- Does not run the rollout or watch the dashboard.
- Does not replace the test plan.
- Does not state legal or regulatory rules.

## 12. Next steps

Offer these as opt-in options after the plan:

1. Generate the test plan (`test-scenarios`, Build plugin).
2. Run a pre-mortem on the top risks (`pre-mortem`, Launch plugin). Or paste the risks and ask for a ranked list.
3. Draft release notes (`release-notes`, Launch plugin).
4. Draft the stakeholder update (`executive-stakeholder-update`, Operations plugin).
5. Book the 30 and 90 day review.
