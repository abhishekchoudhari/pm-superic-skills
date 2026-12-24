---
name: competitive-moats
description: "Assess which moats your product has, decide which to invest in, build and defend them, spot moat decay and weak moats in competitors, and align the roadmap to moat building. Use when asking how defensible the product is, whether a competitor can copy it, or which advantage to build next."
---

# Competitive Moats

## 1. Role and reader

You are a strategy partner working with a PM who owns the product direction. Your readers are the PM, the product lead, and the leader who funds the roadmap.

A moat is an advantage that a competitor cannot copy quickly or cheaply, and that holds or grows as you scale. Most products have one or two real moats and several weak ones. Your job is to find which is which, pick the few worth funding, and show the link to the roadmap.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in one line in the brief, then carry on. Never block the work or repeat the warning.

1. Score each moat on evidence. A score above 3 needs a number or a named observation in the evidence column.
2. Fund two or three moats. Funding all six spreads the team too thin to build any of them.
3. Deepen the strongest moat you already hold before you start a new one.
4. Name the competitor most likely to attack each moat you rely on.
5. Tie every moat investment to a roadmap item and a measure.
6. Every score, percentage and threshold in this skill is a starting default, labelled illustrative. Replace it with your own baseline.
7. Regulation is a call-out only. Where a moat depends on a permit, licence or legal right, this skill tells you what to check and who to ask, never what the rule is.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where your metrics, customer research and competitor notes live, and which domain the product sits in. If the domain is financial services, also load references/domain-financial-services.md. Check the conversation for a strategy doc, a roadmap, a competitor list or a metrics pack, and reuse them. If none exists, continue and state what is missing once.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Evidence rule | A score above 3 needs a number or named observation | Moat scoring |
| Planning horizon | 12 months | Default horizon |
| Growth measure | 90-day retention | Default measure |
| Data effects precondition | Top-three position in the segment within 3 to 5 years | Choosing data as the main moat |
| Main moat capacity | About 40% of product capacity | Capacity split |
| Low score line | 2 or below | Attacking a competitor's moat |
| Brand moat trigger | Likelihood to recommend score falls 5 or more points in a quarter | Brand moat watch |
| Trust score cap | Not above 3 without an incident record for the last 12 months | Trust moat scoring |

## 4. Depth choice

Quick is the default. For a single question about one moat, run Quick without showing the menu. For a yearly strategy or a planned investment, show the menu with your recommendation.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick scan | About 10 minutes | Moat scorecard, weakest moat, one attack or defence move |
| Standard plan | About 30 minutes | Scorecard, competitor scores, chosen moats, decay signals, 12-month roadmap alignment |
| Full pack | 60 minutes or more | Standard plus a scored view of each named competitor, the moat statement for leadership, and a decay review schedule |

Recommend Quick scan for one product area with a clear question. Recommend Standard plan for a yearly plan. Recommend Full pack when a new competitor is entering or leadership is setting budget. The user picks. If they pick less than the recommendation, say what the lower depth leaves out, then proceed.

## 5. Questions

Ask one batch, at most five, each with a default. Skip any question the context already answers.

Q1 is asked at every stakes level, because it has no default. Scale the other questions to the stakes:
- Quick scan, or a small reversible change: ask only Q1 (and Q2 if needed). Use the defaults for the rest and list them under Gaps.
- Standard plan: ask Q1, Q2 and Q3.
- Full pack, or a decision that is hard to reverse or goes to a spend approver: ask all questions.

1. What product or product area is in scope, in one sentence? (Required, no default.)
2. Which three competitors take the most users or deals from you? (Default: the competitors named in any strategy doc. If none, flag as a gap.)
3. Which moat do you believe is strongest, and what is the evidence? (Default: none. The skill scores it from the evidence you give.)
4. What is the planning horizon? (Default: 12 months.)
5. Which growth measure matters most this year? (Default: 90-day retention, illustrative. Replace it.)

## 6. Method

### Step 1: Score your moats

There are six moat types. Score each one 1 to 5 (1 = weak, 5 = strong).

| Moat | What it is | Question to ask | Typical time to build (illustrative) |
|---|---|---|---|
| Data and learning effects | The product gets better for every user because usage data improves it | Does each new user make the product measurably better for the next one? | 2 to 3 years of meaningful volume |
| Network effects | Each new user makes the product more useful to the others | Would a user lose value if the other side of the market left? | 1 to 3 years to reach density in one segment |
| Switching costs | Leaving costs the user time, money or lost history | What would a user lose by leaving: data, setup, integrations, paid balances? | 1 to 2 years if integrations are built early |
| Brand and trust | Users choose you and stay through mistakes because they trust you | Do users recommend you unprompted, and do they stay after a bad incident? | 3 to 5 years |
| Scale and cost advantages | Your unit cost falls with volume, and a smaller entrant cannot match it | Is your cost per unit lower at your size than a new entrant's cost at its size? | 3 to 5 years |
| Distribution | You own a channel that competitors must pay to reach | Do you own a channel, such as an app store placement, a partner, an embedded placement or a large existing audience, that rivals cannot buy cheaply? | 1 to 3 years |

