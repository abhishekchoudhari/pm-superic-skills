# Adapter: Google Workspace (email and tracker sheet)

Use this file when your stack profile names Google Workspace for email, meeting notes and the tracker sheet. `SKILL.md` uses capability words only. Each section below holds the tool steps for one part of the skill and says where they are used.

## 1. Connection check (used by SKILL.md, Phase 0, Step 1)

### Connection check

Silently attempt a lightweight Google Workspace MCP call (`get_profile`). If the connection fails or is not configured, tell the PM which tool is missing and offer paste mode (SKILL.md Phase 0, Step 1), then output:

> "Google Workspace MCP is not connected. This skill requires it to read Gmail and write to Google Sheets.
>
> **Setup instructions:**
> 1. Add a Google Workspace connector or MCP server in the settings of the assistant you are using
> 2. Authenticate: follow the OAuth2 flow that opens in your browser
> 3. Verify your Gmail account is connected
> 4. Re-run this skill once setup is complete"

If the connection fails, tell the PM which tool is missing and offer paste mode (SKILL.md Phase 0, Step 1).

## 2. Mailbox query syntax (used by SKILL.md, Phase 3, Steps 1 and 3)

Email threads from a Vendor domain, within the lookback window. For an Internal team or Person reached by email, use `from:<address or alias>` in place of the domain:

