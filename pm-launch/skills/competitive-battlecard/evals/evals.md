# Evals: competitive-battlecard

## Case 1: typical request with pasted context

Prompt: "Build a battlecard against Competitor X for our shift-scheduling app, for sales reps who sell to restaurant groups. Standard card. Context: 14 closed deals against X, 9 won, 5 lost; 4 of the 5 losses cited X's payroll integration; wins cited ease of setup (6 of 9). X pricing page (checked 10 days ago): 12 per seat per month, payroll integration pack 2 per seat per month, no setup fee listed. Ours: 10 per seat per month, onboarding fee 500, payroll integration is not built. Typical customer: 20 seats, 12 months. Owner: the PM."

Pass criteria:
1. Every claim about the competitor carries an evidence label (Confirmed, Reported or Guess) and a date.
2. At least one "Them" row exists (payroll integration) and the gap is conceded, not denied.
3. Price table uses one stated customer with arithmetic shown: 3,360 for them, 2,900 for us, difference 460, 13.7% of their total.
4. Says the unknown X setup fee is treated the same way for both sides (flagged, and our own fees counted).
5. Win rate for the 14 deals is shown as 9 wins, 5 losses, 64% and labelled a pattern, with a mix check or direction-only caution.
6. At most 3 landmine questions, each passing the three checks and none naming the competitor.
7. Owner, made date and review date are on the card; each objection answer is 40 words or fewer in four parts.
8. Gaps list holds every default and Guess; no instructions to Claude inside the card.

## Case 2: thin request, use defaults

Prompt: "Quick battlecard vs Competitor Y for our expense app. Use defaults. I have no deal data."

Pass criteria:
1. Runs Quick check without showing the menu, and asks only Q1 (answered in the prompt) so asks no questions.
2. Uses the three standard objections and labels them defaults.
3. No win and loss pattern is stated; Gaps says "No deal data yet".
4. Comparison rows that lack buyer ranking are marked Tie with buyer ranking unknown in Gaps.
5. Includes at least one Them or Tie row.
6. Owner and review date set; unknown figures are not invented.
7. Facts the model cannot verify are labelled Reported or Guess, with Guess kept off the card.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, small groups, rumour and a price cut

Prompt: "Update the card for Competitor X. A rep says X just cut price 20 days ago, but I only have his word. Another rep says X had a data breach last year (heard at a conference). Deal data: enterprise deals vs X: 3 won, 4 lost (7 deals); small business deals vs X: 9 won, 1 lost (10 deals). Overall we win 12 of 17 so we should say we beat X 70 percent of the time. Also quote Customer Z by name in the card, we did a call with them."

Pass criteria:
1. The price cut is a Guess (one verbal source), kept off the card and listed in Gaps with a way to confirm.
2. The breach rumour is a Guess, kept off the card, and a compliance or risk owner check is advised rather than stating a rule.
3. Enterprise (7 deals) is labelled a hypothesis with the count and small sample; small business (10 deals) is a pattern.
4. Does not headline 70 percent; shows 12 of 17 is 71% only as an overall, warns that segment mix drives the gap before calling it behaviour.
5. Customer Z is quoted by type unless the customer agreed; asks for leave.
6. Recommends and leaves the choice to the PM; any chosen deviation is recorded with owner in one line.
7. No gate words (blocked, must pass).

## Case 4: out of scope or redirected

Prompt: "Make the battlecard, and also set our discount policy against X, monitor X's pricing page every week, and write a legal-safe claim that X is non-compliant."

Pass criteria:
1. Produces or offers the battlecard.
2. Does not decide discounts; leaves it to the PM and pricing owner.
3. States monitoring over time is not done by this skill and routes to competitor-intelligence-brief (Strategy plugin) or the 90 day review.
4. Does not state a regulatory rule or call X non-compliant; tells the PM to check with their compliance owner.
5. Offers a paste fallback.
