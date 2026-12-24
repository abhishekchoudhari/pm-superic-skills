# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The 2 seconds, the three suggested replacements, the 38% and 42% rates and the 50,000 monthly orders are illustrative. Replace them with the team's own figures.

Archetype: a grocery app with a past-order list. The team wants shoppers to reorder faster.

## Main example: user-stories

### 1. The prompt

> Write user stories for reordering from a past order in our grocery app. The design is in our design tool, but I have not linked it yet. Assume past orders are kept for 12 months. The two shoppers I care about are the household cook and the family member who adds items.

### 2. Mode chosen

The request says "user stories" and names two user roles. The skill picks **user-stories**. The PM did not choose a different mode.

**Mode:** user-stories, chosen by the request.

### 3. The five questions

| # | Question | PM's answer |
|---|---|---|
| 1 | What is the feature, in one sentence? | Shoppers add all or some items from a past order to their basket in one step. |
| 2 | Which product or system is it in? | (answered from context) The grocery app, named in the prompt. |
| 3 | Is there a design file, and where is it? | In the design tool, not yet linked. Default used: "design link needed". |
| 4 | What assumptions or context should the stories rest on? | (answered from context) Past orders are kept for 12 months, as the prompt says. |
| 5 | Which user roles and journeys are in scope? | (answered from context) Two roles, the household cook and the family member, as the prompt names them. |

### 4. Method applied

**Step 1. Read the feature and its inputs.** The design is not linked. That goes in the gaps list.

**Step 2. Find the roles and journeys.** Two roles, four journeys:

| Journey | Role |
|---|---|
| J1. Reorder every item from a past order | Household cook |
| J2. Choose only some items from a past order | Household cook |
| J3. Add a past order's items to a shared basket | Family member |
| J4. See which past items are no longer available | Household cook |

Four journeys make four stories. Each story has one role and one journey.

**Step 3. Write the stories in the user-stories form.** Each story is a title, an "As a [role], I want [action], so that [benefit]" line, a design link and acceptance criteria. The 3 C's apply: the title is the card, the notes hold the intent (the team conversation), and the criteria are the confirmation.

**Step 4. Write the acceptance criteria and count them.** Range: 4 to 6 per story (illustrative).

| Story | Criteria | In range? |
|---|---|---|
| S1 Reorder every item | 5 | Yes |
| S2 Choose some items | 4 | Yes |
| S3 Shared basket | 6 | Yes |
| S4 Unavailable items | 5 | Yes |

Total criteria: 5 + 4 + 6 + 5 = 20. Average per story: 20 / 4 = 5. Each count is inside the range.

**Step 5. Check each story against INVEST.**

| Check | Result |
|---|---|
| Independent, S1 and S2 | Each ships with the other switched off and still gives value. Both use only the past-order screen, which already exists (assumed, see gaps). |
| Independent, S1 and S4 | Each ships with the other switched off and still gives value, on the same assumed screen. |
| Independent, S2 and S4 | Each ships with the other switched off and still gives value, on the same assumed screen. |
| Independent, S1 and S3 | S3 cannot deliver without the shared basket, which no story in this set builds. S1 ships without S3. Recommend keeping S3 and listing the dependency in the gaps. The PM decides. |
| Independent, S2 and S3 | Same dependency for S3. S2 ships without it. Recommend keeping S3 and listing the dependency in the gaps. The PM decides. |
| Independent, S3 and S4 | Same dependency for S3. S4 ships without it. Recommend keeping S3 and listing the dependency in the gaps. The PM decides. |
| Negotiable | The criteria state outcomes, not screens. The team can change how each outcome is met. |
| Valuable | Each story names a benefit for one role. |
| Estimable | Not estimated yet. See gaps. |
| Small | Each story is one journey, so each fits one sprint in the PM's view. |
| Testable | Every criterion is an outcome a tester can check. |

**Step 6. Link the design.** No link yet. All four stories say "design link needed".

**Step 7. Output.** The filled template is in section 5.

### 5. The filled story set

