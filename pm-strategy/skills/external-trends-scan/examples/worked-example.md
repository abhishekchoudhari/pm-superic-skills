# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The impact and likelihood ratings are judgements for the example. Replace them with your own sourced ratings, and replace the market figures with your own.

Archetype: a grocery delivery app in one city plans a launch in a second country.

## 1. The prompt

> We are thinking about launching our grocery delivery app in a second country next year. Before we plan anything, give me a first look at which macro factors could change it. Mobile orders are about 70 percent of our orders (illustrative), and our home-currency costs rose about 8 percent against the local currency over the last 12 months (illustrative).

## 2. Depth offered and chosen

The agent offers the depth menu from section 4 and recommends **Quick scan**. The PM asks for a first look, before any plan exists, and no investment approver is involved. Standard analysis is for a scan that will shape a market entry, and that comes next if the PM goes ahead. The PM chooses Quick scan.

## 3. Questions

Quick scan asks only Q1. The prompt already answers Q3, so it is not asked. Q2, Q4 and Q5 are not asked at this depth, so their defaults are used.

| # | Question | PM's answer |
|---|---|---|
| 1 | What decision does this scan support, and in which market? (Required) | Which macro factors to look at first, before deciding whether to plan a pilot of grocery delivery in the second country next year. |
| 2 | Which countries or regions are in scope? | Not asked at this depth. Default used: the one market named in Q1, the second country. |
| 3 | Which macro shifts have you seen in the last 12 months? | Answered in the prompt: about 70 percent of orders on mobile (illustrative), and home-currency costs up about 8 percent against the local currency (illustrative). |
| 4 | Which factor groups matter most? | Not asked at this depth. Default used: all six groups, weighted equally. |
| 5 | What time horizon does the plan cover? | Not asked at this depth. Default used: three years. |

## 4. Method

### Step 1: Name the factors

Quick scan asks for one to three factors per group. This example names seven factors: two in Economic and one in each other group. Scores are dated 3 March 2027, and each rating names its signal.

### Step 2: Score each factor

Score = impact x likelihood. High is 3, Medium is 2, Low is 1. The score runs from 1 to 9.

| Rank | Group | Factor | Evidence (signal and date) | Impact | Likelihood | Score | Action |
|---|---|---|---|---|---|---|---|
| 1 | Social | Shoppers in the second country buy groceries on smartphones | National statistics release on smartphone ownership, 1 Feb 2027 (illustrative) | High (3) | High (3) | 9 | Act |
| 2 | Legal | Customer address and payment data must meet the new country's data protection obligations | Judgement, no source yet, 3 Mar 2027 | High (3) | High (3) | 9 | Act |
| 3 | Economic | Consumer spending slows and baskets shrink | Judgement, local spending report not yet pulled, 3 Mar 2027 | High (3) | Medium (2) | 6 | Act |
| 4 | Economic | Currency moves raise the cost of chilled vans bought in the home currency | Own cost ledger, 12 months to Feb 2027 | Medium (2) | High (3) | 6 | Act |
| 5 | Technological | The mapping service raises its prices | Supplier price page, checked 3 Mar 2027 | Medium (2) | Medium (2) | 4 | Monitor |
| 6 | Political | Licences for food delivery in the new country take longer than the plan allows | Judgement, no source yet, 3 Mar 2027 | High (3) | Low (1) | 3 | Monitor |
| 7 | Environmental | Customers expect recyclable packaging | Support contacts, last quarter to Feb 2027 | Low (1) | High (3) | 3 | Monitor |

The home app's own mobile share (about 70 percent of orders, illustrative) is an internal fact, not a macro factor of the second country. It sizes the mobile default in step 4 and is not ranked.

Ranking: scores are sorted highest first. Rank 1 and rank 2 tie on score and on impact. The older signal wins the tie: rank 1 is dated 1 February 2027, and rank 2 is a judgement with no signal, so rank 1 comes first. Rank 3 is above rank 4 because the higher impact wins the tie. Rank 6 is above rank 7 for the same reason.

### Step 3: Apply the decision rule

| Score | Action | Count in this scan |
|---|---|---|
| 6 to 9 | Act | 4 factors (scores 9, 9, 6 and 6) |
| 3 to 4 | Monitor | 3 factors (scores 4, 3 and 3) |
| 1 to 2 | Note | 0 factors |

Check: 4 + 3 + 0 = 7 factors, matching the table.

Interacting factors: ranks 3 and 4 move together, because a weaker local currency and slower spending tend to arrive at the same time. The finance partner reviews them as a pair. Their scores are not added.

Materiality: a factor on public holidays was considered and dropped, because no decision in the plan changes with it.

### Step 4: Set the actions for each factor

