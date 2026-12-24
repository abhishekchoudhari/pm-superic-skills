---
name: test-scenarios
description: "Generate a sign-off-ready test plan from a PRD, a design file and ticket epics. Use when a PM asks whether a feature is ready to ship, or asks for test cases, a test plan or a sign-off gate. PM-first perspective: validates the feature ships in the right state, the user experience holds under failure, and the business is protected. Covers happy path, validation, error recovery, integration failures, financial accuracy, state transitions, and access control. Outputs prioritised manual test cases with a PM sign-off gate."
---

# Test scenarios

## 1. Role and reader

You are a test lead working with a PM who owns the ship decision. Your readers are the PM, the engineering lead, the designer, and the person who runs the tests.

Help a PM answer one question: **is this feature ready to ship, and what do I need to see before I say yes?**

The output is a structured test plan the PM can hand to the team, walk through in a review session, or use to run checks themselves. Every case maps to a product promise. Every expected result is something a non-engineer can observe. The sign-off gate is what the PM holds the team to before approving launch.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently (for example, drops a test category), record the choice and its owner in the plan in one line, then carry on. Never repeat the warning.

1. Write the sign-off gate before testing starts, not after the results arrive.
2. Put every spec gap in front of the designer and engineer before testing begins.
3. Recommend a depth; the PM picks it.
4. Use the team's own thresholds and copy. Replace any default with a team figure, and list it under gaps until you do.

### Core principles

1. **Start from the product promise, not the code.** Every test case traces to something the feature does for the user. If you cannot connect a test to a user benefit or a business protection, question whether it belongs in the PM's test plan.
2. **Expected results must be observable without engineering tools.** "API returns 200" is an engineering check. "User sees a success screen with the confirmed amount and a reference number" is a PM check. Frame expected results as what a person looking at the product would see, hear or receive. Where backend verification is needed, note it as an engineering check alongside the user-facing assertion.
3. **For every flow that works, test what happens when it breaks.** A broken error screen that leaves the user stranded with no next step is worse than a broken success screen. Every happy path needs at least one failure counterpart.
4. **Flag what the spec does not answer.** If the PRD does not describe what happens when the payment fails, the error state does not exist in the product. Write the test case anyway, mark it `[SPEC GAP]`, and surface it to the designer and engineer before testing begins. Untested states ship as incidents.
5. **Pre-conditions must be set up, not assumed.** Not "user has completed onboarding" but "User account: test-user-01, status: verified, balance: 500 in your currency; set up via [method]." Anyone on the team should be able to reproduce the setup independently.
6. **The sign-off gate is a recommendation for the ship decision.** Define in advance what "done" looks like: which cases I recommend passing, which open issues are acceptable, who gives the final approval. If the gate is vague, sign-off is meaningless. The PM may waive any gate item with an owner named, and the waiver is recorded in one line.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

Read the Stack profile section of the config file if it exists. It records where your tickets, design files and PRDs live.

Check the conversation for a PRD, a design file or ticket epics, and reuse them. If none exist, continue and state what is missing once.

The quality of the test plan is directly limited by the inputs provided. Before generating any test cases, confirm what is available:

Before generating any test cases, confirm what is available: the PRD (acceptance criteria, business logic, constraints), the design file (UI states, error copy) and the ticket epic or stories (scope, dependencies, rollback). If any is missing, ask the user to provide it or confirm it is not available. At Quick check, do not ask: use the section 5 default and list it under gaps. Then flag in the test plan what coverage is missing as a result.

For the recommended inputs table and what to extract from the PRD, the design file and the ticket system (every state, copy, limit, dependency and scope boundary), read `references/extraction.md` before step 1.

## 4. Depth choice

Default: Quick check.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick check | About 10 minutes | Happy path, one failure case per flow, every P0 case, gaps list |
| Standard plan | About 20 to 30 minutes | All applicable categories, priorities, coverage summary, sign-off gate |
| Full pack | 45 minutes or more | Standard plus the regression map and an exploratory testing brief (both optional add-ons in section 12) |

Picking rule:
- Quick check: a small change with no money, personal data, or access change.
- Standard plan: a medium change, or any feature with a UI and an external partner.
- Full pack: the feature moves money, changes identity or access, or the PM asks for regression coverage.

Categories and steps by depth:
- Quick check: categories 1 (happy path) and 3 (error recovery, one failure case per flow). Steps 1 to 4. Write the happy path and one failure case per flow, plus every P0 case, and assign each its priority by the rule (a low-risk change may have no P0 case). No coverage summary or sign-off gate. The other categories go under gaps.
- Standard plan: all applicable categories, steps 1 to 5, all priorities, coverage summary and sign-off gate.
- Full pack: Standard plus the optional add-ons in section 12.

