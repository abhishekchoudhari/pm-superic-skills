# Run: case 3 (current SKILL.md, rerun after fix)

Mode: dashboard-design.
Decisions recorded: North Star = monthly revenue, owner: CEO request via PM. Revenue is a business outcome; a value-moment North Star with a rate beside it would show customer value. Stated once. Use `north-star-metric` (Analytics plugin) if you want to pick it.
Hierarchy: Revenue sits in the business row beside the chain. L2: weekly active households, D30 retention, repeat rate, satisfaction. Total registered users and downloads removed (use MAU or activated households instead). ARPU moves to business row.
Alerts:
| Metric | Type | Threshold (illustrative) | Owner | Priority | Runbook |
|---|---|---|---|---|---|
| Payment success rate | Absolute | below 98% | Engineering on-call lead (person to confirm) | P0 | location to write |
| DAU | Relative, same weekday last week | down more than 15% | Growth lead (person to confirm) | P1 | location to write |
The old absolute alert at 20,000 fired every Sunday; a relative same-weekday rule fixes that.
Owners: "the growth team" and "engineering" are teams, so I do not accept them. Each metric and alert gets one role with the person marked "to confirm": acquisition, growth lead (to confirm); payment success, engineering on-call lead (to confirm). No names invented.
Pipeline: daily event count by type, alert if more than 30% below the same weekday last week (illustrative).
Gaps: thresholds illustrative; runbooks not written; owners not named.
