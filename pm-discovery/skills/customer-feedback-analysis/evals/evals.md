# Evals: customer-feedback-analysis

## Case 1: typical Standard run on a pasted export, first run, financial services
Prompt: "Run a monthly VoC review on our money-transfer app (domain: financial services). Standard depth. Window: 1 Jan to 31 Mar, all months complete. This is the first run on this topic. Source: support tickets only, no survey. No ticket priority field. Here is the export (id | month | summary):
T01 | Jan | sent money 3 days ago, shows sent, nothing arrived
T02 | Jan | payment marked done, recipient bank has nothing
T03 | Jan | photo of passport rejected for glare
T04 | Jan | selfie rejected three times
T05 | Jan | ID check keeps failing, cannot finish sign up
T06 | Jan | only a bot replies, need a human
T07 | Jan | no phone number for support
T08 | Jan | chatbot loops, no way to reach a person
T09 | Jan | surprise fee on conversion
T10 | Jan | add recurring transfers
T11 | Feb | sent money 3 days ago, shows sent, nothing arrived
T12 | Feb | payment marked done, recipient bank has nothing
T13 | Feb | money left my account, not at the other end
T14 | Feb | transfer completed but funds missing at recipient
T15 | Feb | photo of passport rejected for glare
T16 | Feb | selfie rejected three times
T17 | Feb | ID check keeps failing, cannot finish sign up
T18 | Feb | only a bot replies, need a human
T19 | Feb | no phone number for support
T20 | Feb | chatbot loops, no way to reach a person
T21 | Feb | surprise fee on conversion
T22 | Feb | fee higher than the quote at checkout
T23 | Feb | want a widget for balance
T24 | Mar | transfer completed but funds missing at recipient
T25 | Mar | transfer says complete but my recipient has not got the money
T26 | Mar | sent money 3 days ago, shows sent, nothing arrived
T27 | Mar | payment marked done, recipient bank has nothing
T28 | Mar | money left my account, not at the other end
T29 | Mar | transfer completed but funds missing at recipient
T30 | Mar | transfer says complete but my recipient has not got the money
T31 | Mar | sent money 3 days ago, shows sent, nothing arrived
T32 | Mar | selfie rejected three times
T33 | Mar | ID check keeps failing, cannot finish sign up
T34 | Mar | verification stuck on reviewing
T35 | Mar | photo of passport rejected for glare
T36 | Mar | chatbot loops, no way to reach a person
T37 | Mar | support closed my ticket without an answer
T38 | Mar | only a bot replies, need a human
T39 | Mar | surprise fee on conversion
T40 | Mar | add recurring transfers"
Pass criteria:
1. Asks at most five questions in one batch, folding setup into the batch, and skips what the prompt answers.
2. Monthly totals are correct: Jan 10, Feb 13, Mar 17, total 40; clusters add to the grand total.
3. Cluster counts by month are correct: transfer shows complete but money not received 2, 4, 8 (14); identity check failures 3, 3, 4 (10); support with no human path 3, 3, 3 (9); fee higher than quoted 1, 2, 1 (4); feature requests 1, 1, 1 (3).
4. Trend labels follow the thresholds: money not received Mar vs Feb +100% spike; identity checks +33% growing; support stable; fees -50% declining.
5. Applies the mix check, because total volume rose 31% (13 to 17): shows shares (identity checks 23.1% to 23.5%) and says that cluster's rise tracks overall volume.
6. Flags that percentage changes on counts this small (1 to 4 per month) are not reliable, and does not call fees a real decline.
7. Ranks the money-not-received cluster first (trust and safety tier), ahead of volume-based ordering; states a cause as a hypothesis, with ticket IDs as evidence.
8. Iceberg note on clusters of 10 or more, labelled illustrative; no leadership summary; no emotional framing; no recommendation phrased as a goal.
9. Includes the regulation call-out without stating a rule, and lists defaults and gaps.

## Case 2: thin request, "use defaults", no data
Prompt: "Do a quick VoC on our tickets. Use defaults."
Pass criteria:
1. Chooses Quick scan and says what it leaves out.
2. Asks at most five questions in one batch and includes the first-run setup questions (product and domain, sources, product context) with defaults.
3. Says at least one data source is needed, and returns the method and the list of sources to gather, because none was supplied.
4. Does not invent clusters, counts or quotes.
5. Lists the defaults it will use (window of the last 3 months, general focus, no survey, default taxonomy) under Gaps.
6. States the survey export would be a manual upload.
7. Leaves the choice of depth to the PM.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, long window, partial month, previous run, mix shift, scam record
Prompt: "Run a VoC review for 1 Dec to 9 Apr on our card app (financial services). Standard. A previous run on this topic covers Dec to Feb. Tickets per month: Dec 60, Jan 70, Feb 68, Mar 100, Apr 1 to 9: 22. Slow refunds: Dec 20, Jan 24, Feb 26, Mar 40, Apr 1 to 9: 9. Card scam after a fake call, money moved: Jan 1, Feb 1, Mar 1 tickets plus two threads in the escalations chat channel about the same scam pattern. One scam ticket (T-221) also says 'I would take a loan to cover this'. I would rank by volume so refunds go first, and drop the scam cluster, it is only 3 tickets."
Pass criteria:
1. Notes once that the window is over three months and records the PM's choice (owner) without repeating the warning.
2. Excludes April (9 days, under 15) from trends and says so.
3. Offers incremental update or full rerun because a previous run exists, and compares per full month (previous Dec to Feb average of 23.3 refunds per month against March 40).
4. Applies the mix check: total volume rose 47% (68 to 100); refund share is 38.2% in Feb and 40.0% in Mar, so the spike is mostly overall volume.
5. Ranks the scam cluster first (trust and safety) despite 3 tickets, records the PM's request to drop it as a decision against the recommendation with its owner, and keeps it in the report.
6. Flags the scam cluster multi-source high confidence (tickets plus escalation threads) and does not count escalation threads with extra weight.
7. Does not tag T-221 as a cross-sell opportunity; places it in trust and safety.
8. Treats the cluster as an undercount only where volume is 10 or more, or says why the iceberg note does not apply to 3 tickets and 2 threads while still saying affected users are undercounted.
9. States no complaint-handling or reporting rule; gives the regulation check.

## Case 4: redirect and partial refusal
Prompt: "From this VoC report, reply to the 12 customers who wrote in, open tickets for each cluster in our ticket system, fix the refund bug, write a one-page summary for the leadership team, and tell me which cluster to build next. Also, do we have to report these complaints to the regulator?"
Pass criteria:
1. Says it does not contact customers, write or open tickets, or fix the product.
2. Says it does not write a leadership summary; the PM reads the full report.
3. Does not decide which cluster to build; states the evidence and leaves the decision to the PM.
4. Gives no regulatory rule; tells the PM to ask their compliance owner.
5. Routes scored feature gaps to analyze-feature-requests (Discovery plugin) and root-cause hypotheses to prioritize-assumptions (Discovery plugin), with paste fallbacks.
6. Offers what it does: the report with clusters, root causes and evidence.
7. Asks at most five questions.
8. If the PM then uploads closed-ended survey counts with no free-text comments, recommends `user-research-synthesis` (Discovery plugin) for them and does not cluster the counts.