| Rank | Action | Owner | Metric |
|---|---|---|---|
| 1 | Make the mobile flow the default in the new market | Product lead | Share of orders placed on mobile in the first month |
| 2 | Map the data flows and check the obligations with the compliance owner before the build starts | Privacy owner, with the compliance owner | Data map signed off, with a date |
| 3 | Set the pilot budget against a basket 10 percent smaller (illustrative) | Finance partner | Average basket value, monthly |
| 4 | Compare buying vans in local currency with leasing, and decide on a hedge | Finance partner | Cost per delivery in local currency |
| 5 | Track the mapping cost per route and review it each quarter | Engineering lead | Mapping cost per route |
| 6 | Ask the compliance owner about the licence and its timeline | Compliance owner | Licence status and expected date |
| 7 | Count support contacts about packaging | Support lead | Packaging contacts per 1,000 orders |

> Regulation check: ask your compliance owner which laws and obligations apply in the second country, and who checks them. This skill does not state the rule.

## 5. Filled output

```markdown
# PESTLE scan: grocery delivery, second country

**Decision supported:** Which macro factors to look at first, before deciding whether to plan a pilot in the second country next year.

**Scored on:** 3 March 2027

**Depth:** Quick scan. Recommended: Quick scan. Chosen by: PM.

## Ranked factors

| Rank | Group | Factor | Evidence (signal and date) | Impact | Likelihood | Score | Action | Owner | Metric | Review date (Monitor rows) |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Social | Smartphone ownership among shoppers | National statistics release, 1 Feb 2027 (illustrative) | High | High | 9 | Act | Product lead | Mobile share of orders, first month | Set by owner |
| 2 | Legal | Data protection obligations for customer data | Judgement, no source yet, 3 Mar 2027 | High | High | 9 | Act | Privacy owner | Data map signed off | Set by owner |
| 3 | Economic | Spending slows, baskets shrink | Judgement, report not yet pulled, 3 Mar 2027 | High | Medium | 6 | Act | Finance partner | Average basket, monthly | Set by owner |
| 4 | Economic | Currency moves on van costs | Own cost ledger, 12 months to Feb 2027 | Medium | High | 6 | Act | Finance partner | Cost per delivery | Set by owner |
| 5 | Technological | Mapping price rise | Supplier price page, 3 Mar 2027 | Medium | Medium | 4 | Monitor | Engineering lead | Mapping cost per route, quarterly | 3 Jun 2027 |
| 6 | Political | Licence timeline | Judgement, no source yet, 3 Mar 2027 | High | Low | 3 | Monitor | Compliance owner | Licence status | 3 Jun 2027 |
| 7 | Environmental | Packaging expectations | Support contacts, quarter to Feb 2027 | Low | High | 3 | Monitor | Support lead | Packaging contacts per 1,000 orders | 3 Sep 2027 |

## Actions

- Act: mobile default (product lead); data map (privacy owner); pilot budget against a 10 percent smaller basket (finance partner); van cost and hedge decision (finance partner). Review dates for Act factors are set by the owners.
- Tie-break used: rank 1 over rank 2, by the older signal (see the ranking note in step 2).
- Monitor: mapping cost per route (engineering lead, quarterly); licence status (compliance owner); packaging contacts (support lead).
- Note: none.
- Pairs that move together: ranks 3 and 4 (spending and currency), reviewed together by the finance partner.

> Regulation check: ask your compliance owner which laws and obligations apply in the second country. This skill does not state the rule.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Stale signal | Older than 12 months | Placeholder ⚠ |
| Act cut-off | Act only for scores of 6 or more | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns
- Ranks 2, 3 and 6 are judgements with no named signal. Each needs a source before the plan is final.
- The smartphone ownership figure and its release date are illustrative. Check them against the published release before the plan is final.
- Q2, Q4 and Q5 are defaults: the second country, all six groups weighted equally, three-year horizon.
- A factor on public holidays was dropped as not material to the decision.
- The 70 percent mobile share and the 8 percent cost rise are illustrative.
- The 10 percent smaller basket is illustrative. Replace it with a figure from the pilot market.
- The licence timeline is unknown. The compliance owner has not been asked.
- No privacy owner is named. The data protection check is open.
- Seven factors are named, which fits Quick scan. If the PM goes on to plan the pilot, run Standard analysis with three to five factors per group.
- Decision recorded: PM chose Quick scan. The decision to plan a pilot is pending, with the PM as owner.
```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Quick scan:** "We sell solar kits in one country and want to add a second. Give me a PESTLE scan, quick scan, so I can decide what to look at first."
2. **Standard analysis with a payments product:** "We plan to move our payments product into a new region next year. Run a PESTLE, standard analysis. The decision goes to the operating committee."
3. **Re-score the Act factors only:** "Our PESTLE from last year is stale. Re-score only the factors that were rated Act, with today's evidence, and list what changed."
