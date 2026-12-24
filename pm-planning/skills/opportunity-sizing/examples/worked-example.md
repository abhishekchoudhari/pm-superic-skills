# Worked example: sizing a business plan for companies (illustrative)

The company, the people, the product and every number in this example are invented.

Archetype: a language-learning app with 400,000 paying users considers a business plan for companies, where an employer pays for its staff to learn languages.

## 1. The prompt

> We have six ideas to grow revenue from our paying users. Rank them. Then size the business plan for companies, because it may fund a team of four next year.

## 2. Depth chosen

The request has two parts, so each part gets its own depth.

- **Quick list** for the six ideas. The stakes are low, so the menu is not shown. This is the default.
- **Deep size** for the business plan. It may fund a team, so the skill recommends Deep size. The PM accepts it.

## 3. The questions

Deep size asks all five questions. The Quick list asks Q1 only.

| # | Question | PM's answer | Asked at |
|---|---|---|---|
| 1 | What are we sizing: one opportunity or a list? | A list of six ideas, then one opportunity from it: the business plan for companies. | Both depths |
| 2 | Who is the customer and where? | Companies with 50 to 1,000 staff in Region A and Region B. | Deep size |
| 3 | What is the unit of value? | Annual net revenue (no credit risk here, so the same as annual revenue). | Deep size |
| 4 | What data do we have? | Own user data, the sales pipeline, and official business counts. | Deep size |
| 5 | What decision will this feed, and by when? | Fund a team of four or not, in the next planning cycle. | Deep size |

For the Quick list, Q2 to Q5 are not asked at this depth; the defaults are used: current customers and current markets, annual net revenue (this product carries no credit risk, so net equals gross), own data plus public sources, and the next planning cycle.

## 4. Quick list: six ideas

Score = reach x value x confidence factor (High 1.0, Medium 0.7, Low 0.4, illustrative). Each score is rounded to one significant figure for its band.

| Rank | Idea | Reach per year | Value per unit per year | Confidence (factor) | Effort | Score | Rounded | Band | Unweighted (reach x value) |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Employer plan (companies) | 384 companies (placeholder from Deep size step 3) | 3,000 per company | Low (0.4) | L | 460,800 | 500,000 | 0.1M to 1M | 1,152,000 |
| 2 | Exam preparation add-on | 8,000 users | 60 per user | Medium (0.7) | M | 336,000 | 300,000 | 0.1M to 1M | 480,000 |
| 3 | Teacher fee on bookings | 1,500 teachers | 400 per teacher | Low (0.4) | M | 240,000 | 200,000 | 0.1M to 1M | 600,000 |
| 4 | Family plan add-on | 12,000 users | 40 per user | Low (0.4) | M | 192,000 | 200,000 | 0.1M to 1M | 480,000 |
| 5 | Offline lesson packs | 50,000 users | 5 per user | Medium (0.7) | S | 175,000 | 200,000 | 0.1M to 1M | 250,000 |
| 6 | Voice chat for all users | 400,000 users | 0.5 per user | Low (0.4) | L | 80,000 | 80,000 | under 0.1M | 200,000 |

Item 1's reach of 384 companies is a placeholder taken from the own-data inside-out count in Deep size step 3 (3,200 accounts x 12% adoption). At Quick depth it is not re-counted, so the score is provisional until Deep size runs. 384 x 3,000 x 0.4 = 460,800. Confidence follows the ladder: reach comes from own data (rung 1) in every row, so the value source sets the confidence. Exam preparation and offline packs use an industry report that states its method (rung 4), so Medium. The others use a public pricing page (rung 5) or a team estimate (rung 6), so Low.

Items 3, 4 and 5 all round to 200,000, but the ranking uses the unrounded scores (240,000, 192,000, 175,000), so there is no tie. The top three (items 1 to 3) get a Deep size recommendation. The illustrative funding bar of 1.0M a year is compared with the unweighted figure, not the confidence-weighted score. Only item 1 is over it (1,152,000, which matches the Deep size base of 1.2M); the weighted score of 460,800 is not the figure to compare. The PM chose Deep size for item 1 only. Items 2 and 3 are parked for the next cycle. Owner: the PM.

## 5. Deep size: business plan for companies

### Step 2: Outside-in

