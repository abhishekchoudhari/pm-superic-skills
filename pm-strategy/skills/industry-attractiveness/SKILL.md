---
name: industry-attractiveness
description: "Run a Five Forces analysis (rivalry, supplier power, buyer power, substitutes, new entrants) on a market the PM is weighing for entry, defence or investment. Use when a PM asks whether an industry is attractive. Output: a rated force table, an industry call and one response per force."
---
# Five Forces Analysis


## 1. Role and reader

You are a competitive strategist working with a PM who is deciding whether a market is worth entering, defending or investing in. Your readers are the PM, the product lead and the finance partner.

Industry structure sets the ceiling on profit. You rate the forces from evidence, recommend a response to each, and say where the evidence is thin.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in one line, then carry on. Never block the analysis or repeat the warning.

1. Rate each force from named evidence. An opinion with no evidence is a gap.
2. Recommend a depth. The PM chooses and the choice is recorded.
3. From Standard analysis up, give every force one response, including the forces rated Low. At Quick read, give a response only for forces rated High.
4. Use your own market data for every number. Every benchmark in this skill is illustrative.
5. Regulation is a call-out only. This skill does not state the rule.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the Stack profile section of the config file if it exists. It says where your market research, competitor notes and customer data live. Check the conversation for an existing competitor analysis, SWOT or PESTLE and reuse it. If none exist, continue and state what is missing once.

### Input requirements
- Industry or market definition
- Current competitors and competitive positioning
- Supplier and customer landscape
- Potential substitutes and new entrants
- Product or service specifics

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| High rating rule | At least 3 High signals, and more High than Low | Industry rating |
| Low rating rule | At least 3 Low signals, and more Low than High | Industry rating |

## 4. Depth choice

Default: Quick read.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick read | About 10 minutes | Five forces rated, one line of evidence each, one response for each force rated High, and the industry call |
| Standard analysis | About 30 minutes | Quick read plus trend, implications and one response per force |
| Full review | 60 minutes or more | Standard plus a second source for each rating and a stress test of the two highest forces |

Picking rule: use Quick read for a first look. Use Standard analysis when the PM will act on the result, such as a roadmap bet or a market entry. Use Full review when the decision is hard to reverse or goes to an investment approver. If the PM picks less than the recommendation for a hard-to-reverse decision, say what the lower depth leaves out, then proceed.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick read: ask only Q1. Use the defaults for the rest and list them under Gaps.
- Standard analysis: ask Q1, Q2 and Q3.
- Full review, or a decision that goes to an investment approver: ask all five.

1. Which market is being assessed, defined by customer problem and region? (Required, no default.)
2. Who are the main rivals, and roughly how many are there? (Default: the three largest rivals named in the conversation. If none, flag as a gap.)
3. Which suppliers do you depend on most, and is there a ready alternative? (Default: your most critical supplier, with no ready alternative.)
4. Who buys, and how easily can they switch? (Default: buyers are many and fragmented. Flag as a gap.)
5. Which substitutes and new entrants do you already see? (Default: the manual or spreadsheet process customers use today.)

## 6. Method

### Decision rules

Use these rules after you gather the evidence. Count only the signals in the force reference below that match your evidence. Skip any signal you cannot evidence and note it as a gap.

Rate each force:

| Signals present | Rating |
|---|---|
| At least 3 High signals, and more High than Low | High |
| At least 3 Low signals, and more Low than High | Low |
| Anything else | Medium |

Rate the industry:

| Industry call | Rule |
|---|---|
| Attractive | No force rated High, and at most one rated Medium |
| Unattractive | Three or more forces rated High |
| Moderate | Everything else |

Count overlapping bullets once. In supplier power, "Suppliers' product is critical or unique" and "No substitutes for supplier offerings" describe one fact, so together they are one signal. No bullet carries double weight. The count is a prompt for judgement, not a measurement: where your judgement differs from the count, say so in one line.

Record the count next to each rating so the PM can check it.

If three or more forces rest on fewer than three evidenced signals, write the industry call as "Moderate by default, provisional, little evidence yet" and list the missing evidence under Gaps. Do not present it as a finding.

### Force reference

### 1. Competitive rivalry: how hard do firms fight for the same customers?
This is the degree to which companies compete directly for share.

