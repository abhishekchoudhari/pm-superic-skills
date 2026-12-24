# Time in funnel and skip pattern analysis (Parts 5 and 6)

Use this at Full depth, or when the PM asks how long users take between steps or whether users skip steps. The bands and thresholds are illustrative. The SQL refers to a `user_events` CTE with `raw_n` flags, defined in the 5-step template in `references/instrumentation-and-sql.md`.

### Part 5: Time-in-Funnel Analysis

The bands in this part are illustrative. Replace them with your own distribution.

The time between steps reveals whether friction is technical (fast failures) or motivational (slow hesitation).

| Time between steps | Interpretation | Action |
|---|---|---|
| <5 seconds | Automatic / habitual action, or auto-advance | Normal: no friction |
| 5 seconds to 2 minutes | Engaged consideration | Normal |
| 2-10 minutes | Reading, evaluating, or hesitating | Investigate: add social proof or simplify |
| 10+ minutes | Step was abandoned and resumed, or requires external action | Investigate: may need async support (email reminder) |
| Multiple days | User left the app and returned | Expected for high-commitment steps (payment, ID verification) |

**How to compute:** median time between events for each step pair, broken by whether the user completed the next step or left. For users who left, time-in-step is the time from entering the step to their last event of any kind. If last-event times are not available, exclude those users and say so in the note.

**Key insight:** long median time at a step where most users convert is often not a problem (users are reading). Long median time at a step where most users churn is friction. They hesitated and left.

---

### Part 6: Skip Pattern Analysis

Users who complete step 5 without step 3 are revealing something important: step 3 may be optional, or there is an alternative path.

**Counting rule:** count a user as reaching a step if they reached that step or any later step. Use these counts in every funnel table, so the user count never rises from one step to the next. The skippers are still found with the raw flags below.

**How to detect:**
```sql
-- Users who completed step 5 without step 3
-- raw_n = 1 if the user performed the event for step n (see the 5-step template in instrumentation-and-sql.md)
-- user_events is the first CTE of the 5-step template in instrumentation-and-sql.md: run this as the final SELECT of that query, not on its own
SELECT COUNT(DISTINCT user_id) AS skippers
FROM user_events
WHERE raw_5 = 1 AND raw_3 = 0
```

A skip is material when at least 5% of the users who reached the step after the skipped one skipped it (illustrative threshold). Below that, treat the skips as noise.

**Interpretations:**

| Skip pattern | Interpretation |
|---|---|
| Material skip of step 3 and still convert | Step 3 may be optional; consider making it non-blocking |
| Zero skips (perfect sequential flow) | Steps are strictly gated: any failure at one step stops all subsequent steps |
| Users skip backward (complete step 5 then step 3) | Multi-session flow or unclear step ordering |
| Conditional step (some users skip it by design, such as identity checks for existing customers) | Not a leak. Analyse the users who skip it by design as their own segment, and read the funnel for each group on its own |

**Conditional steps:** some steps are skipped by design, for example identity for existing users. Never recommend making a required safety, identity or compliance step optional, whatever the skip share. Analyse the users who skip it by design separately from the users who must complete it, and take any change to such a step to your own risk or compliance owner.

**Action:** where a material share (the 5% illustrative threshold above) of successful users skipped a step, test making it optional (never a safety, identity or compliance step) and compare conversion against a control that keeps it.
