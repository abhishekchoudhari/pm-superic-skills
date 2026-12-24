---
description: Use to write the value proposition for a product or feature. For each segment it returns six parts (Who, Why, What before, How, What after, Alternatives) and a one-sentence statement. Full proposition also gives a positioning line and a test plan.
argument-hint: "<product or feature>"
---

# /pm-strategy:define-value-proposition: Value Proposition Design

Write the value proposition for one customer segment using the six-part jobs-to-be-done template. It begins with the customer and ends with practical, observable outcomes, which makes it a faster route than the classic canvas.

Depth: Quick draft is the default. It gives the six parts and the statement, with assumptions marked. Recommend Full proposition when the words will appear on a public page, in a sales deck or in a funding pitch, or when the segment is new. It adds an outcome gap table, a comparison against the alternatives, a positioning line and a test plan. The PM picks.

## Invocation

```
/pm-strategy:define-value-proposition AI writing tool for non-native English speakers
/pm-strategy:define-value-proposition [upload pitch deck, PRD, or competitive analysis]
/pm-strategy:define-value-proposition                    # asks about your product
```

## Workflow

### Step 1: Gather context

Take whatever the PM has: a description, an uploaded deck, PRD or competitor analysis, or an existing proposition to improve.

Ask one batch of at most five questions, each with a default. Always ask for the product in two sentences, and for the one segment it serves and their problem. For Full proposition, also ask what customers use today (doing nothing counts) and what evidence exists.

### Step 2: Fill in the template

Use the **value-proposition** skill (Strategy plugin). Tag every line as evidence or assumed.

```
## Value Proposition: [Product]

### For [Segment]:

1. **Who**: [the segment, defined by its problem and constraints, and who is out]
2. **Why**: [the job to be done and the outcomes they want]
3. **What Before**: [today's situation, tools, friction and workarounds]
4. **How**: [the capabilities that deliver each targeted outcome]
5. **What After**: [the change, written from one measure to another]
6. **Alternatives**: [a rival, a manual method, an adjacent tool and doing nothing; why you are better; the switching cost]

### Value Proposition Statement
[One sentence in this form: for [who] with [need], [product] is a [category] giving [benefit]. Unlike [alternative], it [differentiator].]

### Positioning line (Full proposition)
[One line: the category, the who and the proof]

### Test plan (Full proposition)
[5 customers in the segment; pass if at least 4 can restate it and at least 3 would try or switch (illustrative)]

**Canvas credit:** Value Proposition Canvas, Strategyzer AG.
```

With several segments, make one pass for each.

### Step 3: Save and offer next steps

Save the result as markdown, then offer:
- Compare it with rivals using a **Value Curve**.
- Build a **full product strategy** around it.
- Turn it into a **Lean Canvas** or **Startup Canvas**.
- "Should I **turn this into statements for marketing, sales and onboarding** (`value-prop-statements`, Launch plugin)?"

## Notes

- The template runs from customer to solution. The classic canvas puts the product first.
- Each proposition covers one segment, so different segments get different ones.
- A value curve is a handy way to see your offer against rivals on the factors the segment ranks highest.
- The value proposition is one part of the wider strategy: for the whole picture use `/pm-strategy:build-product-strategy`.

If the Launch plugin is not installed: `/plugin install pm-launch@pm-superic-skills`, or paste what you have.