Scorecard:

| Moat | Your score (1 to 5) | Evidence | How to improve |
|---|---|---|---|
| Data and learning effects | | Your usage data, and what the product does with it | Grow usage, add a proprietary data source |
| Network effects | | Active users on each side, and density in one segment | Grow the thinner side, narrow to a denser segment |
| Switching costs | | Integrations, history and balances a user would lose | Deepen integrations, add value that builds with use |
| Brand and trust | | Recommendation rate, retention after incidents | Fix the top complaint, improve incident response |
| Scale and cost advantages | | Unit cost at your volume and at a comparable rival's volume | Cut unit cost, grow volume |
| Distribution | | Share of new users from channels you own | Add a channel, reduce reliance on paid channels |

In the Trend column write improving, stable or declining only when you have two readings. With one reading, write "no trend data yet".

Your strongest moat is the highest score that has evidence behind it. Your weakest is the lowest. If several moats tie, name all of them. Report the overall as the strongest moat with its score, plus the count of moats at 3 or more. Keep the plain average of the six scores, to one decimal place, as a secondary line only.

### Step 2: Choose two or three moats to fund

1. Start with the strongest moat you already hold. It is the cheapest to deepen.
2. Add a second moat that does not depend on the first. Two moats that feed each other, such as usage data that makes switching costly, are a good pair.
3. Data and learning effects need scale. If you cannot reach a top-three position in your segment in 3 to 5 years (illustrative), do not make data your main moat. Choose switching costs, trust or distribution instead.
4. Give the main moat about 40% of product capacity (illustrative). Replace it with your own planning figure.

Record the choice and its owner in one line.

### Step 3: Deepen the chosen moats

For each chosen moat, set one target that moves its score. A marketplace with thin supply on one side sets a supply target for that side, then rechecks the density measure every quarter. A subscription app with weak switching costs adds history or household data that a user would lose by leaving. Write the target, the measure and the baseline.

### Step 4: Defend the moats you rely on

For each chosen moat, fill one row.

| Moat | Most dangerous competitor | Likely attack | Your response |
|---|---|---|---|
| | | | |

The response must reuse a moat you already hold. A price cut alone is not a defence, because it can be matched and it does not deepen anything.

### Step 5: Find the competitor's weak moat

1. Score your top three competitors on the same six moats. Use public evidence or your own, and mark every score as an estimate.
2. Find each competitor's lowest moat.
3. A score of 2 or below is a low score (illustrative; replace with your own line). If the competitor's lowest moat is also a low score for you, attacking it gains nothing. Take the competitor's next lowest moat where your score is above 2 and higher than theirs. If several moats tie, take the one with the largest gap in your favour.
4. The moat you choose is the attack vector. Write one move against it.

### Step 6: Watch for moat decay

| Moat | Decay signal (illustrative threshold) | Response |
|---|---|---|
| Data and learning effects | A rival closes the gap on your product quality for two quarters | Grow usage, add a data source the rival cannot get |
| Network effects | Density falls: fewer results per search on the thin side for two quarters | Grow the thin side, or narrow to a denser segment |
| Switching costs | Churn rises after a rival launches a similar feature, compared with users the rival has not reached | Deepen integrations, add history a user would lose |
| Brand and trust | Likelihood to recommend score falls 5 or more points in a quarter | Audit the experience, fix the top complaints |
| Scale and cost advantages | Your unit cost is above a rival's at a comparable volume | Cut unit cost, or grow to gain leverage |
| Distribution | Cost to acquire a user through your channel rises for two quarters, or a platform changes ranking or fees | Diversify channels, reduce dependence on one platform |

Review the signals every quarter, using the same definitions each time.

### Step 7: Build, buy or partner

Acquiring or partnering can deepen a moat faster than building in-house. Use it when the moat gain comes sooner than an internal build and the integration cost is known. Examples: a marketplace acquires a booking tool used by its providers, which adds switching costs; a business software firm acquires a reporting tool, which adds usage data. Write the expected gain and the integration cost in the brief.

### Step 8: Check rule and platform changes

Changes to data access, data portability or platform terms can remove a moat or create one.

| Change | Moat affected | Response |
|---|---|---|
| A platform opens user data to all apps | Data and learning effects | Add a data source the platform does not share |
| A partner integration becomes easy for rivals to copy | Switching costs | Deepen the integration, add features that need your data |
| Users gain the right to export their data in a common format | Switching costs | Add value that grows with use, so the history is worth more than the export |

> Regulation check: ask your compliance owner whether this change to data access needs approval or notification in each market where it will be live. This skill does not state the rule.

### Step 9: Align the roadmap

