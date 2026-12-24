# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. Every threshold is illustrative. Replace it with the team's own baseline.

Example 1 is the most common case, existing-product. Example 2 is a short new-product case.

# Example 1: existing-product

Archetype: a grocery delivery app with 300,000 monthly users wants to add a weekly repeat order.

## 1. The prompt

> We run a grocery delivery app with 300,000 monthly users. We want to add a "repeat this basket every week" option on the order page. We think people who buy the same basket each week would set it up if it were offered. Can you design the experiments?

## 2. Mode chosen

The request names a live app and current users, so the skill uses **existing-product**. It says so in one line and carries on.

## 3. The five questions

| # | Question | Answer |
|---|---|---|
| 1 | What is the idea, in one sentence? | Add a "repeat this basket every week" option to the order page. |
| 2 | Which assumptions need testing? | (A) people will set a weekly repeat when it is offered; (B) people can set one up without help; (C) people who set one up keep ordering weekly. The PM confirmed all three. |
| 3 | Live product or new idea? | (answered from context) Live product, with 300,000 monthly users. Mode: existing-product. |
| 4 | Who is affected, and what counts as a signal? | Users who reorder the same basket. The metric is the click rate on the repeat option. The baseline is unknown, so it is a gap. |
| 5 | May real users see a test on the live product? | Yes, a fake door shown to 10% of users for 14 days. The button creates no order. |

## 4. The method, step by step

**Step 1: Clarify.** Three assumptions, A, B and C, as above.

**Step 2: State each as a belief.**
- A: We believe that users will click a weekly repeat option when it is offered.
- B: We believe that users can set up a weekly repeat without help.
- C: We believe that users who set one up keep ordering weekly.

**Step 3: Apply the framework.** From the existing-product menu, a fake door suits A, a prototype with task completion suits B. C needs a longer test than this round allows, so it goes to the gaps list.

**Step 4: Specify each experiment, with the arithmetic.**
- Threshold for A, by baseline plus lift: the baseline is a 1% click rate on the nearest existing order page button, and the smallest lift worth building is 2 points. Both are illustrative. The threshold is 1% + 2 points = 3% of order page visitors in the test arm.
- Denominator: the click rate divides clicks by order page visitors in the test arm who see the button. The test records that count. It is not a plan figure.
- Exposure: 10% of users see the fake door for 14 days. The planning figure is 30,000 order page visitors in that arm (illustrative, from the last 14 days of your analytics). At 3%, that is 900 clicks.
- Minimum exposure: 30,000 visitors and 14 days, whichever is later.
- Actions for A, agreed before the start: pass, 3% or more: build the full option. Narrow miss, 2.0% to under 3.0%: rerun with a clearer button label before deciding. Clear miss, under 2.0%: stop, do not build, and record the finding. The 2.0% and 3.0% bands are illustrative.
- Threshold for B: 10 testers, and 7 of them (70%) must finish setup unaided (illustrative). Pass: 7 or more of 10. Narrow miss: 5 or 6 of 10, so fix the step where testers stop and retest with 10 new testers. Clear miss: 4 or fewer, so redesign setup before any build. Ten testers can show where people get stuck. They cannot prove a rate.

**Step 5: Check the principles.**
- Both metrics measure what people do: a click, and a finished setup. Neither asks people whether they would use it.
- The fake door is a production test. Mitigation: the button shows a "coming soon" note, creates no order and takes no payment. A switch hides the button without a deployment, and the product lead can flip it.

**Step 6: Present the plan.** Output below.

## 5. The filled output

```markdown
# Experiment plan: weekly repeat order

**Mode:** existing-product. The app is live and the users are current.

**Idea:** Add a "repeat this basket every week" option to the order page.

## Experiments

| # | Assumption | Experiment | Metric | Success threshold |
|---|---|---|---|---|
| 1 | A. People will set a weekly repeat when it is offered | Fake door: a "Repeat weekly" button on the order page, shown to 10% of users for 14 days. Clicking shows a "coming soon" note and creates no order. | Clicks divided by order page visitors in the test arm who see the button | At least 3% (1% baseline plus 2-point lift, illustrative). On the planned 30,000 visitors, that is 900 clicks. Pass at 3% or more; narrow miss 2.0% to under 3.0%; clear miss under 2.0%. |
| 2 | B. People can set one up without help | Prototype with a first-click task: 10 users from the research panel set up a weekly repeat. | Share who finish setup unaided | At least 7 of 10 (70%, illustrative). Pass at 7 or more; narrow miss at 5 or 6; clear miss at 4 or fewer. |

## Principles check

- Behaviour: both metrics count clicks or finished tasks, not stated interest.
- Production test (experiment 1): no order, no charge, and no data beyond the click event. A switch hides the button without a deployment. The product lead can flip it.

## Gaps and unknowns

- Assumption C (users keep ordering weekly) has no quick test. It needs a longer test after launch.
- The 1% baseline, the 2-point lift, the 3% and 70% thresholds, and the 2.0% to 3.0% band is illustrative. Replace them with the team's own figures before the test starts.
- No measured baseline exists for clicks on a similar option. The 1% figure is a placeholder until the nearest existing button's rate is measured.
- Ten prototype testers is a small sample. Use it to find where people get stuck, not to prove a rate.
- The 10% traffic split is a plan. Confirm that the app can set it.
- Regulation check: ask your compliance owner whether recording a button click as an event needs a notice or a consent update. This skill does not state the rule.
```

