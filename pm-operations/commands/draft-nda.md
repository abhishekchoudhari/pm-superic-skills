---
description: Use before sharing confidential material with an outside party. Returns a draft non-disclosure agreement with clauses marked for legal review and a plain-language summary.
argument-hint: "<parties and context>"
---

# /pm-operations:draft-nda: NDA Drafting

Prepare a first draft of a non-disclosure agreement that fits what you are sharing. It names the information types, sets the term, leaves the governing law open, and tags every clause your legal owner should look at.

## Invocation

```
/pm-operations:draft-nda Mutual NDA between our startup and a potential enterprise customer
/pm-operations:draft-nda One-way NDA for a freelance contractor accessing our codebase
```

## Workflow

### Step 1: Gather context

Ask one batch of at most five questions, each with a default. Quick draft asks only for the parties (full legal names, addresses, signers) and the information types. Full draft, or any mutual agreement, asks all five and adds one-way or mutual, the sharing and survival periods, and the jurisdiction. Defaults: one-way unless the counterparty shares anything, a two-year sharing period and a three-year survival period (illustrative). Source code and other trade secrets are protected while they stay secret.

> Regulation check: ask your legal counsel which governing law and jurisdiction apply to this agreement and what they require. This skill does not state the rule.

### Step 2: Draft

Apply the **draft-nda** skill (Operations plugin). The draft covers:
- Parties, purpose and effective date
- A definition of Confidential Information with specific examples
- The standard exclusions (public information, information already held, information from a third party, independent development)
- The receiving party's duties and the one permitted purpose
- Permitted disclosures on a need-to-know basis, and required disclosure to a court or authority
- Term and survival, with no fixed end date for source code and other trade secrets
- Return or destruction of materials
- Remedies
- Governing law left open, flagged for the legal owner
- Standard boilerplate: severability, entire agreement, amendments in writing, counterparts

### Step 3: Deliver

```
# Non-disclosure agreement: [short name of the deal]

## Part 1: Summary
[Plain-language summary for non-lawyers]

## Part 2: Full agreement
[Sections 1 to 8, with [LEGAL OWNER TO CHECK] tags]

## Part 3: Customisation notes (Full draft only)
[Choices made, and the alternatives for the legal owner]

## Gaps and unknowns
[What the draft could not settle]
```

Save as markdown. Offer to export a document file for the legal owner to review before anyone signs.

## Notes

- This is a starting point. Recommend review by your legal owner before any party signs. The owner decides and records the outcome.
- Tag every clause that needs legal review with [LEGAL OWNER TO CHECK] and a short note on what to check.
- Add plain-language notes so non-lawyers understand what they are agreeing to.
- Recommend a mutual NDA when the counterparty will share anything of its own, and a one-way NDA otherwise. The PM decides and records the choice.
