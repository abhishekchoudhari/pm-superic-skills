# Sync rules: implementation detail

`SKILL.md` states each efficiency rule in one line. This file holds the detail that applies when the scheduler script does the work. Rule numbers match `SKILL.md`.

## Rule 9: adding rows

Never use an append call. Find the last occupied row first, then write the new row to an explicit range. The tool steps are in `adapters/`.

## Rule 10: master sheet matching

The master dashboard has a `Sheet ID` column. Match initiative rows by exact string match of that column against the initiative's sheet ID. Never match by display name: a display name and a config key can differ and will not match. Interactive syncs and the scheduler both write the same `Last Sync (Script)` column.

## Rule 11: four pre-analysis gates

Applied in order before any thread reaches the AI. All are free, no AI call.

1. Subject keyword gate. Drop threads whose subject matches maintenance, out-of-office, undelivered-mail or other automated patterns (the pattern list is at the top of the scheduler script).
2. Relay domain gate (email only). A message relayed through a mail security gateway is not a genuine vendor message. The relay domain list is at the top of the scheduler script.
3. Substantive counterpart gate. For a Vendor, the thread must start with a vendor message, or contain two or more genuine vendor messages. This stops internal threads where a vendor replied once as a CC. For an Internal team or Person, the thread or note must name an owner, a date or an ask. This stops chat banter and notes with no action lines.
4. Activity gate. The thread or note must have activity since `last_sync`.

## Rule 12: three tier deduplication

Before adding a row:

1. Source ID exact match (email thread, chat thread or note). Parse the ID from the Source column and compare. On a match, update only Latest Update, Risk Score, Risk, Action Pending On and Last Updated. Never overwrite Task, Category, Internal SPOC, ETA or Status: the PM may have edited them. If the optional First committed column is blank and the row has an ETA, copy the ETA into it once; never change a filled First committed.
2. Semantic fallback, only if no thread ID matches. Ask the AI whether the subject and context duplicate an existing task. It handles `Re:` and `Fwd:` prefixes, paraphrase and cross-initiative duplicates. If the AI call fails, treat the thread as new.
   A scheduler script with no AI step skips this tier. It instead compares the normalised task text and the counterpart, and sends a match with a different source ID to its review list instead of adding a row.
3. New row. If neither tier matches, add the row with every field from the scoring call.

## Rule 13: initiative data lives in the config tab

Sheet IDs, counterparts and their types, vendor domains, channels, deadlines and team context live in the `_Config` tab of the master dashboard. The script holds only values that never change per initiative (column indices, endpoints). A new per-initiative field gets a new `_Config` column, read when initiatives load. Never add a hardcoded constant for initiative data.

## Rule 14: formatting stays out of the sync path

The format step makes several sheet calls per initiative. Run it on demand, a few times a month. The sync functions never call it.

## Rule 15: status vocabulary

Rationale: every status appears in the dropdown, the scoring prompt, the summary email and the colour rules, so each new one multiplies the maintenance. The list and the Done versus Closed split are in `schema.md`.
