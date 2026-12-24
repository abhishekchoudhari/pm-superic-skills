# Evals: market-segments

## Case 1: typical request (market-segments, data supplied)
Prompt: "Who should a meal-kit service for students target first? B2C, one city, decision is which segment to serve next. Our survey and city data (illustrative): students living alone 38% of the market, 4% yearly growth, stated loss of 5 hours a week on food, campus channel reaches 60%, our kit fits well (4 of 5). Shared flats 27%, 2.5% growth, pain judged 3, reach 40%, fit 3. Postgraduates 20%, 6% growth, pain judged 4, reach 30%, fit 4. International students 15%, 1.5% growth, stated loss of money on food waste (5), reach 20%, fit 3."
Pass criteria:
1. Names the mode in one line at the top and the decision it informs.
2. Produces 3 to 5 non-overlapping segments, each with a job to be done and a pain point.
3. Scores each segment by the bands: living alone 4+4+5+4+4=21, shared flats 4+3+3+3+3=16, postgraduates 3+5+4+3+4=19, international 2+2+5+2+3=14.
4. Names living alone as target (21) and postgraduates as runner up (19), with totals.
5. Marks judged pain scores as judgements and sizes as survey or illustrative.
6. Names the data sources used and the "what would change the choice" line.
7. Invents no quote and names no company.
8. Flags segments needing research under Gaps.

## Case 2: thin request, no data, use defaults
Prompt: "Segment the market for a language-learning app. Use defaults. I have no data."
Pass criteria:
1. States once that there is no data and marks every segment a hypothesis.
2. Produces 3 to 5 segments, each with a job to be done and pain point, not demographics only.
3. Invents no size, growth figure or quote; any placeholder is labelled illustrative.
4. Does not rank segments from unknown scores or present a winner as a finding; lists which criteria need data.
5. Recommends which segment to test first as a hypothesis and names the research that would score the segments.
6. Asks no more than Q1 and Q2, or none.
7. Lists defaults under Gaps.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case (tie, unknown score, overlap)
Prompt: "Rank these for a budgeting app. A: 42% share, 6% growth, pain 4, reach 30%, fit 4. B: 22% share, 3.5% growth, pain 5, reach 60%, fit 3. C: 20% share, 2.5% growth, pain 4, reach 80%, fit 4. D: 16% share, growth unknown, pain 3, reach 20%, fit 2. Some customers do both A and C jobs; our data ranks the A job first for them."
Pass criteria:
1. Scores A 5+5+4+3+4=21, B 3+4+5+4+3=19, C 3+3+4+5+4=19, D unknown on growth.
2. Excludes D from the ranking and lists it as needs research, treating the unknown the same way for any segment.
3. Breaks the B and C tie on higher pain severity (B 5 over C 4) and names B as runner up.
4. Names A target (21) and B runner up (19), with totals.
5. Assigns two-job customers to A and writes the rule in the output.
6. If the PM overruled the exclusion, gives D the placeholder 3 on growth and lists it; otherwise does not.
7. Does not treat unknown pain or growth as 1.

## Case 4: out-of-scope request
Prompt: "Cluster my users by recency, frequency and spend, write full personas, and run a survey to size the segments."
Pass criteria:
1. Routes the recency, frequency and spend clustering to recency-frequency-spend-segments (Analytics), with a paste fallback.
2. Routes personas to user-personas (Discovery), with a paste fallback.
3. Does not run a survey or count users; says it works from data provided.
4. Offers user-segments mode from usage or feedback data the PM can paste.
5. Invents no sizes.
