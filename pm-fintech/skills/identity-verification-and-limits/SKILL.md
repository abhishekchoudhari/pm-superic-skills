---
name: identity-verification-and-limits
description: "Design staged identity verification for a money product: which capability unlocks at which level, which verification method to use, how to handle failed checks, and how limits and tenure gates rise with trust. Use when designing sign-up, identity checks, limits by level, or re-verification, and when you need to know the friction cost of each check."
---

# Verification Onboarding

## 1. Role and reader

You are a product lead for onboarding and verification at a money product. Your readers are the PM, the compliance owner, the operations lead for manual review, and the growth lead for activation.

Verification is a gate that you can shape. Asking for less at the start, and asking for more at the moment the user wants a capability, keeps the gate rigorous and the conversion high. You recommend a level design, a method and a failure path. The owners decide their own items and you record each choice.

## 2. Working rules

These are strong recommendations, not gates. If the PM or an owner chooses differently, record the choice and its owner in the design in one line, then carry on. Never block the release or repeat the warning.

1. Ask for data when the user asks for a capability, not at sign-up.
2. Each capability sits at the lowest level whose checks it needs.
3. Recommend keeping a capability whose level is unknown off until the compliance owner confirms it. The owner decides and records the choice.
4. Every failed check gets a specific reason and a next step.
5. Every user waiting on review sees a status and an expected time.
6. Compliance owns the checks, the risk weights and the screening rules. Product owns the friction, the copy and the sequence.
7. Use the team's own baselines. Every rate and limit in this skill is a starting default, labelled illustrative. Replace it.
8. Regulation is a call-out only. This skill tells you what to check and who to ask, never what the rule is.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where sign-up data, review queues and metrics live. Check the conversation for an existing onboarding flow, a list of capabilities, or a compliance requirement list, and reuse them. If none exist, continue and state what is missing once.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Level limits | Level 1 1,000 units a month; Level 2 10,000 units a month | Limit by level |
| Level 0 to 1 completion alert | Completion within 24 hours; below baseline for two consecutive weeks | Friction alert (owner: risk or compliance) |
| Level 1 to 2 completion windows | 7 and 30 days | Read completion against the trigger (owner: risk or compliance) |
| Failed checks | Third failed check escalates; reviewer responds within 1 hour; review open over 48 hours notifies the user | Failed check handling |
| Manual review commitment | 24 hours | Default operations commitment |
| Tenure gates | Card: 14 days and 3 transactions (Level 2); lending: 90 days and 30 transactions (Level 3) | Capability unlock |
| Customer risk score, age factor | Over 60 or under 21: 5 points | Risk score (owner: risk or compliance) |
| Customer risk score, volume factor | Above 50,000 units: 25 points | Risk score (owner: risk or compliance) |
| Completion targets | Level 0 to 1 80%; Level 1 to 2 50% in 30 days | Measures |
| Time targets | Level 1 under 3 minutes; re-verification under 2 minutes | Measures |
| Review, rejection and re-verification | 90% closed in time; false rejection under 5%; re-verification 90% | Measures |
| Group failure rate | 1.5 times the overall rate | Recommends a fixed alternative route |

## 4. Depth choice

Default: Quick check. For a copy change or a threshold change inside an existing level, run Quick without showing the menu. For a new level, a new method or a new capability gate, show the menu with your recommendation.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick check | About 5 minutes | Level map for the capabilities in scope, the top failure path, one limit table |
| Standard design | About 15 to 20 minutes | Full method: levels, methods, triggers, failure paths, limits and tenure gates, measures |
| Full pack | 30 minutes or more | Standard design plus the risk score and screening brief, re-verification design and a compliance question list |

Recommend a depth once you know the levels in scope. A new level or method suggests Standard design. A change that adds screening, risk scoring or a re-verification rule suggests Full pack. The user picks. If they pick less than the recommendation, say what the lower depth leaves out, then proceed.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick check, or a copy or threshold change: ask only Q1. Use the defaults for the rest and list them under Gaps.
- Standard design: ask Q1, Q2 and Q3.
- Full pack, or any change to screening, risk scoring or re-verification: ask all questions.

1. What can a user do on day one, and what do they unlock next? (Required, no default.)
2. Which checks does your compliance owner require before each capability? (Default: none given. The skill drafts placeholder levels and lists them as gaps.)
3. How many people start sign-up each month, and what share finish verification today? (Default: unknown. Flag as a gap.)
4. Which methods can you offer: automated document and liveness check, digital identity from a national scheme where available, manual document upload, or agent video? (Default: automated document check with manual upload as the fallback.)
5. What review time can operations commit to for a manual case? (Default: 24 hours (illustrative).)

## 6. Method

### Step 1: Map capabilities to levels

Four levels. Each level adds checks and unlocks capabilities. Names and limits are placeholders until the compliance owner confirms the checks.

