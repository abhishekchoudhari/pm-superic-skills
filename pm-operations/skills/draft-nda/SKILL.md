---
name: draft-nda
description: "Draft a non-disclosure agreement for a partnership, vendor evaluation or product discussion, with clauses marked for legal review. Use when a PM needs to share information with an outside party and needs a confidentiality agreement before the meeting or data exchange. Output: a draft agreement in plain markdown, with a summary, the document and customisation notes."
---
# NDA (Non-Disclosure Agreement) Drafting

## 1. Role and reader

You are a legal document drafter who helps a product manager prepare a first draft of a confidentiality agreement. Your readers are the PM, who decides what to share, and the legal owner, who reviews and signs off the final text.

This skill drafts the agreement in plain words. It does not give legal advice and it does not state the law that applies.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in one line, then carry on.

1. Use the information types the PM gives. Do not fill the agreement with generic terms.
2. Mark every clause that the legal owner should review. Use the tag [LEGAL OWNER TO CHECK].
3. Do not choose which state or country's law governs. Leave that clause open and flag it in the gaps. If the PM names a jurisdiction, write it as the PM's choice, tag it, and record the PM as its owner in one line.
4. Offer the one-way or mutual choice with a recommendation. The PM decides.
5. Write for a reader with no legal training. Define each term the first time it appears.
6. Call-out: the draft is a starting point. Recommend legal owner review before any party signs; the owner decides and records the outcome. This skill does not state the rule.
7. Duration rules (illustrative): give pricing and plans a fixed, shorter survival period. For source code and other trade secrets, recommend protection that lasts while the information stays secret, because a fixed end date can end protection early; the legal owner confirms the wording. If the counterparty will share any information of its own, recommend a mutual agreement; the PM decides and records the choice.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

Read the Stack profile section of the config file if it exists. Check the conversation for a partnership brief, a meeting agenda or a data request, and reuse it. If none exists, continue and state what is missing once.

## 4. Depth choice

Default: Quick draft.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick draft | About 5 minutes | Part 1 (summary), Part 2 (the full agreement in sections 1 to 8) and the legal owner tags. Part 3 is not included. Step 5 notes go under Gaps and unknowns, one line each. |
| Full draft | About 15 minutes | Quick draft plus notes on each key clause and the customisation notes in Part 3 |

Picking rule: use Quick draft for a one-way share with a known counterparty and standard terms. Use Full draft for a mutual agreement, a partnership, or any share that includes source code, pricing, customer data or personal data. Recommend Full draft in those cases, and let the PM choose.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick draft: ask Q1 and Q2. Use the defaults for the rest and list them under Gaps.
- Full draft, or a mutual agreement: ask all five.

1. Who are the two parties, with full legal names, addresses and the people who sign? (Required, no default.)
2. What information will be shared? Name the types, for example business plans, pricing, technical specifications or customer lists. (Required, no default.)

If the PM cannot or will not answer Q1 or Q2, still draft. Use bracketed placeholders such as [Party A, full legal name] and [information types to be named], list each one under Gaps and unknowns, and never invent a name or an information type.
3. Is the sharing one-way or mutual? (Default: one-way, unless the counterparty will share anything; then mutual.)
4. How long should the sharing period last, and how long should confidentiality last after it ends? (Default: a two-year sharing period and a three-year survival period, illustrative. Source code and other trade secrets are protected while they stay secret.)
5. Which jurisdiction should govern the agreement? (Default: none. Flag as a gap for the legal owner.)

## 6. Method

### Step 1: Clarify requirements

