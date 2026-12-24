---
description: Use when you have research data (surveys, interviews, feedback, analytics) and need to know who your users are. Returns personas, behavioural segments, a customer journey map and recommendations.
argument-hint: "<research data, survey results, or product description>"
---

# /pm-discovery:map-user-research: User Research Synthesis

Convert raw research into personas, behavioural segments and a customer journey map. Input can be survey data, interview notes, feedback, analytics, or just a product description for exploratory work.

## Invocation

```
/pm-discovery:map-user-research [upload survey results, interview notes, or feedback data]
/pm-discovery:map-user-research B2B project management tool for agencies: help me understand our users
/pm-discovery:map-user-research [paste user feedback or support ticket data]
```

## Workflow

### Step 1: Take in the research

Any mix of these will do:
- Survey responses (CSV, spreadsheet or pasted)
- Interview notes or transcripts
- Support tickets or feature requests
- Product analytics or behavioural data
- Recommend score or satisfaction data
- A product description (for exploratory work with no data)

Ask one batch of at most five questions, each with a default: (1) the product or area, and the decision this informs (required, no default); (2) what research exists and how many participants (default: what was pasted or uploaded); (3) whether a buyer and a different end user exist (default: no); (4) what the team believes about these users (default: none stated); (5) how many personas (default: 3).

Depth: Quick by default (three one-paragraph personas, one line per segment, one line per journey stage). With under 10 participants, run Quick and label it assumption based. With 10 or more participants guiding a roadmap or design, recommend Standard. The PM picks. Quick asks question (1) only. Each Quick persona is one paragraph (main job, top pain, top gain). Counts, product fit, the unexpected insight and the loss-rate flags begin at Standard.

### Step 2: Build personas

Apply the **user-personas** skill (Discovery plugin):
- Default to 3 personas (2 if the data supports only 2, up to 5 on request), clustered by main job and behaviour
- For each persona: a role label (no invented name), who they are, the main job to be done, the top 3 pains and top 3 gains each with a count and held by at least 20% of that persona's participants (illustrative; replace with your own), and a product fit of Strong, Partial or Weak. A pain counts as addressed only if the product answers it and fewer than half of the persona still report it
- Give one unexpected insight per persona only if it goes against what the team believes, at least 3 participants show it, and it changes a decision. Otherwise write none found
- Show the share of participants each persona holds, and the unplaced participants. Size the user base in the segmentation step, not from participant shares

### Step 3: Segment the users

Apply the **market-segments** skill (Strategy plugin, user-segments mode):

- State the mode in one line (user-segments) and build at least 3 segments based on behaviour and needs, not demographics alone
- For each segment: size, behaviour, JTBD, needs and pains, current product fit, value proposition, and a call of invest, maintain or de-prioritise
- Link each segment to the personas it overlaps, and place each user in one segment only

### Step 4: Map the journey

Apply the **customer-journey-map** skill (Discovery plugin) to one persona, the highest priority (the PM may choose another):

- Use the stages Awareness, Consideration, Acquisition, Onboarding, Engagement, Retention, Advocacy (5 to 8; fit them to the product)
- For each stage: touchpoints, user actions, thoughts, emotion scored -2 to +2 and marked evidence or assumed, pain points, and one opportunity per pain
- Where stage counts exist, rank losses from the first committed stage. Flag any ranked stage with a loss rate of 40% or more (illustrative) and the ranked stage that loses the most users
- Name the aha moment only when you can show two retention rates and their ratio, and say it is a correlation. Otherwise mark it assumed

### Step 5: Write the research report

```
## User Research Report: [Product]

**Date**: [today]
**Data sources**: [what was analysed]
**Sample size**: [where known]

### Executive Summary
[3 to 5 sentences: the main findings and what follows from them]

### Personas

#### Persona 1: [Role label]
- **Who**: [role, context, experience level]
- **Primary JTBD**: [When..., I want to..., so I can...]
- **Key pains**: [top 3]
- **Key gains**: [what delights them]
- **Behavioural pattern**: [how they use the product]
- **Participants**: [n and share of participants]
- **Product fit**: [Strong / Partial / Weak]. **Unexpected insight**: [or none found]

[Repeat per persona]

### User Segments
| Segment | Size | Behaviour | Primary JTBD | Product Fit | Recommendation (invest / maintain / de-prioritise) |
|---------|------|-------------|-------------|-------|--------|

### Customer Journey Map
| Stage | Touchpoint | Emotion (-2 to +2) | Evidence or assumed | Pain Points | Opportunities |
|-------|-----------|---|---|-------------|---------------|

### Key Insights
1. [Insight and its supporting evidence]
2. ...

### Recommendations
1. [Action that follows from a finding]
2. ...

### Gaps and unknowns
[What the data could not answer, and the research that would]
```

Save as markdown.

### Step 6: Suggest what comes next

- "Shall I **write interview scripts** to go deeper on one persona?"
- "Should I **run sentiment analysis** across these segments?"
- "Want a **value proposition** built for the top persona?"
- "Should I **prioritise the journey pain points** as feature opportunities?"

## Notes

- When data is thin, say so: under 10 participants gives hypotheses, not conclusions
- A persona earns its place by changing a product decision, not by decorating a slide
- Behavioural segments guide product decisions better than demographic ones
- A journey map should show emotion as well as action: where users feel frustrated or pleased drives priorities
- With no data, offer research-informed hypotheses and say how to test them

If that plugin is not installed: `/plugin install pm-strategy@pm-superic-skills`, or paste what you have.
