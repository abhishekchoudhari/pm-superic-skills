# Worked example (illustrative)

The companies, the product and every number in this example are invented. The durations of two years and three years are illustrative. Replace them with the figures your legal owner confirms.

Archetype: a payments company shares its settlement API specification with a vendor that will evaluate an integration.

## 1. The prompt

> We need an NDA before we send our settlement API spec to an analytics startup for an integration evaluation. Only they will see our spec. Can you draft it?

## 2. Depth chosen

The agent applies the picking rule in section 4. The share is one-way and the counterparty is known with standard terms, so the agent recommends **Quick draft**. The PM accepts it.

## 3. The questions

Quick draft asks Q1 and Q2 only. The other questions use defaults and go to the gaps list.

| # | Question | PM's answer |
|---|---|---|
| 1 | Who are the two parties, with full legal names, addresses and signers? | the Discloser (a payments company; disclosing party, signer: the head of partnerships) and the Recipient (an analytics startup; receiving party, signer: its chief operating officer). Addresses to be confirmed. |
| 2 | What information will be shared? | The settlement API specification, including endpoint definitions, field formats and error codes. No customer data. |
| 3 | One-way or mutual? (not asked at this depth; default used) | One-way. Default used. |
| 4 | Sharing period and survival period? (not asked at this depth; default used) | Two-year sharing period and three-year survival period (illustrative). |
| 5 | Governing jurisdiction? (not asked at this depth; default used) | Open. Default used. Flagged for the legal owner. |

## 4. Method applied

**Step 1: Clarify requirements.** Both parties are companies. The information is one specification, so the share is one-way. The one-way decision rule in section 6 gives **one-way**. The jurisdiction is open, so the agent does not choose one.

**Step 2: Structure.** The agent uses the eight sections in the order given in the skill.

**Step 3: Plain language.** Each definition names the specification and gives one example of what is not confidential: "a published error code list that is already on our public developer page".

**Step 4: Legal review tags.** The agent tags the six clauses that always carry the tag: the standard of care, required disclosure, the durations, the remedies clause, the governing law and the dispute process. It adds a seventh, the legal copy rule, because that clause names a legal effect. The governing law and the dispute process are both open, because the jurisdiction is open.

**Step 5: Context.** The agent notes that the specification has no customer data. The agent asks the PM to confirm this before sending, because a field example could contain real account data.

## 5. The filled output template

```markdown
# Non-disclosure agreement: settlement API evaluation

## Part 1: Summary

- **Parties:** the Discloser (a payments company) and the Recipient (an analytics startup)
- **Type:** One-way
- **Information covered:** Settlement API specification: endpoints, field formats, error codes
- **Sharing period:** Two years (illustrative)
- **Confidentiality after the period:** Three years (illustrative); trade secrets while they stay secret
- **Governing law:** Open. Legal owner to set.

## Part 2: Full agreement

### 1. Preamble
This agreement is between the Discloser (a payments company) and the Recipient (an analytics startup). It applies to the evaluation of an integration with the settlement API. The effective date is the date of the last signature.

### 2. Definitions
"Confidential Information" means the settlement API specification and any notes that describe it. It does not include information that is or becomes public through no fault of the receiving party (for example a published error code list that is already on our public developer page), information the receiving party already held, information it receives from a third party free to share it, or information it develops on its own without using the specification.

### 3. Obligation to maintain confidentiality
The receiving party keeps the specification secret and uses it only to evaluate the integration. [LEGAL OWNER TO CHECK: standard of care]

### 4. Permitted disclosures
The receiving party may share the specification with its employees and advisers who need it for the evaluation. Each has to be bound by terms at least as strict as this agreement. If a court or authority orders the receiving party to disclose the specification, it tells the disclosing party first where it is allowed to, shares only what is required, and the specification stays confidential for every other purpose. [LEGAL OWNER TO CHECK: required disclosure]

### 5. Term and duration
The sharing period is two years (illustrative). Confidentiality lasts three years after the sharing period ends (illustrative). If the specification holds a trade secret, protection lasts while it stays secret. [LEGAL OWNER TO CHECK: durations by information type]

### 6. Return or destruction
On request or when the evaluation ends, the receiving party returns or destroys the specification and confirms this in writing. A legal copy may be kept if the law requires it. [LEGAL OWNER TO CHECK: legal copy rule]

### 7. Remedies
If the receiving party breaks this agreement, the disclosing party may ask a court to stop the breach. It may also use any other remedy the law allows. [LEGAL OWNER TO CHECK: irreparable harm and injunctive relief]

### 8. General provisions
Governing law: open. The legal owner names the law that applies and where disputes are heard. [LEGAL OWNER TO CHECK: governing law]
[LEGAL OWNER TO CHECK: dispute resolution]
If any part of this agreement is found invalid, the rest still applies. This agreement is the whole agreement on its subject. Changes must be in writing and signed by both parties. The agreement may be signed in counterparts, which together form one agreement.

## Gaps and unknowns

- Recommend legal owner review before signing. The owner decides and records the outcome.
- The governing law is open. The legal owner sets it.
- The two-year and three-year durations are illustrative defaults. The PM has not confirmed them.
- Both addresses and both signers are not yet confirmed.
- Confirm the specification holds no real account data in field examples.
- Standard of care (section 3): check the level of care the receiving party has to meet.
- Required disclosure (section 4): check the notice and the limit on what is shared.
- Durations by information type (section 5): check each period against the information-type table in the skill.
- Legal copy rule (section 6): check which copies may be kept, and for how long.
- Remedies (section 7): check which remedies the parties accept.
- Governing law (section 8): the law is open. Check which law applies.
- Dispute resolution (section 8): check how disputes are heard, once the governing law is set.
- The one-way choice is the default. The PM has not confirmed it.
```

Quick draft drops Part 3, so the customisation notes do not appear. The sections tagged for review are 3, 4, 5, 6, 7 and 8, and the decisions still open are the sharing period, the survival period and the governing law.

## Try it yourself

1. **Mutual, with a partner:** "We are setting up a joint pilot with a bank partner. We will share our onboarding flow designs, and they will share their risk rules. Draft a mutual NDA."
2. **One-way, with a vendor, and no dates:** "Draft a one-way NDA so a design vendor can see our unreleased mockups for a two-week pitch. No durations, please."
3. **Full draft with personal data:** "We want to share anonymised transaction samples with a research firm. The samples may include postcodes. Draft a full NDA and tell me what to ask the privacy owner."
