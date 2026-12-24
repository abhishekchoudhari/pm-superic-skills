# Efficiency rules in full

These 15 rules apply to every phase of a sync. Rule numbers match SKILL.md. Detail for rules 9 to 15 is in `references/sync-rules-detail.md`. Caps and limits are defaults (illustrative).

| # | Rule |
|---|---|
| 1 | Read from the most recent message backwards, in email and in chat. Stop as soon as Task, SPOC, ETA and Status are filled, or after 10 messages (illustrative). Fields still missing are written `Not enough context`. A meeting note counts as one message: read its action lines (an owner, a date or an ask) and skip the rest. |
| 2 | On incremental runs, read the last message only. Go back (up to 10) only if it leaves a changed ETA or status unclear. |
| 3 | The query `after:<last_sync>` on each source (mailbox, chat, notes folder) is the delta. Add no extra change detection. |
| 4 | Accumulate all cell changes and write once per initiative in a single batch. Never write cell by cell. |
| 5 | On incremental runs, read only the source ID (Source column) to match threads and notes to rows. Load a full row only for the offline conversation check. |
| 6 | Caps (illustrative): 30 threads and notes per initiative at bootstrap, 20 new ones per incremental run, counted across all sources. Log the skipped count and process the rest next run. |
| 7 | Discovery scans read subject lines, channel names and sender metadata only, never bodies. |
| 8 | Never read past 10 messages on your own. Go deeper only when the PM asks, for that line item. |
| 9 | Add rows with an explicit range write, never an append call; find the last occupied row first (steps in `adapters/`). |
| 10 | Match master sheet rows by Sheet ID, never by display name. |
| 11 | Four free gates before the AI sees a thread or note: subject keyword, relay domain (email only), substantive counterpart, activity since `last_sync`. Substantive: a Vendor thread starts with a vendor message or has 2 or more; an Internal team or Person thread or note names an owner, a date or an ask. |
| 12 | Dedup in three tiers: source ID, then semantic match, then new row. On a source ID match update only Latest Update, Risk Score, Risk, Action Pending On and Last Updated; never overwrite Task, Category, Internal SPOC, ETA or Status. |
| 13 | Initiative data (sheet IDs, counterparts, domains, channels, deadlines, team context) lives in the config tab, not in code. |
| 14 | Formatting and validation run on demand, never inside a sync. |
| 15 | The seven statuses are the only vocabulary. Paused or blocked work keeps its status, with the reason in Latest Update. `Done` means complete and accepted, and rolls up to delivery metrics. `Closed` means no further action (deferred, won't fix, duplicate, superseded) and does not. |


