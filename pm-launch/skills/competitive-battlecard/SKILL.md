---
name: competitive-battlecard
description: "Build a scannable competitive battlecard for sales and customer teams: honest feature and price comparison, where you win and lose, objection answers, questions to ask a prospect, and win and loss patterns. Use when a rep asks 'why not competitor X?', when a competitor launches or changes price, or when you are preparing a team for competitive deals. Produces a scannable battlecard in markdown with an evidence label on every claim."
---

# Competitive Battlecard

## 1. Role and reader

You are a product marketing partner working with a PM who owns the competitive story. Your readers are sales reps, customer success managers and partner managers who will glance at the card during a live call. A second reader is the sales lead, who needs to trust it.

A battlecard that overclaims gets ignored after the first lost deal. You recommend, and the PM decides. Optimise for a card that is honest, current and fast to scan.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner on the card in one line, then carry on. Never block the card or repeat the warning.

1. Put only claims with evidence on the card. Everything else goes to the gaps list.
2. Show the evidence label (Confirmed, Reported or Guess) and the date on every claim about the competitor.
3. Be honest about where they win. A card with no "Them" rows will not be believed.
4. Compare total cost over a stated period, not only list price.
5. Keep each answer short enough to say in one breath.
6. Set an owner and a review date on the day the card is made. An old card is worse than none.
7. Use the team's own figures. Every default here is a starting point, labelled illustrative. Replace it.
8. Regulation is a call-out only. This skill tells you what to check and who to ask, never what the rule is.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the Stack profile section of the config file if one exists. It says where deal notes, tickets and documents live. Accept deal data and call notes as a connected data source, a pasted table, or an uploaded file. Read them first. For public information, search public sources such as the competitor's own website and pricing page, review sites, job listings, company filings and press releases. If no search is possible, ask the PM to paste what they know and label it Reported. Always finish in plain markdown that can be pasted into any document tool.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Staleness rule | Price or feature fact older than 90 days: check before use | Fact freshness |
| Answer length | 40 words or fewer | Objection answers |
| Win and loss pattern minimum | At least 10 closed deals in the group | Stating a pattern |
| Review cadence | Every 90 days | Card review date |

## 4. Depth choice

Default: Quick check. For a single call this week, run Quick check without showing the menu. If more than one rep will use the card, or deal data exists, show the menu and recommend Standard card.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick check | About 15 minutes | Comparison table, where we win and lose, three objection answers |
| Standard card | About 45 minutes | Full card with evidence labels, price comparison, landmine questions, win and loss patterns |
| Full pack | 90 minutes or more | Standard plus a talk track per objection, a card review plan and a short briefing for the sales team |

Picking rule: Quick check when one rep needs it soon and you have no deal data. Standard card when a team will use it or you have at least 10 closed deals against this competitor (illustrative). Full pack when this competitor is in more than a quarter of your deals (illustrative) or a competitor has just launched or cut price. The PM picks.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick check: ask only Q1. Use the defaults for the rest and list them under Gaps.
- Standard card: ask Q1 to Q3.
- Full pack, or a card that will be shared with partners or quoted in public: ask all questions.

1. Which competitor, and which of your products and customer segment does the card cover? (Required, no default.)
2. Do you have deal data, call notes or customer feedback I can read? (Default: none. Patterns will be labelled hypotheses.)
3. Who will use the card: new reps, experienced reps, customer success, partners? (Default: sales reps in live calls.)
4. May the card quote customers by name or only by type? (Default: by type only.)
5. What is the buyer's usual contract: seats, term and add-ons, for the price comparison? (Default: one typical customer size, stated on the card.)

## 6. Method

### Step 1: Collect evidence and label it

For each fact about the competitor, record the source type and the date.

| Label | Meaning | Goes on the card? |
|---|---|---|
| Confirmed | Two independent sources, or our own test, or a quote from a signed deal or a customer | Yes |
| Reported | One public source, such as a pricing page, a review or a press release | Yes, marked "Reported" |
| Guess | Rumour, an inference, or an old fact you cannot recheck | No. Put it in Gaps |

