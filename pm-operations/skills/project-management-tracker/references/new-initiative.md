# Adding a new initiative (Path A)

Use this when the PM adds an initiative. The config file (see config-template.md in the library) holds the initiative data; the 15 column tracker schema is in `references/schema.md`; formatting is in `references/formatting.md`.

### Step 1: Initiative details

Ask in one batch: the name (offer to derive one from recent mail: external domains in the `scan_lookback_days` window, grouped by vendor with thread counts); the counterparts, each with a type (Vendor, Internal team or Person); what "done" looks like; a target deadline (optional); existing tracker sheet or data, or start fresh.

### Step 2: Counterparts

For each counterpart, confirm the type and how to find it. A Vendor is found by email domain: confirm or derive it, and ask whether to watch specific contacts or the whole domain. An Internal team is found by team name and, if used, a chat channel or mailing alias. A Person is found by name and address or chat handle. For all types, ask for optional focus keywords or subject lines. For a Vendor, optionally ask for a contract or SLA date to record (it is stored, not scored).

### Step 2b: Owners on your side

Ask who owns each topic area or counterpart track (first name and what they own, for example "Owner A: compliance; Owner B: tech and API"). If the PM is the only owner, record that. Store one `teamContext` string per initiative. Ask once per initiative when adding several. The string goes into every scoring prompt so SPOC detection uses the real team structure.

### Step 3: Import existing data (optional)



| Input | What to do |
|---|---|
| Sheet link | Read all rows, show a column mapping preview, confirm before writing. Add missing columns without touching existing ones |
| Pasted rows or CSV | Parse, show a preview, confirm before writing |
| Rough notes | Extract tasks, statuses, ETAs and SPOCs. Create rows with `manual_import` in the Source column and a Type for each counterpart. Preview and confirm |

Write imported rows with today's date in the current week's Update column and `manual_import` in the Source column, so they are distinguishable from email rows.

### Step 4: Create or connect the tracker sheet


- Connecting: read the structure, check the 15 columns in `references/schema.md`, ask before adding any missing column, never delete or move existing ones.
- Creating: make a sheet named after the initiative, name the first tab `Open Items` (or the `sheetTab` value, because the format step matches by tab name), write the 15 headers from `references/schema.md` in row 1, and share the link with the PM. Note the sheet ID for config. Dropdowns and colours come from the format step (`references/formatting.md`).

### Step 5: Update config


- 5a. Add the initiative to the config file with the fields from Steps 1, 2 and 2b, including each counterpart's type and `teamContext`.
- 5b. Add a row to the master dashboard (columns in `references/schema.md`). If skipped, the scheduler creates the row on the first sync without the display name or link.
- 5c. If the scheduler is running, add the initiative to the config tab and run the add and format steps (`adapters/`). The script itself needs no change. If there is no scheduler yet, go to Phase 6.

Tell the PM: "Initiative added. The next scheduled sync, or a manual one, will scan the last N days of email, chat and meeting notes and fill the sheet."