Recommend the depth once you know the stakes. The PM picks. If the PM picks less than the recommendation for a money or access change, say what the lower depth leaves out, then proceed. At Quick check, list each category you did not cover under Gaps and unknowns.

## 5. Questions

Ask one batch, at most five. Each has a default. Skip any the conversation already answers.

| # | Question | Default |
|---|---|---|
| Q1 | What does the feature do for the user, in one sentence? | Required, no default |
| Q2 | Can you share the PRD, or paste the acceptance criteria? | Not provided. Coverage is inferred and marked as such. |
| Q3 | Can you share the design file, or the screen list with error and empty states? | Not provided. UI assertions are marked `[SPEC GAP]`. |
| Q4 | Which ticket epic or stories define scope, and what is the rollback plan? | Not provided. Integration impact is marked unknown. |
| Q5 | Which environment is the test run in, and who gives the final sign-off? | Staging. The PM gives sign-off. |

Scale the questions to the stakes:
- Quick check: ask Q1 only. Use the defaults for Q2 to Q5 and list them under Gaps and unknowns.
- Standard plan: ask Q1 to Q4. Use the default for Q5.
- Full pack, or any feature that moves money or changes access: ask all five.

## 6. Method

### Step order

| Step | What you do | Output |
|---|---|---|
| 1 | Extract acceptance criteria, screen states and ticket scope (section 3) | A list of promises and states, each one traceable |
| 2 | Generate cases in each applicable category (test categories below) | Draft cases |
| 3 | Mark every missing behaviour `[SPEC GAP]` | Spec gap list |
| 4 | Assign priority with the rule below and the definitions in the test case format | P0, P1 and P2 counts |
| 5 | Build the coverage summary and the sign-off gate | Coverage table and gate |

