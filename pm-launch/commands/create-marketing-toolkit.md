---
description: "Use when launching or repositioning a product and you need campaign ideas, positioning, value proposition copy and naming in one pass. Returns a toolkit with options, a recommended positioning and a messaging matrix."
argument-hint: "<product or marketing challenge>"
---

# /pm-launch:create-marketing-toolkit: Marketing Creative Toolkit

One command for the creative side of a launch: campaign ideas, positioning, value proposition copy and product names. Run all four modules together, or ask for only the ones you need.

## Invocation

```
/pm-launch:create-marketing-toolkit AI scheduling tool for remote teams, need launch marketing
/pm-launch:create-marketing-toolkit Help me position our analytics product against enterprise competitors
/pm-launch:create-marketing-toolkit We need a name for our new developer productivity feature
```

## Workflow

### Step 1: Find out what is needed

Send one batch of at most five questions, each with its default:

1. What is the product, who is it for, and what is the one goal? Required, no default.
2. Which modules: ideas, positioning, value statements, naming, or all? Default: the module the request names.
3. What is the value proposition, pasted or described? Needed only for value statements.
4. What are the budget and the team time? Default: a low budget, one person part time.
5. What tone, what topics to avoid, and what proof exists already? Default: plain and friendly, and every claim Unproven until shown.

Depth. Each module defaults to Quick. At Quick, ask question 1, plus question 3 when value statements are in scope, and list the other defaults under Gaps. Quick positioning is five statements with one line of rationale each and no scores. Scoring and a recommendation begin at Standard. Recommend Standard once money or customer-facing copy is committed. The PM picks.

### Step 2: Run the modules requested

**Marketing ideas**: run the **marketing-ideas** skill (Launch plugin).
- Five low-cost ideas. Each has a channel, a core message, why it works (tagged Evidence or Hypothesis) and what keeps it cheap.
- From Standard, each idea also gets a small test with a pass mark written before the test runs. Quick shows neither.
- Cover at least 3 channel types, with at most 1 idea that needs paid media.

**Positioning**: run the **positioning-ideas** skill (Launch plugin).
- Build a set of five alternatives: at least two direct competitors, one indirect, and the option of doing nothing.
- Write 5 statements, one for each angle: customer, outcome, approach, alternative, belief. At Standard, score each 0 to 2 on distinct, valued and provable, then recommend the highest total.

**Value proposition statements**: run the **value-prop-statements** skill (Launch plugin).
- One statement per segment (3 at Quick, 4 at Standard). Each comes in three versions: marketing (a headline of up to 12 words plus a support line), sales (an opening line) and onboarding (one line). The length caps are illustrative.
- Tag each claim Proven, Plausible or Unproven. Recommend keeping Unproven claims out of all copy.

**Product naming**: run the **product-name** skill (Launch plugin).
- Five distinct, memorable names. Each has a rationale, brand fit, memorability and a domain and trademark list for your legal owner.
- Screen for look-alikes and obvious meaning problems. The say-and-spell test and the native speaker check begin at Standard, so list them under Gaps at Quick.

### Step 3: Assemble the toolkit

```
## Marketing Toolkit: [Product]

**Date**: [today]
**Context**: [launch / rebrand / campaign / etc.]

### Marketing Campaign Ideas
| # | Idea | Channel | Core message | Test and pass mark |
|---|------|---------|--------|----------------|

### Positioning Options
| # | Positioning | Angle | Score (of 6) | Decision |
|---|-----------|--------------|----------|------|

**Recommended positioning**: [which, and why]

### Value Prop Copy
| Segment | Marketing | Sales | Onboarding |
|---|---|---|---|

### Claim tags
| Claim | Tag | Proof |
|---|---|---|

### Product Name Options (if requested)
| # | Name | Rationale | Check list for legal owner | Screen result |
|---|------|----------|--------|------|

> Regulation check: ask your legal owner whether each shortlisted name clears trademark and domain checks in each market and category. This skill does not state the rule, and it cannot confirm a name is free to use.

### Messaging Matrix
| Audience | Key Message | Proof Point | CTA |
|----------|-----------|------------|-----|

### Gaps and unknowns
- [each default used, each claim tagged Unproven, each name not yet checked]
```

Save as markdown.

### Step 4: Offer what comes next

- "Shall I **write the full content** (blog post, email, social posts)?"
- "Do you want a **North Star metric** for this campaign?"
- "Would a **competitive battlecard** help back up the positioning?"
- "Should I **plan the whole launch**?"

## Notes

- Test positioning before relying on it: show the top two statements to five people in the segment and ask them to say each back in their own words.
- Write copy in the customer's language, not the team's internal terms.
- Ideas must be specific enough to act on. "Use social media" is not an idea.
- Check names for trademark conflicts before anyone commits to one.
- Tie every piece of marketing to the job the customer is trying to get done, not to a feature.

> Regulation check: ask your compliance owner whether any offer, incentive, claim or comparison in this toolkit needs approval or a disclosure. This skill does not state the rule.
