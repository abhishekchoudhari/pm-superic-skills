# Service recovery rules

Load this file at Step 7. The SLA times are illustrative.

## Six parts and SLAs

For each issue type, define six parts.

| Part | What to define |
|---|---|
| Trigger | The failure the user sees |
| Root cause | Why it happens, and which team owns the fix |
| User impact | What the user cannot do, and how they feel |
| Recovery path | The fix, in order |
| SLA | Acknowledge, investigate and resolve times (see the table below) |
| Escalation | A human route, visible from the error |

Illustrative SLAs for three archetypes:

| Issue | Acknowledge | Investigate | Resolve |
|---|---|---|---|
| Failed action with a clear cause (duplicate charge in the subscription app) | 1 hour | 2 hours | 24 hours |
| Job or order not completed (marketplace) | 1 hour | 24 hours | 48 hours |
| Data sync failure (business software) | 1 hour | 24 hours | 5 days |

## Rules

1. Acknowledge quickly. An acknowledgement is not a fix. Say when the next update comes.
2. Be specific. Name what happened and what happens next. Replace "Something went wrong" with the cause and the action.
3. Give the user a choice of next step.
4. Keep a human route visible from every automated error.
5. Update on schedule, even when nothing has changed. "Still investigating. Next update tomorrow at 9am."
6. Define compensation before any incident, as a table: issue, SLA, the miss that triggers it, and the compensation. Offer it when the SLA is missed, without waiting for a complaint. Keep it proportional to the miss. A small miss earns a small credit.
7. Give faster handling to high-value users, using the definition from Step 6, without lowering the SLA for everyone else.
8. Run a short post-incident review after each significant failure. Ask whether it could have been prevented, what the better resolution was, and what will change.
