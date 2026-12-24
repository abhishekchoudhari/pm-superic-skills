# Adoption improvement playbook and SQL pattern (Parts 8 and 9)

Use this when the PM asks how to improve a weak stage, or when writing the adoption funnel query.

### Part 8: Adoption Improvement Playbook

Systematic tactics by stage of the adoption funnel.

### Improving Aware-to-Activated (discoverability)

| Tactic | When to use |
|---|---|
| In-app tooltip on the entry point | Feature exists but users walk past it |
| Onboarding checklist that includes the feature | Feature should be part of first-session setup |
| Contextual nudge (right time, right trigger) | Feature is relevant at a specific user action (e.g., "Try X when you Y") |
| Progressive disclosure (reveal after N uses of related feature) | Feature requires context before it makes sense |
| Default-on (enable for all users with opt-out) | High-value feature where the risk of forced exposure is low |

### Improving Activated-to-Adopted (value delivery on repeat use)

| Tactic | When to use |
|---|---|
| Reduce friction on the second use (save settings, remember context) | First use requires setup; second use should be instant |
| Show results clearly after each use | Feature output is not obvious: users don't see the value |
| Add a progress indicator (e.g., "You've saved 3 items: try X next") | Users need a sense of progress to return |
| Pair with a notification at the natural re-use moment | Users forget to return; a well-timed prompt brings them back |

### Improving Adopted-to-Habitual (habit formation)

| Tactic | When to use |
|---|---|
| Scheduled trigger (e.g., "Your weekly summary is ready") | Feature has a natural weekly or daily cadence |
| Streak or progress mechanic | Feature benefits from consistent use; gamification is appropriate |
| Make the feature part of a workflow the user already has | Attach the feature to an existing habit rather than creating a new one |
| Personalisation to increase relevance | Generic feature outputs reduce return motivation; personalised outputs increase it |

---

### Part 9: SQL Pattern for Feature Adoption Funnel

```sql
-- Feature adoption funnel: Aware → Activated → Adopted → Habitual
-- Replace event names with your actual tracking events
-- Assumes: events table (user_id, event_name, event_date)
-- Analysis window: last 30 days

WITH user_base AS (
  -- MAU as the denominator for breadth
  SELECT DISTINCT user_id
  FROM events
  WHERE event_date >= DATE_SUB(CURRENT_DATE(), INTERVAL 30 DAY)
),
adoption_stages AS (
  SELECT
    ub.user_id,
    -- aware = saw the entry point or used the feature (counts never rise down the funnel)
    MAX(CASE WHEN e.event_name IN ('feature_entry_point_seen', 'feature_used') THEN 1 ELSE 0 END) AS is_aware,
    MAX(CASE WHEN e.event_name = 'feature_used' THEN 1 ELSE 0 END) AS is_activated,
    CASE WHEN COUNT(CASE WHEN e.event_name = 'feature_used' THEN 1 END) >= 3 THEN 1 ELSE 0 END AS is_adopted,
    -- Habitual: used in at least 3 distinct weeks of the 30-day window
    COUNT(DISTINCT CASE
      WHEN e.event_name = 'feature_used'
      THEN DATE_TRUNC(e.event_date, WEEK) -- week truncation: adjust to your warehouse
    END) AS active_weeks_with_feature
  FROM user_base ub
  LEFT JOIN events e
    ON ub.user_id = e.user_id
    AND e.event_date >= DATE_SUB(CURRENT_DATE(), INTERVAL 30 DAY)
  GROUP BY ub.user_id
)
SELECT
  COUNT(DISTINCT user_id)                                              AS mau,
  SUM(is_aware)                                                        AS aware,
  SUM(is_activated)                                                    AS activated,
  SUM(is_adopted)                                                      AS adopted,
  SUM(CASE WHEN active_weeks_with_feature >= 3 THEN 1 ELSE 0 END)     AS habitual,
  ROUND(SUM(is_activated) / COUNT(DISTINCT user_id), 4)                AS breadth,
  ROUND(SUM(is_activated) / NULLIF(SUM(is_aware), 0), 4)              AS aware_to_activated,
  ROUND(SUM(is_adopted)   / NULLIF(SUM(is_activated), 0), 4)          AS activated_to_adopted,
  ROUND(SUM(CASE WHEN active_weeks_with_feature >= 3 THEN 1 ELSE 0 END) / NULLIF(SUM(is_adopted), 0), 4) AS adopted_to_habitual
FROM adoption_stages
```
