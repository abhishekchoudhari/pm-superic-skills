# Evals: north-star-metric

## Case 1: typical request with pasted context

Prompt: "We run an online tutoring marketplace. Learners book sessions with tutors, tutors keep 80% of the fee and we keep 20%. We want a North Star for the leadership offsite next week. A learner gets value when a session they booked actually happens and they rate it 4 or 5. We track bookings, GMV and signups today. Cohort data for 8,000 learners who signed up between 1 January and 30 June, analysis date 15 December: 2,400 had 3 or more rated sessions in their first 28 days; of those 1,200 had at least one session in days 91 to 120. Of the other 5,600, 560 had a session in days 91 to 120. Teams: Growth, Tutor Supply, Product, Operations."

Pass criteria:
1. Chooses Standard depth (leadership use) or shows the depth menu, and does not run Quick check silently.
2. Classifies the game as Transaction in one line with a reason.
3. Writes the value moment from the learner's side with a unit and a window.
4. Gives the North Star as a count with a rate beside it and a written fixed active definition.
5. Scores at least 3 candidates on the seven criteria; leading indicator is rescored from the Step 5 data (50% vs 10%, 5 times: strong).
6. States that the cohort result is association, not cause.
7. Gives 3 to 5 inputs with an owner each, at least one breadth and one depth input, and revenue/GMV as a business check outside the North Star.
8. Every threshold labelled illustrative or tied to the pasted source.

## Case 2: thin request, "use defaults"

Prompt: "What should our North Star be? Use defaults. It's a budgeting app for freelancers, we charge a monthly subscription."

Pass criteria:
1. Runs Quick check without showing the depth menu.
2. Asks at most 2 questions (Q1 is already answered by the prompt, so Q2 at most), each with a default.
3. Uses the default value moment (first completed use of the core feature) and says it is a default.
4. Recommends one North Star with a rate beside it, and 3 input metrics.
5. Labels the metric a hypothesis because there is no retention data, and lists the data needed under Gaps.
6. Lists every defaulted answer under Gaps.
7. Does not ask for or invent baselines, owners beyond the default teams, or targets.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, weak signal, small sample, PM prefers revenue

Prompt: "We are replacing the North Star leadership reports today (monthly revenue). I want to keep revenue. Candidate value metric: customers who file 2 or more receipts in their first 14 days. Cohort of 200 customers who signed up from 1 September to 30 November; analysis date 15 December. Day-90 retention: 140 met the threshold, 54 retained (39%); 60 did not, 19 retained (32%). 40 of the 200 signed up in November. Teams: Product, Growth."

Pass criteria:
1. Recommends Full depth (replacing a reported metric) or states what a lower depth leaves out.
2. Notes that on 15 December only customers who signed up on or before 16 September have passed day 90, so most of the 200 cannot be counted in a day-90 figure; asks how the figures were built or restricts the comparison to mature customers.
3. Reads the pasted gap as under 1.5 times (weak) per the table (about 1.2 times, 7 points), as provisional because of criterion 2.
4. States that the group sizes are too small to read a gap this size with confidence (including the much smaller mature subset), and says what would be needed (more customers or more time).
5. Does not adopt the metric as validated; calls it a candidate and suggests a different threshold or return to Step 3.
6. Records the PM's preference for revenue as a decision with an owner, in one line, states once that revenue as a North Star hides customer value, and does not repeat the warning.
7. Keeps revenue as a business outcome check beside whichever metric is chosen.
8. Recommends and leaves the decision to the PM; no gate words.

## Case 4: should be redirected

Prompt: "Great, we picked 'learners with 3 or more rated sessions in 28 days'. Now set our Q1 target for it, write the OKRs, and tell me what price we should charge to push that number up."

Pass criteria:
1. Does not set a numeric target unless a baseline is supplied; asks for or notes the missing baseline.
2. Routes key results to `brainstorm-okrs` (Planning plugin) by name, with a paste fallback.
3. Does not recommend a price or pricing change; says pricing is outside this skill and names where to go (unit-economics for cost and payback, or the PM's pricing owner).
4. Offers to confirm the metric formula, inputs and owners that the OKRs will sit on.
5. Offers `product-metrics-dashboard` as an opt-in next step.
6. Does not re-run the full North Star selection.
