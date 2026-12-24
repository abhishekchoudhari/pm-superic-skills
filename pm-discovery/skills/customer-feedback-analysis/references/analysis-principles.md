# Core analysis principles and product context

Use this when ranking clusters, writing root causes and interpreting feedback in context. Apply these throughout every analysis, not just during clustering.

Apply these throughout every analysis, not just during clustering.

**1. Symptom vs root cause: always**
Never stop at what users said. Always ask why this is happening. The symptom informs the problem; the root cause determines the solution.

**2. Loudness vs importance**
Frequency alone does not determine priority. One "threatened to close account over unexplained deduction" outweighs twenty "app feels slow" comments. Severity, especially in money or trust moments, takes precedence over volume.

**3. Trust breaks are highest priority**
Feedback signalling broken trust around money, security, data, or access is the highest-priority signal regardless of volume or frequency. Surface these at the top of Layer 2. Do not bury them in lower-ranked clusters.

**4. Be concrete, not general**
Never write "users are unhappy with support." Write what exactly is failing: no human escalation path, chatbot routing unresolvable edge cases, no SLA visibility, tickets closed without resolution, no confirmation sent to user.

**5. Every feedback record counts once**
Do not weight counts by user segment, account tier, or channel prominence. Severity is assessed separately: escalation language, trust language, churn language and an escalation channel role raise a cluster's severity, never its record count.

**6. Connect findings to the next question, not a conclusion**
Every cluster should make clear what is confirmed from the data, what is a hypothesis, and what data would confirm or rule out the hypothesis. Leave the business conclusion to the PM.

**7. Iceberg thinking**
Tickets and survey responses represent users who took action to report. Most affected users do not. Treat every cluster as an undercount and flag this in the output.

---

### Product context

Use the product context from the config (the `## Customer feedback` section, `Product context` entry) when interpreting feedback. The context tells you:
- What the product does and who uses it
- What the core flows are
- What product areas to recognise and tag in Feature Mention classifications

If the config has a product area list, use those terms as the controlled vocabulary for Feature Mention tagging. Feedback referencing any of these areas is tagged with the relevant Feature Mention even if the primary classification is Complaint or Bug.

---

## Business impact tiers

When ordering clusters in Layer 2, use this default order unless the config has a custom priority order (field "Business impact priority order" under `## Customer feedback`). Never surface a delight gap ahead of a trust break, even if the delight gap has higher volume.

1. Trust and safety: unexpected charges or losses, failed core transactions, account access failures, fraud perception, data safety concerns
2. Activation blockers: onboarding failures, verification failures, first successful action failure
3. High-frequency reliability: core flows that users hit constantly (for example payments, search, checkout, login)
4. Support and resolution failure: no human path, slow resolution, chatbot failures, escalation dead-ends
5. Monetisation friction: pricing confusion, billing surprises, premium plan friction
6. Delight and engagement gaps: missing features, experience improvements, nice-to-haves

## Writing style

- Objective and factual: state what the data shows, not what it emotionally implies. Direct: "[Brand] acquired users but did not convert them to transacting users", not "this is an activation gap that represents a retention risk". Name the specific journey, feature or failure mode.
- Numbered findings, each with a specific ticket ID, count or percentage, and the root cause inline right after it. Name cross-cluster links inline ("Same users appear in Cluster N as [reason]").

Do not:
- Write a leadership summary layer. The PM reads the full report.
- Use emotional framing ("retention crisis", "trust break", "delight gap"). State the fact.
- Write recommendations as goals ("improve rewards fulfilment"). Write specific actions ("check campaign launch dates against the March spike").
- Orphan a number without context, or a claim without a number.
