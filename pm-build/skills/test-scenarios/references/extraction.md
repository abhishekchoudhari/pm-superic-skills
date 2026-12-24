# Test scenarios: extracting inputs

The quality of the test plan is limited by its inputs. Before generating test cases, confirm what is available and extract the items below.

### Recommended inputs

| Input | What it unlocks | If unavailable |
|-------|----------------|----------------|
| **PRD** | Acceptance criteria, business logic, constraints, compliance requirements | Test plan cannot map to product requirements; all cases will be inferred, not traced |
| **Design file** | UI states, error screen copy, empty states, loading states, navigation flows | UI-facing assertions will be incomplete: error copy, loading behaviour, and edge states will be marked `[SPEC GAP]` |
| **Ticket epic / stories** | Scope boundaries, cross-team dependencies, definition of done, known risks | Integration points and adjacent feature impact will be unknown |

If any of these is missing, ask the user to provide it or confirm explicitly that it is not available. At Quick check, do not ask: use the section 5 default and list it under gaps. Then flag in the test plan what coverage is missing as a result.

### Extracting from PRD
- List every acceptance criterion: each one must map to at least one test case
- Note every constraint or limit; these define boundary tests
- Identify every third-party dependency: each needs a failure test
- Extract every compliance or regulatory requirement; these are always P0

Flag if the PRD does not cover:
- What the user sees when an action fails
- What happens when a partner system is unavailable
- How the user recovers from an error
- Behaviour at edge inputs (zero value, maximum value, unusual characters)

### Extracting from the design file
For every screen, extract each distinct state:
- **Empty state**: what appears before data loads or when there are no results?
- **Loading state**: is there a spinner or skeleton? What triggers it?
- **Success state**: the designed happy path
- **Error state**: form errors, action failures, permission denials
- **Warning or partial state**: data available but incomplete or stale
- **Edge display states**: long text, maximum list items, zero balance

Also extract:
- Exact copy for all error messages, confirmations, and labels (these become assertion anchors)
- Navigation on each screen (back button, close, deep link entry)
- Conditional visibility: what is shown or hidden based on user state?

Flag if the design file is missing error states, empty states, or loading states for any interactive element.

### Extracting from the ticket system
- What is explicitly in scope and out of scope?
- Which other systems, teams, or features does this touch?
- What is the definition of done?
- Are there known risks or open questions in the ticket comments?
- What happens if this feature is rolled back?
