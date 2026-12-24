---
description: Use before a sales call or deal review where a named competitor comes up. Returns a one-page battlecard with positioning, feature and pricing comparison, objection handling and conversation starters.
argument-hint: "<your product> vs <competitor>"
---

# /create-battlecard: Competitive Battlecard

Produce a short card that a sales rep can read in under two minutes before a call against one named competitor. It covers how each side positions itself, an honest feature and price comparison, answers to the objections reps hear, and questions that steer the conversation.

## Invocation

```
/create-battlecard Our CRM vs Competitor X
/create-battlecard Our project tool vs Competitor Y for mid-market teams
/create-battlecard [upload competitor materials or win/loss data]
```

## Workflow

### Step 1: Pin down the matchup

Send one batch of at most five questions, each with its default:

1. Which competitor, and which of your products and customer segment does the card cover? Required, no default.
2. Is there deal data, call notes or customer feedback to read? Default: none, and every pattern is labelled a hypothesis.
3. Who will use the card? Default: sales reps in live calls.
4. May customers be quoted by name? Default: by type only.
5. What contract does the buyer usually sign, for the price comparison? Default: one typical customer size, stated on the card.

Depth. The default is Quick check: the comparison table, where we win and lose, and three objection answers. At Quick, ask question 1 only. Recommend Standard card when a team will use the card or you hold 10 or more closed deals against this competitor (illustrative). Recommend Full pack when this competitor appears in more than a quarter of your deals, or has just launched or cut price (illustrative). The PM picks.

### Step 2: Gather and label the evidence

Run the **competitive-battlecard** skill (Launch plugin). Search public sources if a search tool is available. If not, ask the PM to paste what they know and label it Reported. Give every competitor claim a label, Confirmed, Reported or Guess, plus a date. A Guess never goes on the card. It is listed under Gaps.

Collect:
- What the product does today, and what they launched recently
- Pricing model and published prices
- Who they target and how they position themselves
- Weak spots, taken from reviews, forums and customer feedback
- News that changes how you pitch (leave out unconfirmed funding details)

### Step 3: Write the card

Use the structure below. The skill's rules for each part apply: at most eight comparison rows, with Tie wherever buyer ranking is unknown; at most three wins and three losses for each side; at most three landmine questions, each useful to the buyer even if they pick the competitor, tied to a real gap with evidence, and never naming or attacking the competitor; each objection answer 40 words or fewer (illustrative): acknowledge, reframe, give one proof, end with a question; the price objection is answered with the total from the price table.

```
## Battlecard: [Your product] against [Competitor]

**Covers**: [product, segment]. **Owner**: [name]. **Made**: [today]. **Review by**: [date, 90 days on (illustrative)]. **Use when**: [the situation where this competitor comes up]

### Company overview
- Sells to / Positioning in one sentence / Pricing model / Recent change

### Where we win
- [advantage]: [proof and its type]

### Where they win
- [their strength]: [concede, reframe, or qualify out]

### Quick comparison
| Capability | Us | Them | Winner (Us / Them / Tie) | Evidence label and date |
|---|---|---|---|---|

### Price for a typical customer ([seats, term, add-ons])
| | Us | Them |
|---|---|---|
| List price per year | | |
| Add-ons and fees | | |
| Total per year | | |

Difference: [amount], [share of their total]

### Objections and answers
| Prospect says | Respond with |
|---|---|
| "They have [feature]" | [answer] |
| "They're cheaper" | [answer built on the total cost] |
| "They're more established" | [answer] |

### Landmine questions
1. "[a question the buyer should put to any vendor]"

### Questions the competitor may plant
1. "[question]". Answer: [response]

### Win and loss patterns
| Group | Deals | Wins | Losses | Win rate | Label |
|---|---|---|---|---|---|

### Choices that differ from the recommendation
- [choice, owner]

### Gaps and unknowns
- [each Guess, each missing figure, each default left in place]
```

A pattern needs 10 or more closed deals in its group (illustrative). A smaller group is a hypothesis, shown with its count. With no deal data, write "No deal data yet" under Gaps.

Full pack adds a talk track per objection, a short briefing for the sales team, and the optional blocks below:

```
### Conversation starters
**If they already use [Competitor]**: [approach for a displacement deal]
**If they are comparing both**: [approach for a head-to-head evaluation]

### Resources
- [customer story that answers this competitor]
- [independent comparison or review]
- [demo script for this matchup]
```

Save as markdown.

### Step 4: Offer what comes next

- "Want a **battlecard for another competitor**?"
- "Should I **run a wider competitor analysis** of the market?"
- "Shall I **draft customer-facing comparison content** from this card?"
- "Do you want the **positioning updated** with what the card showed?"

## Notes

- Set a review at 90 days (illustrative), and again after a competitor launch, a price change, or a lost deal the card did not predict. Once the review date passes, mark the card stale.
- Reps gain the most from the landmine questions, so teach them what to ask, not only what to say.
- Never run the competitor down in front of the buyer. Win on your strengths.
- Real win and loss data beats desk research, so invite the PM to add it.
- One page is the target. Nobody reads ten pages in the middle of a call.

> Regulation check: ask your compliance owner whether comparative claims, price comparisons or quoted customers need review before the card is shared. This skill does not state the rule.
