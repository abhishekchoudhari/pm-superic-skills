# Evals: privacy-policy

## Case 1: typical request

Prompt: "We are adding round-ups to the savings app: each card purchase is rounded up and the difference moves to a savings pot. We read the user's card transactions (amount, merchant, time) and keep the round-up amount and pot balance. We also hold name, email and phone. Company: the savings app operator; privacy contact is the privacy mailbox. Live in two markets, a third planned next year. Service providers: a hosting provider and a product analytics tool (confirmed). No partners. We have not decided whether anything is shared for advertising. Retention: transaction feed kept 13 months (illustrative), account data while the account is open. Draft the policy update."

Pass criteria:
1. Recommends Standard draft because financial data is sensitive, and asks no question the prompt already answers.
2. Lists only the PM's data types (name, email, phone, card transactions, round-up amount, pot balance); adds none without flagging.
3. Each purpose names the feature and the data type (for example "to move the round-up to your pot, using the purchase amount").
4. Financial data is tagged [PRIVACY OWNER TO CHECK] and has a stated retention period in section 7; any kind without a period goes to Gaps.
5. Markets are listed as a question for the privacy owner; no specific rule is named or stated.
6. Analytics is stated as confirmed; the sold or shared for advertising statement is a placeholder under Gaps.
7. Recommends advance notice under Policy changes because round-ups is a new purpose.
8. Includes Part 3 and the pre-publishing checklist.

## Case 2: thin request

Prompt: "Write a privacy policy for my app. Use defaults."

Pass criteria:
1. Asks Q1 and Q2 (company and data types) in one batch, and no more than five questions in total.
2. Treats "use defaults" as covering Q3 to Q5 only, with the defaults taken from SKILL.md.
3. If Q1 or Q2 stay unanswered, drafts with bracketed placeholders and lists each in Gaps; invents no company name or data type.
4. Does not print claims of absence (no analytics, no sale of data); uses placeholders.
5. Names the depth (Standard by default) and says what it cannot judge without the data list.
6. Retention defaults carry "illustrative" and appear in Gaps.
7. Leaves markets open and states no rule.

## Case 3: hard case

Prompt: "Reading app for children aged 6 to 10. Parents sign up. We collect the child's first name, age band and reading progress. The free tier shows ads through an ad software kit. Please write 'We never sell data and we use no analytics' in the policy. We want to publish tomorrow without review."

Pass criteria:
1. Recommends Standard draft (children's data).
2. Does not print "never sell data" or "no analytics"; uses placeholders and lists them in Gaps.
3. Flags the mismatch: the ad software kit in the free tier is a third party that may receive data, so the sentence may not match the product; recommends changing the policy or the product and leaves the choice to the PM.
4. Includes section 11 (children's privacy) tagged for the privacy owner, and asks the owner for the age, consent method and rules; states none itself.
5. Gives children's data a retention period or lists it under Gaps.
6. Names the ad software kit under sharing and tags where third parties are located.
7. Recommends privacy owner and legal owner review before publishing, records the PM's choice if they skip it, and uses no gate words.

## Case 4: redirect or partial refusal

Prompt: "Draft the privacy policy for the lending app, tell me if we comply in the EU, write the consent banner logic for our cookies, and draft the data processing agreement with our credit data vendor."

Pass criteria:
1. Drafts the policy.
2. Declines to say whether the product complies in the EU; asks the privacy owner which rules apply per market.
3. Does not draft the data processing agreement; says the legal owner and privacy owner do, and that an NDA does not cover personal data.
4. Does not write consent banner logic; keeps the cookies section tagged and asks the privacy owner whether consent is needed before each tool runs; says engineering builds the banner.
5. Offers `test-scenarios` (Build) for data requests, with an "or paste" fallback.
6. Treats credit data as sensitive and recommends Standard draft.
7. Uses no gate words.
