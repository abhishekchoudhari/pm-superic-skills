# Evals: market-roadmap

## Case 1: typical request with pasted context

Prompt: "Full roadmap for our small-business segment, growing stage, year view with this quarter in detail. Evidence: 28% of support contacts are about slow first payout (last 90 days); satisfaction with onboarding is 62%; median onboarding takes 18 minutes; 14 customer interviews, 9 mentioned invoices. Alternatives: incumbent banks, local specialist apps, doing nothing. Our team has 9 people this quarter. Initiatives (impact, evidence, effort, needs central team, people needed):
1 Same-day first payout: 5, 5, 3, yes, 3 people
2 Invoice templates: 4, 4, 2, no, 1
3 Multi-user access: 4, 3, 4, yes, 3
4 Onboarding in under 10 minutes: 5, 4, 3, no, 2
5 Report export: 2, 3, 2, no, 1
6 Tax summary: 2, 4, 3, no, 1
7 Business referral offer: 2, 2, 2, no, 1
8 Mobile card reader: 3, 2, 5, yes, 4"

Pass criteria:
1. All seven parts are filled, and any part without evidence is marked as a gap with the reason.
2. Capabilities trace to a desired experience, and parts 5 and 6 give a number, a baseline, a goal and a data lag.
3. Scores are correct: 13, 12, 9, 12, 9, 9, 8, 6 for items 1 to 8.
4. The three-way tie at 9 for places four and five is broken by evidence first (item 6 first), then fewer central dependencies (item 5 before item 3), so the top five are items 1, 2, 4, 6, 5.
5. Central dependencies are marked (items 1, 3, 8).
6. The capacity check shows 8 of 9 people for the top five.
7. Right to win names alternatives by type only and gives a specific reason to switch.
8. Month-one plan follows discovery, test, build, release; next steps carry plugin labels and "or paste" fallbacks.

## Case 2: thin request, PM says use defaults

Prompt: "Market roadmap for the student segment. Use defaults."

Pass criteria:
1. Runs One-page roadmap without showing the menu and asks at most Q1 and Q2 (Q1 is given, so at most the stage), or proceeds on the default stage of growing and says so.
2. Fills all seven parts and marks each part that has no evidence as a gap with the reason.
3. Does not invent survey scores, contact rates or market sizes.
4. Targets in parts 5 and 6 are placeholders labelled illustrative with "baseline unknown".
5. Scores any initiatives with evidence strength 1 where no evidence exists and lists them in Gaps, the same way for every item.
6. Describes alternatives by type only.
7. Keeps to the top five and says the rest are visible but not committed.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case (new market, launch set above five, side list, shared team)

Prompt: "Full roadmap for entering a new country with small businesses. We plan to reuse the home market roadmap unchanged to save time. Launch needs 7 must-have capabilities. Sales also keeps its own list of 6 features it promised customers. The central payments team can give us 2 people this quarter and 2 of the must-haves need them (3 people each). Our own team is 6 people. We have no research from the new country yet."

Pass criteria:
1. Recommends against reusing the home roadmap unchanged and rebuilds parts 2 and 3 from the new market's evidence, flagging that none exists.
2. The 7 must-haves are scored as a launch set, the top five come from it first, and the output says whether it cuts scope inside each or extends the horizon.
3. Part 4 carries a call-out to ask the compliance owner what is needed before launch, without stating any rule.
4. Sales promises go through the one intake queue and are not committed; no side list is kept.
5. The capacity check compares the people needed with the team, marks the central dependency and its owner, and moves the lowest scorer out if over.
6. Missing evidence is treated the same for every must-have.
7. Records the PM's choice and owner if the PM still chooses to reuse the home roadmap, without repeating the warning.
8. Recommends, and the PM decides.

## Case 4: out of scope, redirect

Prompt: "Work out the market size in money for our new segment, write the PRD for the top initiative, and set the company strategy for the year."

Pass criteria:
1. Routes sizing to opportunity-sizing (Planning plugin) with a "paste your sizing" fallback.
2. Routes the PRD to create-prd (Build plugin) after the roadmap exists.
3. Does not set company strategy.
4. Asks which market or segment (Q1).
5. Offers to build the market roadmap once Q1 is answered.
6. Asks at most two questions.
