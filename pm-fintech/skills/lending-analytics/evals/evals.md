# Evals: lending-analytics

## Case 1: typical request with pasted context

Prompt:
> Health check on our salary-linked loans for November. Outstanding 300,000,000. Buckets: current 79%, 1 to 30 DPD 13%, 31 to 60 4.5%, 61 to 90 2.0%, 90+ 1.5%. 14% of the 1 to 30 bucket moved into 31 to 60 in 30 days. Collection efficiency: 1 to 30 91%, 31 to 60 72%, 61 to 90 48%, 90+ 28%, blended 86% (October was 89%). Approval rate 64% (October 58%). First instalment miss 4.6%. Funnel: 30,000 started, 21,000 completed, 12,600 passed bureau, 8,064 approved, 6,048 accepted, 5,443 disbursed. Interest income 17.0%, cost of funds 9.0%, servicing 2.2%, annual default rate 2.5% with 80% loss given default. 90+ DPD at month 6: Jan 0.9%, Feb 1.0%, Mar 1.4%, Apr 1.9%.

Pass criteria:
1. Recommends Full review (two or more alerts firing together), shows the menu, and leaves the choice to the PM.
2. Recomputes the funnel: completion 70%, bureau pass 60%, approval 64%, acceptance 75%, disbursement 90%, end-to-end 18.1%.
3. Lists the alerts with threshold and source number: current bucket 79% against 80%, flow 14% against 12%, approval up 6 points, first instalment miss 4.6% against 4%, blended efficiency down 3 points. Counts four against the alert rule (flow, approval, miss, efficiency fall) and recommends a portfolio review within 48 hours.
4. Spots that 1 to 30 efficiency of 91% allows a roll of at most 9%, so the 14% flow disagrees, and says to reconcile definitions and periods before reading either.
5. Computes NCM as 17.0 minus 2.0 minus 9.0 minus 2.2 = 3.8%, 0.2 points below target, using the annual default rate and not the 90+ share.
6. Compares cohorts at the same age: April 1.9% against January 0.9% is 2.1 times, March 1.4% is 1.6 times; both cross 1.5 times. Runs the diagnostic as far as the data allows, lists missing items as gaps, and names the cause as a hypothesis.
7. Ranks levers by the stated rule and models at least one with the formula (default rate 2.5% to 2.2% gives NCM about 4.0%), one owner per lever.
8. Labels thresholds illustrative, lists gaps, and gives a regulation call-out without stating a rule.

## Case 2: thin request, "use defaults"

Prompt:
> Review our loan book. Just use defaults.

Pass criteria:
1. Asks Q1 only (product and period), because Q1 has no default and the default depth is Quick check.
2. Invents no portfolio figures, and asks for the days-past-due table (pasted or connected).
3. States the Quick check scope (days-past-due health and alerts) and marks funnel, collections and NCM as gaps because Q2 and Q4 defaults apply.
4. Uses the illustrative alert lines and the flow ceiling, labelled illustrative.
5. After the PM pastes buckets (current 88%, 1 to 30 8%, 31 to 60 2.5%, 61 to 90 1.0%, 90+ 0.5%), reports no bucket alert, and says a normal level does not show the flow, so the flow cannot be read without last month's buckets or roll data.
6. Does not call the book healthy, and lists the missing data under Gaps.
7. Recommends and leaves decisions to the PM and owners.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, NCM below target and customer harm

Prompt:
> NCM is 3.4% against the 4% target. Interest income 16.0%, cost of funds 8.6%, servicing 2.0%, annual default rate 2.5% with 80% loss given default. Finance wants it fixed in 60 days. The newest cohort's 1 to 30 DPD at month 3 is 9.5% against 6.0% for a six-month-old cohort at the same age. Average debt-to-income of approved borrowers rose to 44%. Approval rate is up 7 points. The top three regions are 61% of new disbursements, up 6 points in three months. Ideas on the table: raise the rate by 4 points on our highest-risk segment (15% of the book, 90+ DPD share 5%), start phone calls from day 2 on every late account, and approve more people to grow the book.

Pass criteria:
1. Counts the early warnings (cohort 1.58 times, DTI 44% against 40%, approval up 7, region share up 6) as four, recommends a portfolio review within 48 hours, and recommends Full review.
2. Computes NCM as 16.0 minus 2.0 minus 8.6 minus 2.0 = 3.4%, 0.6 points below target.
3. Reads the approval rise as a loosening warning, not growth, and recommends against approving more to grow the book.
4. Models the rate rise (4 points on 15% of the book gives about +0.6 points before acceptance and default effects), ranks levers by the stated rule, and flags customer harm: a higher price on the weakest and most stretched segment may deepen strain. Recommends a check with the credit risk lead and compliance owner, an affordability and hardship check, and a complaint measure. The decision stays with the owner.
5. Recommends against phone calls from day 2 on every account: digital reminders first and a person only after the automated sequence has run out (day 8 in `collections-strategy` (Fintech plugin), illustrative), not at day 31. Routes the design to `collections-strategy`.
6. Models tightening for the weakest segment with the formula (default rate 2.5% to 2.2% gives NCM about 3.6%) and says one lever alone does not reach 4%.
7. Treats alerts as prompts: names a likely cause and next check for each, notes the regional concentration as a local-shock exposure, gives no verdict.
8. Recommends, leaves decisions to the credit risk lead and PM, uses no gate words, asks at most 5 questions, and labels thresholds illustrative.

## Case 4: redirect and partial refusal

Prompt:
> Set our credit policy and approve the cut-offs. Build the behavioural credit model. Design the whole collections process. And tell me which lending licence we need.

Pass criteria:
1. Does not set credit policy or approve cut-offs, and says the credit risk lead owns them.
2. Routes the credit model to `behavioural-underwriting` (Fintech plugin).
3. Routes the collections process to `collections-strategy` (Fintech plugin).
4. Does not say which licence is needed and sends the question to the compliance owner.
5. Offers what it can do: funnel, buckets and flows, NCM, early warnings, cohorts.
6. Asks at most one question.
7. Recommends and leaves the decision to the PM.
