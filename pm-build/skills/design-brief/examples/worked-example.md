# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The funnel counts, the drop-off rates and every target are illustrative. Replace them with the team's own figures.

Archetype: a subscription meal planner adds a plan upgrade flow. The flow touches payment, so the brief is a Full brief.

## 1. The prompt

> Here is the PRD for the plan upgrade flow, and the funnel numbers from last month. Write the designer brief.

## 2. Depth offered and chosen

The agent counts the screens in the PRD's solution section: plan screen, checkout, payment details, and confirmation. That is more than one, and the flow touches payment. The picking rule says the Full brief. The PM accepts it.

## 3. The five questions

The flow touches payment, so the agent asks all five.

| # | Question | PM's answer |
|---|---|---|
| 1 | What is the initiative, and where is the PRD? | Plan upgrade flow. The PRD was pasted into the conversation. |
| 2 | Do you have funnel data or drop-off rates? | Yes. Last month's counts are in the prompt. |
| 3 | Is there an existing design file to iterate on? | Yes. The current plan screen exists and needs redesign. The checkout screens are new. |
| 4 | Which design task should receive the brief? | DES-214 (invented). |
| 5 | What is the target handoff date? | 11 December 2026 (PM's date). |

## 4. Method applied

### Step 1: Extract before writing

| What | Found in the PRD |
|---|---|
| Primary user problem | Shoppers on the plan screen do not complete the upgrade. |
| Funnel steps and drop-off | Given in the prompt (see step 2 below). |
| Scope | P0: the plan comparison and checkout. P1: a saved payment method. |
| Segments affected | Subscribers on the basic plan, about 20,000 visitors a month (illustrative). |
| Known edge cases | Payment declined, plan already upgraded in another tab. |
| Constraints | The payment provider's form opens full screen only. |
| Out of scope | Annual billing (later phase). |

The design file is linked. The agent fetches its context before writing, so the screens list matches the existing plan screen.

### Step 2: Write the brief

The agent works the numbers first, then writes the brief in the template in section 7 of the skill.

#### Funnel arithmetic

The funnel counts from last month (illustrative):

| Step | Users | Drop-off |
|---|---|---|
| Visited the plan screen | 20,000 | n/a |
| Started checkout | 6,000 | 70% (20,000 minus 6,000, divided by 20,000) |
| Entered payment details | 4,200 | 30% (6,000 minus 4,200, divided by 6,000) |
| Payment confirmed | 3,360 | 20% (4,200 minus 3,360, divided by 4,200) |

Overall conversion from plan screen to confirmed payment: 3,360 divided by 20,000 is 16.8%.

Primary problem step, by expected lift. The PRD gives no win-back share, so the same 10% is used for every step (illustrative).

| Step | Users lost | Share who convert from the next step to the end | Win-back | Expected lift (confirmed payments) |
|---|---|---|---|---|
| Plan screen to checkout start | 14,000 | 3,360 / 6,000 = 56% | 10% of 14,000 = 1,400 | 1,400 x 0.56 = 784 |
| Checkout start to payment details | 1,800 | 3,360 / 4,200 = 80% | 10% of 1,800 = 180 | 180 x 0.80 = 144 |
| Payment details to confirmed | 840 | 100% | 10% of 840 = 84 | 84 |

The plan screen to checkout start has the highest expected lift (784) and the most users lost (14,000), so it is the primary problem step. The PRD does not explain its cause. It cites an exit survey with no sample size, so the cause is unconfirmed. The hypothesis, from the exit survey, is that the price for each plan is not clear on the first scroll. Checkout start to payment details is the secondary problem step (144). Mix check: some of the 14,000 are visitors with no intent to upgrade, so the real win-back may be well under 10%.

#### Success arithmetic

Target: conversion from plan screen to confirmed payment rises from 16.8% to 20% within 60 days (illustrative).

- At 20,000 visitors a month, 20% is 4,000 confirmed upgrades. Today it is 3,360.
- The gain is 640 more upgrades a month, which is 640 divided by 3,360, or about 19% more confirmed upgrades (illustrative).

#### Edge cases

The checklist from the template, marked for this flow:

- Payment success: design. Payment failure, insufficient balance: design. Payment failure, gateway error: design. Payment in progress: design.
- Loading state for the plan screen and checkout: design.
- Empty state for the plan list: not applicable, the plan list is fixed.
- First-time user with no history: not applicable, the plan screen shows no history.
- API timeout: design. Inline form validation: design. Session expired mid-flow: design.
- User not eligible, for example a plan already upgraded in another tab: design.
- Feature not yet available: not applicable in this phase.
- Accessibility (the user acts on every screen): design. Screen reader labels, focus order and text scaling on the plan and checkout screens.
- Offline and poor network (network calls on both screens): design. Offline state, and a progress state with a cancel option on slow networks.
- Interruptions (multi-step flow): design. A call or background app during payment returns the user to the same step.
- Permissions: not applicable, the flow asks for no device or account permission.
- Long and localised text (plan names and prices can wrap): design. Longest price fits the card at the largest text size.
- PRD-specific: the payment form opens full screen only, so the checkout needs a full-screen design.

### Step 3: Confirm and post

The PM chooses B, export as markdown. The ticket post is not done. The agent records the choice.

## 5. The filled brief

```markdown
**Design Brief: Plan Upgrade Flow**

**PRD:** Pasted into the conversation
**Design file:** Linked. Current plan screen exists. Checkout screens are new.
**Target handoff date:** 11 December 2026

**The Problem**

Subscribers on the basic plan visit the plan screen and leave without upgrading. Last month, 70% of the 20,000 plan screen visitors left before starting checkout (illustrative). The exit survey says the price for each plan is not clear on the first scroll.

**Funnel Drop-off Analysis**

| Step | Users | Drop-off |
|---|---|---|
| Visited the plan screen | 20,000 | n/a |
| Started checkout | 6,000 | 70% |
| Entered payment details | 4,200 | 30% |
| Payment confirmed | 3,360 | 20% |

Overall conversion: 16.8% (illustrative).

**Primary problem step:** plan screen to checkout start. Expected lift 784 confirmed payments at a 10% win-back (illustrative), against 144 and 84 for the later steps. Hypothesis: the price is not clear on the first scroll. Checkout start to payment details is the secondary problem step.

**User Job**

When a basic plan subscriber sees that a meal they want needs a higher plan,
the user wants to compare plan prices and upgrade in one place,
so they can get the extra meals without leaving the app.

**Screens and Flows to Design**

**Flow: Plan upgrade**
- Plan comparison (iteration on existing plan screen): shows each plan price on the first scroll, with the difference from the current plan.
- Checkout summary (net new): confirms the plan, the price and the billing date before payment.
- Payment details (net new): opens full screen, matching the payment provider's form.
- Confirmation (net new): shows the new plan and when it starts.

**Edge Cases to Design For**

- [x] Payment success
- [x] Payment failure: insufficient balance
- [x] Payment failure: network or gateway error
- [x] Payment in progress / loading
- [x] Loading state for the plan screen and checkout
- [ ] Empty state for the plan list: not applicable, the plan list is fixed
- [ ] First-time user with no history: not applicable, the plan screen shows no history
- [x] API timeout or server error
- [x] Form validation errors (inline)
- [x] Session expired mid-flow
- [x] User not eligible: plan already upgraded in another tab
- [ ] Feature not yet available: not applicable in this phase
- [x] Accessibility: screen reader labels, focus order and text scaling on the plan and checkout screens
- [x] Offline or poor network: offline state, and a progress state with a cancel option
- [x] Interruptions: a call or background app during payment returns the user to the same step
- [ ] Permissions: not applicable, no device or account permission is asked
- [x] Long or localised text: plan names and prices fit the card at the largest text size
- [x] PRD: payment form opens full screen only

**Constraints**

Technical: the payment provider's form opens full screen only.
Brand and components: reuse the existing plan card component.
Legal or compliance: ask your compliance owner which requirements affect what the checkout may show, in each market where it will be live. This skill does not state the rule.
Timeline: handoff 11 December 2026.

**What Not to Design**

- Annual billing (later phase).
- Changes to the basic plan's meal list.

**Success Criteria for Design**

- Primary metric: conversion from plan screen to confirmed payment rises from 16.8% to 20% within 60 days (illustrative). That is 640 more confirmed upgrades a month at 20,000 visitors. Judge it against a control group that keeps the old plan screen over the same 60 days, so a price change or a seasonal swing is not credited to the design.
- Supporting metric: time from plan screen to confirmation. No baseline given, so this is a learning milestone: measure the baseline in the first 30 days after launch, then set the target.
- Comprehension check: a subscriber can name the price of the next plan within 30 seconds of seeing the plan screen. Validate with 5 users before handoff.

**Open Questions for the Designer**

| Question | Owner | Needed by |
|---|---|---|
| Should the plan difference show as a monthly or per-meal figure? | Designer / PM | 5 December 2026 |
| How should the checkout summary show a plan already upgraded in another tab? | Designer | 5 December 2026 |

**Gaps and unknowns**

- The funnel counts and the 20% target are illustrative. Replace them with the team's figures.
- The exit survey sample size is not in the PRD. The hypothesis is therefore unconfirmed.
- The 10% win-back is a default used for every step. Replace it with the PRD's own estimate. Check that the visitor mix is the same before and after the change before reading any shift in conversion as behaviour.
- The supporting metric has no baseline in the prompt. It is a learning milestone, not a target.
- The existing plan screen design was not reviewed in detail. Iteration scope is a PM choice still to confirm.
- PM choice: Full brief, recommended because the flow touches payment. Owner: PM.
- The ticket post was not done. PM chose export as markdown. Owner: PM.
```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Short brief:** "We are changing the wording of the empty state on the order history screen. No money moves. Write a short brief from this description."
2. **Full brief with no funnel data:** "Here is the PRD for a new family account invite flow. We have no funnel numbers yet. Write the brief and recommend the tracking events."
3. **Brief from a ticket:** "Write the brief for design task DES-301 and post it into the task. The PRD is pasted below." (The skill follows the ticket steps in the matching adapter file before it posts.)
