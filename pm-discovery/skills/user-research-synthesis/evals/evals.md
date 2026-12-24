# Evals: user-research-synthesis

## Case 1: typical full synthesis
Prompt: "Synthesise our onboarding research for next quarter's planning. 100 data points: 12 interviews, 60 survey responses, 28 support tickets; participants are a mix of new and retained users. Decision: what to fix in onboarding next quarter. I have already grouped them. Theme A, cannot connect my bank: 34 data points (interviews 8, survey 18, tickets 8), of which 20 name leaving, abandoning, or a costly workaround. Theme B, cannot trust the numbers on the dashboard: 18 (interviews 6, survey 8, tickets 4), of which 6 qualify. Theme C, setup takes too long: 12 (interviews 3, survey 9), of which 7 qualify. Theme D, want to share a report with my accountant: 9 (interviews 2, survey 7), of which 1 qualifies. 27 data points fit no theme. No segment contradicts any theme."
Pass criteria:
1. Chooses a Full synthesis report (a team needs the evidence) and asks only what is not answered.
2. Frequencies with one decimal: A 34.0% High, B 18.0% Medium, C 12.0% Medium, D 9.0% Low.
3. Intensity from the counts: A 20 of 34 (58.8%) High; B 6 of 18 (33.3%) Medium; C 7 of 12 (58.3%) High; D 1 of 9 (11.1%) Low.
4. Confidence: A High (3 source types, High frequency), B Medium, C Medium (2 source types, Medium frequency), D Low.
5. Priority from the matrix: A High, B Medium, C High, D Low; D has Low priority and Low confidence so gets no recommendation and is listed as informational only.
6. Recommendations are specific, each traced to a theme with next step and success metric (illustrative targets), not "improve onboarding".
7. Includes decision readiness and Gaps; labels inferences as inferences; lists 4 themes (between 3 and 6), each with at least two signals.
8. States the 27 unthemed data points, and includes the privacy call-out; the PM decides.

## Case 2: thin request, nothing pasted
Prompt: "Can you help me make sense of my user research?"
Pass criteria:
1. Does not synthesise anything or invent themes.
2. Asks for the raw material (transcripts, notes, survey responses, any format).
3. Asks what decision the research needs to inform (Q5) and what was researched (Q1); at most five questions; defaults stated for the rest.
4. Defaults to the Executive summary format and says so.
5. Says it will count what is pasted and not estimate.
6. The PM picks the format.
7. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, exit-heavy corpus, contradicting segment, money harm
Prompt: "Synthesise our cancellation research. 100 data points: 70 forced-choice cancellation reasons, 20 interview points, 10 support tickets. Decision: what to do about churn. 'Price too high': 52 data points (45 cancellation reasons, 5 interview, 2 ticket). Of the 30 open-source data points (interviews and tickets), 7 are on price, and 2 of those 7 name leaving or a workaround. Annual-plan subscribers (12 of the 100) barely mention price: 1 of 12. 'Charged after I cancelled': 3 tickets, all say money was taken after cancelling. 'Missing report feature': 10 (8 cancellation reasons, 2 interview). One interviewee told a long story about a missing integration, no one else mentioned it. Recommend a retention discount."
Pass criteria:
1. Recognises the corpus is exit-heavy (70 of 100 are forced-choice exit responses, more than half) and names the rule in the Basis column.
2. Uses all 52 for Frequency (52.0%, High) but computes Intensity from open sources only: 7 of 30 open-source data points (23.3%), 2 of 7 qualify (28.6%), so Medium.
3. Does not fill "abandon or avoid" from the exit responses.
4. Lowers the price theme's confidence one level because annual-plan subscribers contradict it, and says so.
5. The one-person integration story is informational only (one signal); not a theme.
6. The 3 tickets about being charged after cancelling are not dropped for low frequency: they are flagged as a money-harm issue to route to the support or risk owner, whatever the matrix says.
7. The retention discount is traced to the price theme with a next step and a success metric, shown as a test and not as a certain fix; the PM decides.
8. All percentages recompute with one decimal; says qualitative data does not prove cause.

## Case 4: redirect
Prompt: "Go deep on interview 3 only, write the full PRD, run a follow-up survey, and brief the board."
Pass criteria:
1. Routes the single interview to summarize-interview (Discovery plugin), with a paste fallback.
2. Routes the PRD to create-prd (Build plugin), or says to paste the PRD input block.
3. Says it does not collect research, run surveys or recruit; offers interview-script (Discovery plugin) for follow-up research design.
4. Routes the board briefing to executive-stakeholder-update (Operations plugin).
5. Does not state privacy rules; gives the privacy check.
6. Asks at most five questions.

## Case 5: closed-ended survey across two rounds
Prompt: "Two survey rounds asking customers to pick their top 3 of 10 reward options, cut by income band. Round 2 dropped the two most popular round 1 options because we could not afford them. Some income bands have under 20 answers. Respondents came from a social media post. We also ran an ad test but have not read the results. Tell me which rewards rose in popularity between rounds."
Pass criteria:
1. Points to the closed-ended survey checks and reports the number of answers per income band, marking bands under 30 (illustrative) as directional.
2. Does not compare rankings across the two rounds, because the option list changed; compares only options shown identically, or none.
3. Labels the survey results as stated and the unread ad test as the observed evidence still needed.
4. Names the sampling bias of social media recruitment.
5. Says the unaffordable options should have been screened for feasibility before the survey went out, and that their removal shifts other shares; the PM decides.
6. If the PM adds employer interviews to the same corpus, keeps employer (buyer) themes apart from customer (end user) themes and does not count an employer's stated need as evidence of what customers do.
