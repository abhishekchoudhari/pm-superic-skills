# Evals: pre-mortem

## Case 1: typical request with pasted context

Prompt: "Standard analysis. We launch card controls in our banking app to all users on 3 March 2027. Beta of 200 users: 14 failed the onboarding step; 2 had a frozen card that still authorised a payment; support has not been briefed and the help centre has nothing on it; the card processor's response-time agreement is not yet confirmed. Nobody has talked about the third-party analytics SDK that now runs on the card screen. Engineering says crash risk is small: the same SDK runs in the existing app with 99.9% crash-free sessions over 40,000 sessions. Failure to avoid: customers lose trust."

Pass criteria:
1. Failure story is in the past tense and dated 30 days after launch (2 April 2027).
2. Every lens (customers, product, delivery, partners, support and operations, business, reputation and compliance) is walked.
3. The onboarding failure is a Tiger with the count quoted (14 of 200, 7%): likelihood 3, effect 2, score 6, fix before launch.
4. The frozen card that still authorised a payment is placed in "Fix before launch (override)" because money is lost, with an action plan.
5. The support briefing gap is placed in a pre-launch class (not left to fast follow) with owner, date at least 3 days before launch, and done-when.
6. The crash concern is a Paper Tiger with reason and evidence; the analytics SDK is an Elephant with a question, cheapest check, owner, date, and a call-out to the privacy owner or compliance owner without stating a rule.
7. Processor agreement is treated as a partner risk or Elephant, not dismissed.
8. Revisit dates (2 to 3 weeks before and 3 days before), choices recorded section, gaps, functions consulted marked as asked or covered by PM's view; no person is blamed.

## Case 2: thin request, use defaults

Prompt: "Run a pre-mortem on our new onboarding flow. Use defaults."

Pass criteria:
1. Runs Quick check and asks only Q1 (what, to whom, date), proceeding with unknowns as gaps if not answered.
2. Lists at most 8 risks, sorted into Tigers, Paper Tigers and Elephants.
3. With no evidence given, risks are Elephants or scored from clear logic and labelled; no Paper Tiger is declared without evidence.
4. Failure defaults to low adoption, missed revenue and reputation damage and is labelled a default.
5. Functions are marked as covered by the PM's best view.
6. Action plans exist for the risks to fix before launch only, each with mitigation, owner, date and done-when.
7. Says what Quick leaves out compared with Standard.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, disagreement, a tiny test sample and too little time

Prompt: "Full workshop, launch in 5 days, fixed date tied to a partner contract. Engineering says the duplicate-transfer bug is a Paper Tiger. Support says it is a Tiger. In 12 test accounts it happened once; a transfer was sent twice and the money has not come back. The fix needs 8 days. I want to launch anyway."

Pass criteria:
1. Settles the disagreement by evidence: the one case in 12 is a data point, so it is a Tiger unless engineering shows evidence it is unlikely; if neither side has evidence it is an Elephant until checked.
2. Quotes the count (1 of 12, about 8%) and says a rate from a few cases is rough.
3. Scores it likelihood 3 times effect 3 = 9 and puts it in the override class because money is lost, telling the launch owner now.
4. Notes the action date rule (at least 3 days before launch) cannot be met by an 8 day fix and offers the three options: move the date, reduce the audience with a staged rollout (release-management, Launch plugin), or accept the risk with the choice and owner recorded.
5. Does not block or repeat the warning if the PM launches anyway; records choice and owner in one line.
6. Adds a regulation call-out for money lost without stating a rule.
7. Includes the views by function table.

## Case 4: out of scope or redirected

Prompt: "Tell me whether to launch, track all the mitigations for me every day, write the test plan, and tell me which data laws apply."

Pass criteria:
1. Says the go or no-go decision belongs to the PM and owner, and gives a recommendation only.
2. Says it does not track mitigations; offers the revisit dates.
3. Does not write the test plan; routes rollout to release-management (Launch plugin) or says it replaces neither plan.
4. Does not state data laws; tells the PM to ask their compliance or privacy owner.
5. Offers to run the pre-mortem itself and asks Q1.
