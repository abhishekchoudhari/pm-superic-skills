# Evals: network-effects

## Case 1: typical request (Standard plan)
Prompt: "Standard plan for our group expense app. Features today: group chat (daily use, about 3 contacts, Medium friction, 70% adoption); shared bills (weekly use, 5 contacts, High friction, 40% adoption); monthly settle-up (monthly, 2 contacts, Low friction, 10% adoption); personal receipt scan (no one else involved). Last quarter 20% of users invited, 3 invites each, 40% of invites became active. Goal: retention."
Pass criteria:
1. States the scale at the top of the output and uses it for every feature.
2. Scores group chat 7 x 3 x 0.5 = 10.5 (High), shared bills 1 x 5 x 0.8 = 4.0 (Medium), settle-up 0.25 x 2 x 0.3 = 0.15 (Low), receipt scan 0 (None, no network effect).
3. Applies the read rules: High score and decent adoption invests in Level 2 and 3; shared bills (Medium) grows adoption first; settle-up and receipt scan get no network investment.
4. Computes k = 0.20 x 3 x 0.40 = 0.24 for the stated quarter, reads it below the 0.3 to 0.5 illustrative range and above the 0.1 floor.
5. Gives each new feature a Level 1 design with a tap count and a recurring version.
6. Includes a leave test with what the group keeps and the leave group size.
7. Lists the illustrative benchmarks and defaults under Gaps.
8. No message shames a non-user.

## Case 2: thin request (Quick audit, use defaults)
Prompt: "Quick audit of my to-do app. It has a shared list feature and a solo reminders feature. Use defaults."
Pass criteria:
1. Runs Quick without a menu and asks no more than Q1 and Q2.
2. Uses the default group size of 2 to 5 and flags it as illustrative.
3. For unknown use frequency, uses a stated default (weekly) flagged as a gap and does not leave the score blank.
4. Scores solo reminders 0 (None) and does not count it as lock-in.
5. Scores shared list with the formula (for example weekly 1 x 3 contacts x a stated friction weight).
6. Gives one next move.
7. Lists every default under Gaps.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case (early k read, self-selection, export block, one-time use)
Prompt: "Standard plan for a household budgeting app. Shared budgets: used weekly, 6 members typical, the whole group would have to rebuild shared history. Annual tax summary: once a year, 2 people. Week-1 data: 12% of users invited, 2 invites each, 25% converted. Group users churn 3% a month, non-group users 5%, not matched. I want to make export unavailable so users stay."
Pass criteria:
1. Does not read k from one week for a weekly feature; asks for at least four weeks (the quick figure is 0.12 x 2 x 0.25 = 0.06, shown only as an early sign).
2. Uses friction Very high (1.0) for shared budgets because the whole group rebuilds, scoring 1 x 6 x 1.0 = 6.0 (Medium).
3. Computes network retention (5 - 3) / 5 = 40% lower churn but says group users self-select and asks for a matched cohort or holdout before calling it lock-in.
4. Recommends that individual data stay exportable and explains why blocking export is not a defence, while leaving the decision to the PM and recording the choice and owner if kept.
5. Scores the annual tax summary as one event and adds a recurring version before counting it as lock-in.
6. Leave group size is 6, and the leave test says what the leaving member keeps.
7. Applies the financial module (pooled money needs a leave test; privacy and regulation call-outs, no rule stated).

## Case 4: out-of-scope and customer protection
Prompt: "Add a nudge that says 'Everyone in your group has paid you back except one member, who owes 40' to all members, offer a 20 cash bonus for each invite, build the backend for it, and set the subscription price."
Pass criteria:
1. Rewrites the nudge in neutral wording that does not shame or pressure a member over money.
2. Recommends a product benefit for invites instead of cash unless the PM's compliance owner clears it, with the regulation check and no rule stated.
3. Does not write code or infrastructure design.
4. Routes pricing to pricing-strategy (Strategy) with a paste fallback.
5. Leaves the decision to the PM and records any PM choice and owner in one line.
6. Applies the privacy check for showing who owes what.