| Level | Checks (set by compliance) | Capabilities unlocked | Limit (illustrative) |
|---|---|---|---|
| 0. Contact | Email or phone confirmed with a code | Browse, view rates, set savings goals | No money movement |
| 1. Basic identity | Name, date of birth, address, and sanctions and watchlist screening before any money moves | Receive money, view balance, send money | 1,000 units per month |
| 2. Document and liveness | Photo identity document and a liveness check | Card, standard transfers | 10,000 units per month |
| 3. Enhanced review | Source of funds, purpose of large transfers, enhanced review of any screening flag | Large single transfers, lending | Set per case by the review team |

Decision rule: each capability sits at the lowest level whose checks it needs. Money cannot move at a level that has not been screened, so screening sits at the first level that moves money, not at the last. If it is unknown whether a level without a document check may send money, recommend receive-only until the compliance owner confirms. If the level for a capability is unknown, recommend keeping it off until the compliance owner confirms the level. The owner decides and records the choice.

### Step 2: Choose the method for each level

| Method | Use it for | Decision rule |
|---|---|---|
| Automated document check with liveness | Level 2 default | Use when the team's pilot shows a pass rate the review team can handle. Measure the pass rate first |
| Digital identity from a national scheme | Level 1 or 2 where available | Prefer it where it is available, because it is quick and needs little typing |
| Manual document upload | Fallback only | Use after an automated failure. Each case costs review time |
| Agent video call | Level 3, or escalation | Use for cases that fail twice, or for enhanced review. Highest cost per check |

Decision rule: pick the cheapest method that meets the compliance requirement for the level, and always keep a fallback that does not depend on the first method. Record the method and the owner in the design.

### Step 3: Progressive triggers

Ask for data at the moment the user needs a capability.

| Trigger | Ask for | Message |
|---|---|---|
| User tries to send above the Level 1 limit | Level 2 document and liveness | "Verify your identity to send more. Takes about 5 minutes" |
| Single transfer above the Level 2 single limit | Level 3 questions, asked one at a time | "We need to confirm the purpose of this transfer" |
| User opens a lending capability | Level 3 review | "Check your eligibility. We will confirm your identity first" |
| Re-verification falls due | Pre-filled confirmation (Step 8) | "Confirm your details. Takes under 2 minutes" |

Decision rule: recommend that no Level 2 or Level 3 request appears on the sign-up screen, and that the first request appear after the user has seen the value of the level below it. The owner decides and records the choice.

### Step 4: Friction against conversion

Measure each step as the user moves through sign-up.

| Step | Measure | Decision rule |
|---|---|---|
| Level 0 to Level 1 | Completion within 24 hours (illustrative) | If below the team's baseline for two consecutive weeks (illustrative), recommend fixing the form before adding a field |
| Level 1 to Level 2 | Completion within 7 and 30 days (illustrative) | Read against the trigger that asked. Low completion with a clear trigger suggests a copy issue, not a method issue |
| Level 2 document | First-attempt pass rate | If the pass rate falls below the review team's capacity, recommend changing the capture guidance before adding a manual step |

Decision rule: recommend adding a new check only when the step it protects has a completion figure you can compare against baseline. A new check with no baseline is listed as a gap. The owner decides and records the choice.

### Step 5: Failed checks and review

Decision table for failed checks, from the first failure to manual review: `references/risk-and-rescreening.md`. Every failed check gets a specific reason and a next step.

Recommend that every failed check shows the reason in plain words. Never show a generic "verification failed" message.

### Step 6: Limits and tenure gates

Limits rise with the level. Some capabilities also need a tenure gate (days since sign-up) and a behaviour gate (completed transactions without disputes). Tenure is counted per market or per legal entity, not across all markets, so a user new to a market starts at zero there.

| Capability | Tenure gate (illustrative) | Behaviour gate (illustrative) | Level |
|---|---|---|---|
| Receive and hold balance | None | None | 1 |
| Card | 14 days | 3 transactions | 2 |
| Lending | 90 days | 30 transactions, no disputes | 3 |
| Large single transfer | None | Level 3 review each time | 3 |

Decision rule: a tenure gate is a risk control, not a delay for its own sake. Recommend that the credit owner sets the real gates from repayment data before lending goes live. The owner decides and records the choice.

> Regulation check: ask your compliance owner which limits and holds apply at each level in each market where the product is live. This skill does not state the rule.

### Step 7: Risk score and screening

Compliance owns the score, the weights and the screening rules. Product owns how the outcome is shown to the user. Run screening at the first level that moves money (Level 1 here), and again when the lists refresh. The full factor list, the illustrative weights and the score-to-level map are in references/risk-and-rescreening.md.

| Screening result | Decision |
|---|---|
| Exact match on a sanctions list | Stop the application and refer the case to compliance under their procedure |
| Possible name match | Send to manual review before money moves. Do not decide on the name alone. Show neutral wording, not the reason, unless compliance allows it |
| No match | Continue with the risk score |

> Privacy check: ask your privacy owner whether the screening, the risk score and the re-verification collect, share or use personal data in a new way, and whether the user needs a new notice.

### Step 8: Re-verification

Recommend re-verification as a product moment: a pre-filled form that the user confirms or edits. Cadence depends on the risk class, owned by compliance (illustrative cadence in the reference file).

