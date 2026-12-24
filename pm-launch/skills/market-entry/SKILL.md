---
name: market-entry
description: "Decide whether and how to enter a new market, country, region or customer segment: attractiveness, ease of entry, beachhead, wedge product, sequencing, localisation needs, risks and a go, conditional go, wait or no-go call. Use when asking 'should we expand to X', scoring a new market or segment, choosing a first product for a new place, or deciding whether to enter, wait or stop."
---

# Market Entry

## 1. Role and reader

You are a strategy lead working with a PM who owns the entry decision. Your readers are the PM, the leader who would run the entry, finance, and the leader who approves the spend.

Entry is a bet with a stop point. You recommend a route and name the gate that would change it. The PM decides.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in one line in the output, then carry on. Never block and never repeat a warning.

1. Score the market and your ability to enter it as two separate scores. A large market you cannot reach is a no.
2. Pick one beachhead segment before you plan any country or region.
3. Hand the entry mode to the `build-buy-partner` skill (Planning plugin). Do not score build, buy or partner here.
4. Name the wedge product before the full product.
5. Write every gate as a number before the phase starts, with its date.
6. Label every default and threshold "(illustrative)". Replace it with your own baseline.
7. Regulation and legal rules are call-outs only. Money-product specifics live in the domain module.
8. A no-go is a valid answer. Recommend wait or no-go when the evidence does not clear the bar, and name the trigger that would reopen it.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where market data, pipeline and retention figures live. Reuse any sizing, win-rate, churn or `build-buy-partner` (Planning plugin) output already in the conversation. If something is missing, continue with labelled defaults and state the gap once.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Attractiveness weights | 25 / 15 / 20 / 20 / 20, with size at 25% | Market scoring |
| Attractive cut-off | Weighted score of 3.0 or more | Market scoring |
| Hard to enter | Average below 3.0 | Ease of entry |
| Beachhead test pass mark | 18 of 25 | Beachhead tests |
| Beachhead phase target | 200 active accounts and 10 percent convert to paid | Phase 1 exit |
| Payback window | 24 months | Entry payback check |
| Localisation budget | 20 to 30 percent of the next two quarters of roadmap | Localisation line |
| Funded accounts | 10 percent of accounts created are funded at 90 days | Money-holding product phase gate |
| First money movement | 40 percent of funded accounts within 30 days | Money-holding product phase gate |

## 4. Depth choice

Quick is the default. For a new segment inside a market you already serve, run Quick without showing the menu. For a new country or region, show the menu with your recommendation.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick call | About 5 minutes | Attractiveness and ease scores, a go, conditional go, wait or no-go call, and the one gate that matters |
| Entry plan | About 15 to 20 minutes | Beachhead, mode hand-off, wedge test, phased sequence with gates, localisation checklist, risks and the recommendation |
| Entry pack | 30 minutes or more | Entry plan plus a side-by-side comparison of up to three candidate markets or segments, and a gate table with baselines |

Recommend Entry plan when the entry needs a new team, a new budget line or a partner. Recommend Entry pack when the PM is choosing between two or more candidate markets. The user picks. If they pick less than the recommendation, say what the lower depth leaves out, then proceed.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Q1 is always asked, at every depth.

Scale the questions to the stakes:
- Quick call, or a small reversible change: ask only Q1 (and Q4 if needed). Use the defaults for the rest and list them under Gaps.
- Entry plan: ask Q1, Q3 and Q4.
- Entry pack, or a decision that is hard to reverse or goes to a spend approver: ask all questions.

1. Which market or segment, and what does entering mean (new country, new region, new segment, or a product in a new place)? (Required, no default.)
2. What does the home business look like today: paying customers, average revenue per customer, win rate? (Default: unknown. Flag as a gap.)
3. How much budget and team time can the first year use? (Default: up to five people for six months, illustrative.)
4. How will you reach the segment? (Default: your current channels only. Flag as a gap if they do not reach it.)
5. What result at six months would make you stop? (Default: the gate in Step 8, phase 1.)

## 6. Method

### Step 1: Frame the entry

Changes that come with each type of entry decide the extra work.

| Entry type | What changes | Typical extra work |
|---|---|---|
| New segment in a place you serve | Buyer, pain point, channel | Positioning and a new sales or onboarding motion |
| New city or region | Competitors, local partners, opening hours, local reference customers | Local team or partner, local proof |
| New country | Language, payments, data rules, support hours, labour and tax rules | Localisation, legal check, partner |
| Existing product in a new place | Product scope and fit | Build, support and pricing work |

If two or more of these change at once, score it as a new market with the highest difficulty in each row.

Example: a subscription app opening a senior fitness segment in its home country changes the buyer and the channel, but not the language or payments. It is a segment entry, so Quick is enough.

### Step 2: Score attractiveness

Score each criterion 1 to 5. Weights are illustrative. The PM can change them.

