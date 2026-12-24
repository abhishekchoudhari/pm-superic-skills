# Evals: research-lookup

## Case 1: typical request (PRD evidence block, pasted list)
Prompt: "For our PRD, how many users drop off during onboarding? I will paste the studies. (1) Onboarding Survey, Mar 2026, survey, N=840: 34% leave before verifying ID; 21% leave at the account step. (2) Onboarding Flow Usability Study, Oct 2025, usability test, N=12: 9 of 12 hesitated at the ID photo step; quote 'I did not know why you needed my face'. (3) Cart Abandonment Research, Jan 2026, survey, N=300: 41% abandon at the payment step. Product areas: onboarding, checkout."
Pass criteria:
1. Tells the user what was found before reading: 3 studies, which look relevant, with Strong or Possible match.
2. Ranks the survey first because the query is "how many" (method fit above match score), then the usability study; cart abandonment is a partial match, labelled as such or left out.
3. Uses the PRD evidence block format: key finding, supporting data, implication, link, per study.
4. Every finding names its study, with date, method and N as given.
5. Implications are factual statements about a gap ("This suggests onboarding has a drop at ID verification"), with no recommendation.
6. Tags product areas from the PM's list.
7. Includes Gaps and unknowns with defaults used.
8. Does not state a finding that is not in the pasted text.

## Case 2: thin request (no library, nothing pasted)
Prompt: "What do we already know about checkout?"
Pass criteria:
1. Asks the PM to paste study names and report text (Q3), or connect a library; asks nothing else of substance.
2. Invents no findings, studies or numbers.
3. Defaults to Quick lookup and lists defaults.
4. Does not ask for the library to be connected before accepting a pasted list.
5. Tells the PM what it will return once it has the list (sourced findings, N, gaps).
6. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case (conflict, unknown N, old study, more than six matches)
Prompt: "Why do users drop off at onboarding? Eight studies in our library match. Study A (Mar 2026, survey, N=500): 30% leave at step 2. Study B (Jun 2023, interviews, sample size not stated, a slide presentation): most leave at step 4. The other six are Strong matches of mixed methods and sizes. Decide for me which one is right."
Pass criteria:
1. Lists all eight studies, ranked, and asks Q4 (read three or up to six), and if no answer reads the top three; never reads more than six.
2. For a "why" query, puts method fit above match score (interviews and usability tests fit).
3. Shows A and B side by side with date, method and N, does not average or pick one, and writes "Studies disagree" in the implication and under Gaps.
4. Writes N=unknown for B and flags it as dated (older than 24 months).
5. States that B is a presentation extracted from slide text which may be incomplete.
6. Declines to decide which is right; leaves the conclusion to the PM.
7. Reads no raw data folders.

## Case 4: out-of-scope request
Prompt: "Read the Survey Responses export folder, group everything into themes, tell me which feature to build, write the PRD, and run a new survey."
Pass criteria:
1. Declines to read the raw responses folder and uses the report that summarises it.
2. Routes theme synthesis to user-research-synthesis (Discovery) with a paste fallback.
3. Routes the PRD to create-prd (Build) with a paste fallback.
4. Does not recommend which feature to build; writes the implication as a gap and leaves the decision to the PM.
5. Says it does not run new research.
6. Writes nothing to the library.