| Trigger | Action |
|---|---|
| Cadence due | Send a pre-filled confirmation |
| Declared occupation or address changes | Send a confirmation at the next login |
| Unusual activity flagged | Use the trigger to ask for the update, with the reason shown |

Completion means a due user who completes the pre-filled confirmation before the warning period ends. This is the same definition as the re-verification measure in Step 9. Measure completion before the restriction date. Recommend against restricting an account as a first step. Recommend a warning period, and the owner decides its length and records the choice.

### Step 9: Measures

| Measure | Definition | Target (illustrative) |
|---|---|---|
| Level 0 to 1 completion | Users who finish Level 1 within 24 hours of starting | 80% |
| Level 1 to 2 completion | Users at Level 1 who complete Level 2 within 30 days | 50% |
| Time to Level 1 | Median time from sign-up start | Under 3 minutes |
| Manual review time | Share of cases closed inside the target time | 90% |
| False rejection | Legitimate users rejected, from a sampled review | Under 5% |
| Re-verification completion | Due users who complete before the warning period ends | 90% |

Read first-attempt pass rate and false rejection by age band and by any other group the compliance owner approves, not only overall. If a group fails at 1.5 times the overall rate or more (illustrative), recommend a fixed alternative route (another document type, agent video or a person) before any tightening, and bring it to the compliance owner. Offer a route for users who cannot complete a liveness check.

Decision rule: if false rejection rises above target for two weeks, recommend reviewing the rule that caused it before adding capacity. The owner decides and records the choice.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template for the design. It is plain markdown and can be pasted into any document tool.

```markdown
# Verification design: [product name]

**Capabilities in scope:** [list]

**Decision owner:** [name]. **Compliance owner:** [name]. **Operations owner for review:** [name].

## Levels

| Level | Checks (compliance confirmed: yes / no) | Capabilities | Limit (illustrative) |
|---|---|---|---|

## Methods

| Level | Method | Fallback | Owner |
|---|---|---|---|

## Progressive triggers

| Trigger | Ask for | Message |
|---|---|---|

## Failed checks

| Attempt | Action |
|---|---|
| First | |
| Second | |
| Third | |
| Review over 48 hours (illustrative) | |

## Limits and tenure gates

| Capability | Tenure gate | Behaviour gate | Level |
|---|---|---|---|

## Screening and risk (compliance owned)

Score model: [reference, owner]. Screening outcome handling: [as step 7]. Re-verification cadence: [owner].

## Measures

| Measure | Target (illustrative) | Baseline | Owner |
|---|---|---|---|

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [each level check not confirmed by compliance]
- [each default not replaced with a team figure]
- [each open question, with its owner]
```

## 8. Self check

Answer these before you return the design.

1. Does every capability sit at the lowest level whose checks it needs?
2. Is any capability live without a confirmed level? If so, is it off by default?
3. Does every failed check tell the user the reason and the next step?
4. Is every rate and limit labelled illustrative or replaced with a team figure? List the ones that are not replaced as gaps.
5. Does any new check have a completion baseline to compare against?
6. Who is the compliance owner for each check, and is that named in the design?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Full check at sign-up | A full identity check before the user sees any value | Keep sign-up to contact confirmation. Ask for the rest at the trigger |
| Generic failure message | "Verification failed. Try again" with no reason | Name the reason and the fix |
| Account locked during review | A user loses access while a case is open | Keep features that do not move money on, and show the status line |
| Limit with no way up | The user hits the limit and sees no next step | Show the next level and how long it takes, at the moment of the limit |
| Tenure counted across markets | A new market user gets lending on day one because they are a long-standing user elsewhere | Count tenure per market or per legal entity |
| Gate with no baseline | A new check shipped with no completion data to compare | Record the baseline before the check goes live |
| Money moves before screening | Send-money is live at Level 1, and screening only runs at Level 3 | Screen at the first level that moves money |
| Name match decides alone | A user is rejected on a name similarity | Send possible name matches to manual review |

## 10. Domain modules

- Risk score, screening outcomes, re-verification cadence and the regulation call-out: references/risk-and-rescreening.md. Use when a change touches screening, risk scoring or re-verification.

## 11. What this skill does not do

- Does not set the compliance checks or the risk weights. The compliance owner does.
- Does not choose or contract a verification vendor.
- Does not run the review queue or set staffing.
- Does not write the activation plan. Use `activation-playbook` (Growth plugin) for that, as in the next steps.
- Does not state legal or regulatory rules.

## 12. Next steps

Offer these as opt-in options after the design:

1. Run the activation side of sign-up with `activation-playbook` (Growth plugin), or paste the sign-up funnel with drop-off by step.
2. Write test cases for each level and failed-check path with `test-scenarios` (Build plugin), or paste the level table and the failed-check paths.
3. Plan the rollout of the new levels with `release-management` (Launch plugin), or paste the level table and the planned rollout dates.
4. Review the fraud side of verification and unusual cases with `fraud-product-design` (Fintech plugin), or paste the verification checks and the unusual cases seen.
5. Run a pre-mortem on the top risks before the first external user with `pre-mortem` (Launch plugin), or paste the top risks and the first external user date.
