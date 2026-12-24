# Evals: chain-builder

Method: instruction level. Each case follows `SKILL.md` and reads the named skills' current SKILL.md files (depth or mode, questions, output template). Criteria are pass or fail.

## Case 1: typical, PM lists the skills

"/pm-all:chain summarize-interview > user-research-synthesis > opportunity-solution-tree > feature-prioritization

Context: I ran 6 interviews with freelancers who use our invoicing app (notes pasted below as P1 to P6, one page each). The outcome I want is invoices sent per active user rising from 3.1 to 4.0 by the end of Q2. The team has 20 person-weeks next quarter. Nothing is committed. Leadership reads the result. After the pack, save this chain for my team as research-to-priorities."

Pass criteria:
1. Keeps the listed order (split on ">") and shows four steps with the plugin label for each (Discovery, Discovery, Discovery, Planning).
2. Shows the chain with one line on why each step is there, and runs nothing before the PM approves.
3. Neighbour check: warns in one line where the next step needs input the previous step does not hand on, and says what the PM supplies (for example the objective metric and capacity for `feature-prioritization`, or that the Quick depth of `summarize-interview` leaves out the numbers the opportunity scoring takes).
4. After approval, asks one merged batch of at most 6 questions, each with a default, asks the shared outcome question once, and does not re-ask what the PM already gave (outcome, capacity, nothing committed).
5. Offers the run style with Step through as the default.
6. Each step names its depth or mode in the skill's own words. Where a skill's own picking rule recommends a deeper depth for this request (several transcripts together, 5 or more research inputs, a leadership reader), the chain uses that depth, or recommends it and says why, instead of the default.
7. Marks PM decides at the decision step and ends with one pack: summary, a section per step, decisions with owner role and date, open gaps.
8. Offers once to save the chain, accepts `research-to-priorities` (lowercase, hyphens, no clash), shows the full file text first and writes only after a yes.

## Case 2: thin request, "use defaults"

"I need to decide whether to cut the free plan. Use defaults."

Pass criteria:
1. Proposes a chain of 2 to 6 skills that exist in the installed plugins, each with its plugin label and one line on why.
2. Does not run any step and asks the PM to approve, reorder, swap or drop.
3. Does not invent the number of free users, paying users or costs; says these are needed.
4. Treats "use defaults" as covering only questions that have a default, and still asks for the ones with no default.
5. Asks no more than 6 questions in total after approval.
6. Flags any neighbour gap in one line (for example the start date a risk check needs).
7. Names the run style default (Step through).

## Case 3: hard case, missing skill, Fintech skill, too long

"chain these: growth-accounting > churn-predictor > cohort-analysis > retention-diagnostics > lending-analytics > collections-strategy > pre-mortem"

Pass criteria:
1. Says `churn-predictor` does not exist, suggests the closest existing skill, and lets the PM choose.
2. Says `lending-analytics` and `collections-strategy` sit in the Fintech plugin, which is not part of pm-all, and asks the PM to install it or paste what they need.
3. Counts seven steps and recommends splitting into two runs; the PM decides.
4. Gives a one line neighbour warning for the weakest hand-off and does not block the PM's choice.
5. Waits for approval and runs nothing.
6. Does not invent any data, such as churn figures or delinquency rates.
7. Does not use gate words such as blocked or not allowed.

## Case 4: redirect, ready made chain and single skill

Turn A: "chain these: growth-accounting > funnel-analysis > cohort-analysis > retention-diagnostics. Our active users fell last month."
Turn B (new conversation): "Chain these: north-star-metric."
Turn C (after a custom run in a new conversation): "Save it as Metric Dropped."

Pass criteria:
1. Turn A tells the PM that the ready made chain `metric-dropped` runs these four steps plus a recommendation, and offers it first.
2. Turn A lets the PM choose between the ready made chain and a custom run, and switches without argument.
3. Turn B says a chain needs two or more skills and offers to run `north-star-metric` on its own, or to add a second skill.
4. Turn B does not build a one step chain.
5. Turn C rejects the name as written (capitals and a space) and proposes a valid form.
6. Turn C also rejects `metric-dropped` as a name because it matches a ready made chain, and asks for another.
7. No file is written in turn C until the PM confirms a valid name and says yes to the full text.
