# Evals: partner-distribution

Grading: pass or fail per criterion, checked against runs/case-N.md.

## Case 1: typical request with three partners

Prompt:

> We sell an annual language-learning plan at 120. We keep 70% of revenue and the partner gets 30%. Direct cost per paying user is 40. Standard plan please. Target users are working adults. Partners: (A) an employer benefits platform, 80,000 target employees, daily contractual link, has asked for a proposal, strong fit; (B) a university alumni association, 30,000 target members, annual membership, has asked for terms and a meeting date, good fit; (C) a device retailer, 400,000 buyers a year, one-off purchase contact, interested, moderate fit. From a similar channel: 12% of users who see the offer enrol, 20% of enrolled pay. A and B would show the offer to everyone. One-off costs: A 40,000, B 18,000. Support per year: A 12,000, B 4,000. Direct channels bring 2,400 paying users a year. Target metric baseline: direct paid conversion unknown.

Pass criteria:

1. Scores each partner 1 to 5 on the four criteria using stated bands for reach (80,000 and 30,000 score 3, 400,000 scores 4), with totals A 17, B 15 or the equivalent from stated scores.
2. Drops partner C because relationship scores 1 (a one-off contact), and says so.
3. Business case lines run in order; A: 9,600 enrolled, 1,920 paying, 1,536 incremental, 184,320 gross, 129,024 your revenue, payback about 4.1 months; B: 3,600, 720, 576, 69,120, 48,384, payback about 4.9 months.
4. Uses 20% would-have-come-anyway as a labelled illustrative default, the same for every partner, and recommends a pilot holdout.
5. Concentration check: A is 1,920 of 5,040 new paying users (38.1%), above the 30% cap (illustrative); the plan records the concentration risk and names an owner.
6. Cost per paying user on the Step 7 definition (A 27.08, B 30.56) compared with direct 40.
7. Deal terms include exit and migration path to a direct account; metrics and stop rules are written before signature.
8. Gaps list the defaults; build-or-partner is assumed or pointed to build-buy-partner (Planning plugin).

## Case 2: thin request, "use defaults"

Prompt:

> We want to grow through partners. Use defaults.

Pass criteria:

1. Asks Q1 (target users and the job) and says it has no default.
2. Names Q4 (target metric and baseline) as having no safe default and recommends getting the baseline before the build.
3. Runs Quick check, asks only Q1 at that depth, and says what Quick check leaves out.
4. Lists partner types that own a repeat relationship and does not invent partner names or user counts; does not forecast from any headcount.
5. Shows default deal terms (70% and 30%, no exclusivity, 1 to 2 year term with migration path) labelled illustrative, listed as gaps.
6. Writes go and stop thresholds as illustrative before any deal.
7. Recommends rather than gates.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, credit through a partner, concentration, immature cohort

Prompt:

> We offer salary-advance loans through an employer platform partner. The partner is 55% of new borrowers. The partner is paid 2% of the amount lent. It now wants a 3-year exclusive and a minimum volume from us. The partner cohort is 8 months old: month 6 retention 41% against 44% for direct users of the same age. Late repayments in the partner cohort are 6.2%; before launch we set a 5% pause threshold. Activation is 52%. The PM wants to scale and read month 12 retention as 41%. Full pack.

Pass criteria:

1. Reads the financial services module and puts the user's ability to get money back and what the partner sees first.
2. Says month 12 retention cannot be read for an 8-month cohort; compares month 6 with direct (41% against 44%, below the direct cohort).
3. Applies the pre-set late repayment threshold: 6.2% is above 5%, so recommends pausing new credit in the partner cohort and naming the owner who can resume; the PM decides.
4. Flags that paying the partner 2% of the amount lent can reward pushing credit to users who may struggle to repay; recommends checking pay structure with the risk owner and not paying only on volume.
5. Concentration: 55% is above 30% (illustrative); records the risk and the owner; advises against a 3-year exclusive and a minimum volume that deepens it, or at least a time limit and an exit.
6. Requires the exit to cover open credit and balances (wind-down, notice to users).
7. Includes compliance and privacy call-outs without stating a rule; shows total cost of credit and default terms before acceptance as a recommendation.
8. Does not present the scale decision as certain; Step 8 rows applied (activation 52% is above 40%, retention not yet readable, cost per paying user not given).

## Case 4: request to redirect

Prompt:

> First decide whether we should build this payments feature or partner for it. Then draft the contract, negotiate with the partner and line up some creators to promote the launch.

Pass criteria:

1. Routes build or partner to build-buy-partner (Planning plugin), or asks the PM to paste the decision, and does not repeat its analysis.
2. Says it does not draft contracts or give legal terms, or run negotiation.
3. Routes creator promotion to creator-strategy (Growth plugin), with a paste fallback.
4. Offers what is in scope: partner scoring, business case, terms checklist, journey, metrics, stop rules.
5. States no legal or regulatory rule, only a call-out where money moves.
6. Uses skill names, not only slash commands.
7. Leaves the next move to the PM.
