# Expected coverage: Payments / Transactions

Load after Q5 is answered. Use this list as the starting point and extend it with your reasoning for this feature (SKILL.md, Mode A, Step 2).


**Happy path**
- [ ] Payment lifecycle from initiation to settlement is fully described
- [ ] Each state in the payment state machine is named and defined
- [ ] Success confirmation to user is specified (when, how, what data shown)

**Failure and error states**
- [ ] Payment fails at each possible failure point: network, bank, beneficiary, limit
- [ ] Idempotency handling: what happens if the same request is sent twice
- [ ] Partial settlement or partial failure: what state is the payment in, and where the money sits at each point
- [ ] Timeout handling at each external call: retry logic, fallback, and user communication
- [ ] Bank or PSP downtime: queue behaviour, retry window, user notification

**Reversal and reconciliation**
- [ ] Refund flow is defined (if it is out of scope, the PRD says so)
- [ ] Reconciliation: how does the system detect and handle mismatches
- [ ] Duplicate transaction detection: mechanism defined

**Regulatory and limits**
- [ ] Transaction limits per user tier are defined or linked
- [ ] Limit breach behaviour: block, queue, or alert
- [ ] Regulatory reporting requirements for transaction types are addressed

**User-facing states**
- [ ] Pending state: what does the user see and for how long
- [ ] Failed state: what does the user see, what action can they take
- [ ] Disputed state: if applicable, handling defined