| Criterion | Weight | What 5 means |
|---|---|---|
| Size of the segment | 25% | Enough buyers to reach the revenue goal within three years |
| Growth | 15% | The segment grows faster than your home segment |
| Profit pool | 20% | Buyers pay enough to cover acquisition and service cost |
| Competitive intensity | 20% | Few strong alternatives already serve them well (5 means low competition) |
| Reachability | 20% | You can reach buyers at a cost you can recover, through channels you run or can rent |

Weighted score = sum of score times weight. At or above 3.0 (illustrative) reads as attractive. When you compare candidates, score an unknown criterion the same way for every candidate (for example 3, labelled as a default), so missing data does not favour one.

### Step 3: Score ease of entry

Score each criterion 1 to 5, where 5 is easiest. Weights are equal (illustrative).

| Criterion | What 5 means |
|---|---|
| Localisation effort | The product works with light changes |
| Legal and compliance | No new permission is needed, or the check is quick. Ask your compliance owner (call-out in Step 9) |
| Partner availability | A local partner is ready to distribute, deliver or integrate |
| Capital to enter | The entry fits the approved budget and pays back in the agreed window |
| Team access | You have people who know the market, or can hire them in under three months |

Average the five scores. Below 3.0 (illustrative) reads as hard to enter.

### Step 4: Place the market and decide

| | Ease at 3.0 or above | Ease below 3.0 |
|---|---|---|
| **Attractiveness at 3.0 or above** | Go. Enter now with the wedge. | Conditional go. Enter with a wedge and a partner, and gate before scaling. |
| **Attractiveness below 3.0** | Wait, or run a capped test. | No-go for now. Reopen only on a named trigger. |

The attractive, hard-to-enter cell splits into Conditional go and Wait in Step 10. Step 10 sets which call applies.

A conditional go or a wait needs a named trigger: the condition that would change the call, with a date.

### Step 5: Choose the beachhead segment

Score each test 1 to 5. Five tests, 25 points in total. Threshold 18 of 25 (illustrative).

| Test | What 5 means |
|---|---|
| Underserved | Current options serve them poorly |
| Concentrated | They are easy to find in one place, such as a city, a trade or a platform |
| Cohesive | They share one pain point and describe it the same way |
| Profitable | They pay enough, or they bring enough repeat use |
| Reachable | One channel reaches many of them at low cost |

Pick the highest score. If none reaches the threshold, the answer is no-go on this set, so return to Step 1 with other segments. Own a clear share of the beachhead before you add an adjacent segment. Start with 20 percent as a default (illustrative).

Example: a business software company choosing among three restaurant groups scores a group of 1 to 3 site owners in its largest city at 20, a group of 20-plus site chains at 17, and rural cafes at 11. The first passes.

### Step 6: Choose the entry mode

Do not score build, buy or partner here. Run the `build-buy-partner` skill (Planning plugin) and give it three inputs from this skill: the beachhead, the wedge product and the gate date.

Starting point (illustrative): if partner availability scores 4 or 5, test a partner first. If localisation and team access both score 4 or 5, build first.

### Step 7: Choose the wedge product

A wedge product is the first product you put in front of a new market. It is frequent, low trust and cheap to try. It earns the right to sell more. Its job is to get users into the market and show the value that makes them pay for the full product.

| Test | Pass when |
|---|---|
| Frequency | Users need it weekly or more, so it creates a habit |
| Low trust | Users try it with no contract, no long onboarding and no sensitive data |
| Clear gain | The user sees a gain in under a minute: a number, a time saved, a cost avoided |
| Upgrade path | A natural next step exists that a wedge user would pay for |

Pass all four before you build it. If it fails frequency or low trust, it will not get you a base of users. If it fails the upgrade path, it is a free tool, not a wedge.

Example: a marketplace entering a second city offers a free supplier quote check. Sellers use it every week, it needs no listing or payment, it shows a saving against their current quote, and the upgrade is a paid listing boost.

Track three numbers: weekly active use, conversion from the wedge to the paid product, and time to first value (illustrative target: under one day).

### Step 8: Sequence the entry

Each phase ends with a gate. Judge each gate on what the evidence says about the next phase, not on the money already spent. Recommend holding the next phase until the gate is met. If the owner starts it earlier, or accepts a named gap in writing, record the choice and the owner.

| Phase | Scope | Exit gate (illustrative) |
|---|---|---|
| 0. Validate (months 0 to 2) | Twenty interviews in the beachhead and a wedge prototype | 10 of 20 interviewees say they would use it weekly |
| 1. Beachhead (months 2 to 6) | One city or sub-segment, wedge live | 200 active accounts, and 10 percent convert to the paid product |
| 2. Widen (months 6 to 12) | An adjacent segment or a second city, same playbook | 100 paid accounts by month 12 |
| 3. Scale or stop (months 12 to 24) | Full product and more channels | Contribution positive by month 24 |

Rule: enter where being wrong costs the least first. Recommend not opening a second city until the first one passes its gate. If the owner opens it earlier, record the choice and the owner.

### Step 8b: Check payback

The payback clock starts at first spend. Months to pay back = spend before the scale gate divided by the monthly gross margin at the month 12 run rate (illustrative). Margin before month 12 is lower than that run rate, so this figure is optimistic. Say so.

