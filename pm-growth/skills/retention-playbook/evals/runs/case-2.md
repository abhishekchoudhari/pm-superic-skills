# Run: case 2 (thin request)

Depth: one unknown drop point suggests Quick plan, so the menu is skipped. Quick plan leaves out lifecycle messages for every stage, the win-back ladder, recovery and a full experiment table.

One question with no safe default (Q3): what is the retention metric now, and its baseline? I recommend asking it before building, because the holdout size and the stop rule depend on it.
Other defaults used, all illustrative: drop point unknown (assumed, flagged), segment all users, core action weekly, no save flow, email only.

PM: "Go ahead on defaults."
Recorded: plan built on defaults for Q1 to Q5, owner: PM (name to add).

# Retention plan: [your app]
**Drop point:** assumed, early (no repeat in first 30 days, illustrative). Gap. Recommend `retention-diagnostics` (Analytics plugin).
**Segment:** all users (default).
**Depth:** Quick plan. **Decision owner:** PM, name to add.

| Play | Drop point | Segment | Primary metric | Baseline | Target | Holdout | Stop rule |
|---|---|---|---|---|---|---|---|
| Habit reminder on the trigger day | Early (assumed) | All users | Repeat use of core action at day 30 | Unknown, gap | Not set until baseline known | Size: 16 x p x (1 minus p) / d squared per arm, p = baseline, d = smallest effect worth building. Cannot be filled yet. | Written before launch: stop if not above holdout at the planned end |

Habit loop: trigger a weekly reminder on the day of the core action (default); routine the core action; reward the visible result in the same session; investment saved data the user owns.
Gaps: baseline, drop point, segment, cadence, message cap (three a week, illustrative), holdout size.
