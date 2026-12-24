# Worked example: a stock tracker for home bakers (illustrative)

The business, the people and every number in this example are invented. The 25% paying share, the 2.40 variable cost, the 36 acquisition cost, the 6% monthly churn and the cost lines are illustrative. Replace them with the team's own figures. Amounts are in your currency.

This example has two parts. Part A runs the default mode, startup-canvas, in full. Part B shows lean-canvas on the same idea, to show a different mode.

## Part A: startup-canvas (the default for a new product)

### 1. The prompt

> We want to launch a stock tracker for home bakers, sold as a monthly subscription. Build the startup canvas for the launch.

### 2. Mode chosen

The PM names a launch and a new product, so the mode is **startup-canvas**. The agent states this in one line and carries on. The PM accepts it.

### 3. The five questions

| # | Question | PM's answer |
|---|---|---|
| 1 | What is the product, in one sentence? | An app that tracks flour, butter and other stock, and warns the baker before a planned bake runs short. |
| 2 | Who is the target customer, and is there one first segment? | Home bakers who sell at weekend markets. First segment: about 1,000 such bakers in one city (team estimate). |
| 3 | What is the competitive context? | Spreadsheets and paper notebooks. One general inventory app, which bakers find too complex. |
| 4 | Established or new, and what constraints apply? | New product. A team of three. No revenue yet. |
| 5 | What decision will the canvas support? | A go or no go on a three-month pilot with 50 bakers. |

All five are asked, because the decision goes to a spend approver (the pilot budget), which the stakes rule in SKILL.md section 5 covers.

### 4. Strategy, part 1: the nine product strategy sections

| Section | Entry | Mark |
|---|---|---|
| 1. Vision | Every baker sells what they planned to bake. | Fact (team wording) |
| 2. Market segments | First segment: weekend-market bakers with a fixed weekly bake plan. Job to be done: know what to buy before a bake, without a spreadsheet. Why first: they buy the same ingredients each week, so alerts help from the first week. | Assumption |
| 3. Relative costs | Unique value, not lowest cost. The app sells the bake-plan alerts, so it is priced above a basic spreadsheet. | Fact (team choice) |
| 4. Value proposition | Before: stock checked by hand, and a missed ingredient costs a market morning. How: a weekly bake plan, a stock count, and an alert 48 hours before a shortfall. After: bake what was planned, with no emergency trip to the shop. Alternatives: notebooks, and a general inventory app. | Fact |
| 5. Trade-offs | No wholesale or cafe accounts. No web shop in year one. | Fact (team choice) |
| 6. Key metrics | North Star: planned bakes completed without a shortage, per paying baker per month. OMTM this quarter: share of trial users who start paying, target 25% (illustrative). | Illustrative |
| 7. Growth | Product-led: a free 30-day trial, then a paid plan. Channels: local bakers' groups and weekend market organisers. | Assumption |
| 8. Capabilities | Build: the stock count and alert screens. Partner: payments and app store listing. | Fact |
| 9. Can't/Won't | A competitor could copy the alerts. It would still lack the local bakers' network and the weekly bake-plan habit. The segment, the trial and the alerts reinforce each other. | Assumption |

### 5. Strategy, part 2: the business model

**Cost structure (monthly, fixed):**

| Item | Amount |
|---|---|
| Salaries (team of three) | 15,000 |
| Hosting, tools and app store fees | 1,200 |
| Marketing | 3,000 |
| **Total fixed costs** | **19,200** |

Variable cost per subscriber: 2.40 per month (payment fees and hosting, illustrative).

**Revenue streams:** one plan, 12 per month per subscriber.

Contribution per subscriber: 12.00 minus 2.40 = **9.60 per month**.

### 6. Method applied: economics check

The startup-canvas test has three parts. The first segment is where the team proves conversion and acquisition cost. It is not expected to fund the whole team, so the test reads the gap and asks what closes it.

