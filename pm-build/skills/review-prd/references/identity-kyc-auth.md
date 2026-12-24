# Expected coverage: Identity / KYC / Auth

Load after Q5 is answered. Use this list as the starting point and extend it with your reasoning for this feature (SKILL.md, Mode A, Step 2).


**Happy path**
- [ ] Full flow from entry to verified state is described step by step
- [ ] New account state(s) created are named and defined
- [ ] Attributes stored per state are specified (what is written, when, where)

**Existing user treatment**
- [ ] Users already in a legacy or partial state are explicitly handled
- [ ] Users who previously failed or were rejected have a defined path
- [ ] Users who partially completed the flow and abandoned have a re-entry path
- [ ] High-risk or flagged users (watchlist, previous fraud signals) have a defined routing decision

**Failure and error states**
- [ ] OTP or verification step fails: retry limit defined, fallback defined
- [ ] Liveness or biometric check fails: retry limit, fallback, manual override path
- [ ] Third-party service (document service, national registry, credit bureau) times out or returns error: system behaviour defined
- [ ] Partial success states defined (step A succeeds, step B fails: what state is the user in?)
- [ ] Account created in wrong state: detection and remediation path

**Data and identity edge cases**
- [ ] Name mismatch between identity sources: tolerance threshold defined, routing decision defined
- [ ] Duplicate identity detected: handling defined
- [ ] National ID, tax number or identity document has formatting issues or edge characters: handling defined

**Regulatory and compliance**
- [ ] Regulatory basis for the approach is cited (not assumed)
- [ ] Written confirmation from compliance is required or already obtained
- [ ] Audit trail requirements are specified
- [ ] Account state at regulatory deadline is defined
- [ ] What happens to the account if the deadline is missed: freeze, downgrade, close, or notify

**Re-engagement and second-path users**
- [ ] Existing stuck users who could benefit from the new path are addressed or explicitly deferred
- [ ] Re-entry into the flow mid-way through is handled