**Gmail query:** `from:@<vendor_domain>` within the last `scan_lookback_days` days (the user's chosen value - do not override it). Apply `focus_contacts` and `focus_keywords` filters if set. Cap at 30 threads per initiative.

Email threads with activity since the last sync:

**Gmail query:** `from:@<vendor_domain> after:<last_sync_timestamp>`. Apply focus filters if set. This query returns only threads with new activity since the last sync - no additional delta logic needed. Cap at 20 threads per run; log skipped count if cap is hit.

## 3. Adding rows (used by SKILL.md, Rule 9)

**Rule 9 - Never use `append_sheet_values` to add new rows.**
`append_sheet_values` fails with a protobuf serialization error in this MCP server. To add a new row: first call `get_sheet_values` on column A to find the last occupied row, then write with `update_sheet_values` using an explicit range (e.g. `A11:O11`, the 15 columns in `references/schema.md`).

## 4. New tracker sheet (used by `references/new-initiative.md`, Step 4)

Mail source prefix for the Source column: `Gmail`.

Tool steps for a new sheet:

1. Use `create_spreadsheet` to create a new Google Sheet named after the initiative
2. Rename the default tab from "Sheet1" to `Open Items` (or whatever the user sets as `sheetTab`)
   - Apps Script `formatAllSheets()` matches by tab name and will silently fail if it finds "Sheet1"

Dropdowns and conditional formatting must be applied via Apps Script `formatAllSheets()` - MCP cannot set data validation or conditional format rules. Headers, the seven statuses and the colours are in `references/schema.md` and `references/formatting.md`; the script matches them.

Tracker link format: `https://docs.google.com/spreadsheets/d/<sheetId>`.

## 4b. Chat and meeting notes (used by SKILL.md, Setup and Phase 3)

Source prefixes for the Source column: `Gmail` for mail. Chat prefix: the chat tool's name, if one is connected.

- **Chat:** the interactive skill has no chat connection in this toolset. If your stack profile names none, use paste mode for chat: the PM pastes the thread or channel excerpt, and the skill reads it as in SKILL.md rules 1 and 11. Use `Chat` as the Source prefix for pasted chat, with the thread date as the ID. The scheduled script can read chat itself when the Chat API is allowed (section 7, Step 4).
- **Meeting notes:** if the notes live in Google Docs, find them with Drive `search_files` (name or folder), read one note at a time with the Docs `read_doc` call, and read only the action lines. Use `Notes` as the Source prefix and the document ID as the note ID. Otherwise the PM pastes the notes. The scheduled script reads notes from a listed Drive folder (section 7, Step 4).
- **Calendar (optional):** to find which meetings had a counterpart as attendee, list events in the lookback window and match attendee names to the config. Read titles and attendees only.

## 5. Adding an initiative to a running scheduler (used by `references/new-initiative.md`, Step 5c)

If the Apps Script scheduler is already running:
1. Open the Master Dashboard Google Sheet and go to the `_Config` tab.
2. Add a row: Initiative (key name, no spaces), Sheet ID, Sheet Tab, Focus Contacts (comma-separated), Team Context, Deadline (YYYY-MM-DD or blank), Lookback Days, Description, Active.
3. Go to the `_Counterparts` tab and add one row per counterpart: Initiative (must match column A of `_Config`), Counterpart, Type (`Vendor`, `Internal team` or `Person`), Owner (first name on your side), Email Domains or Addresses, Chat Space IDs (optional), Notes Folder ID (optional), Contract or SLA Date (Vendor only, optional), Focus Keywords (optional), Active.
4. In the Apps Script editor, edit `addNewInitiativeSetup()`: set `initiativeName` to match the value in column A exactly.
5. Run `addNewInitiativeSetup()` to initialise sync timestamps and validate the sheet.
6. Run `formatAllSheets()` to apply headers, dropdowns, and conditional formatting to the new sheet.
7. Run `runDryRun('<initiative name>')` and read the log before the next scheduled run.

No changes to `pm-tracker.gs` are needed: the script reads both tabs at the start of every run.

## 6. Formatting (used by SKILL.md, Phase 3, Step 5)

Formatting is applied via Apps Script `formatSheet()` - not via MCP (which is values-only).

## 7. Scheduler setup (used by SKILL.md, Phase 6)

### Automation architecture

Apps Script is the scheduler. It runs on Google's infrastructure with no dependency on the assistant being open. It makes no AI call: it extracts task, owner, ETA and status with simple rules, scores risk with the scale in `SKILL.md`, and sends anything it cannot parse to a `Needs review` tab.

| Layer | Role | When |
|-------|------|------|
| Apps Script (rules only) | Reads Gmail, Chat (optional) and meeting notes in Drive. Writes columns 1 to 15 and the weekly column. Sends the daily summary email. Updates the master dashboard | Daily, on the triggers |
| The interactive skill | Finishes the `Needs review` items, sets up initiatives, deep analysis, offline context | When you invoke it |

### Step 1: Prerequisites

Before deploying, have ready:
1. `MASTER_SHEET_ID` for the Master Dashboard.
2. For each initiative: `sheetId`, `sheetTab`, `focusContacts`, `teamContext`, `initiativeDeadline` and `scan_lookback_days`. These go in the `_Config` tab, not in code.
3. For each counterpart: type (Vendor, Internal team or Person), your-side owner, email domains or addresses, and optionally chat space ids, a meeting notes folder id, focus keywords and (Vendor only) a contract or SLA date. These go in the `_Counterparts` tab.
4. Your own chat display name, for `PM_CHAT_NAMES`, only if you turn chat on.

No API key is needed. Do not put any key, sheet id or address in a file you share.

### Step 2: Script template

This skill ships a ready-to-use template at `adapters/apps-script/pm-tracker.template.gs`. Keep your filled-in `pm-tracker.gs` (real sheet ids and address) out of any shared folder or version control. The template holds placeholders only.

### Step 3: Fill in and deploy

1. Copy `pm-tracker.template.gs` to `pm-tracker.gs`.
2. Fill in the values at the top of the file: `SUMMARY_EMAIL`, `USER_DOMAIN`, `MASTER_SHEET_ID`, `INTERNAL_TEAM_NAME`. Set `PM_CHAT_NAMES` and `FEATURE_CHAT` only if you use chat (see Step 4). Optionally edit `COUNTERPARTS_SEED` so the first run of `setupConfigTab()` pre-fills your counterparts.
3. Go to `script.google.com`, create a new project and paste `pm-tracker.gs`. In Project Settings, set the time zone to your own.
4. Run `setupConfigTab()` once. It creates the `_Config`, `_Counterparts` and `Needs review` tabs in the Master Dashboard.
5. Edit the `_Config` and `_Counterparts` rows. Check Sheet IDs, types, owners, domains and folder ids.
6. Run `checkSetup()`. It reads only. Fix every `WARN` line in the log (unreadable folder, missing tab, chat not allowed).
7. Run `setupProperties()` once to set the first `last_sync` for each initiative.
8. Run `formatAllSheets()` once to write the 15 headers, the Type dropdown, the date formats, the other dropdowns and the colours.
9. Run `runDryRun()`. It reads every source and logs each row it would add or update, each `Needs review` item and the email it would send. It writes and sends nothing. Read the log under Executions.
10. Authorise the Gmail, Drive, Documents, Sheets and mail scopes when prompted. Run `runMorningSyncAndEmail()` once by hand, then check the sheets.
11. Run `setupTriggers()` once. It replaces this script's two triggers (morning and evening) and leaves any other trigger alone.

### Step 4: Optional sources

**Google Chat (feature flag).** Chat is off by default. To turn it on:
1. In the Apps Script editor, open Services, add the Google Chat API (identifier `Chat`, version v1).
2. Ask your Workspace admin to allow the Chat API for your account and your Cloud project. If it is not allowed, the first chat call fails, the script logs one `WARN` line, skips chat for that run and carries on with email and notes. Nothing else is affected.
3. Set `FEATURE_CHAT = true`, set `PM_CHAT_NAMES` to your display name, and list the space ids (for example `spaces/SPACE_ID_1`) in the `_Counterparts` tab. You must be a member of each space.
4. Run `checkSetup()` to confirm each space is readable.

If the admin does not allow it, chat stays in paste mode or interactive mode (section 4b): the PM pastes the thread and the interactive skill reads it.

**Meeting notes.** Put each counterpart's notes as Google Docs in one Drive folder and paste the folder id in the `_Counterparts` tab. The script reads Docs in that folder modified since `last_sync`, takes only the action lines, and creates one item per line. If several counterparts of one initiative share a folder, only action lines that name the counterpart are used.

### Step 5: What runs automatically

**Morning trigger:** `runMorningSyncAndEmail()` syncs all sources and sends the daily summary email.
**Evening trigger:** `runIncrementalSync()` syncs all sources and sends no email.

Per run, for each active initiative:
- Gmail: threads from each counterpart's domains or addresses since `last_sync`, through the four gates (subject keyword, relay domain, substantive counterpart, activity since `last_sync`).
- Chat (if enabled): messages in each listed space since the lookback start, grouped by thread, through the same gates.
- Meeting notes: action lines in Docs modified since `last_sync`.
- Dedup by source id across all sources (`Gmail:<threadId>`, `Chat:<threadId>`, `Notes:<docId>:<line key>`), then a wording match on open rows of the same counterpart. A match updates only Latest Update, Risk Score, Risk, Action Pending On, Last Updated and this week's Update column, and fills a blank Type. It never overwrites Task, Category, Internal SPOC, ETA or Status.
- New rows get all 15 columns: Type from the config, and for Vendor rows the Contract or SLA date if the config has one (stored, never scored).
- First committed (optional): if the sheet has a column with that header (insert it at column 16), the script copies the ETA into it once, on a new row or on an updated row whose cell is blank, and never overwrites it. A new weekly Update column never takes a column that already has a header. Slippage is not computed by the script.
- Risk Score uses the scale, weights, deadline modifier, stale bump and 3.00 cap in `SKILL.md`, plus the internal-team signal (0.2, once) for Internal team and Person rows. No ETA means `TBD` with a blank score.
- Items the rules cannot parse (conflicting status words, date wording such as "next week", or no ETA, status, commitment, ask or owner) are not written to the tracker. They go to the `Needs review` tab with the reason and an excerpt. The interactive skill finishes them.
- Caps (illustrative): 30 items per initiative on the first run, 20 later, counted across all sources. The skipped count is logged.
- `last_sync` moves forward only after a successful write.

The summary email is grouped by counterpart type (Vendor, Internal team, Person), then by risk. It also lists deadline alerts, new counterparts detected (external email domains, internal addresses with two or more threads, and chat spaces not in the config) and the number of `Needs review` items. New counterparts are announced once each. Meeting note names are not scanned for new counterparts: that is left to the interactive skill.

### Step 6: Dry run and logging

- `runDryRun()` or `runDryRun('<initiative name>')` reads everything and writes nothing: no sheet write, no property change, no email. Set `DRY_RUN_DEFAULT = true` to make triggered runs dry too.
- Every log line has the form `[LEVEL] scope: message`, with a `[DRY]` prefix in a dry run. Each row decision is one line (`NEW`, `UPDATE`, `REVIEW`, unchanged). Each initiative ends with one line: scanned, new, updated, needs review, skipped by cap.

### Step 7: Master Dashboard sync columns

After each sync the script updates the Master Dashboard in one pass:
- Last Sync (Script) (col H), New (Last Run) (col K), Updated (Last Run) (col L).
- Open HIGH, Open MEDIUM, Open LOW (cols D to F), recounted from the tracker sheet after every sync.

Match initiative rows by Sheet ID (col I), exact string match. Never match by display name. If the `Sheet ID` column is missing, the script logs a warning and skips the update. A missing row is created without the display name or link.

### Step 8: Pausing or closing

To stop scanning an initiative without losing its history, set `Active` to `N` on its `_Config` row. To stop one counterpart, set `Active` to `N` on its `_Counterparts` row. The next sync skips it. Do not delete the `_Config` row: that orphans the master row and the tracker data.

### Limits

| Limit | What it means | What to do |
|---|---|---|
| Chat API needs a Workspace admin to allow it | Without that, the chat call fails and chat is skipped | Keep chat in paste mode or interactive mode |
| Chat reads only spaces you belong to | Spaces you cannot open log a `WARN` | List only spaces you are in |
| Rules, not AI | Task, owner, ETA, status and tone come from keyword and date patterns. Date wording such as "next week" is not read | Finish the `Needs review` tab with the interactive skill |
| Owner (Internal SPOC) | Taken from the Team Context topic words, else the counterpart's Owner, else `Unknown` | Keep Team Context lines short, for example `Owner A: compliance; Owner B: tech` |
| A source id belongs to one initiative | The first initiative that claims a thread or note in a run keeps it | List each counterpart in one initiative |
| Run time | Apps Script stops a run after about 6 minutes (illustrative) and Gmail, Drive and Chat have daily quotas | Keep the caps, split large initiatives, use `Active = N` to pause |
| Sheet formulas | Changed rows and the weekly column are rewritten as values | Keep formulas outside columns 1 to 15 and the weekly column |
| Time zone | Dates use the project's script time zone | Set it in Project Settings |