1. **Break-even count:** 19,200 / 9.60 = **2,000 subscribers**. Check: 2,000 x 9.60 = 19,200.
2. **Payback on acquisition:** an acquisition cost of 36 per paying baker (illustrative) divided by 9.60 contribution = **3.75 months**.
3. **First segment at an assumed paying share:** 25% of 1,000 bakers (illustrative) = **250 subscribers**. Contribution: 250 x 9.60 = **2,400 per month**. Gap against fixed costs: 19,200 minus 2,400 = **16,800 per month**.

Even if all 1,000 bakers paid, contribution would be 1,000 x 9.60 = 9,600, leaving a gap of 9,600. The segment alone cannot reach break-even at any share.

**What would close the gap (the PM chooses):**

| Route | Arithmetic | Result |
|---|---|---|
| A later segment | 2,000 subscribers / 0.25 = 8,000 bakers in the reachable market at the same share | The market must be about 8 times the first segment. Not yet identified. |
| Lower fixed costs | 250 x 9.60 = 2,400, so fixed costs would need to fall to 2,400 | Not realistic for a team of three. |
| Higher price | 19,200 / 250 = 76.80 contribution per subscriber, so a price of about 79.20 with 2.40 variable cost | Far above the 12 plan. Not plausible for this segment. |

The OMTM of 25% is a share of trial users. Reading it as a share of the whole segment assumes every baker in the segment starts a trial, so 250 is an upper bound.

**Reading:** unit economics are sound (payback under four months). The scale path is unproven. The decision the canvas supports is a pilot, so what matters is what the pilot teaches. The pilot's extra spend is the marketing line, 3 x 3,000 = 9,000 over three months (salaries are paid whether or not the pilot runs).

### 7. Method applied: coherence and hypotheses

**Coherence check:** the segment, the trial and the alerts reinforce each other. The fixed cost base conflicts with the segment size. Flagged.

**Hypotheses and experiments (step 6):**

| Hypothesis | Experiment | Success signal | Owner |
|---|---|---|---|
| Bakers will pay 12 per month for weekly stock alerts. | A landing page with pre-orders, shown to 50 bakers over two weeks. | [team sets it] | Product lead |
| A second segment of bakers exists that brings the reachable market near 8,000 at the same paying share. | Ten interviews with bakers who sell online or to cafes, and a count from public listings. | [team sets it] | Team lead |
| Local bakers' groups bring paying subscribers at a cost the team can carry. | A three-month pilot with 50 bakers, measuring acquisition cost per paying baker. | [team sets it] | Growth lead |

### 8. The filled output template

```markdown
# startup-canvas: stock tracker for home bakers

**Mode:** startup-canvas. **Why this mode:** new product and launch, named by the PM.

**Inputs used:** the five answers in section 3 above. The first segment is 1,000 bakers, a team estimate recorded as an assumption.

## Canvas

- Vision: every baker sells what they planned to bake. (fact)
- Market segments: weekend-market bakers with a fixed weekly bake plan, first. (assumption)
- Relative costs: unique value, priced above a spreadsheet. (fact)
- Value proposition: weekly bake plan, stock count, alert 48 hours before a shortfall. (fact)
- Trade-offs: no wholesale or cafe accounts; no web shop in year one. (fact)
- Key metrics: North Star planned bakes without shortage; OMTM share of trial users who pay, 25% (illustrative).
- Growth: product-led trial; local bakers' groups. (assumption)
- Capabilities: build stock and alert screens; partner for payments. (fact)
- Can't/Won't: the local network and weekly habit are harder to copy than the alerts. (assumption)
- Cost structure: 19,200 fixed per month; 2.40 variable per subscriber (illustrative).
- Revenue streams: 12 per month per subscriber; contribution 9.60.

## Economics check

- Test: break-even count, acquisition payback, and the first-segment gap.
- Arithmetic: 19,200 / 9.60 = 2,000 subscribers to break even. Payback 36 / 9.60 = 3.75 months (illustrative). First segment at 25% (illustrative): 250 x 9.60 = 2,400 per month, a gap of 16,800.
- Result: the first segment does not reach break-even alone. A reachable market of about 8,000 bakers at the same share would. The PM decides whether the pilot is worth running to learn the real share and acquisition cost.

## Coherence check

- Market segment, trial and alerts: reinforce each other.
- Fixed cost base and segment size: conflict. Flagged.

## Hypotheses and experiments

(Table in section 7 above.)

## Numbers used
| Number | Value | Source |
|---|---|---|
| Viability test | LTV above 3 times CAC | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- Salaries, hosting and marketing are example figures. Replace with the team's budget.
- 2.40 variable cost, 36 acquisition cost and the 25% share are illustrative.
- The 1,000-baker segment is a team estimate, not counted from a source.
- No second segment is identified yet.
- Competitor pricing has not been checked. Use `pricing-strategy`.

**Choices the PM made differently:** none.
```