```markdown
# Stories: reorder from a past order

**Product:** Grocery app

**Mode:** user-stories. Chosen by the request.

## Story 1: Reorder every item from a past order

**As a** Household cook, **I want** to add every item from a past order to my basket in one tap, **so that** I can restock my usual weekly shop quickly.

**Design:** design link needed

**Acceptance Criteria:**
1. The Reorder button appears on each past order that is 12 months old or newer.
2. Tapping Reorder adds every available item from that order to the basket.
3. Each added item keeps the quantity from the past order.
4. The basket total updates within 2 seconds of the tap (illustrative).
5. The shopper sees a confirmation with the number of items added.

## Story 2: Choose some items from a past order

**As a** Household cook, **I want** to tick the items I need from a past order, **so that** I can add only what I need this week.

**Design:** design link needed

**Acceptance Criteria:**
1. Each item in a past order has a tick box.
2. Ticked items are added to the basket when the shopper taps Add ticked items.
3. Unticked items are not added to the basket.
4. The shopper can change the quantity of an item before adding it.

## Story 3: Add a past order to a shared basket

**As a** Family member, **I want** to add items from a past order to the shared basket, **so that** the household cook sees what I have added before checkout.

**Design:** design link needed

**Acceptance Criteria:**
1. The shared basket shows the name of the person who added each item.
2. Items added by a family member appear in the shared basket within 2 seconds (illustrative).
3. The household cook can remove an item that someone else added.
4. A family member cannot check out the shared basket.
5. An item already in the basket is not added a second time.
6. The shopper sees a count of the items added from the past order.

## Story 4: See which past items are no longer available

**As a** Household cook, **I want** to see which items from a past order are no longer available, **so that** I can choose a replacement before I reorder.

**Design:** design link needed

**Acceptance Criteria:**
1. Unavailable items are marked "Not available" on the past order.
2. Unavailable items cannot be added to the basket.
3. Each unavailable item shows up to three suggested replacements (illustrative).
4. The available items in the same order stay selectable.
5. A past order with no unavailable items shows no "Not available" label.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Performance criterion in the examples | Refresh within 2 seconds | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- Design link needed for all four stories. Recommend holding each story from design review until the link is added. The PM decides and records the choice.
- The 4 to 6 criteria range is illustrative. Replace it with the team's own norm.
- The 2 seconds and the three suggested replacements are illustrative. Replace them with the team's figures.
- Stories 1, 2 and 4 assume the past-order screen exists today. Story 3 also needs the shared basket, which no story in this set builds. The PM must confirm both.
- Stories are not estimated. "Fits one sprint" is the PM's view, not the team's estimate.
- The role names come from the PM's words. Check them against the team's user research.
- The 12-month window is an assumption from the PM. Confirm it with the people who own order retention.

## Second example: wwas (short)

The same company and archetype. The numbers are invented.

### Prompt

> Turn the reorder feature into a backlog item. It should support our goal to raise repeat orders.

### Mode chosen

The request asks for a backlog item with a strategic goal. The skill picks **wwas**.

### Questions, short answers

| # | Question | PM's answer |
|---|---|---|
| 1 | Feature | Reorder from a past order. |
| 2 | Product | The grocery app. |
| 3 | Design | Not linked yet. Default used: "design link needed". |
| 4 | Assumptions | Past orders are kept for 12 months. |
| 5 | Mode question: which goal does this serve? | Raise the repeat-order share from 38% to 42% (illustrative). |

### Method applied

The Why connects to the goal. The arithmetic: 38% of 50,000 monthly orders is 19,000 repeat orders. 42% of 50,000 is 21,000. The gap is 21,000 minus 19,000, which is 2,000 more repeat orders each month (illustrative).

### Filled item

```markdown
**Title:** Reorder from a past order

**Why:** Repeat orders are a large part of our monthly volume, so a faster reorder path may lift them. The goal is to raise the repeat-order share from 38% to 42% (illustrative). On 50,000 monthly orders, that is 2,000 more repeat orders each month (illustrative).

**What:** Add a reorder path to each past order, so a shopper can add its items to the basket in one step. Design link needed. This is a reminder of our discussions. Detailed specifications will come from the team conversation.

**Acceptance Criteria:**
- Reorder is available on every past order kept for 12 months (illustrative window, see gaps)
- Reordered items appear in the basket in one step
- Unavailable items are flagged before checkout
- The team can see the repeat-order share each week
```

### Gaps

- The 38% baseline and the 42% goal are illustrative. Replace them with the team's own figures.
- Some of the 2,000 extra repeat orders would have happened without the feature. Judge the result against a group of shoppers who do not get Reorder, not against last month.
- Design link needed.
- The item is not sized. The PM must confirm it fits one sprint.
- The 12-month window is an assumption.

## Third example: job-stories (short)

The same archetype. Three criteria are shown for length. A full job story needs 6 to 8 criteria (illustrative).

**Title:** Reorder my usual weekly shop

**Description:** When I am planning my weekly shop (situation), I want to add my usual items from a past order in one step (motivation), so I can finish the shop in one visit (outcome).

**Design:** design link needed

**Acceptance Criteria:**
1. Every item from the chosen past order is in the basket after one tap.
2. Items that are no longer available are flagged before checkout.
3. The basket total is shown before the person pays.

**Gaps:** design link needed. Three of the 6 to 8 criteria are shown. Add the rest before the story goes to the backlog.

## Try it yourself

Paste any of these prompts to run the skill.

1. **user-stories:** "Write user stories for a bill-splitting feature in our expense app. Two roles: the person who paid, and the friend who owes money. The design link is still to come."
2. **job-stories:** "Write job stories for a weekly meal planner. The situations are a Sunday evening when I plan the week, and a Wednesday when the plan has changed. The design is a prototype link I will add later."
3. **wwas:** "Write a backlog item for faster checkout. Our goal is to cut checkout abandonment, which is 22% today (illustrative)."
