---
description: Use when you need a macro view of a market before a strategy review or market entry. Returns SWOT, PESTLE, Five Forces and growth options, with a synthesis and recommendations.
argument-hint: "<product, market, or industry>"
---

# /pm-strategy:scan-market: Macro Environment Analysis

Look at a market through four lenses in one pass: SWOT, PESTLE, Five Forces and the growth options matrix. Then join the results into one strategic view.

Depth: Quick for each lens by default (about 10 minutes each, illustrative). Suggest Standard when the result shapes a market entry or a plan, and Full when the decision is hard to reverse or goes to an investment approver. The PM picks.

## Invocation

```
/pm-strategy:scan-market EdTech market for corporate learning
/pm-strategy:scan-market [upload a market brief or strategy doc]
/pm-strategy:scan-market Our fintech product, preparing for board strategy review
```

## Workflow

### Step 1: Gather context

Ask one batch of at most five questions, each with a default. Always ask what decision the scan supports and in which market. Add rivals, evidence, time horizon and owners as the depth needs.

### Step 2: Run the four lenses

Run the skills in this order, each one using what the last found.

**SWOT** (`swot-analysis`, Strategy plugin):
- Inside the business: strengths and weaknesses. Outside it: opportunities and threats
- Quick: 3 to 5 items per quadrant, a provisional stance and one recommendation. Standard: score each item, and send any item backed only by opinion to "to verify" with the cheapest test. Cross the pairs (S/O, W/O, S/T, W/T) to choose a stance (Build, Defend, Fix first, Pivot or Exit), then give 3 to 5 recommendations with owners and metrics

**PESTLE** (`external-trends-scan`, Strategy plugin):
- Political, economic, social, technological, legal and environmental factors
- Impact and likelihood for each, a score, an Act, Monitor or Note action, and the signal with its date

> Regulation check: ask your compliance owner which rules apply to the Legal factor in your market. This skill does not state the rule.

**Five Forces** (`industry-attractiveness`, Strategy plugin):
- Rivalry, supplier power, buyer power, substitutes and new entrants
- An industry call: Attractive, Moderate or Unattractive

**Growth options** (`where-to-grow-next`, Strategy plugin):
- Market penetration, market development, product development and diversification
- Growth options adjusted for risk

### Step 3: Join the results

Read the four outputs against each other and pull out:
- **Converging signals**: points that several lenses agree on
- **Strategic imperatives**: actions that matter in more than one lens
- **Key risks**: the threats and forces to reduce
- **Best opportunities**: the growth options with the best return for their risk

### Step 4: Write the report

```
## Strategic Market Scan: [Market or Product]

**Date**: [today]
**Purpose**: [strategic planning, market entry, and so on]

### Executive Summary
[5 to 7 sentences on the situation and the main recommendations]

### SWOT
| Strengths | Weaknesses |
|---|---|
| [inside, positive] | [inside, negative] |

| Opportunities | Threats |
|---|---|
| [outside, positive] | [outside, negative] |

**Stance and actions**: [stance, then the actions that use strengths and cover weaknesses]

### PESTLE
| Factor | Impact | Likelihood | Score | Action (Act, Monitor or Note) | Signal and date |
|---|---|---|---|---|---|

### Five Forces
| Force | Intensity | Main drivers | What it means for us |
|---|---|---|---|

**Industry call**: [Attractive, Moderate or Unattractive]

### Growth Options
| Option | Opportunity | Risk | Investment | Priority |
|---|---|---|---|---|
| Market penetration | [detail] | Low | [estimate] | [High, Medium or Low] |
| Market development | [detail] | Medium | [estimate] | [High, Medium or Low] |
| Product development | [detail] | Medium | [estimate] | [High, Medium or Low] |
| Diversification | [detail] | High | [estimate] | [High, Medium or Low] |

Category test: [result for any new product category option]

### Synthesis
**Converging signals**: [what the lenses agree on]
**Strategic imperatives**: [the actions that matter most]
**Key risks**: [the main threats]
**Best opportunities**: [growth options with the best return for their risk]

### Recommendations
1. [Recommendation, with evidence from more than one lens]
2. ...
3. ...

### Monitoring Plan
| Signal | What to watch | Source | How often |
|---|---|---|---|
```

Save as markdown.

### Step 5: Offer next steps

- "Should I build a product strategy from these findings (`product-strategy`, Strategy plugin)?"
- "Should I look at the specific competitors the Five Forces named (`competitor-analysis`, Strategy plugin)?"
- "Should I set the price for the penetration option (`pricing-strategy`, Strategy plugin)?"

## Notes

- Ground the analysis in current market data from research, not general knowledge
- PESTLE factors need market data and dated signals, not generic remarks
- Five Forces helps most when it names the specific forces instead of rating them in the abstract
- The growth options should be concrete, not "enter new markets"
- The synthesis is the most valuable part, because it is where the lenses test each other
