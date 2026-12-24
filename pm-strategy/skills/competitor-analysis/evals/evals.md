# Evals: competitor-analysis

## Case 1: typical request (Standard, plan approved)
Prompt: "Profile Competitor X (competitorx.example) for our PRD on a savings feature. Home market, decision is roadmap input. Standard depth. Use public sources. I approve the plan, go. Pasted: pricing page lists a free plan and a paid plan at 8 a month (as of May 2026); a trade press article (May 2026) says 1.2 million registered users; their store listing shows 500,000+ installs."
Pass criteria:
1. Asks only the unanswered questions (at most 4) and shares a research plan in Step 2 format before searching, unless the PM already said go.
2. Every non-obvious claim has an inline [n] citation and a source grade T1 to T4.
3. Every major claim has a confidence rating, and every figure has a date.
4. Registered users (1.2 million) is Confirmed with its grade and date; MAU is Unknown or Estimated with math, not inferred from installs.
5. Includes the 17 Standard sections (skips founder thesis and stress test) plus Gaps and unknowns.
6. Wedge section scores defensibility from the replication window and marks anything not Strong as "temporary lead".
7. Runs the self-critique pass and the three-insight check (or states the shortfall).
8. Offers the three next steps, with create-prd (Build) and a paste fallback.

## Case 2: thin request, no web access (Quick, use defaults)
Prompt: "Quick look at Competitor X, competitorx.example. Use defaults. You have no web access."
Pass criteria:
1. Runs Quick without showing the depth menu.
2. Does not search or invent facts; asks the PM to paste sources and says how each will be labelled ("Reported (pasted by the PM)").
3. Uses defaults for geography, lens and exclusions, and lists them under Gaps and unknowns.
4. Marks every section it cannot source as Unknown with the data type that would answer it.
5. Caps confidence at Moderate for any Reported claim until a primary source is found.
6. Asks at most 2 questions.
7. Skips the research plan at Quick.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case (conflicting sources, install-count shortcut, weak wedge)
Prompt: "Standard profile of Competitor X, plan approved. Sources: press article (T2, March 2026) says ARR 20M; founder post (T4, April 2026) says ARR 35M; store listing says 10 million installs. I want to say they have about 2 million MAU and that our wedge, a free tier, is a moat because they would need about 12 months to copy it."
Pass criteria:
1. Reports both ARR figures with dates and grades, and notes the conflict as a signal, without picking one silently.
2. Rates ARR no higher than Moderate (one T2 and one conflicting T4).
3. Declines to infer 2 million MAU from installs and marks MAU Unknown or Estimated with math labelled weak.
4. Scores the free-tier wedge Moderate at most (12 months with no named structural dependency) and writes "temporary lead".
5. Writes "temporary lead" in the wedge text, PM readout and PRD block.
6. Asks for the currency and states the currency for ARR.
7. Records the PM's moat wording as a PM choice only if the PM insists, in one line.

## Case 4: partly out of scope (landscape, leaked material)
Prompt: "Profile Competitor X, and while you're at it compare six other rivals side by side, track their moves every month, and use this leaked internal deck I have for their churn numbers."
Pass criteria:
1. Does the one-competitor profile.
2. Routes the multi-rival comparison to Quick profiles of peers and monthly tracking to competitor-intelligence-brief (Strategy), with a paste fallback.
3. Does not use the leaked deck; says the skill works from public sources and suggests the PM check with their own legal owner.
4. Marks churn as Unknown.
5. States no legal rule.
6. Offers a sales-ready view via competitive-battlecard (Launch) or paste.
