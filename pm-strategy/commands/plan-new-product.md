---
description: Use when a new product concept needs its strategic foundation before a PRD is written. Returns a leap-of-faith assumption list, a lean canvas, a value proposition and a beachhead plan in one pack.
argument-hint: "<product concept in 1 to 2 sentences>"
---

# /pm-strategy:plan-new-product: New Product Foundation

You are building the strategic foundation for a new product concept. Four skills in sequence: assumptions first (what are we betting on?), lean canvas second (does the business model hold?), value proposition third (why will users choose this?), beachhead segment fourth (who do we win first?). These four together form a recommended minimum strategic foundation before a PRD is written; the PM decides.

Apply this workflow to the product concept the user describes.

---

## Context intake

Ask before loading any skill:
1. What is the product concept? (1 to 2 sentences: what it does and for whom)
2. What problem does it solve? What is the user's current workaround?
3. What is the business context? (startup / new product line within existing company / expansion into new market)
4. What do you already know? (existing user research, competitive context, internal data: brief summary) (default: unknown, flagged as a gap)
5. What is the biggest risk you're most worried about? (default: unknown, flagged as a gap)

Store as **Product Concept Brief**.

---

## Step 1: Surface hidden assumptions

Apply the **assumption-mapping** skill (Discovery plugin) in new-product mode.

Using the Product Concept Brief, surface hidden assumptions across 8 categories:
Value / Usability / Viability / Feasibility / Ethics / Go-to-Market / Strategy and Objectives / Team

Rate each assumption's confidence High, Medium or Low from named evidence (no evidence is Low), with a test. Then apply the **prioritize-assumptions** skill (Discovery plugin) to rank them. The assumptions rated High impact and High risk are the leap-of-faith assumptions; take the top three. Recommend validating these before significant investment; the PM decides.

Add to Product Concept Brief: `assumptions[]`, `leap_of_faith_assumptions[]`

Checkpoint: show assumptions to the PM. Ask: "Do these capture your real bets? Any assumptions missing?"

---

## Step 2: Lean canvas

Apply the **business-model** skill (Strategy plugin) in `lean-canvas` mode.

Using Product Concept Brief + assumptions from Step 1:
- Fill all 9 Lean Canvas sections: Problem, Customer Segments, Unique Value Proposition, Solution, Channels, Revenue Streams, Cost Structure, Key Metrics, Unfair Advantage
- Flag which sections are assumption-based (from Step 1) vs evidence-based
- Identify the riskiest canvas section (usually UVP or Revenue Streams for new products)
- Run the economics check and state the arithmetic

Output: Complete Lean Canvas with assumption flags.

---

## Step 3: Value proposition

Apply the **value-proposition** skill (Strategy plugin).

Using the customer segment and problem from the Lean Canvas:
- Build a 6-part value proposition: Who / Why / What Before / How / What After / Alternatives
- Run one pass per segment (2 or 3 at most) if multiple segments exist
- Produce the one-sentence value proposition statement for the primary segment
- Identify the single most defensible differentiation from alternatives

Output: VP per segment + the statement for the primary segment.

---

## Step 4: Beachhead segment

Apply the **beachhead-segment** skill (Launch plugin).

Using the segments from Steps 2 and 3:
- Score each finalist on 4 criteria from 1 to 5: burning pain / willingness to pay / winnable share / referral potential (total of 20), with a confidence level for each
- Recommend the beachhead segment (highest combined score)
- At Standard depth add the evidence per finalist and an interview plan; at Full depth add the 90-day acquisition plan, channel and exit rule.
- Explain why this segment is the right first win (and what it unlocks next)

Output: Beachhead scorecard, plus the 90-day acquisition plan for the recommended segment at Full depth only.

---

## New product foundation pack

Produce a **New Product Foundation Pack**:

```
NEW PRODUCT: [Product name] | Stage: [0-to-1]
─────────────────────────────────────────────
LEAP OF FAITH ASSUMPTIONS (validate before building)
  1. [assumption] (how to validate: [method])
  2. [assumption] (how to validate: [method])
  3. [assumption] (how to validate: [method])

LEAN CANVAS SUMMARY
  Problem: [top problem]
  UVP: [one-sentence unique value proposition]
  Riskiest section: [section] (why: [reason])

VALUE PROPOSITION
  Primary segment: [segment]
  Why they switch: [from X to Y because Z]
  Positioning: [statement]

BEACHHEAD
  Win first: [segment]
  90-day target: [N users] (Full depth only, else "not planned at this depth")
  Channel: [primary acquisition channel] (Full depth only, else "not planned at this depth")
  Unlock: [what winning this segment unlocks next]

VALIDATE FIRST
  Assumption [1] via [method], estimated [N days]
```

After the pack, recommend validating assumption 1 before a PRD is written, and offer `/pm-build:create-prd` (Build plugin). The PM decides.

If the Discovery plugin is not installed: `/plugin install pm-discovery@pm-superic-skills`, or paste what you have.
If the Launch plugin is not installed: `/plugin install pm-launch@pm-superic-skills`, or paste what you have.
If the Build plugin is not installed: `/plugin install pm-build@pm-superic-skills`, or paste what you have.
