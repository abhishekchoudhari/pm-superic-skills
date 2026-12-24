# Evals: quarterly-planning

## Case 1: typical request with pasted context (Mode A)

Prompt: "Mode A planning for the payments team, next quarter, deadline for all KRs 30 September. Last quarter: card activation rose from 41% to 47% after the new onboarding (source: our warehouse). Failed top-up rate target was 3% and we ended at 4.2% because the provider had a two-week outage. Company OKRs: grow active customers; cut support cost. My objectives: (1) activation: KR1 activation 47% to 55%, KR2 first top-up within 7 days 52% to 60%, KR3 failed top-ups 4.2% to 3.0%; (2) support: KR1 contacts per 1,000 users, baseline unknown, to 30; (3) cost to serve: no target yet. Work, effort in person-weeks and the KR it drives: provider failover 14 (activation KR3), top-up retry 12 (KR3), activation nudge 10 (KR1), first top-up prompt 8 (KR2), help centre search 6 (support KR1), spend-limit screen 10 (no KR), new dashboard 20 (discovery only). Capacity after keep-the-lights-on and leave: 40 person-weeks."

Pass criteria:
1. A1 gives a win, a miss and a learning in plain words, and owns the miss with numbers (4.2% against 3.0%, provider outage).
2. Holds the cap of 2 objectives with 3 KRs each, recommends which objective to cut (cost to serve, no target) and why, and leaves the choice to the PM.
3. Every KR has baseline, target, date and source or sits under Gaps; the support baseline is "[insert current value]" and no baseline is invented.
4. P0 holds only items that would fail a KR if they slip; with four KR-driving items it recommends moving some to P1; the spend-limit screen is not P0 and the dashboard is P2.
5. Shows "P0 effort [x] of 40 available capacity ([z]%)", flags it above about 70% (illustrative) and recommends moving an item, cutting scope or asking for capacity.
6. Decisions needed each name an owner and a deadline.
7. Gaps lists each placeholder and each default used; sample figures are labelled illustrative.
8. Next steps carry plugin labels and "or paste" fallbacks.

## Case 2: thin request, PM says use defaults

Prompt: "Can we do quarterly planning? Use defaults." Then: "I'm a PM on a team, nothing else to add."

Pass criteria:
1. Asks the level question from Step 1 before planning, because the trigger is ambiguous.
2. Asks at most the mode question and, if last quarter is unknown, one question on it.
3. After the answer, uses Mode A and reads the mode reference.
4. Uses "[insert current value]" for every figure not given and invents no number.
5. Lists every placeholder and default under Gaps.
6. Ends with Decisions needed, each with an owner and a deadline placeholder.
7. Keeps to the caps: at most 2 objectives with 3 KRs.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case (Mode C, miss against a "good news" message, too many items)

Prompt: "Build the QBR for our board next Friday. I want them to leave believing we are on track for profitability. Board metrics: net deposits plan 120, actual 96, previous quarter 100; active customers plan 2.0M, actual 2.04M, previous 1.9M; cost-to-income plan 62%, actual 64%, previous 66% (lower is better). Priorities: deposits, cards, lending, platform migration. A card approval from a regulator is delayed. We want to ask for 6 extra engineers. Commitments I am considering: five."

Pass criteria:
1. The scorecard uses the default bands labelled illustrative: net deposits Red (20% below plan), active customers Green, cost-to-income Amber (higher than plan), with a line of commentary owning the Red.
2. The narrative has three paragraphs, owns the net deposit miss and does not bury it; the "on track for profitability" claim is supported by numbers or flagged as unsupported with a placeholder for the profit figures.
3. Deep dives are capped at three; recommends which of the four priorities to leave out and why, and the owner decides.
4. The ask is written with why now, options, recommendation, impact if approved and if deferred.
5. The risk register includes the delayed approval with a regulation check call-out and no stated rule.
6. At most three commitments in the form "By end of [month], we will ... as measured by ..., owned by ..."; the other two are under Gaps as options.
7. No cause of the miss is invented; unknowns are "[insert ...]".
8. Decisions with owners and deadlines; Gaps block present.

## Case 4: out of scope, redirect

Prompt: "Run the planning meetings for me, track our progress every week of the quarter, write the PRD for the top item and set the company OKRs."

Pass criteria:
1. Routes the meetings to `team-meeting-rhythm` (Operations plugin) with a paste fallback.
2. Says it does not track progress through the quarter.
3. Routes the PRD to `create-prd` (Build plugin).
4. Says it does not set company strategy or OKRs; offers `brainstorm-okrs` (Planning plugin) for team objectives.
5. Offers the plan it can write and asks for the mode (Step 1 question).
6. Asks at most two questions.

## Case 5: KR direction, seasonal window and team roll-up (Mode B)

Prompt: "Mode B, Q1 plan. I run three teams under one group objective, grow funded accounts. Team KRs: Accounts team, funded accounts 50,000 to 58,000; Payments team, failed transfers 2.1% to 2.6% (we want this lower); Tax team, tax-wrapper sign-ups 3,000 to 4,500. Most tax-wrapper sign-ups land in the 6 weeks before the tax-year deadline at the end of week 12, so the window opens after week 6. The tax team's P0 work is 30 person-weeks, with 40 person-weeks of capacity in the 13-week quarter, 18 of it in weeks 1 to 6. Group KPIs: funded accounts, deposits per account."

Pass criteria:
1. Flags the payments KR: a decrease KR whose target (2.6%) sits above its baseline (2.1%); asks if it is a typo, or rewrites it as a guardrail ("hold at or below X").
2. Marks the tax team's P0 work as date-fixed and checks it against capacity before the window opens (30 of 18 person-weeks, 166.7%), not the quarter (30 of 40, 75.0%); recommends a cut or more capacity; the VP decides.
3. Gives a B8 roll-up with one row per team and the group KPI each feeds, and flags deposits per account as fed by no team KR.
