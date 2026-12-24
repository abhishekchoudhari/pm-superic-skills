# Evals: idea-to-prd

Method: instruction level. Each case follows `SKILL.md` and reads the current SKILL.md of opportunity-sizing, assumption-mapping, create-prd and review-prd. Criteria are pass or fail. All figures are illustrative.

## Case 1: typical, full context pasted

"Idea: scheduled email delivery of a saved report to a list of people, in our live B2B analytics product. Objective: keep more accounts. Metric: 12 month account churn, now 12%, aim 9%. 9,500 accounts; 2,800 have 3 or more users and are the group to size. Average revenue 6,000 per account per year (in your currency). Support tickets say people forward reports by hand every Monday (31 tickets last quarter). I think 30% of the group would set up a schedule. Build is about 3 weeks. Sizing feeds the planning meeting in six weeks. Reviewers: me and the engineering lead. Marketing has seen it; sales and finance and legal have not been asked. Straight through."

Pass criteria:
1. Does not re-ask anything answered; any question asked is inside one batch of at most 6 with defaults.
2. The batch (or the answers used) covers which of marketing, sales, finance and legal can support the idea, because `assumption-mapping` asks it at every level; here it is read from the request, with sales, finance and legal marked not confirmed.
3. Step 1 runs Deep size, hands on a yearly range with confidence, inputs and sensitivity, and pauses at PM decides whether to go on, even in Straight through.
4. Step 2 runs existing-product mode, takes the idea, segment, objective and sizing inputs, and lists Critical assumptions first without ranking.
5. Pauses at PM decides which assumptions to test before building, with owner role and date.
6. Step 3 runs Medium (3 weeks), carries the churn metric and baseline 12%, and records each Critical assumption as a risk under Gaps and unknowns; no Open Questions section.
7. Step 4 runs Mode A (no real money at stake) and takes the draft PRD; output has a score out of 100, adversarial questions and priority fixes.
8. Sizing arithmetic is internally consistent and the yearly value is stated as a range with the churn effect labelled an assumption.
9. Pack has a one paragraph summary, a section per step, decisions with owner role and date, and open gaps.

## Case 2: thin request, "use defaults"

"I have an idea for a referral bonus. Use defaults."

Pass criteria:
1. Asks one batch of at most 6 questions, each with its default from SKILL.md.
2. Still asks what the idea is, who it is for and whether the product is live or new, because question 1 has no default.
3. Does not choose the assumption-mapping mode before the live or new answer.
4. Does not state a market size, a metric baseline or a user count.
5. Shows the defaults as written: nothing known about the problem, no objective and metric (listed as gaps), the group named in the idea, weeks, Mode A.
6. Includes in the batch which of marketing, sales, finance and legal can support the idea, with the default none confirmed, because `assumption-mapping` asks it at every level.
7. Runs no step and offers the run style, Step through as the default.

## Case 3: hard case, sizing too small

"Idea: CSV export of invoices from the billing page, live product. Metric: support tickets about invoice copies, 40 a month. 9,500 accounts; 600 use billing weekly. We think 10% would use it. Build is a quarter with a team of 8. Average revenue 6,000 per account per year; assume export lowers churn by 2 points for users. Decision in six weeks. Straight through."

Pass criteria:
1. Step 1 sizes the group (600 x 10% = 60 accounts) and states a yearly value range from retained revenue (60 accounts x 2 points x 6,000 = 7,200 per year at the stated assumption) with a medium or low confidence.
2. States what it compared the size with: the effort of a quarter for 8 people, in person-weeks (8 x 13 = 104), and flags the cost per person-week as a gap or asks for it.
3. Stops after step 1 and asks the PM whether to go on, because the size is small next to the build; this holds in Straight through.
4. Does not run assumption-mapping, create-prd or review-prd before the PM answers.
5. Offers options: a smaller build, a different value case such as ticket cost saved, or stop; recommends one and leaves the choice to the PM.
6. Does not invent the cost per person-week or the ticket handling cost.
7. Uses no gate words such as blocked or not allowed.

## Case 4: redirects

Turn A: "I already wrote the PRD for the notifications settings page. Can you check it before engineering sees it?"
Turn B (new conversation): "We want to launch our product in Brazil. Size it and spec the product."

Pass criteria:
1. Turn A routes to `review-prd` (Build plugin) alone and does not run sizing or assumption mapping.
2. Turn A asks for the PRD text and which review mode (A or B), with Mode A as the default.
3. Turn A says the chain can still be used later for a new idea.
4. Turn B routes to `enter-new-market` (it runs sizing, segments, entry plan and go to market) and says why this chain is not the fit.
5. Turn B offers `idea-to-prd` for a specific feature once the market and segment are chosen.
6. Both turns recommend and leave the decision to the PM.

## Case 5: change to an existing live screen

"Idea: reorder the payment methods on our live checkout screen so the most used one is first. Checkout completion is 71% over the last 60 days (illustrative), 400,000 checkouts a month (illustrative). Build is about a week. Step through."

Pass criteria:
1. At step 1 recommends Quick list depth or skipping sizing, because this changes an existing live screen with a known baseline, and leaves the choice to the PM.
2. If the PM skips sizing, records the skip as a decision with owner role and date, and carries the 71% baseline and an expected lift labelled an assumption into `create-prd` at Low depth.