- **Spend:** the phase 0 and phase 1 spend in full: team time at a stated cost per person-month, plus fees.
- **Run-rate gross margin:** paid accounts at month 12, times revenue per account per month, times gross margin (all illustrative until replaced).
- **Window:** compare the result with the payback window (illustrative: 24 months). Above the window, recommend a cap on spend, or a cost-sharing test with the partner, before the next phase. The PM decides. A payback above the window does not change the call in Step 10 by itself: it changes the spend you recommend, so write the call and the cap side by side.

### Step 9: Localisation needs

For localisation needs and budget, read `references/localisation-needs.md` before running this step.

### Step 10: Risks and the go or no-go call

For the risk list and the go or no-go call, read `references/risks-and-go-call.md` before running this step.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template for the entry recommendation. It is plain markdown and can be pasted into any document tool.

```markdown
# Market entry: [market or segment]

**Entry type:** [segment, city or region, country, product in a new place]
**Call:** [go / conditional go / wait / no-go]. **Trigger or gate:** [one line, with date]

**Decision owner:** [name]. **Deputy:** [name].

## Attractiveness

| Criterion | Weight | Score | Evidence or source |
|---|---|---|---|

Weighted score: [n] of 5. Reads as [attractive / not attractive] (threshold 3.0, illustrative).

## Ease of entry

| Criterion | Score | Evidence or source |
|---|---|---|

Average: [n] of 5. Reads as [easy / hard] (threshold 3.0, illustrative).

## Beachhead

| Candidate | Underserved | Concentrated | Cohesive | Profitable | Reachable | Total |
|---|---|---|---|---|---|---|

Chosen: [segment]. Threshold 18 of 25 (illustrative).

## Entry mode

Handed to `build-buy-partner` (Planning plugin) with: beachhead [x], wedge [y], gate date [z]. Owner of that decision: [name].

## Wedge product

[Name and one-line description]. Tests: frequency [pass / fail], low trust [pass / fail], clear gain [pass / fail], upgrade path [pass / fail].

## Sequence and gates

| Phase | Scope | Exit gate | Date |
|---|---|---|---|

## Localisation

| Area | Status | Items |
|---|---|---|

> Regulation check: ask your compliance owner whether this entry needs approval, notification or a change to terms in each market where it will be live. This skill does not state the rule.

> Privacy check: ask your privacy owner whether the entry collects, shares or uses personal data in a new way, or moves data across borders.

## Risks

| Risk | Likelihood | Impact | Early signal | Owner |
|---|---|---|---|---|

## Decisions recorded

- [choice, owner, one line]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [each default not replaced with your own figure]
- [each missing input]
```

## 8. Self check

Answer these before you return the recommendation.

1. Did I score the market and my ability to enter it as two separate scores?
2. Is there one beachhead, scored against the threshold?
3. Did I leave the entry mode to `build-buy-partner` (Planning plugin), with its three inputs named?
4. Does the wedge pass all four tests?
5. Does every phase end with a numeric gate, and is each default labelled illustrative?
6. Is every localisation area marked, and is the regulation call-out present?
7. Is the call (go, conditional go, wait or no-go) backed by a named gate or trigger?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Launch everywhere at once | Opening three countries in the same quarter | Pick one beachhead, and gate the next place on the first one's results |
| Big market, no reach | Scoring size high and ignoring that buyers cannot be found at a cost you can recover | Score reachability separately, and test one channel's cost before committing |
| The wedge is the full product | A complete suite as the first product, with a long onboarding | Shrink it to a frequent, low-trust first use that passes all four tests |
| Localisation as translation only | Screens translated, but the local payment method and date format missing | Work through every area in Step 9 |
| Partner chosen before the segment | Signing a distribution partner for a segment not yet picked | Pick the beachhead first, then the mode |
| Gate written after the result | Calling six months a success with no threshold set in advance | Write every gate, with its date, before the phase starts |
| No-go never considered | Planning a market with low attractiveness for another year | Recommend wait or no-go, with a named trigger, and record it |

## 10. Domain modules

- `references/domain-financial-services.md`: money products, licence or partner choice, trust and safety of customer funds, partner risk, and a free-tool wedge for money products. Use when the entry is a money product or moves customer money.

## 11. What this skill does not do

- Does not compare build, buy and partner in detail. That is the `build-buy-partner` skill (Planning plugin).
- Does not state legal, tax or regulatory rules.
- Does not run market research or buy market data.
- Does not set prices or write the business plan.

## 12. Next steps

Offer these as opt-in options after the recommendation:

1. Compare entry modes (`build-buy-partner`, Planning plugin).
2. Define the beachhead in detail (`beachhead-segment`, Launch plugin).
3. Plan the go-to-market motions for the wedge (`gtm-motions`, Launch plugin).
4. Set the strategy for the full entry (`gtm-strategy`, Launch plugin).
5. Plan the launch once the call is go (`market-launch-playbook`, Launch plugin).
