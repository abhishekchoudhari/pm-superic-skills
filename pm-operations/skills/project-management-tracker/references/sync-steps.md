# Scan and sync steps in full

Use this for the detail of bootstrap, incremental sync, weekly update columns, last sync and new counterpart detection. Efficiency rules, gates and the statuses are in SKILL.md; scoring is in `references/risk-scoring.md`; the column schema is in `references/schema.md`.

Pick the mode. **Incremental** if the tracker sheet has at least one data row and `last_sync` is set for this initiative. Otherwise **bootstrap**.

### Step 1: Bootstrap (first run only)

- Query: email threads from each Vendor domain, chat threads from each Internal team channel or Person, and meeting notes that name the counterpart, all in the last `scan_lookback_days` days (use the PM's value). Apply `focus_contacts` and `focus_keywords` if set. Cap 30.
- For each thread, read per efficiency rule 1.
- Extract: task description (infer from subject and body); SPOC name; ETA (any date, deadline or "by [date]"); status, chosen from the seven in `references/schema.md`; category (Ops, Feature, Compliance, Tech, Process, Testing, Certification, Risk, CX); commitments with dates; counterpart and type; last sender and date; source ID (email thread, chat thread or note) and link.
- Status inference: no owner yet is Open; agreed but unassigned is To be Picked; options being worked out is Solutionizing; work under way is In Progress; delivered and being checked is In Review; blocked work keeps its status, with the blocker in Latest Update.
- Write all rows in one batch. Fill the Source column and the Type column for every row: the source ID is the dedup key.
- Set `last_sync` to the current UTC time. The initiative is now incremental.

### Step 2: Offline conversation check (bootstrap)
 After the write, read the source ID and Status columns. If an imported row's status is ahead of what the emails show, ask:

> "'[Task]' is marked '[Status]' but the emails, chat and notes show no matching update. Was this an offline conversation? Yes (tell me what was said and I will log it), No (I will flag the row for verification), or Skip (leave it)."

### Step 3: Incremental delta sync

- Query: threads and notes with activity after `last_sync`, per source (syntax in `adapters/`), focus filters applied. Cap 20, and log the skipped count.
- Read the last message of each thread (rule 2) and the action lines of each note. Apply the gates (rule 11).
- Match on the Source column ID. Update a match, add a new row otherwise (rule 12). Write once.
- Offline check for updated rows: if the sheet Status looks ahead of the new email, read that Status cell only and ask the question in Step 2.
- Set `last_sync` to the current UTC time.

### Step 5: Formatting
 Dropdowns, colours and number formats are applied by the format step on demand, never in a sync. They are in `references/formatting.md`.

### Step 6: Weekly update column
 Find this week's `Update DD-Mon` column (headed with the Monday date; these start at column 16, or 17 when the optional First committed column is used). If it exists, overwrite the updated row's cell. If not, add a column to the right of the last Update column. Never delete or hide old Update columns: they are the history.

### Step 7: Last sync
 After a successful sync, write the current UTC time to `last_sync` for the initiative. In an interactive sync, also write it to `Last Sync (Script)` on the master row, found by Sheet ID.

### Step 8: New counterpart detection
 After syncing all initiatives, scan for counterparts active in the last `scan_lookback_days` that are in no initiative: external domains (type Vendor), and internal teams or people that recur in chat or meeting notes with an owed item. Exclude the company domain and known noise. Show the list with a suggested type (layout in `references/output-formats.md`). If the PM picks some, run Phase 2 for each. If the PM skips, save them to `suggested_counterparts` in config for Path G.