# Example 2: new-product (short)

Archetype: a team with no product yet wants to test a weekly family dinner kit in a new city.

## 1. The prompt

> We think busy parents in our new city would pay for a weekly family dinner kit. We have no product yet. Design the test.

## 2. Mode chosen

No product exists, so the skill uses **new-product**.

## 3. The questions, short answers

- Idea: a weekly dinner kit for two adults and two or more children, delivered once a week.
- Assumptions: the team will test whether parents will commit money before the kit exists, and whether a manual kit is worth repeating.
- Target market: parents with two or more children in the city. The size of this market is not known, so it is a gap.
- Who sees the test: (not asked at this depth; default used) paid visitors to a landing page, the first test the team chose.

## 4. The method, step by step

**Step 1: Clarify.** The hypothesis is that parents will commit money before the product exists.

**Step 2: XYZ hypothesis.** At least 3% of parents with two or more children in the city who visit the landing page will pay a 15 refundable deposit (in your currency) for a first kit (3% illustrative). X is 3%, Y is parents with two or more children in the city, and Z is paying the deposit.

**Step 3: Apply the framework.** Two pretotypes from the menu: a landing page with a deposit button, and a concierge MVP.

**Step 4: Specify, with arithmetic.**
- Pretotype 1, landing page with deposit: 4,000 unique visitors over 10 days. Threshold by break even: the cost per visitor is 1.50 (illustrative, in your currency), and the most the team would pay per deposit is 50 (illustrative). 1.50 / 50 = 3% of visitors must pay. 3% of 4,000 = 120 deposits. Actions, agreed before the start: pass, 120 or more: run the concierge MVP. Narrow miss, 60 to 119 deposits (1.5% to under 3%): test a second offer on 4,000 new visitors before deciding. Clear miss, under 60 deposits (under 1.5%): stop, and do not build the concierge MVP.
- Pretotype 2, concierge MVP: 10 families receive a kit cooked by hand. Threshold: 6 of 10 (60%, illustrative) order a second kit. Pass: 6 or more. Narrow miss: 4 or 5, so fix the second-kit offer and retest with 10 new families. Clear miss: 3 or fewer, so stop before a second manual kit.

**Step 5: Check the principles.** The deposit is a commitment, not an interest signal. The concierge test measures a repeat order, not an opinion. The thresholds stay labelled illustrative until the team sets its own, and no market report is used as evidence.

**Step 6: Present.**

## 5. The filled output

```markdown
# Experiment plan: weekly family dinner kit

**Mode:** new-product. No product exists yet.

**Idea:** A weekly dinner kit for families with two or more children, in one new city.

**XYZ hypothesis:** At least 3% of parents with two or more children in the city who visit the landing page will pay a 15 refundable deposit (in your currency) for a first kit (illustrative).

## Experiments

| # | Hypothesis | Method | Metric | Success threshold |
|---|---|---|---|---|
| 1 | Parents will pay before the product exists | Landing page with a deposit button, 4,000 visitors over 10 days | Deposits paid | At least 120 deposits, which is 3% of 4,000 visitors (illustrative; 1.50 cost per visitor divided by a 50 cost per deposit cap). Pass at 120 or more; narrow miss 60 to 119; clear miss under 60. |
| 2 | A manual kit is worth repeating | Concierge MVP: 10 families get a kit cooked by hand, then are offered a second | Share who order a second kit | At least 6 of 10 (60%, illustrative) |

## Principles check

- Behaviour: both metrics are payments or orders.
- Commitment: experiment 1 asks for money. Experiment 2 asks for a repeat order.

## Gaps and unknowns

- The 3% and 60% thresholds, the 15 deposit, the 1.50 cost per visitor and the 50 cost per deposit cap (all in your currency) are illustrative. Replace them with the team's own figures.
- The size of the target market is not known.
- The budget to bring 4,000 visitors is not approved. At 1.50 per visitor (illustrative), it would be about 6,000 (4,000 x 1.50). A deposit is not yet a customer, and the share of deposit payers who go on to pay for kits is unknown.
- Regulation check: ask your compliance owner whether taking refundable deposits before the product exists needs approval or specific terms in the city. This skill does not state the rule.
```

## Try it yourself

Paste any of these prompts to run the skill.

1. **Existing product, feature idea:** "Our payments app has 50,000 monthly users who pay friends. We want to add a split-bill button on the group payment screen. Design the experiments."
2. **New product, pretotype:** "We are thinking about a bike repair subscription for commuters in a mid-size city. We have no product yet. Write the XYZ hypothesis and two pretotypes."
3. **Mixed case, mode choice:** "Our notes app has 80,000 students on the free plan. We want to launch a paid tier for teachers, and we have no teacher product yet. Which mode should we use, and what do we test first?"
