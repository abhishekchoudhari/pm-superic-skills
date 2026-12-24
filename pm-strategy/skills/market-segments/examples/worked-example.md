# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. Every size, growth figure and revenue figure is an illustrative estimate. Replace each with a sourced figure.

Archetype: a meal-planning app is considering which household group to target in a new market.

The main example uses **market-segments**, the default mode. A short second example at the end shows **user-segments**.

## Part A: market-segments (main example)

### 1. The prompt

> We are about to enter a new market with our meal-planning app. Who should we target first?

### 2. Mode chosen

The request asks who to target in a market, and no users exist in that market yet. The agent chooses **market-segments** and says so in one line: "Mode: market-segments, because the target market has no users yet. Default mode, you can switch."

### 3. The five questions

| # | Question | PM's answer |
|---|---|---|
| 1 | What market, product or user base is this about, in one sentence? | Home meal planning in the new market, for our existing app. |
| 2 | What data do you have? | A market study with household counts, no customer data from the new market. |
| 3 | Which segments do you already suspect exist? | (not asked at this depth; default used: none, start from the data) None named. The four segments come from the market study. |
| 4 | What decision will this inform? | Which one segment to target for the first launch. |
| 5 | Is the market B2B or B2C? | (not asked at this depth; default used: inferred from the request) B2C. |

The default for question 2 was "none". The PM supplied a market study, so the segments are not all hypotheses. Each one still names its source or is marked a hypothesis.

### 4. Method, step by step

#### Step 1: Choose the segmentation dimensions

| Dimension | Used? | Why |
|---|---|---|
| Behavioural (how many nights a week the household cooks) | Yes | The market study reports it |
| Needs-based (the main job: time, budget, family, enjoyment) | Yes | The main reason to plan is the way to split households |
| Demographic (age band) | No | Age alone does not predict the job |
| Firmographic | No | B2C market |

#### Step 2: Create the segments (market-segments, analysis steps 1 to 5)

**Analysis step 1: market exploration.** The market study gives 2,000,000 households that cook at home at least 4 nights a week (illustrative).

**Analysis step 2: segmentation criteria.** Use the main job, and the number of home-cooked nights as a check.

**Analysis step 3: segment definition.** Four segments, each a share of the 2,000,000 households. The shares must add up to the whole.

| Segment | Households | Share | Check |
|---|---|---|---|
| A. Time-poor dual earners | 800,000 | 40% | 800,000 / 2,000,000 = 40% |
| B. Budget planners | 500,000 | 25% | 500,000 / 2,000,000 = 25% |
| C. Families with fussy eaters | 400,000 | 20% | 400,000 / 2,000,000 = 20% |
| D. Keen home cooks | 300,000 | 15% | 300,000 / 2,000,000 = 15% |
| Total | 2,000,000 | 100% | 40 + 25 + 20 + 15 = 100 |

**Analysis step 4: characterisation.** Each segment has a single main job, so no household is in two segments. A household belongs to the segment of its stated main job. The tie-break rule in SKILL.md step 3 applies: a household that names both time and budget goes to A, because the market study ranks time first.

**Analysis step 5: opportunity assessment.** Growth figures are illustrative. A potential revenue figure is worked out as households times an annual spend of 24 currency units per household (illustrative):

| Segment | Growth a year (illustrative) | Households | Potential at 24 units each (illustrative) |
|---|---|---|---|
| A | 6% | 800,000 | 800,000 times 24 = 19,200,000 |
| B | 3% | 500,000 | 500,000 times 24 = 12,000,000 |
| C | 2% | 400,000 | 400,000 times 24 = 9,600,000 |
| D | 1% | 300,000 | 300,000 times 24 = 7,200,000 |

Segment A has the largest base and the fastest growth. It is the recommended target. The 24 units per household is a placeholder. Replace it with a price test result.

#### Step 3: Check the segments