| Step | Input | Value | Source rung | Date |
|---|---|---|---|---|
| a | Companies in Region A and Region B | 250,000 | 3: official business counts | 2026 release |
| b | Share in the segment (50 to 1,000 staff) | 40%, giving 100,000 companies | 3: same counts table | 2026 release |
| c | Share with a language need | 40% (illustrative), giving 40,000 companies | 4: industry survey that states its method | 2026 |
| d | Share able to pay and reachable by any channel | 15% (illustrative), giving 6,000 companies | 6: team estimate from sales interviews | 2026-11 |
| e | Value per unit per year | 25 seats x 120 per seat = 3,000 per company | Seats: 1, own paid pilot. Price: 5, public pricing page (illustrative) | 2026 |
| f | Addressable value | 6,000 x 3,000 = 18,000,000 (18M) | | |
| g | Serviceable value | 18,000,000 x 60% (illustrative, the share we reach through our two regions and our sales and self-serve channels) = 10,800,000 (10.8M) | | |
| h | Obtainable value in year 3 | 10,800,000 x 3% (illustrative; no analogue exists, so the 1% to 5% range is used at its midpoint) = 324,000 (0.32M) | Low | |

Step d counts reachability through any channel. Step g narrows to our own channels, so the two steps do not overlap.

### Step 3: Inside-out

| Step | Input | Value | Source rung | Date |
|---|---|---|---|---|
| a | Employer domains among paying users who listed a work email | 3,000 | 1: own user data | 2026-11 |
| b | Pipeline companies with no work-email user (300 open, 100 already in a) | 200 | 1: own pipeline export | 2026-11 |
| c | Accounts (a + b) | 3,200 | | |
| d | Adoption within three years: 12% of accounts, giving 384 companies | 12%, from our last paid plan launch | 1: own launch data | 2025 |
| e | Seats per company: 384 x 25 = 9,600 seats | 25 seats per company | 1: own paid pilot | 2026 |
| f | Price per seat per year | 120 (illustrative) | 5: public pricing page of a comparable workplace product | 2026-11 |
| g | Inside-out value | 9,600 x 120 = 1,152,000 (1.2M) | | |

### Step 4: Reconcile

- Inside-out: 1,152,000 (1.2M). Outside-in: 324,000 (0.32M). The ratio is 1,152,000 / 324,000, about 3.6, which is more than 2x, so the gap is flagged.
- Split the ratio into its parts. Serviceable companies are 10,800,000 / 3,000 = 3,600 on the outside-in side, against 3,200 accounts inside-out, a ratio of 3,200 / 3,600 = 0.89. The share won is 12% inside-out against 3% outside-in, a ratio of 4. And 0.89 x 4 = 3.6, so almost all of the gap is the share won, and reach barely matters.
- Which source is stronger for that share? The 12% adoption comes from the team's own last paid launch (rung 1). The 3% is a default from the 1% to 5% range because no analogue exists (rung 6). Own data is stronger, so the inside-out figure is the base. A caution: the 3,200 accounts are warm (their employees already use the app), so a launch to other companies would convert less. That is a reason to keep the downside beside the base.
- Result: base 1.2M a year from inside-out. Downside 0.32M from outside-in. Nothing is averaged.
- Proxy case (one line, not run here): category spend of 10,000,000 a year (rung 3), our share 8% by active learners (800,000, rung 1) and 2% by paid enrolments (200,000, rung 1); the allocated values are 800,000 and 200,000, which differ 4x, so flag it. Both proxies are rung 1, so neither is better sourced; the rule for equal rungs applies: base 200,000 because paid enrolments are closer to paid value, upside 800,000.

### Step 6: Sensitivity

Each input in the inside-out chain was flexed by the width its source rung supports (illustrative): accounts 10% (rung 1), adoption 10% (rung 1), seats per company 10% (rung 1) and price per seat 50% (rung 5). Ranked by swing, price per seat is first (50%). Accounts, adoption and seats tie at 10%, so the tie is broken by the Step 4 driver, which is the share won (adoption). The two drivers are price per seat and adoption.

| Driver | Base | Flex (by rung) | Down | Up | Result down | Result up |
|---|---|---|---|---|---|---|
| Price per seat | 120 | 50% | 60: 9,600 x 60 | 180: 9,600 x 180 | 576,000 (0.58M) | 1,728,000 (1.7M) |
| Adoption | 12% | 10% | 10.8%: 3,200 x 10.8% = 345.6 companies, x 25 x 120 | 13.2%: 3,200 x 13.2% = 422.4 companies, x 25 x 120 | 1,036,800 (1.0M) | 1,267,200 (1.3M) |

Base is 1.2M. With both drivers at their low ends, the result is 1,152,000 x 0.5 x 0.9 = 518,400 (0.52M). With both at their high ends it is 1,152,000 x 1.5 x 1.1 = 1,900,800 (1.9M). The illustrative funding bar of 1.0M a year by year 3 sits inside that range. A price per seat at the low end puts the case well under the bar, so the decision flips. A miss on adoption alone at the low end (1.04M) does not. The summary says so.

### Step 7: Hand-off

