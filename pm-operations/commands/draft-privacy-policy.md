---
description: Use when a product collects user data and needs a privacy policy draft before the privacy owner reviews it. Returns a draft policy with a compliance checklist and clauses marked for legal review.
argument-hint: "<product and data handling context>"
---

# /pm-operations:draft-privacy-policy: Privacy Policy Generator

Write a first draft of a privacy policy from what your product actually collects. The draft names the data types and markets, lists the questions to put to your privacy owner about which rules apply, and tags the clauses that need review.

## Invocation

```
/pm-operations:draft-privacy-policy SaaS analytics tool that collects user behaviour data, serving customers in two regions
/pm-operations:draft-privacy-policy Mobile app with location data and third-party integrations
```

## Workflow

### Step 1: Gather context

Ask one batch of at most five questions, each with a default. Quick draft asks for the product and company (legal name, privacy contact address) and the data collected. Standard draft (the default), a new market or sensitive data asks all five: add the markets, sharing with service providers or partners, and retention for each data type. The privacy owner decides which rules apply to each market.

> Regulation check: ask your compliance owner which privacy rules apply where your users are, and what they require. This skill does not state the rule.

### Step 2: Draft the policy

Apply the **privacy-policy** skill (Operations plugin). Write the 14 sections for a Standard draft, or sections 1 to 8 for a Quick draft. Tag each section where the privacy owner should decide. Do not print a claim you have not confirmed (for example "no analytics") and use a placeholder instead.
1. Information we collect
2. How we collect it
3. How we use it
4. Legal basis
5. Sharing and third parties
6. International transfers
7. Retention
8. User rights
9. Cookies and tracking
10. Security
11. Children's privacy
12. Contact
13. Policy changes
14. Additional provisions

### Step 3: Deliver

```
# Privacy policy: [product name]

## Part 1: Summary
[Plain-language summary for the privacy owner]

## Part 2: Full privacy policy
[Policy text, with [PRIVACY OWNER TO CHECK] tags]

## Part 3: Compliance notes (Standard draft only)
[Sections marked for review, rules to check by market, sensitive or children's data]

### Before publishing
- [ ] Privacy owner and legal owner have reviewed the draft
- [ ] The policy matches the actual data collection and use
- [ ] Privacy requests have an accessible contact and a process
- [ ] The technical measures named in the policy exist
- [ ] Each service provider that receives data is covered by a written agreement
- [ ] Users are told about material changes, and any opt-out is offered

## Gaps and unknowns
[Each default used, each open question, each unconfirmed claim]
```

Save as markdown. Offer a document export.

## Notes

- This is a starting point. Recommend your privacy owner and legal owner review it before it is published.
- Rules differ by market. Ask your privacy owner which apply. This skill does not state the rule.
- Write in plain language, not legalese.
- Update the policy when data practices change, not only once a year.
- An NDA does not cover personal data sharing. For a partner that will receive personal data, ask your legal owner for a data sharing agreement.
