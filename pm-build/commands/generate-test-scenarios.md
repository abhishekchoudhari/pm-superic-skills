---
description: "Use before a feature ships. Generates a sign-off-ready test plan from PRD, design file, and ticket epic. PM-first: validates the feature ships in the right state, the user experience holds under failure, and the business is protected. Produces manual test cases with a PM sign-off checklist."
argument-hint: "<PRD link or text, design file URL, ticket epic: provide all three for best results>"
---

# /pm-build:generate-test-scenarios: Write Test Cases

Give me your PRD, design file, and ticket epic. I will extract what the feature promises, identify what the spec leaves undefined, and produce a test plan your team can execute: with a sign-off checklist of recommended checks before ship.

## Invocation

```
/pm-build:generate-test-scenarios [PRD link] [design file URL] [ticket epic]
/pm-build:generate-test-scenarios [paste PRD section] (design file and ticket epic not yet available)
/pm-build:generate-test-scenarios [design file URL] The design is ready but PRD is still being written; generate what you can
```

## Workflow

### Step 0: Input check

Before generating any test cases, check what inputs have been provided.

**Inputs to check** (the user can confirm any input is unavailable):
- **PRD**: needed to map tests to acceptance criteria and confirm product requirements are covered
- **Design file**: needed for UI state assertions, error copy, loading behaviour, and empty states
- **Ticket epic / stories**: needed to understand scope, cross-team dependencies, and definition of done

If an input is missing, ask once at Standard plan or Full pack. At Quick check, use the defaults and list them under Gaps and unknowns:
> "To generate a complete test plan I need [PRD / design file / ticket epic]. Can you share it, or should I note it as unavailable and flag what coverage will be missing?"

If the user confirms an input is unavailable, proceed and flag the coverage gap explicitly in the test plan output. Do not silently generate an incomplete plan.

| Missing input | Coverage gap to flag |
|--------------|---------------------|
| No PRD | Test cases are inferred; no traceability to acceptance criteria. Product requirements coverage cannot be confirmed. |
| No design file | UI-facing assertions are incomplete. Error copy, loading states, and empty states will be marked `[SPEC GAP]`. |
| No ticket epic | Scope boundaries are unconfirmed. Integration points and adjacent feature impact are unknown. |

### Step 0b: Pick the depth

Default: Quick check (happy path and error recovery, one failure case per flow, P0 cases only, gaps list). Recommend Standard plan for a medium change or any feature with a UI and an external partner (all applicable categories, coverage summary, sign-off gate). Recommend Full pack when the feature moves money, changes identity or access, or you want regression coverage (adds the optional add-ons in Step 5). The PM picks. If the PM picks less for a money or access change, say what the lower depth leaves out, then proceed.

### Step 1: Extract and map

From the provided inputs, extract:

**From PRD:**
- Every acceptance criterion: list them as AC-01, AC-02, etc.
- Every constraint, limit, or rule: these define boundary tests
- Every third-party dependency: each needs a failure test
- Every compliance or regulatory requirement: always P0

**From design file:**
- Every distinct UI state per screen: empty, loading, success, error, warning, edge display
- Exact copy for error messages, confirmations, and key labels
- Navigation flows and conditional element visibility

**From ticket epic:**
- In-scope and out-of-scope boundaries
- Other systems and features this touches
- Definition of done and any flagged risks

### Step 2: Flag spec gaps

Before writing a single test case, list what the spec does not answer:
- What does the user see when this action fails?
- What happens if the partner system is unavailable?
- What happens at edge inputs: zero value, maximum value, unusual characters?
- How does the user recover if they make a mistake?
- Are there error states in the design file for every user action?

Mark each gap as `[SPEC GAP]` in the test plan. These are open risks. Recommend resolving each one or recording it as an accepted risk before ship; the owner decides and records the choice.

### Step 3: Generate the test plan

Apply the **test-scenarios** skill (Build plugin).

Generate test cases across all applicable categories. At Quick check, cover categories 1 and 3 only and list the rest under Gaps and unknowns. For each, confirm whether it applies or state why it does not:

| Category | What it validates |
|----------|--------------------|
| Happy path | The feature works as designed for the primary user journey and all entry points |
| Input and boundary checks | Every user input behaves correctly at blank, minimum, maximum, wrong format, and edge values |
| Error recovery | User can retry, resume, or recover from failures without losing progress or being stranded |
| Partner and integration failures | External system failures produce user-friendly outcomes, not blank screens or error codes |
| State and flow sequencing | Back navigation, duplicate actions, session return, and out-of-order steps all behave predictably |
| Financial and data accuracy | Amounts, fees, limits, and records match what the user is shown and what is charged |
| Access and permissions | Unauthenticated and unauthorized users are handled correctly with no data exposure |
| Cross-platform | Feature works across the product's supported platforms and screen sizes |

### Step 4: Output the test plan

```
## Test plan: [feature name]

**PRD**: [link or "not provided (coverage is inferred, no AC traceability)"]
**Design file**: [link or "not provided (UI assertions are incomplete)"]
**Ticket system**: [link or "not provided (scope and dependencies unconfirmed)"]
**Date**: [today]
**Feature owner**: [PM name if known]
**Test environment**: [staging / UAT / production, controlled access]


### Spec gaps
[What the spec does not answer. Each item is an untested risk.]
1. [Gap: which input should define this]


### Pre-test setup
[Exact test account states, feature flags, partner sandbox requirements, and data setup instructions]


### Test suite

| TC ID | Category | Scenario | Pre-conditions | Steps | Expected result | Maps to | Priority | Notes |
|-------|----------|----------|----------------|-------|-----------------|---------|----------|-------|


### Coverage (Standard plan and Full pack)

| Acceptance criterion | Test cases | Status |
|----------------------|------------|--------|
| AC-01: [text] | TC-X-001, TC-X-002 | |
| AC-02: [text] | TC-X-003 | |


### Sign-off gate (Standard plan and Full pack)

Before approving ship, I recommend confirming (the PM may waive any item with an owner named):
1. All P0 cases executed and passed
2. All P1 cases executed; open failures have a named owner and documented workaround
3. [Feature-specific condition: financial accuracy verified / partner sign-off received / etc.]
4. All spec gaps resolved or explicitly accepted as known risk before ship
5. [Who signs off and by when]


### What this plan cannot verify
[Risks requiring additional spec, environment, or partner access to test]


### Gaps and unknowns
[Each default used in place of a missing input, each category skipped at this depth, and each assumption]
```

### Step 5: Offer optional add-ons

After delivering the test plan, offer:

- "Want me to **identify which existing flows this feature touches**, so your team knows what to regression-check?"
- "Want me to **flag which cases are automation candidates** for your engineering team?"
- "Want me to **write a 30-minute exploratory testing brief** to run alongside the scripted cases?"
- "Should I **write the pre-condition setup instructions**, and generate the test data with `test-dataset` (Build plugin), so anyone on the team can reproduce the test state?"

## Notes

- Three inputs give a complete, traceable plan. PRD alone gives tests without UI coverage or scope clarity.
- Every test case should map to an acceptance criterion or a ticket story. Unmapped cases are either redundant or untested scope.
- Expected results should be observable by anyone on the team, not just by an engineer with database access. Where backend verification is needed, note it as a separate engineering check.
- The sign-off checklist is a ship decision. Make it specific enough that there is no ambiguity about whether the bar has been met.
- Spec gaps surfaced early are design conversations. Spec gaps surfaced during testing are incidents waiting to happen.
