# Mode reference: job-stories

Read this file when the chosen mode is job-stories. It holds the whole framework for the mode.

## Inputs

You need the product, the feature, the design and the context. SKILL.md section 5 asks for the first three. The context comes from the mode question below.

## Mode question

Which situations set off the need? Default: none. Ask for two or three real situations. With none given, list the gap.

## Framework: the JTBD lens

Look at the job the user hires the product to do, not at the user's role. Each story reads: When [situation], I want [motivation], so I can [outcome].

- **Situation:** the moment that sets off the need.
- **Motivation:** what the user is trying to do at that moment.
- **Outcome:** the result the user is after.

## Step-by-Step Process

1. Find the situations that set off the need.
2. Define the motivation behind the user's behaviour in each one.
3. State the outcome the user wants.
4. Keep the story about the job and leave the role out.
5. Write acceptance criteria that confirm the outcome is reached.
6. Use language that can be observed and measured.
7. Link the design mockups or prototypes.
8. Return the job stories with their acceptance criteria.

## Story template

**Title:** [Job outcome or result]

**Description:** When [situation], I want [motivation], so I can [outcome].

**Design:** [design link]

**Acceptance Criteria:**
1. [The product recognises the situation]
2. [The user can act on the motivation]
3. [Progress or feedback is shown]
4. [The outcome is reached with little effort]
5. [Edge cases are handled well]
6. [Integrations and notifications work]

## Example job story

The 80%, 90% and Thursday in this example are invented. Swap in your own.

**Title:** Check what is left of the weekly snack money

**Description:** When I am deciding how to spend my weekly snack allowance (situation), I want to see quickly what I have already spent (motivation), so I can avoid running out before the weekend (outcome).

**Design:** [design link]

**Acceptance Criteria:**
1. The total spent so far this week shows on the first screen the person sees.
2. The total refreshes within 2 seconds of an expense being logged (illustrative).
3. The share of the weekly budget used shows at a glance, from 0 to 100%.
4. The money left in the weekly budget can be found without opening the log.
5. One screen breaks the week's spending down by category.
6. The person gets a notice when spending reaches 80% of the weekly budget (illustrative).
7. If spending has reached 90% of the weekly budget by Thursday evening, the person gets a reminder (illustrative).
8. One tap from the summary opens the category breakdown (illustrative).

## Quality checks

- The set of job stories covers the whole feature.
- Every story follows the "When... I want... so I can" form.
- Each story has 6 to 8 acceptance criteria that focus on outcomes (illustrative: use your team's own norm).
- Stories centre on the user's situation and motivation.
- Design and prototype links are clear.
