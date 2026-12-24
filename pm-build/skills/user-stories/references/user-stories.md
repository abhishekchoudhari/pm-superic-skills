# Mode reference: user-stories

Read this file when the chosen mode is user-stories. It holds the whole framework for the mode.

## Inputs

You need the product, the feature, the design and the assumptions. SKILL.md section 5 asks for all four.

## Mode question

Which user roles and journeys are in scope? Default: the roles named in the request.

## Framework: the 3 C's and INVEST

The 3 C's are Card, Conversation and Confirmation.

- **Card:** a short title and a one-line statement of the story.
- **Conversation:** the talk in which the team shares what the story is for.
- **Confirmation:** the acceptance criteria that show the story is done.

INVEST is the test for each story: Independent, Negotiable, Valuable, Estimable, Small, Testable.

## Step-by-Step Process

1. Study the feature using the design and the context you were given.
2. List the user roles and the separate journeys each one takes.
3. Apply the 3 C's:
   - Card: a short title and a one-line story
   - Conversation: the intent, ready to discuss with the team
   - Confirmation: clear acceptance criteria
4. Test each story with INVEST. It should be Independent, Negotiable, Valuable, Estimable, Small and Testable.
5. Write in plain language that a primary school graduate can follow.
6. Link the design files so people can see what is meant.
7. Return the stories in the structured format below.

## Story template

**Title:** [Feature name]

**Description:** As a [role], I want [action], so that [benefit].

**Design:** [design link]

**Acceptance Criteria:**
1. [A criterion someone can test]
2. [A behaviour someone can see]
3. [What the system accepts or rejects]
4. [An edge case]
5. [A performance or accessibility point]
6. [An integration point]

## Example user story

**Title:** Recently viewed products

**Description:** As an online shopper, I want a "Recently viewed" section on the product page, so that I can return to items I looked at earlier.

**Design:** [design link]

**Acceptance Criteria:**
1. The section shows on the product page for any shopper who has viewed at least one other product.
2. A shopper on the first product page of a session does not see the section.
3. The product on screen is left out of the section.
4. Each product in the section shows its picture, name and price.
5. Each product in the section shows when it was last viewed.
6. Tapping a product in the section opens that product's page.

## Quality checks

- The set of stories covers the whole feature.
- Every story has a title, a description, a design link and 4 to 6 acceptance criteria (illustrative: use your team's own norm).
- Stories are independent and can be built in any order.
- Each story is sized to fit one sprint.
- Stories point to the related design documents.
