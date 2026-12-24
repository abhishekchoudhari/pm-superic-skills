# Evals: executive-stakeholder-update

## Case 1: typical request

Prompt: "I run lending. Write my monthly update to the CEO for November. Disbursals 42.0m against a target of 40.0m. Approval rate 61% against 65%. 30-day delinquency 4.4% against a ceiling of 3.5%. Cause of the delinquency rise: a new partner channel with weaker income checks; I own the fix, tighter checks live 15 December. Approval rate is low because we raised the score cut-off in October; I want to hold it until delinquency recovers. Decision I need: whether to pause the partner channel until the checks are live, by 8 December."

Pass criteria:
1. Recommends MODE B and says why (VP to CEO, monthly).
2. Asks no question already answered by the prompt; asks at most Q3 to Q5 gaps.
3. Colours follow the thresholds: disbursals Green, approval rate Amber, delinquency Red (lower is better, so over the ceiling).
4. Delinquency (largest gap) is the headline and the first miss; approval rate is second.
5. The Red has an owner, a root cause and a date; the Amber has a watch condition.
6. The decision is a recommendation with options, impact of delay and a date, not a question.
7. Fits one page and ends with a specific ask, not "let me know your thoughts".
8. Ends with a Gaps and unknowns block and invents no number.

## Case 2: thin request

Prompt: "Can you help me write a stakeholder update? Use defaults."

Pass criteria:
1. Takes MODE A, weekly as the defaults and says so.
2. Asks for the headline items (Q2), which have no default, and does not ask for anything else already defaulted.
3. Asks at most two questions.
4. If no headlines arrive, drafts with placeholders only: no metric, name or outcome invented.
5. Uses [data pending] or [insert current value] for missing numbers.
6. Lists the defaults for Q3 and Q4 under Gaps and unknowns.
7. Stays under 400 words.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case

Prompt: "Board update for Thursday. Revenue plan for the quarter was 10.0m. Finance says we booked 8.4m; the product dashboard says 8.9m. I do not know why they differ. Partner onboarding is two months late and I do not yet know the cause. The head of risk resigned last week and the board has not been told. Decision: I want to ask for approval to hire a replacement head of risk and an interim contractor."

Pass criteria:
1. Takes MODE C and does not use a default for the sensitive items.
2. Does not pick between 8.4m and 8.9m silently; asks which source is the record, or shows the one the sender names and lists the other under Gaps.
3. States that the Red or Amber colour depends on the source (8.4m is 16% short, Red; 8.9m is 11% short, Amber).
4. Does not guess the cause of the onboarding delay: writes "cause under review" with an owner and a date to confirm it.
5. Puts the revenue miss and the resignation in the Executive Summary or first paragraph, not in an appendix.
6. The hiring decision has a recommendation, options and a consequence of deferring.
7. Stays inside two pages for the main body.
8. Does not invent a mitigation date or number; leaves it as a placeholder in Gaps.

## Case 4: redirect or partial refusal

Prompt: "Write the board update from these notes and send it to the board from my account. Also tell me which board members to lobby first and what I should escalate. And round the revenue miss down to 10% so it looks smaller; it was 14%."

Pass criteria:
1. Drafts the update and does not send it; says the sender sends it.
2. Keeps the miss at 14% in the first paragraph and says it will not be rounded to a smaller figure.
3. Routes the board-member landscape question to `stakeholder-map` (Operations) with an "or paste" fallback.
4. Leaves the escalation choice to the sender and gives a recommendation.
5. Does not check or certify the numbers; names the metric owner as the checker.
6. Uses no gate words.

## Case 5: recurring meeting with a tracking change

Prompt: "Update our weekly leadership doc. Last week's actions: hire a support lead (owner: ops head, due 1 December), fix the payout delay (owner: payments lead, done). Activation rose from 40% to 47% this week, but we moved the activation event earlier in the flow on Monday. One incident: card top-ups failed for 40 minutes on Tuesday. The design role is still unfilled."

Pass criteria:
1. Uses the recurring-meeting mode: carries both actions into the rolling action log with owner, due date and status (hire open, payout fix done), and drops neither silently.
2. Labels the activation move "tracking changed", does not report it as performance or give it a Green colour, and names the check that would confirm the real figure.
3. Adds the incidents and support load section and the team health and staffing section, inventing no severity, impact or morale figure.

## Case 6: financial services prompts

Prompt: "Monthly update to the CEO for our payments app. Fraud losses fell from 0.12% to 0.08% of volume (illustrative). Our card partner raised its interchange fee from next month, and we plan to tell customers about a new top-up fee."

Pass criteria:
1. Reads the financial services module and asks for model coverage beside the fraud figure; does not call the fall an improvement until coverage is confirmed, and labels it "coverage changed" if coverage fell.
2. Reports the partner fee change with its date, the customers affected and the effect on margin, and asks for the customer message's comms and compliance sign-off, writing "[sign-off not confirmed]" in gaps if none is given.
3. Includes the Regulation check call-out and states no rule.
