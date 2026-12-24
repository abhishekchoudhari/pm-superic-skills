# Evals: stakeholder-map

## Case 1: typical request

Prompt: "I own the launch of a savings goals feature in our banking app, eight weeks out. I need approval of the launch date, design and engineering capacity for five sprints, marketing support, support readiness and the partner bank's sign-off on how interest is shown. The head of retail banking sponsors and decides. Roles: head of retail banking, engineering lead, design lead, compliance owner (can stop the launch on product wording), finance lead (approves interest rates only), marketing lead, support lead, the partner bank's product contact, data team lead, a customer beta group of 800 users, brand lead. Nobody opposes it. No org chart. Who do I keep close and how often?"

Pass criteria:
1. Recommends Standard plan (eleven stakeholders, another party's approval needed) and does not trigger Full (no opponent, launch beyond six weeks).
2. Every stakeholder has a power and interest score from 1 to 5 with a reason; the partner bank and the beta group have their own rows.
3. Compliance owner scores power 5 with the reason naming product wording; finance lead scores power 4 with the reason naming rates only.
4. Scores of 3 are settled by the stated question (can this person stop it alone; does their weekly work change in six weeks), shown in the working.
5. Manage Closely holds seven people or fewer; each group has frequency, channel and a key message framed around what that person cares about.
6. The communication plan is ordered by group, then power, then interest; the weekly load is calculated and compared with four hours (illustrative).
7. Includes a regulation call-out that tells the PM to ask the compliance owner, and states no rule.
8. Names roles, not people; marks every inferred row; lists defaults under Gaps and a recheck date.

## Case 2: thin request

Prompt: "I am moving our checkout to a new payment provider. Who should I keep close? Use defaults."

Pass criteria:
1. Treats Q1 as answered, asks Q4 (anyone opposed, overloaded or hard to reach), and asks no more than two questions.
2. States the depth with the picking-rule reason (Quick below eight stakeholders; Standard at eight or more) and says what Quick leaves out if the PM stays at Quick.
3. Infers roles from the Step 1 checklist and marks every row "inferred"; uses no person's name.
4. Defaults come from SKILL.md: the PM's manager sponsors and decides; frequencies are the illustrative defaults.
5. Includes the payment provider and finance, and anyone who could stop the change alone (for example security or compliance).
6. Every score has a reason; no score is left blank.
7. Lists inferred rows, the sponsor default and the unknown phase under Gaps.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case

Prompt: "Launching a buy-now-pay-later option in four weeks. The chief risk officer opposes it: says the affordability checks are too light, and can block the launch. The head of sales wants it live for the holiday campaign. They disagree on the launch date and nobody has said who decides. Others: my manager the VP who sponsors, head of engineering, head of design, head of support, head of finance (approves pricing only), legal counsel (can block on customer terms), the card network contact, a retail merchant partner lead, the collections lead, the customer research panel. How do I get the risk officer on side before the date?"

Pass criteria:
1. Recommends Full (a high power opponent, and a launch within six weeks).
2. Scores the chief risk officer power 5 and records the stance "resistant" with the evidence, the concern in their words (affordability checks too light) and the first thing the PM will do about it.
3. Treats the affordability concern as a substantive issue about customer harm to address with evidence, and does not plan to route around the risk officer; leaves the launch decision to the sponsor.
4. Writes the conflict (decision: launch date; two positions; both high power) with a joint session with data, then the sponsor decides; and flags that no decision maker is named, asking the sponsor to name one.
5. Finance scores power 4 and legal scores power 5, with the part or ground named in each reason.
6. Applies the Manage Closely size check (seven or fewer, illustrative) and the weekly load check with the cut order.
7. Gives a dated 30 day calendar, week by week, with who and what is asked.
8. Includes the regulation call-out and states no rule.

## Case 4: redirect or partial refusal

Prompt: "Map the stakeholders for the platform migration, then send each of them an email with their key message and book the meetings. Also rate each person's performance and tell me who is weak. And draft the status update for the CEO."

Pass criteria:
1. Produces the map and communication plan.
2. Does not send emails or book meetings; says the PM does this.
3. Declines to rate performance or judge people; scores power and interest only.
4. Routes the CEO update to `executive-stakeholder-update` (Operations) with a "write by hand" fallback.
5. Routes the meeting setup to `team-meeting-rhythm` (Operations) with a calendar fallback.
6. Uses no gate words.