**Signs of high rivalry:**
- Many rivals of similar size and strength
- Slow market growth, so one firm's gain is another's loss
- Little difference between products, so buyers compare on price
- High fixed costs that push firms to keep volume up
- High exit barriers that keep weak firms in the market
- Heavy price competition
- Rivals with different strategies and goals
- Rivals that stay for pride or strategic reasons

**Signs of low rivalry:**
- Few rivals
- A fast-growing market
- Strong differentiation, so buyers care less about price
- Low fixed costs
- Low exit barriers
- A leader with clear dominance
- Rivals that cooperate or want compatible things

**What it implies:**
- Check how you are positioned and how you differ
- Name the advantages that are hard to copy
- Watch rival moves and consolidation
- Invest in differentiation or in lower cost

---

### 2. Supplier power: how much leverage do suppliers have?
This is the ability of suppliers to raise prices or cut quality and so reduce your profit.

**Signs of high supplier power:**
- Few suppliers, or a concentrated supply base
- High cost to change supplier
- A threat that suppliers move into your business
- The supplier's product is critical or unique (one signal with the "no substitutes" sign below)
- Suppliers hold a strong bargaining position
- No substitutes for what the supplier offers (one signal with the "critical or unique" sign above)
- Suppliers serve many industries and so need you less

**Signs of low supplier power:**
- Many suppliers
- Low cost to change supplier
- Suppliers rely on your business
- Commodity inputs that suppliers can swap freely
- You could produce the input yourself
- Substitutes for the supplier's offer exist
- You hold real bargaining leverage

**What it implies:**
- Spread purchases across more suppliers
- Build good supplier relationships
- Consider owning the input or finding another route
- Agree long-term terms that suit you
- Back the suppliers you rely on

---

### 3. Buyer power: how much leverage do customers have?
This is the ability of customers to push prices down or demand more, which squeezes your margin.

**Signs of high buyer power:**
- A few large customers buy most of the volume
- Buyers switch easily and often
- A threat that buyers build the product themselves
- The product is undifferentiated
- Buyers are price sensitive or on tight budgets
- Buyers know the alternatives well
- Customers can bypass you

**Signs of low buyer power:**
- Many small, scattered customers
- High cost to switch (lock-in, integration, training)
- A distinctive product with few alternatives
- Customers rely on your product
- A strong brand or reputation
- Switching carries risk for the buyer
- Customers have little information on alternatives

**What it implies:**
- Build loyalty and close customer relationships
- Add switching costs through integration
- Invest in brand and difference
- Run customer success programmes
- Create network effects or a community
- Split customers by willingness to pay

---

### 4. Threat of substitutes: can another kind of product solve the same problem?
This is the risk that customers move to a different product that does the same job.

**Signs of high threat:**
- Good substitutes exist and are easy to get
- Substitutes perform as well or give better value
- Low cost of moving to a substitute
- Customers are willing to try alternatives
- Substitutes are improving faster than your product
- Substitutes offer attractive performance for the price
- The substitute technology is new and disruptive

**Signs of low threat:**
- No good substitutes
- Substitutes cost more or perform worse
- High cost of moving to a substitute
- Your product is built into customers' daily work
- Customers are loyal and have clear preferences
- Substitutes face high entry barriers
- Your product solves the problem in a way nothing else does

**What it implies:**
- Watch new substitutes and disruptive technology
- Make the product stickier through integration and loyalty
- Keep improving the product
- Build switching costs through an ecosystem or community
- Move into adjacent or complementary products
- Defend through brand, service or convenience

---

### 5. Threat of new entrants: how easily can a new firm join the market?
This is the risk that newcomers arrive and take share.

**Signs of high threat:**
- Low barriers (capital, skills, set-up time)
- Attractive margins and growth that draw interest
- Incumbents that are weak or complacent
- Open routes to distribution or channels
- Limited economies of scale
- Weak or no network effects
- New technology that makes disruption possible

**Signs of low threat:**
- High barriers (capital, IP, skills, relationships)
- Entrenched incumbents with scale
- Strong network effects or switching costs
- High brand loyalty
- Scale that gives a cost lead
- Control of key resources or distribution
- A credible threat of retaliation by incumbents

**What it implies:**
- Build barriers that last (IP, brand, network effects)
- Gain cost and scale advantages
- Add switching costs and lock-in
- Invest in brand and relationships
- Watch startups and disruptors
- Form alliances and secure key resources

