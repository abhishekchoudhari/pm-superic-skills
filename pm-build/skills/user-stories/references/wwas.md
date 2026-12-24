# Mode reference: wwas (Why-What-Acceptance)

Read this file when the chosen mode is wwas. It holds the whole framework for the mode.

## Inputs

You need four things: the product, the feature, the design and the strategic context. SKILL.md section 5 asks for the first three. The strategic context comes from the mode question below.

## Mode question

Which team objective or business goal does this work serve? Default: none. With no answer, list it as a gap. The Why has to tie back to the goal.

## Framework: Why, What, Acceptance

- **Why:** the strategic reason. It links the work to a business or team objective.
- **What:** a brief reminder of the work, with a link to the design. It is not a specification.
- **Acceptance:** outcomes someone can observe at a high level, with no detailed specification.

## Step-by-Step Process

1. Write the strategic Why. Tie the work to a business or team objective.
2. Write the What in a few lines and point to the designs.
3. Write the Acceptance Criteria as high-level outcomes, not detailed specifications.
4. Make each item independent, so the team can build the items in any order.
5. Keep each item negotiable. It should start a conversation with the team and not fix the solution.
6. Make each item valuable. It should deliver a measurable gain for a user or the business.
7. Make each item testable. Someone should be able to observe and verify every outcome.
8. Size each item so the team can estimate it and finish it in one sprint.

## Item template

**Title:** [What will be delivered]

**Why:** [1 to 2 sentences linking the work to the strategic context and team objectives]

**What:** [A short description with the design link. At most 1 to 2 paragraphs. A reminder of the discussion, not a specification.]

**Acceptance Criteria:**
- [Observable outcome 1]
- [Observable outcome 2]
- [Observable outcome 3]
- [Observable outcome 4]

## Example WWA item

The 2 seconds in this example is invented. Swap in your own figure.

**Title:** Show spending against the weekly budget as it happens

**Why:** People who see what they have spent right after they spend it make better budget choices. This supports our goal of helping users stay aware of their money and overspend less.

**What:** Show this week's spending against the user's budget, and refresh it each time they log an expense. Designs are at [design link]. This note records what we talked about. The team will settle the detail in conversation as they build.

**Acceptance Criteria:**
- The spending total refreshes within 2 seconds of an expense being logged (illustrative)
- A progress bar shows how much of the budget is used
- The money left in the budget is visible without scrolling or tapping
- An expense in any category is counted in the total

## Quality checks

- The set of items covers the whole feature.
- Every item has a Why, a What and Acceptance Criteria.
- Items are independent and can be delivered in any order.
- Items are sized so the team can estimate them and finish each in one sprint.
- The strategic context is clear enough for the team to make decisions.
- Design references are included to guide the build.