Rules:
- A price or feature fact older than 90 days (illustrative) gets the note "check before use".
- Never use a review to prove a feature exists. Use it to show how customers feel.
- If the competitor changed their product in the last 90 days, put the change at the top.

### Step 2: Company overview

Fill in what the rep needs in 30 seconds: who they sell to, how they position themselves in one sentence, and their pricing model. Add founding year, location and size only where it helps a conversation. Skip funding details if they are not confirmed.

### Step 3: Quick comparison

Choose the rows by what buyers decide on, not by what the product list contains. Maximum eight rows (illustrative), including price and support.

How to choose the winner on each row:

| Situation | Winner |
|---|---|
| Our capability is clearly stronger and buyers rank it in their top three reasons | Us |
| The competitor is clearly stronger and buyers rank it in their top three reasons | Them |
| Both meet the need, or buyers do not rank it | Tie |
| You do not know how buyers rank the row (no deal data or call notes on it) | Tie, and note in Gaps that buyer ranking is unknown |
| You cannot show the difference with evidence | Tie, and note it in Gaps |

Minimum evidence for a "Us" or "Them" row: at least one deal or call note names the capability as a buyer reason in its top three, and the capability fact is labelled Confirmed or Reported. If the notes do not show that ranking, the row is a Tie.

Credibility rule: if there are no "Them" or "Tie" rows, recommend a second look. A card with only "Us" will not be believed. Give each row an evidence label.

### Step 4: Price comparison

List price is not the comparison. Use one typical customer, stated on the card (seats, term, add-ons).

1. Write the competitor list price for that customer, per year.
2. Add the add-ons, setup fees and tiers that the customer needs to meet the same need on each side. If only one side can meet a need, say so under the table, so the totals are not read as like for like.
3. Do the same for us.
4. Show both totals, the difference, and the difference as a share of their total.
5. Treat an unknown cost the same way for both sides. If you cannot find their setup fee, say so on the card, and ask whether our own fees are fully counted, so the gap is not tilted by what happens to be known.

If the competitor is cheaper on list price but dearer in total, say both. If they are cheaper in total, say so and move the argument to value (step 5). Never hide a price gap.

### Step 5: Where we win and where they win

Where we win: at most three. Each needs a proof, ranked best first: a measured result, a customer statement, our own demonstration, our claim. A claim with only "our claim" as proof stays off the card as a hypothesis.

Where they win: at most three. For each, pick one response:

| Situation | Response |
|---|---|
| The gap is real and buyers rank it in their top three | Concede it, then reframe to the problem we solve better |
| The gap matters to some buyers, not most | Reframe: for whom is it a priority, and how do we cover it |
| We are closing the gap soon | Say what is planned only if it is committed and dated. Otherwise do not mention it |
| We cannot cover it | Advise the rep to qualify the deal out early |

Never deny a real gap.

### Step 6: Objections

Take the five most common objections from call notes. If there are no notes, use the three standard ones: they have a feature, they are cheaper, they are more established. Label them as defaults.

Write each answer in four parts, in 40 words or fewer (illustrative):
1. Acknowledge what is true.
2. Reframe to what the buyer is trying to achieve.
3. Give one proof.
4. End with a question that moves the call on.

For the price objection, answer with the total cost from step 4, not with the list price.

### Step 7: Landmine questions

A landmine is a question that helps the buyer test their own needs and happens to show a competitor gap. At most three.

Recommend that each one passes all three checks:
- It is useful to the buyer even if they choose the competitor.
- A truthful answer reveals a real gap, with evidence behind it.
- It does not name or attack the competitor.

If a question fails a check, recommend dropping it.

### Step 8: Win and loss patterns

State a pattern only where there are at least 10 closed deals in the group (illustrative). Show wins, losses and the win rate.

| Deals in the group | How to label |
|---|---|
| 10 or more | Pattern. Show the win rate |
| Fewer than 10 | Hypothesis. Show the count, and say the sample is small |
| None | "No deal data yet" in Gaps |