| Check | Result |
|---|---|
| Distinct | Yes. Each segment has a different main job. The rule for a household that names two jobs is written. |
| Measurable | Yes. Each size is a share of the 2,000,000 households, and the shares add to 100%. |
| Accessible | Partly. The team has 120,000 existing email subscribers who fit A (illustrative). Segments B to D have no route yet. |
| Evidence | The household count comes from the market study. Growth and spend are estimates, marked illustrative. |
| Count | 4 segments, within the 3 to 5 range. |

#### Step 4: Rank and recommend (SKILL.md step 4)

Each score uses the illustrative bands in SKILL.md step 4. Pain, reach and fit are judgements from the data given, and each basis is stated.

| Segment | Size | Growth | Pain severity | Reach | Fit | Total (of 25) |
|---|---|---|---|---|---|---|
| A. Time-poor dual earners | 5 (40%) | 5 (6%) | 5 | 2 | 4 | 21 |
| B. Budget planners | 4 (25%) | 4 (3%) | 3 (unknown) | 1 | 3 (unknown) | 15 |
| C. Families with fussy eaters | 3 (20%) | 3 (2%) | 3 (unknown) | 1 | 3 (unknown) | 13 |
| D. Keen home cooks | 2 (15%) | 2 (1%) | 3 (unknown) | 1 | 3 (unknown) | 11 |

Check: A is 5 + 5 + 5 + 2 + 4 = 21. B is 4 + 4 + 3 + 1 + 3 = 15. C is 3 + 3 + 3 + 1 + 3 = 13. D is 2 + 2 + 3 + 1 + 3 = 11.