### 9. Gaps list (short)

- The gap is about segment size, not unit margin. A second segment is the main open question.
- The pilot success signals are blank on purpose. The team sets them before the pilot starts.

---

## Part B: lean-canvas (a quick check on the same idea)

### B1. The prompt

> Quick check before we fund the pilot: is the stock-alert idea worth testing? Give me a lean canvas.

### B2. Mode chosen

**lean-canvas**, because the PM asks for a quick check and a hypothesis test, not a full strategy.

### B3. Questions, short answers

- Product: the same stock tracker. Target market: the same 1,000 weekend-market bakers. Constraints: the same team of three.
- Metrics: none yet. Use the illustrative figures below, and replace them after the pilot.

### B4. The filled canvas

| Block | Entry |
|---|---|
| 1. Problem | Bakers run short of an ingredient before a weekend market. They use notebooks or memory today. A general inventory app is too complex. |
| 2. Solution | Weekly bake plan, stock count, and a shortfall alert 48 hours ahead. |
| 3. UVP | Bake what you planned, every weekend. |
| 4. Unfair advantage | None proven yet. Assumption: the bake-plan history becomes hard to copy over time. |
| 5. Customer segments | First segment: about 1,000 weekend-market bakers in one city. |
| 6. Channels | Local bakers' groups; a free 30-day trial. |
| 7. Revenue streams | 12 per month per subscriber. Contribution 9.60 after 2.40 variable cost (illustrative). |
| 8. Cost structure | Acquisition cost 36 per paying baker (illustrative). Fixed costs 19,200 per month. |
| 9. Key metrics | Activation: first stock count entered within one day. Retention: monthly churn 6% (illustrative). North Star: planned bakes completed without shortage. |

### B5. Economics check (step 5, lean test)

1. Lifetime value: contribution divided by monthly churn = 9.60 / 0.06 = **160**.
2. Acquisition cost: **36**.
3. Ratio: 160 / 36 = **4.4 times**.
4. Threshold: above 3 times (illustrative). **Result: above the threshold.**

The unit economics clear the illustrative threshold. The lean test does not check scale. As Part A shows, the first segment alone does not cover 19,200 of fixed costs, so the startup canvas is the better tool for the funding decision.

### B6. Hypotheses

1. Bakers will pay 12 per month. Test: a landing page with pre-orders.
2. Acquisition cost stays near 36. Test: the three-month pilot.

### B7. Gaps

- Churn of 6% and acquisition cost of 36 are illustrative. Replace them with pilot data.
- The lean test does not check scale. Run the startup canvas before the funding decision.

---

## Try it yourself

1. **Established business:** "We run a neighbourhood laundry pickup service with 3,000 regular customers. Build a business model canvas for our investor update."
2. **Quick idea test:** "We think small cafes will pay 30 a month for an app that counts milk and coffee stock. Run a lean canvas and give me the unit economics."
3. **New product with a scale check:** "We are about to launch a meal-kit service for office workers in one district. Build a startup canvas, and show how many customers cover our fixed costs and what the district can supply."