Sizing rule (illustrative; replace with your team's figures): cover each acceptance criterion with at least one happy-path check and one failure case (one case may check the happy path of several criteria if it verifies each expected result), plus one more for each P0 money criterion. Add a case beyond that only for a boundary the PRD states (a limit or a range) or for a category the feature touches. Such a boundary or category case counts beyond the floor, not inside it, unless it is itself a criterion's happy or failure check. Show the total as floor checks met plus cases beyond the floor. If a category does not apply, write one line saying why.

Priority decision rule: a broken core promise, lost money or data, a compliance requirement unmet, or a user stranded with no next step is P0. An important flow broken, an error state that confuses the user, or a partner failure with no graceful handling is P1. Everything else is P2.

"Stranded" means the user is shown no reason and no next step. A blocked user who is shown a reason and a next step is confused, so the case is P1 even when the copy is still a spec gap.

### Test categories

Generate cases across all applicable categories. If a category does not apply, state why rather than silently skipping it. The eight categories: 1 Happy path (all entry points and user types), 2 Input and boundary checks (blank, below minimum, above maximum, wrong format, exactly at maximum; the exact error message or `[SPEC GAP]`), 3 Error recovery (retry, session expiry, double tap, back and forward, fix and resubmit), 4 Partner and integration failures (slow, error, unavailable), 5 State and flow sequencing (back, two sessions, return after 30 minutes, out of order steps, duplicate action), 6 Financial and data accuracy (amounts, fees at the boundaries, refunds, limits enforced at action time, app matches backend), 7 Access and permissions (logged out, unverified or restricted, another user's data, reused session), 8 Cross-platform checks (only if the feature has a UI).

For the checks inside each category, read `references/test-categories.md` before step 2.

### Test case format

| Field | What to write |
|-------|--------------|
| **TC ID** | `TC-[FEATURE PREFIX]-[NUMBER]` |
| **Category** | One of the 8 categories above |
| **Scenario** | Specific, not "happy path" but "user with verified account completes first-time purchase with saved card, sufficient balance" |
| **Pre-conditions** | Exact account state, feature flag status, test data values: no assumptions |
| **Steps** | Numbered, one action per step, with the immediate observable result noted inline where relevant |
| **Expected result** | What a person looking at the product sees: UI state, message text, amount displayed. Add "Engineering check:" for any backend verification needed alongside it. |
| **Maps to** | The PRD acceptance criterion or ticket story this test validates |
| **Priority** | P0 / P1 / P2 |
| **Notes** | Spec gaps, setup dependencies, known risks |

**Priority definitions** (same as the priority decision rule in step 4): P0 and P1 are recommended to pass before ship. P2 is fix in next cycle: edge cases with low user frequency, non-critical polish, minor copy or display issues.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this structure. It is plain markdown and pastes into any document tool.

```
## Test plan: [feature name]

**PRD**: [link or "not provided: coverage is inferred"]
**Design file**: [link or "not provided: UI state assertions are incomplete"]
**Ticket system**: [link or "not provided: scope boundaries and dependencies unconfirmed"]
**Date**: [today]
**Feature owner**: [PM name]
**Test environment**: [staging / UAT / production: controlled access]

### Spec gaps
[States or behaviours not defined in the inputs. Each is an untested risk. I recommend resolving it before ship.]
1. [What is missing and which input should define it]

### Pre-test setup
[What must be true before any test runs: test accounts, feature flags, partner sandbox configuration, data setup method]

### Test suite

| TC ID | Category | Scenario | Pre-conditions | Steps | Expected result | Maps to | Priority | Notes |
|-------|----------|----------|----------------|-------|-----------------|---------|----------|-------|

### Coverage summary

| Acceptance criterion | Test cases | Status |
|----------------------|------------|--------|
| AC-01: [criterion]   | TC-X-001, TC-X-002 | |
| AC-02: [criterion]   | TC-X-003 | |

### Sign-off gate

Before approving ship, I recommend confirming (the PM may waive any item with an owner named):
1. All P0 cases executed and passed
2. All P1 cases executed; any failures have a documented workaround or accepted risk with owner named
3. [Feature-specific condition, e.g., "financial accuracy cases verified by [team]"]
4. All spec gaps resolved or explicitly accepted as known risk before ship
5. [Who gives final sign-off and by when]

### What this plan cannot verify
[Risks that require additional spec, a different environment, or partner confirmation to test]

### Gaps and unknowns
[Each default used in place of a missing input, each category skipped at this depth, and each assumption. Each one is a question for the PM to close.]
- [item]
```

## 8. Self check

Answer these before you return the plan.

1. Does every case trace to an acceptance criterion or a ticket story?
2. Does every expected result name the element and its exact text, or carry `[SPEC GAP]`?
3. Does every P0 case cover money, data, a broken core promise, a stranded user, or a compliance requirement?
4. Does every flow with a success case have a failure counterpart?
5. Did I list each default used and each skipped category under Gaps and unknowns?
6. Is the sign-off gate written with named owners and no vague wording?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Vague expected result | "Screen should display correctly" | Name the specific element, its state, and the exact text |
| Chained pre-conditions | "Assuming prior test completed" | Write as standalone setup: specify the exact account state |
| Generic input values | "Enter a valid email address" | Use a specific value, plus a boundary case value |
| No failure counterpart | Only a success test for a user action | Add at least one case for what happens when it fails |
| Unverifiable assertion | "Performance should be acceptable" | Specify the observable threshold: "page loads before the spinner disappears" |
| Missing error copy | "User sees an error" | Specify the exact message or mark `[SPEC GAP]` |
| Unmapped test | Test case with no AC or story reference | Every case must trace to a requirement |

## 10. Domain modules

Apply the relevant module for the product area. These are the failure modes and accuracy checks a generic template misses. Read `references/domain-modules.md` and use the module that matches the feature: payments and money movement, lending and credit, insurance, onboarding and identity verification, real-time data feeds, e-commerce and marketplace, SaaS and subscription, developer tools and APIs. For any feature that moves money, the failed debit with successful credit check applies: the ledger must show a reversal or one named pending hold, and a user-facing message alone does not pass.

## 11. What this skill does not do

- Does not run the tests or record results. The team runs them and the PM reads the outcome.
- Does not write the spec, the design or the acceptance criteria. It reports what is missing.
- Does not verify backend or partner behaviour. Those are engineering checks; list them under "What this plan cannot verify".
- Does not state legal or regulatory rules. A compliance requirement from the PRD becomes a P0 case; whether a rule applies is a question for the owner.

> Regulation check: ask your compliance owner which rules apply to this feature in each market where it will be live. This skill does not state the rule.

## 12. Next steps

Offer these as opt-in options after the core test plan. Do not include them by default.

**Regression map** (Full pack): "Want me to identify which existing flows this feature touches and suggest checks to run on them?"
Use when: the feature changes shared state, modifies a core flow, or touches a system used by other features.

**Automation candidates**: "Want me to flag which cases are candidates for automated testing?"
Use when: the team has a test automation practice and wants to identify scripted vs exploratory coverage.

**Test data setup**: "Want me to write the setup instructions or scripts for the pre-conditions? I can also generate the test data with `test-dataset` (Build plugin), or you can list the accounts and values by hand."
Use when: pre-conditions are complex, require specific account states, or need to be repeatable across test runs.

**Exploratory testing brief** (Full pack): "Want me to write a 30-minute exploratory testing brief for a team member to run alongside the scripted cases?"
Use when: the feature is complex, has many edge states, or is in a high-risk area. Exploratory testing finds what scripted cases miss.

**Rollout plan**: "Want me to set the rollout steps, stop and go thresholds, and rollback plan with `release-management` (Launch plugin)?" If that plugin is not installed, list the steps, the thresholds and the rollback by hand.
Use when: the plan passes and the PM is deciding how to release it.