Basis:
- Size and growth: bands applied as written. A is 40% (5) and 6% (5). B is 25% (4) and 3% (4). C is 20% (3) and 2% (3). D is 15% (2) and 1% (2).
- Pain for A is stated (abandoned plans, costlier takeaway orders), so it scores 5. Pain for B, C and D is unknown: the study gives no cost of the problem for them (the budget ceiling is a guess, the child count is unknown, and D's job is discovery). Unknown is not the same as no pain, so these are not scored 1.
- Reach for A: the 120,000 subscribers who fit it are 15% of the 800,000 households (illustrative). Under 25% with a route is band 2, so A scores 2. B, C and D have no route, so each scores 1.
- Fit for A: quick plans and the list exist, the weeknight filter does not, so 4.
- Fit for B, C and D is unknown. No gap was named for B and D, and no data on child needs exists for C. The Step 4 rule says to mark each "needs research" and exclude the segment from the ranking until scored. The PM overrules this to keep the table whole. Every unknown (pain and fit for B, C and D) gets the same placeholder 3 (middle), so no segment is treated differently, is marked "needs research", and is listed as a gap. Owner: the PM.

A leads B by 6 points (21 against 15). If B's two unknowns both scored 5, B would reach 19, still below A. The recommendation does not change.

**Target: A, 21 of 25. Runner up: B, 15 of 25.**

#### Step 5: The segment profile for A (the filled template)

Segments B to D follow the same template. Their profiles are summarised after A.

**Segment A: time-poor dual earners.** Overview: two working adults in a household with no spare evening time. Size: 800,000 households, a 40% share of the 2,000,000 (from the market study). Growth: 6% a year (illustrative).

- Jobs to be done: plan five weeknight dinners in under ten minutes, and get a shopping list that matches the plan. Frequency: weekly. Stakes: a missed plan leads to a takeaway order that costs more.
- Pain points: plans are abandoned by Wednesday. Shopping lists miss items. Recipes need too many ingredients for a weeknight.
- Desired gains: a plan in minutes, a list that matches the plan, recipes under 30 minutes, and a weekly cost ceiling.
- Product fit: the app already offers quick plans and a shopping list. It lacks a weeknight time filter. Value proposition: "five dinners planned in ten minutes", with the list built in. Adoption barrier: the household must agree on one plan.
- Competitive landscape: free recipe sites and a shared spreadsheet, both of which need manual work each week.
- Needs more research: yes, on the price test for the 24 unit figure.

| Segment | Main job | Needs more research? |
|---|---|---|
| B. Budget planners | Plan meals inside a weekly food budget | Yes: the budget ceiling is a guess |
| C. Families with fussy eaters | Plan meals that every child will eat | Yes: no data on how many children per household |
| D. Keen home cooks | Find new recipes to try | Yes: pain and fit scores are unknown (placeholder 3 each) |

#### Step 6: Gaps list

- The 2,000,000 household count is from the market study. Confirm it with a second source before the launch budget is set.
- Growth figures (6%, 3%, 2%, 1%) and the 24 unit annual spend are illustrative. Replace them with sourced figures.
- Segment B's budget ceiling is a guess, so segment B is a hypothesis.
- Segment C's child count is unknown.
- The 120,000 email subscribers who fit A are an illustrative figure. Confirm them against the list.
- The pain, reach and fit scores are judgements from the data given. Replace them with research results.
- Pain and fit scores for B, C and D are unknown. Each carries the same placeholder 3. Research should replace them.

### 6. The filled output (short version of the template)

```markdown
# Market segments: home meal planning, new market

**Mode:** market-segments. **Decision this informs:** which one segment to target at launch. **Data used:** market study on household cooking habits (household counts).

**Recommendation**
- Target: Segment A, time-poor dual earners (21 of 25). Runner up: Segment B, budget planners (15 of 25).
- Why: the largest base (800,000 households, 40%), the fastest growth (6% a year, illustrative), and 120,000 subscribers who already fit it (illustrative).
- What would change the choice: a price test showing the 24 unit spend is too low for A, or research that confirms B's budget pain and gives B a route. Then B moves up.

## Segment 1: Time-poor dual earners

**Overview:** two working adults with no spare evening time. **Size:** 800,000 households, 40% of 2,000,000 (from the market study). **Growth:** 6% a year (illustrative).

**Jobs to be done:** plan five weeknight dinners in under ten minutes, with a matching shopping list. Weekly.

**Pain points:** plans abandoned by Wednesday, lists miss items, recipes too long for a weeknight.

**Desired gains:** a plan in minutes, a matching list, recipes under 30 minutes, a weekly cost ceiling.

**Product fit:** quick plans and shopping list exist. A weeknight time filter does not. Value proposition: five dinners planned in ten minutes.

**Competitive landscape:** free recipe sites and a shared spreadsheet, both manual each week.

**Needs more research:** yes, the price test for the 24 unit figure.

## Segments 2 to 4

| Segment | Households | Share | Growth (illustrative) | Needs more research? |
|---|---|---|---|---|
| Budget planners | 500,000 | 25% | 3% | Yes |
| Families with fussy eaters | 400,000 | 20% | 2% | Yes |
| Keen home cooks | 300,000 | 15% | 1% | Yes |

## Numbers used
| Number | Value | Source |
|---|---|---|
| Segment count | 3 to 5 segments | Placeholder ⚠ |
| Size score | 5 = 40% or more | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- Household count to be confirmed with a second source.
- Growth figures and the 24 unit spend are illustrative.
- Budget planners and families are hypotheses.
- Pain, reach and fit scores are judgements, to be replaced with research results. Unknown pain and fit scores (B, C, D) carry the same placeholder 3 and are flagged.
```

## Part B: user-segments (short second example)

### 1. The prompt

> We have 50,000 active users, a 90-day usage export and 400 survey responses. Split our users into segments.

### 2. Mode chosen

The input is current users, so the agent chooses **user-segments** and says so in one line.

### 3. Questions with short answers

This is a user base decision, so Q1, Q2 and Q4 are asked.

| # | Question | Answer |
|---|---|---|
| 1 | What user base is this about? | The app's active users. |
| 2 | What data do you have? | A 90-day usage export and 400 survey responses. |
| 4 | What decision will this inform? | Where to invest next quarter. |
| 3, 5 | (not asked at this depth; default used) | No suspected segments, so start from the data. Coverage is the whole base over the last 90 days (illustrative default), which matches the export. |

### 4. Method, step by step

**Analysis step 1: data preparation.** The usage export covers 50,000 users. The survey has 400 responses. Both are read.

**Analysis step 2: behaviour extraction.** Each user is placed by a threshold rule over the 13 weeks of the 90-day export, applied in this order. Planners saved a plan in 8 or more of the 13 weeks. Shoppers did not reach the planner threshold, and used the shopping list in 4 or more weeks. Browsers met neither threshold. Every user falls into exactly one group.

**Analysis step 3: needs analysis.** Survey answers are coded by the job named: plan, shop or browse.

**Analysis step 4: clustering.** The threshold rule sorts the export into three groups.

| Segment | Users | Share of 50,000 | Check |
|---|---|---|---|
| Planners: saved a plan in 8 or more of 13 weeks | 12,500 | 25% | 12,500 / 50,000 = 25% |
| Shoppers: not a planner, and used the list in 4 or more weeks | 20,000 | 40% | 20,000 / 50,000 = 40% |
| Browsers: met neither threshold | 17,500 | 35% | 17,500 / 50,000 = 35% |
| Total | 50,000 | 100% | 25 + 40 + 35 = 100 |

**Analysis step 5: validation.** The three groups are distinct and add up to the base. The survey is checked against the export.

| Segment | Share of users | Share of survey responses | Read |
|---|---|---|---|
| Planners | 25% | 35% (140 of 400) | Over-represented in feedback |
| Shoppers | 40% | 41% (164 of 400) | Close to the base |
| Browsers | 35% | 24% (96 of 400) | Under-represented in feedback |

Survey check: 140 + 164 + 96 = 400. The browsers are flagged as under-represented.

**Analysis step 6: characterisation.** Each segment has a profile.

| Segment | Core job | Main pain point | Current fit | Recommendation |
|---|---|---|---|---|
| Planners (12,500) | Plan a week of meals | Plans need manual editing each week | Strong. The app saves and reorders plans | Invest in the weekly plan flow |
| Shoppers (20,000) | Build a list quickly | Lists do not link back to a plan | Adequate | Maintain |
| Browsers (17,500) | Find recipes to try | No way to turn a recipe into a plan | Weak | Maintain now, and run research before the next investment decision |

The recommendation for browsers is "maintain", not "invest". The survey covers them least, so the investment decision waits for research.

### 5. The filled output (user-segments template, short)

```markdown
# User segments: meal-planning app active users

**Mode:** user-segments. **Decision this informs:** where to invest next quarter. **Data used:** 90-day usage export (50,000 active users), 400 survey responses.

## Segment 1: Planners

**Overview:** saved a plan in 8 or more of 13 weeks. **Size:** 12,500 users, 25% of 50,000.

**Behaviour:** weekly planning, saved plans reused, lists generated from plans.

**Jobs to be done:** plan a week of meals with minimal effort.

**Needs and pain points:** manual editing of each week's plan.

**Current product fit:** strong. The app saves and reorders plans.

**Value proposition:** a faster weekly plan flow with better reuse.

**Prioritisation:** invest. Recommendation for the weekly plan flow.

## Segment 2: Shoppers

**Overview:** not a planner, and used the list in 4 or more weeks. **Size:** 20,000 users, 40% of 50,000.

**Prioritisation:** maintain.

## Segment 3: Browsers

**Overview:** met neither threshold. **Size:** 17,500 users, 35% of 50,000.

**Prioritisation:** maintain now. Research before the next investment decision.

## Gaps and unknowns

- Browsers are under-represented in the survey (24% of responses against 35% of users). Their needs are less certain.
- The 90-day window may miss seasonal planners.
- The 8 of 13 weeks and 4 of 13 weeks thresholds are illustrative. Check them against the export.
```

## Try it yourself

Paste any of these prompts to run the skill.

1. **market-segments:** "We are launching a budgeting app in a new market. Which three customer groups should we target first, and why?"
2. **user-segments:** "We have 90 days of usage logs and 300 support tickets. Split our users into segments and say which to invest in."
3. **market-segments:** "Here is a list of our prospective business customers with company size and sector. Which segments should the sales team target first?"