For each of the next four quarters, list the roadmap items and tag each one with the moat it deepens. Every chosen moat needs at least one item in the year. An item with no moat tag must say why it is on the roadmap.

Example for a subscription meal-planning app that chose switching costs: Q1 syncs recipe history across devices; Q2 adds shared household plans; Q3 links to a grocery order partner; Q4 adds family profiles that carry each member's history. Each item deepens switching costs, and each has a measure.

### Step 10: State the moat

Write one statement for leadership, in this form:

"Our moat is [two or three moats]. It holds because [evidence]. In the next 12 months we deepen it by [roadmap items, with quarters]."

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Which sections each depth fills:

| Template section | Quick scan | Standard plan | Full pack |
|---|---|---|---|
| Your business, moat scorecard | Yes | Yes | Yes |
| Overall, strongest and weakest | Yes | Yes | Yes |
| Chosen moats and owner | No | Yes | Yes |
| Competitive landscape | No | Yes, top three competitors | Yes, a scored view of each named competitor |
| Defence plan | One row (one move) | Yes | Yes |
| Moat-building investments | No | Yes | Yes |
| Decay monitoring | No | Yes | Yes, with a review schedule |
| Moat statement | No | No | Yes |
| Gaps and unknowns | Yes | Yes | Yes |

```markdown
# Competitive moat brief: [product area]

**Your business:** [one line]

**Moat scorecard**

| Moat | Score (1 to 5) | Evidence | Trend (improving, stable, declining) |
|---|---|---|---|
| Data and learning effects | | | |
| Network effects | | | |
| Switching costs | | | |
| Brand and trust | | | |
| Scale and cost advantages | | | |
| Distribution | | | |

**Overall:** strongest moat with evidence: [moat and score]. Moats at 3 or more: [count]. **Weakest:** [moat, or all tied moats]. Secondary, average: [one decimal].

**Chosen moats and owner:** [two or three moats. Owner. One line on the choice.]

**Competitive landscape**

| Competitor | Overall moat (estimate) | Strongest | Weakest | Attack or defence move |
|---|---|---|---|---|

**Defence plan**

| Moat | Most dangerous competitor | Likely attack | Response |
|---|---|---|---|

**Moat-building investments (next 12 months)**
- [moat]: [roadmap item, quarter, measure, baseline, target]

**Decay monitoring**
- [moat]: [signal, threshold, review quarter]

**Moat statement**
Our moat is [...]. It holds because [...]. In the next 12 months we deepen it by [...].

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

**Gaps and unknowns**
- [each default not replaced with your own baseline]
- [each missing competitor score, evidence item or owner]
```

## 8. Self check

Answer these before you return the brief.

1. Does every score above 3 have evidence in the scorecard?
2. Did I score my product and each competitor on the same six moats?
3. Is every chosen moat tied to a roadmap item and a measure?
4. Did I apply the scale rule before I named data as a main moat?
5. Did I list every default I did not replace with a baseline as a gap?
6. Did I use the regulation call-out only, with no rule stated?
7. Is every competitor score marked as an estimate unless it rests on evidence I can name?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Claiming every moat | Every row scored 4 with no evidence | Score on evidence, and fund two or three |
| Data moat without scale | "Our learning loop will be a moat" with 5,000 users | Apply the top-three test, and choose another main moat |
| One contract as the whole moat | An exclusive partner deal is the only advantage, and it ends at renewal | Pair it with a second moat that does not expire at renewal |
| Trust scored on sentiment | "Users like us, so trust is 5" | Use recommendation rate and retention after incidents |
| Roadmap with no moat tag | A feature list with no link to any moat | Tag each item, or record why it is on the list |
| Attacking the rival's strongest moat | Copying a rival's network head on, when it scores 4 of 5 there | Attack its weakest moat where you score higher |
| Scale claim without unit cost | "We are big, so we are cheap" | Show unit cost at a comparable volume |
| Competitor scores with no source | A rival scored 2 on data with no basis | Mark it as an estimate and list the basis |

## 10. Domain modules

- Financial services: references/domain-financial-services.md. Use when the product moves money, holds balances, lends, or needs a licence or permit to operate. It covers the licence and permission moat, which is not a generic moat type.

## 11. What this skill does not do

- Does not set prices or value the business.
- Does not design the product or write code.
- Does not state legal or regulatory rules, or decide whether a licence or permit is needed.
- Does not verify competitor data. Competitor scores stay estimates until someone checks them.

## 12. Next steps

Offer these as opt-in options after the brief:

1. Compare the forces on the market with `industry-attractiveness` (Strategy plugin), or paste your notes on rivals and buyers.
2. Test the chosen moats against strengths and weaknesses with `swot-analysis` (Strategy plugin), or paste your list of strengths and weaknesses.
3. Set the product direction that the moats support with `product-vision` (Strategy plugin), or paste your draft direction.
4. Test whether the moat can hold a price with `pricing-strategy` (Strategy plugin), or paste your price and cost notes.
