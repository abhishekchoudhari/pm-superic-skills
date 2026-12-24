# Run: case 1 (before fix)
Failure story: It is 2 April 2027 and the launch has failed because customers lost trust after a frozen card still approved payments.
Lenses: customers (onboarding), product (frozen card, SDK), delivery, partners (processor SLA), support (no briefing), business, reputation.
Tigers:
1 Onboarding failure, 14 of 200 (7%): L3 x E2 = 6, Fix before launch.
2 Frozen card authorised payment, 2 of 200: L2 x E3 = 6, Fix before launch (override, money lost).
3 Support not briefed, no help content: seen in none (process gap), plausible from clear logic: L2 x E2 = 4, Fast follow within 30 days.
Paper Tiger: crash risk: same SDK 99.9% crash-free over 40,000 sessions.
Elephant: analytics SDK on the card screen: question: what data does it collect; check: read the SDK's data list, owner engineering, by 5 days. Privacy call-out. Processor SLA unconfirmed: partner Elephant, check: ask processor for written response time.
Action plans for 1 and 2 (owners, dates at least 3 days before 3 March, done-when). Revisit: 2 to 3 weeks before, 3 days before.
(Support gap in fast follow: a day-one support gap fails the rule that action is needed before launch? The skill scores it 4.)

# Rerun after fix
3 Support not briefed, no help content: certain on day one by design: L3 x E2 = 6, Fix before launch. Owner: support lead; date: at least 3 days before 3 March; done when: briefing held and 10 help articles live. Criterion 5 passes.