Obtainable value 1.2M a year by year 3 (base), with 0.32M as the downside. Timing assumption: no value before year 2, and full value in year 3 (illustrative). Cost estimate: not yet supplied. Give these to `payback-analysis` (Planning plugin).

## 6. Filled output

```markdown
# Sizing note: business plan for companies

**Decision it feeds:** Fund a team of four or not, in the next planning cycle.

**Depth:** Deep size, for the employer plan. It may fund a team. Quick list for the six ideas, as the default.

**Answer:** About 1.2M per year by year 3, confidence Low.

## Inputs

| Input | Value | Source rung | Date |
|---|---|---|---|
| Companies in Regions A and B | 250,000 | 3: official business counts | 2026 release |
| Share with 50 to 1,000 staff | 40% | 3: same table | 2026 release |
| Share with a language need | 40% (illustrative) | 4: industry survey | 2026 |
| Share able to pay and reachable | 15% (illustrative) | 6: team estimate | 2026-11 |
| Value per company per year | 3,000 (25 seats x 120) | 1 for seats; 5 for price | 2026 |
| Serviceable share | 60% (illustrative) | 6: team estimate | 2026-11 |
| Win share in year 3 | 3% (illustrative) | No analogue, 1% to 5% range | 2026-11 |
| Paying users with a work email, by employer | 3,000 companies | 1: own data | 2026-11 |
| Pipeline companies not already counted | 200 | 1: own pipeline | 2026-11 |
| Adoption within three years | 12% | 1: own launch | 2025 |

## Outside-in chain

250,000 x 40% x 40% x 15% x 3,000 = addressable 18,000,000 (18M)
Serviceable: 18,000,000 x 60% = 10,800,000 (10.8M). Obtainable in year 3: 10,800,000 x 3% = 324,000 (0.32M).

## Inside-out chain

(3,000 + 200) x 12% = 384 companies. 384 x 25 seats = 9,600 seats. 9,600 x 120 = 1,152,000 (1.2M).

## Reconciliation

Gap about 3.6x, more than 2x. Driver: share won. Own launch data (rung 1) gives 12% adoption; with no analogue, the outside-in default is 3% (rung 6). Reach differs little (3,200 accounts against 3,600 serviceable companies). Base 1.2M from inside-out. Downside 0.32M from outside-in. Not averaged.

## Sensitivity

| Driver | Base | Flex (by rung) | Down | Up | Result down | Result up |
|---|---|---|---|---|---|---|
| Price per seat | 120 | 50% | 60 | 180 | 0.58M | 1.7M |
| Adoption | 12% | 10% | 10.8% | 13.2% | 1.0M | 1.3M |

Decision flips inside this range: yes, on price per seat. At the low price (0.58M) the result is under the illustrative 1.0M bar. Adoption alone at its low end (1.04M) does not flip it.

## Recommendation and owner's choice

Recommendation: take the base to payback with the downside shown beside it. Owner's choice: Deep size on the employer plan only; the PM parks the exam preparation add-on and the teacher fee for the next cycle. Owner: the PM.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Method gap flag | More than 2x apart | Placeholder ⚠ |
| Sensitivity width | 10% for rungs 1 to 2; 25% for rungs 3 to 4; 50% for rungs 5 to 6 | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- No cost estimate for the team of four. Finance supplies it.
- The 40%, 40%, 15%, 60% and 3% shares are illustrative. Replace them with the team's own figures.
- The 3% win share has no analogue. The range is 1% to 5%.
- The price per seat rests on one public pricing page (rung 5), so it is the widest driver.
- Incremental value: the 25 seats per company are assumed to be new revenue. Employees who already pay individually would switch to the company plan and are not netted out. Owner: PM, with data on overlap between work-email users and the pipeline.
- The 12% adoption comes from warm accounts (existing users' employers). Other companies may convert less.
- The 3,200 accounts are not yet filtered to Regions A and B and the 50 to 1,000 staff band.
- The 100 overlapping companies were matched by company name, not by domain.
- The funding bar of 1.0M is illustrative. The team's real bar is not set.
- The timing assumption (no value before year 2) is not tested.

## Figures for payback

Obtainable value 1.2M per year by year 3, downside 0.32M, timing as stated above, cost estimate pending.
```

## Try it yourself

1. **Long list:** "Here are 25 ideas from our backlog for paying users. Rank them by rough value, so we know which three to size properly."
2. **New market:** "We want to know how big a language app for school students could be in one new region, to decide whether to enter. We have no users there yet, so use public sources and team estimates."
3. **Proxy allocation:** "Our category spends an estimated total each year on language courses in our region. We know the total but not our slice. Allocate it using our share of active learners and our share of paid enrolments."