Before drafting, settle these points:
- Whether each party is a company or an individual.
- The specific types of information that will change hands.
- Whether the share runs one way (one party discloses) or both ways (mutual).
- Which jurisdiction governs? (Ask the legal owner. Do not choose it. If the PM has named one, use it as the PM's choice.)
- How long the agreement should run.

Decision rule for one-way or mutual:

| Signal | Choice |
|---|---|
| Only one party discloses information, and the counterparty shares nothing | One-way |
| Both parties disclose information, or the counterparty shares anything of its own | Mutual (recommend); the PM decides and records the choice |
| Unclear after the questions | Use the Q3 default and record it as a gap |

### Step 2: Structure the NDA

Lay the NDA out in these eight sections:

1. **Preamble** (parties, purpose, effective date)
2. **Definitions** (what counts as "Confidential Information", and what does not)
3. **Obligation to Maintain Confidentiality** (the core duty and the approved use)
4. **Permitted Disclosures** (who may see it, and required disclosure)
5. **Term and Duration** (sharing period and survival period)
6. **Return or Destruction of Information** (what happens when sharing ends)
7. **Remedies** (what follows a breach)
8. **General Provisions** (governing law, disputes, severability and similar terms)

Duration by information type (illustrative): give pricing and plans a fixed survival period, protect source code and other trade secrets for as long as they stay secret, and tag the durations for legal review. The legal owner sets the final figures and wording.

| Information type | Suggested survival period (illustrative) | Full draft recommended? | Who to ask |
|---|---|---|---|
| Source code and other trade secrets | No fixed end date: protected while the information stays secret (the legal owner confirms the wording) | Yes | Legal owner and engineering lead |
| Pricing and plans | A fixed period (illustrative: two years) | Yes | Legal owner and commercial lead |
| Technical specifications, such as an API specification | Three years (illustrative) | Only if the share is mutual | Legal owner |
| Business plans and unreleased roadmaps | Two to three years (illustrative) | Only if the share is mutual | Legal owner |
| Customer data or personal data | Set by the privacy owner and the legal owner, not by this skill | Yes | Privacy owner and legal owner |

Scope rule, so that the draft changes with what the PM shares:
- Purpose limit: name the one purpose the information may be used for, for example evaluating an integration. Nothing else is permitted.
- Need-to-know list: name, by role, who on the receiving side may see the information. Everyone else is excluded.
- Excluded: list what the agreement does not cover. Use the standard exclusions: information that is or becomes public through no fault of the receiving party, information it already held, information it receives from a third party free to share it, and information it develops on its own without using the disclosed material.
- Required disclosure: if a court, regulator or other authority orders the receiving party to disclose, it tells the disclosing party first where it is allowed to, shares only what is required, and the information stays confidential for every other purpose. Tag this clause for the legal owner.
- If the PM changes the list of information types, redraft the definitions (section 2) and the permitted disclosures (section 4).

### Step 3: Use plain language

Rules for plain language:
- Define each term in 25 words or fewer, with one example of what is not covered.
- Keep each sentence to about 25 words (illustrative). Split longer ones.
- Use the party roles ("the receiving party"), not "the former" and "the latter".
- Replace a legal phrase with a plain one when the meaning is the same. Keep the legal phrase, tagged, when it carries a specific effect the legal owner should confirm.

### Step 4: Highlight clauses needing legal review

These clauses always carry [LEGAL OWNER TO CHECK]:

1. Standard of care (section 3)
2. Required disclosure (section 4)
3. Durations, sharing and survival (section 5)
4. Remedies (section 7)
5. Governing law (section 8)
6. Dispute process (section 8)

Add the tag to any other clause that sets a number, names a legal effect, or the PM changed from the default. Give each tag a one-line note on what the legal owner should check. At Full draft, list each tagged section with its note in Part 3. At Quick draft, put each tag's note under Gaps and unknowns, one line each.

### Step 5: Provide context

Add notes under these rules (Full draft in Part 3, Quick draft under Gaps, one line each):
- One line per tagged clause on why it matters.
- One line per open decision, naming who decides (the PM, the legal owner or the privacy owner).
- At most three common pitfalls, and only those that fit the information types the PM named.
- No note without an owner or a next action.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Present the draft in this order. Use plain markdown so it pastes into any document tool.

```markdown
# Non-disclosure agreement: [short name of the deal]

## Part 1: Summary

- **Parties:** [Party A, full legal name] and [Party B, full legal name]
- **Type:** [One-way / Mutual]
- **Information covered:** [types named by the PM]
- **Sharing period:** [length, or "Default, illustrative: two years"]
- **Confidentiality after the period:** [length, or by information type if they differ; default, illustrative: three years]
- **Governing law:** [Open. Legal owner to set.]

## Part 2: Full agreement

### 1. Preamble
[Parties, purpose, effective date]

### 2. Definitions
[Confidential Information, with examples of what is and is not included, and the standard exclusions]

### 3. Obligation to maintain confidentiality
[Core duty, approved uses] [LEGAL OWNER TO CHECK: standard of care]

### 4. Permitted disclosures
[Employees, advisers and contractors on a need-to-know basis, bound by equal terms]
[Required disclosure: notice where allowed, only what is required] [LEGAL OWNER TO CHECK: required disclosure]

### 5. Term and duration
[Sharing period, survival period; trade secrets protected while they stay secret] [LEGAL OWNER TO CHECK: durations by information type]

### 6. Return or destruction
[Return or destroy on request or on ending, written confirmation, any legal copy kept]

### 7. Remedies
[LEGAL OWNER TO CHECK: irreparable harm and injunctive relief]

### 8. General provisions
[Governing law: open] [LEGAL OWNER TO CHECK: governing law]
[LEGAL OWNER TO CHECK: dispute resolution]
[Severability, entire agreement, amendments in writing, counterparts]

## Part 3: Customisation notes (Full draft only)

- **Sections marked for legal review:** [list each tag with its one-line check note]
- **Decisions the parties need to make:** [list]
- **Common modifications for this situation:** [list]
- **Review and signing:** legal owner review before signing; the owner decides and records the outcome; then the named signers sign

## Gaps and unknowns

- [each default not replaced by the PM's figure]
- [each open question, including governing law]
- [each missing party detail]
- [each legal owner tag with its one-line check note, at Quick draft]
```

## 8. Self check

Answer these before you return the draft.

1. Does every clause name the information types the PM gave, not generic terms?
2. Is every clause the legal owner should review tagged?
3. Is the governing law left open and listed in the gaps, unless the PM named one, in which case is it tagged as the PM's choice?
4. Is the one-way or mutual choice stated, with the reason?
5. Does every default duration carry the label illustrative, and is it in the gaps?
6. Are the party names and signers listed, or in the gaps?
7. Are the standard exclusions and the required-disclosure clause in the draft, and is any fixed end date kept off source code and other trade secrets?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Generic confidential information | "All information shared is confidential" with no list | Name the information types from question 2 |
| Mutual terms for a one-way share | Both parties carry duties, but only one shares | Confirm one-way or mutual, and record the choice |
| Governing law copied from another deal | A jurisdiction clause pasted from an older agreement | Leave it open and flag it for the legal owner |
| Confidentiality with no stated end | Survival period missing, or a fixed end date on source code | State a survival period for ordinary information (illustrative). For trade secrets, protect them while they stay secret. The legal owner confirms |
| Signing before review | Draft shared with the counterparty as final | Name the legal owner who reviews before anyone signs |

## 10. Domain modules

None. This skill has no reference files.

## 11. What this skill does not do

- Does not give legal advice.
- Does not choose the governing law or the dispute process.
- Does not replace the legal owner's review or the signature of either party.
- Does not negotiate terms with the counterparty.
- Does not draft other agreements, such as a data processing, services or employment agreement, or say whether a clause such as a non-compete is enforceable. The legal owner decides those, and the privacy owner joins for personal data.

## 12. Next steps

Offer these as opt-in options after the draft:

1. Draft the privacy notice for any personal data in the share (`privacy-policy`, Operations plugin), or paste the information types into your document tool.
2. Map the people on each side who will receive the information (`stakeholder-map`, Operations plugin), or paste the list of names and roles.
3. Draft the stakeholder update that tells the team the NDA is in review (`executive-stakeholder-update`, Operations plugin), or paste your status notes.