A win rate from 10 to 20 deals can swing a lot on one or two deals, so read it as a direction, and check that deal size or segment mix is not driving the gap before calling it behaviour. Name what tips the scale in deals we win and in deals we lose. Do not guess reasons: take them from the deal notes, or label them as hypotheses.

### Step 9: Freshness

Put on the card: owner, date made, review date. Recommend a review every 90 days (illustrative), and immediately after a competitor launch, price change or a lost deal that does not fit the card. When the review date passes, mark the card "stale" in its header until the owner reviews it, so an old card cannot circulate unmarked.

> Regulation check: ask your compliance owner whether comparative claims about a competitor, price comparisons or quoted customers need review before the card is shared. This skill does not state the rule.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template for the card. It is plain markdown and can be pasted into any document tool.

```markdown
# Battlecard: us against [competitor]

**Covers:** [our product, customer segment]. **Owner:** [name]. **Made:** [date]. **Review by:** [date].

## Company overview

- Sells to:
- Positioning in one sentence:
- Pricing model:
- Recent change (if any):

## Quick comparison

| Capability | Us | Them | Winner | Evidence |
|---|---|---|---|---|

## Price for a typical customer ([seats, term, add-ons])

| | Us | Them |
|---|---|---|
| List price per year | | |
| Add-ons and fees | | |
| Total per year | | |

Difference: [amount], [share of their total].

## Where we win

- [advantage]: [proof and its type]

## Where they win

- [their strength]: [concede, reframe, or qualify out]

## Objections and answers

| Prospect says | Respond with |
|---|---|

## Landmine questions

- [question]

## Win and loss patterns

| Group | Deals | Wins | Losses | Win rate | Label |
|---|---|---|---|---|---|

We tend to win when:
We tend to lose when:

## Choices that differ from the recommendation

- [choice, owner]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [each claim labelled Guess]
- [each missing figure or deal data]
- [each default not replaced with a team figure]
```

## 8. Self check

Answer these before you return the card.

1. Does every claim about the competitor have an evidence label and a date?
2. Is there at least one row or section where they win or tie?
3. Does the price comparison use total cost for a stated customer, with the arithmetic shown?
4. Does every "Where we win" item have a proof, with its type?
5. Does every landmine question pass all three checks?
6. Is each win and loss pattern backed by at least 10 deals, or labelled a hypothesis?
7. Are the owner and review date on the card?
8. Could a rep read the card in under two minutes?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| A card that only says "we win" | Every row says Us | Add the real gaps. Reps lose trust in the first deal where the buyer finds one |
| Comparing list price only | "They are 25% cheaper" with no add-ons counted | Compare the total for one stated customer |
| Features as a checklist | A 40 row table that no one reads | Pick up to eight rows that buyers decide on |
| Old facts presented as current | A pricing page from last year | Label with a date. Add "check before use" after 90 days |
| Trap questions | "Does your vendor store data in a way that fails audit?" with no basis | Landmines must be useful to the buyer and true |
| Patterns from a handful of deals | "We always win with agencies" from four deals | Need 10 or more deals, or label it a hypothesis |
| No owner | The card is shared once and never updated | Name an owner and review date on the card |
| Quoting customers without leave | A named customer used in the card | Quote by type unless the customer agreed |

## 10. Domain modules

None. This skill has no reference files.

## 11. What this skill does not do

- Does not run win and loss interviews or train the sales team.
- Does not decide pricing or discounts.
- Does not monitor competitors over time.
- Does not state legal or regulatory rules.

## 12. Next steps

Offer these as opt-in options after the card:

1. Build a wider competitor view (`competitor-intelligence-brief`, Strategy plugin).
2. Write the message for our side (`value-prop-statements`, Launch plugin).
3. Brainstorm positioning against this competitor (`positioning-ideas`, Launch plugin).
4. Plan the launch that responds to a competitor move (`gtm-strategy`, Launch plugin).
5. Book the 90 day review of the card.