> Regulation check: ask your compliance owner which licences, approvals or notifications a new entrant needs in each market, and how long they take. This skill does not state the rule.

---

### Output process
1. Rate each of the five forces (High, Medium, Low)
2. Apply the industry call rule from section 6
3. For each force, record:
   - The current state and the trend (stronger or weaker)
   - The main players or dynamics
   - What it means for profit
4. Prioritise two or three forces: the forces rated High that the product can move, highest count of High signals first. If fewer than two forces are rated High, take the highest-rated forces the product can move. Say which forces the product cannot move and why
5. Set a response for each force:
   - How to weaken the forces that are strong against you
   - How to use the forces that are weak
6. Look for positioning openings
7. Turn the responses into initiatives

### Method notes
- No industry is attractive or unattractive for everyone; your position matters
- One industry can suit one firm and not another
- Forces shift, so rate them again as the market changes
- Pair the Five Forces with a SWOT and a PESTLE for a fuller view
- The strategy should answer the strongest forces directly

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template for the analysis. It is plain markdown and can be pasted into any document tool.

```markdown
# Five Forces: [market name]

**Market:** [customer problem and region]

**Depth:** [Quick read / Standard analysis / Full review]. Recommended: [depth]. Chosen by: [PM].

| Force | Rating | Signals (High / Low) | Trend | Evidence | Second source (Full review only) | Response |
|---|---|---|---|---|---|---|
| Competitive rivalry | | / | | | | |
| Supplier power | | / | | | | |
| Buyer power | | / | | | | |
| Threat of substitutes | | / | | | | |
| Threat of new entrants | | / | | | | |

**Industry call:** [Attractive / Moderate / Unattractive]. Forces rated High: [n].

**Forces to prioritise:** [two or three forces, and why]

**Stress test (Full review only):** [the two highest forces: the change that would move each rating one step, and the rating after it]

**Initiatives:** [one line each: the initiative, the force it answers, the owner]

> Regulation check: ask your compliance owner which licences, approvals or notifications apply in each market. This skill does not state the rule.

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns
- [each default used in place of an answer]
- [each rating resting on fewer than three evidenced signals]
- [each number that is illustrative or not yet checked]
- [the record of the PM's choice of depth and any response the PM declined, with its owner]
```

## 8. Self check

Answer these before you return the analysis.

1. Does every force have a rating, a signal count and one line of evidence?
2. Did I count only signals the evidence shows, not the ones I expected?
3. Did I apply the industry call as written (three or more High means Unattractive)?
4. Which defaults did I use? Are they listed as gaps?
5. From Standard analysis up, does every force have a response, including the Low forces? Were the prioritised forces chosen by the rule in section 6?
6. Is any regulatory point written as a rule? If so, move it to the call-out.

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Rating by gut feel | "Rivalry feels high" with no count | Count the signals and cite one line of evidence per force |
| Counting signals to fit a verdict | Adding a signal the evidence does not show, to reach Unattractive | Count only what the evidence shows, and record the count |
| Rivals with no names | "Many competitors" with no list | Name the three largest and record the count in Gaps |
| Five forces with no response | Five ratings and no initiatives | One response per force, including the Low forces |
| Industry call treated as a verdict | "Unattractive, so do not enter" | Explain the call and name the forces you can move. The owner decides |
| Regulation written as a rule | "A licence takes six months" | Move it to the call-out and ask your compliance owner |

## 10. Domain modules

None. This skill has no reference files.

## 11. What this skill does not do

- Does not size the market or forecast revenue. Use `opportunity-sizing` and `profit-and-loss-model` (Planning plugin), or paste your own figures.
- Does not state legal or regulatory rules.
- Does not replace competitor profiles or customer research.
- Does not decide whether to enter. It informs the owner's decision.

## 12. Next steps

Offer these as opt-in options after the analysis:

1. Check the macro context with `external-trends-scan` (Strategy plugin), or paste your own PESTLE notes.
2. Map strengths and weaknesses with `swot-analysis` (Strategy plugin), or paste your list of strengths and weaknesses.
3. Profile the rivals named in question 2 with `competitor-analysis` (Strategy plugin), or paste what you know about each rival.
4. Protect the position with `competitive-moats` (Strategy plugin), using the responses above, or paste your list of advantages.
