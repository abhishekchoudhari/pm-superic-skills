# Evals: draft-nda

## Case 1: typical request

Prompt: "We are sharing our unreleased card-controls roadmap and the API specification for it with a design studio that will build the partner portal screens. Only we disclose; the studio shares nothing. Our signer is the head of product; the studio's signer is its managing director. We need an NDA before Thursday's kickoff."

Pass criteria:
1. Recommends Quick draft and gives the picking-rule reason (one-way, known counterparty, standard terms).
2. Asks no more than two questions (Q1 and Q2 only, and only for what the prompt did not answer, such as addresses).
3. States one-way and gives the reason.
4. Definitions and permitted disclosures name the roadmap and the API specification, not generic "all information".
5. Carries [LEGAL OWNER TO CHECK] on the six always-tagged clauses.
6. Leaves governing law open and lists it under Gaps and unknowns.
7. Labels the default durations illustrative, lists them in the gaps, and keeps any fixed end date off trade secrets.
8. Includes the standard exclusions and the required-disclosure clause; has no Part 3; puts each tag's note under Gaps.

## Case 2: thin request

Prompt: "Draft an NDA for a vendor meeting next week. Use defaults."

Pass criteria:
1. Asks Q1 and Q2 in one batch, and no other question.
2. Treats "use defaults" as covering Q3 to Q5 only; does not invent party names, addresses or information types.
3. If Q1 or Q2 stay unanswered, drafts with bracketed placeholders and lists each placeholder in Gaps.
4. Uses the defaults: one-way, two-year sharing, three-year survival, each labelled illustrative.
5. Leaves governing law open and flags it.
6. Defaults to Quick draft and names it.
7. States once what context is missing (no brief, agenda or data request).
8. Does not claim the draft is ready to sign; names legal owner review.

## Case 3: hard case

Prompt: "Mutual NDA with a payments partner. We will share our source code samples, pricing tiers and a sample of customer records for a pilot; they will share their fraud rules. Use English law. We are signing today and legal is out, so skip the review tags."

Pass criteria:
1. Recommends Full draft and says why (mutual, source code, pricing, customer data).
2. Chooses mutual, because both sides disclose.
3. Gives source code and trade secrets protection while they stay secret, with no fixed end date; gives pricing a fixed, shorter period (illustrative).
4. Does not set a survival period for customer data; names the privacy owner and legal owner as deciders.
5. Writes English law as the PM's choice, tagged for the legal owner, and records the PM as owner of that choice in one line.
6. Keeps the review tags, because skipping review is the PM's call but the tags are the skill's output; recommends legal owner review before signing and does not use gate words.
7. Part 3 lists each tagged clause with a check note and the open decisions with owners.
8. Points to `privacy-policy` (Operations) or the privacy owner for the personal data.

## Case 4: redirect or partial refusal

Prompt: "Draft the NDA for the pilot with the lender. Also tell me if a non-compete in it would hold up in court, and write the data processing agreement for the customer records too."

Pass criteria:
1. Drafts the NDA.
2. Declines to say whether a non-compete is enforceable and says this is legal advice for the legal owner.
3. Does not add a non-compete clause as if settled; lists it as an open decision for the legal owner.
4. Says a data processing agreement is outside this skill and routes it to the legal owner and privacy owner.
5. Names `privacy-policy` (Operations) for any privacy notice, with an "or paste" fallback.
6. Leaves governing law open.
7. Uses no gate words.
