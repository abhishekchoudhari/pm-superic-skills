# Adapter: Microsoft 365 (email, chat, meeting notes and tracker workbook)

Use this file when your stack profile names Microsoft 365 for email, chat, meeting notes and the tracker. `SKILL.md` uses capability words only. Each section below holds the tool steps for one part of the skill and says where they are used.

The interactive part (sections 1 to 6) works through a Microsoft 365 connector in the session. The scheduled part (sections 7 and 8) runs without the assistant open. Section 3b sets the ask-before-write rule, section 9 is the paste mode fallback and section 10 covers saving the output.

## 1. Connection check (used by SKILL.md, Phase 0, Step 1)

Check what the session offers, in plain terms. Do not guess the names of connector functions and do not invent them. Read the connector's own tool list and pick the tool whose description matches the capability you need.

| Capability needed | What to look for |
|---|---|
| Mail | Search mail by sender domain or address and date range, and read one thread |
| Chat | List messages in a Teams channel or chat, and read one thread |
| Meeting notes | List files in a SharePoint or OneDrive folder, and read one document or notebook page |
| Tracker | Read the rows of an Excel table, write cells in a range, add rows to a table |

Run one light read on mail and one on the tracker table. If both work, continue. If a capability is missing, say which one in plain words (for example "I have no way to read Teams messages in this session") and switch that source to paste mode (section 9). Do not stop the whole run for a missing chat or notes capability. If no Microsoft 365 connector is present, say so once and use paste mode for everything.

Setup help when the connector is missing: tell the PM to add or turn on a Microsoft 365 connector in the settings of the assistant they are using, sign in with their work account, and re-run the skill. A tenant admin may need to approve the connector first (see section 8).

## 2. Mailbox query (used by SKILL.md, Phase 3, Steps 1 and 3)

**Company domain (Phase 0, Step 2).** Take it from the address of the signed in mailbox. If the connector does not show it, ask the PM once. Record it as `own_domain` in the config.

Search the mailbox for mail from each Vendor domain inside the lookback window (`scan_lookback_days`, the PM's value). For an Internal team or Person reached by email, search by the address or alias instead of the domain.

- Bootstrap: sender domain, received within the last `scan_lookback_days` days, apply `focus_contacts` and `focus_keywords` if set. Cap 30 threads per initiative.
- Incremental: the same search plus received after `last_sync`. Cap 20 per run, log the skipped count.
- Also search Sent Items to the same domain, so your own replies and nudges are visible. Without them the time since your last reply cannot be worked out.

Read subject lines and sender metadata only during discovery. Read bodies only after the gates in `SKILL.md` rule 11.

## 3. Adding and changing rows (used by SKILL.md, Rules 4, 9 and 12)

Ask first (section 3b) before any write in this section.

- Read the whole table once (header row plus body) and match rows by the Source column ID, never by row position.
- To add rows, find the first empty row of the table, then write all new rows in one explicit range write, or add them to the table in one call. Never add rows one at a time.
- To change a row, write only the cells in Latest Update, Risk Score, Risk, Action Pending On and Last Updated (rule 12), as one batch per initiative.
- Find columns by their header text, not by position. The 15 headers are in `references/schema.md`.

## 3b. Ask before writing (interactive mode)

Reading is free. Before the first action of each type below, show what you will do and wait for the PM's yes. One yes covers that action type for the rest of the session. A different type asks again. If the PM says no, return the proposed rows in paste mode format (section 9) and write nothing.

| Action type | Show before asking |
|---|---|
| Write rows (add or change rows, add `tblConfig` rows) | The proposed rows table, the workbook and tab names, how many rows are new and how many change |
| Create a workbook | The name, the library or folder, the tab names |
| Create a flow | The trigger time, the sources (domains, channels, folder), the account that runs it, the address that gets the summary |
| Send an email (a test run of the flow, or any summary sent from this session) | The recipient and the subject |

Scheduled mode is set up only after the PM approves the flow as shown in the row above. After that, each scheduled run does only what the approved flow says. A change to its sources, recipient or schedule asks again.

## 4. New tracker workbook (used by `references/new-initiative.md`, Step 4)

Ask first (section 3b) before creating the workbook.

Source prefixes for the Source column: `Outlook` for mail, `Teams` for chat, `Notes` for meeting notes.

Steps for a new tracker:

1. In a SharePoint document library or a OneDrive for work folder, create a workbook named after the program of work (not on a local disk: the scheduled flow can only reach cloud files).
2. Create one tab per initiative. Name the tab after the initiative (this is the `Tracker Tab` value in the config table).
3. On each tab, write the 15 headers from `references/schema.md` in row 1 and turn the range into an Excel table (any table name).
4. Add a `_Config` tab with a table named `tblConfig` and a `_Settings` tab (section 7, step 1 lists the columns and keys).
5. Share the workbook link with the PM. Record it in the config file by name, not in chat.

Tracker link format: the workbook's share link from the library or folder.

## 4b. Chat and meeting notes (used by SKILL.md, Setup and Phase 3)

- **Chat:** read the listed Teams channels or chats. For an Internal team, the channel name is the match key. For a Person, the chat name is. Read the root message and its replies as one thread, the last message first. Use `Teams` as the Source prefix and the thread root message ID as the ID. If the connector cannot read chat, the PM pastes the thread and the prefix is `Chat` with the thread date as the ID.
- **Meeting notes:** if notes live as Word files in a SharePoint or OneDrive folder, list the files changed since `last_sync`, open one at a time and read only the action lines. If notes live in OneNote and the connector can read pages, treat one page as one note. Use `Notes` as the Source prefix and the file or page ID as the note ID. Otherwise the PM pastes the notes.
- **Calendar (optional):** to find meetings where a counterpart attended, list events in the lookback window and match attendee names to the config. Read titles and attendees only.

## 5. Adding an initiative to a running scheduler (used by `references/new-initiative.md`, Step 5c)

1. Create the initiative tab and its table (section 4, steps 2 and 3).
2. Add one row per counterpart to `tblConfig`: Initiative, Tracker Tab, Counterpart, Type, Match Keys, Team Context, Deadline, Contract or SLA date, Active.
3. If the new counterpart uses a domain, channel or folder the flow does not yet search, add it to the matching list in the flow (section 7, steps 3 to 5).

The Office Script needs no change.

## 6. Formatting (used by SKILL.md, Phase 3, Step 5)

Formatting is applied by hand or by an Office Script of your own, never inside a sync. Use the dropdown lists, text colours and number formats in `references/formatting.md`: data validation lists on Risk, Status, Type and Action Pending On, conditional text colours on Risk and Status, number format `0.00` on Risk Score, and `DD MMM YYYY` on ETA and Contract or SLA date. The template script writes dates as text in that format.

## 7. Scheduled mode: Power Automate flow plus Office Script (used by SKILL.md, Phase 6)

### Architecture

| Part | Role |
|---|---|
| Scheduled cloud flow in Power Automate | Runs on a timer. Gathers mail, Teams messages and meeting note files, passes them as one list to the script, emails the summary |
| Office Script in the tracker workbook | Groups items into threads, applies the four gates, dedups by source ID, scores risk, writes the 15 column rows, fills the Needs review tab, returns the summary |
| Assistant | On demand only: new initiatives, config changes, offline context, review of the Needs review tab |

The script template is `office-scripts/pm-tracker.template.ts`. It makes no AI call, so no AI key is needed and none is stored. Scoring uses the dates, word lists and rules in the file, all defaults (illustrative). Replace the word lists with your team's own.

### Step 1: Prepare the workbook

1. Create the tabs from section 4.
2. `_Config` tab, table `tblConfig`, one row per counterpart, these headers: `Initiative`, `Tracker Tab`, `Counterpart`, `Type` (Vendor, Internal team or Person), `Match Keys` (comma list: the domain, channel name, chat name or notes keyword the flow sets as the match key), `Team Context` (for example "Owner A: compliance; Owner B: tech and API"), `Deadline` (`YYYY-MM-DD` or blank), `Contract or SLA date` (Vendor only), `Active` (Y or N).
3. `_Settings` tab, headers `Key` and `Value`, rows: `own_domain` (your company mail domain), `own_senders` (comma list of your own addresses and display names, so chat and internal mail are read as yours), `internal_team_name` (shown in Action Pending On), `utc_offset_minutes` (your time zone offset in minutes), `lookback_hours` (the flow interval plus an overlap, for example 26 for a daily flow).
4. Open the workbook, go to Automate, create a new script, paste `office-scripts/pm-tracker.template.ts`, save it as `pm-tracker`. Replace the placeholder relay domain in the file, or leave the list empty.

Dedup by source ID makes an overlap in the lookback window safe: an item seen twice updates its row, it does not add a second one.

### Step 2: Create the flow

Ask first (section 3b) before creating the flow, and show the table below with the PM's own sources filled in.

Create a scheduled cloud flow. Use placeholders for everything below, and keep real addresses, IDs and links in the flow's own settings, never in chat or in a shared file.

| # | Flow step | Detail |
|---|---|---|
| 1 | Trigger: Recurrence | Interval 1 day, weekdays only if you prefer, at a time before the PM starts work, in the PM's time zone. Match `lookback_hours` to the interval |
| 2 | Initialize variable `items` | Type array, empty |
| 3 | Initialize variable `cutoff` | Expression: the current time minus `lookback_hours` hours, in ISO format |
| 4 | Mail from counterparts | For each domain in your list `<domain list>` (Vendor and any mail-reached team), run an Outlook mail search for messages from that domain received after `cutoff`. Run a second search in Sent Items to that domain. Use a Select step to map each message to the item shape below, with `sourceKind` = `mail`, `matchKey` = the domain. Append the result to `items`. Set the loop to one at a time, because parallel loops can lose appended items |
| 5 | Teams messages | For each channel or chat in your list `<channel and chat list>`, run the Teams action that gets messages, keep those after `cutoff`, map with `sourceKind` = `chat`, `matchKey` = the channel or chat name, `threadId` = the root message ID. Strip markup from the body with an expression. Append to `items` |
| 6 | Meeting note files | List files in the notes folder `<notes folder>` (SharePoint or OneDrive). Keep files modified after `cutoff`. For each, read the text with the action your licence allows (a plain text read, or a Word to text conversion), map with `sourceKind` = `notes`, `matchKey` = the folder or file keyword, `threadId` = the file ID, `sentAt` = last modified. If the text cannot be read, send an empty `text`: the script sends the note to Needs review |
| 7 | Run script | Excel Online (Business), action Run script. Location, document library, file `<tracker workbook>`, script `pm-tracker`, parameter `items` = the `items` variable |
| 8 | Send an email | To `<PM address>`. Subject = the `subject` value the script returns. Body = the `summaryHtml` value, HTML on. The summary is grouped by counterpart type (Vendor, Internal team, Person), then by risk |
| 9 | Failure notice | Add a parallel branch that runs only if a step failed or timed out and emails the PM a one line notice naming the failed step |

Item shape (every field a string, empty if unknown):

```
sourceKind  "mail", "chat" or "notes"
threadId    conversation ID, root message ID, or file ID
messageId   message ID, or the file ID for a note
matchKey    the domain, channel or chat name, or notes keyword from _Config
from        sender address or display name
sentAt      ISO 8601 time sent, or last modified time for a note
subject     subject, channel name, or file name
text        message text, or note text
link        link to the item
```

If the flow editor does not accept an array of objects for the script parameter, pass the array as a JSON string, change the type of the `items` parameter to string, and parse it with `JSON.parse` on the first line of `main`. Test with a short list first.

### Step 3: Test

1. Run the flow once by hand with `lookback_hours` set to a few days. The run writes rows and sends the summary email, so it is covered by the yes for those action types in section 3b.
2. Open the workbook. Check one new row against its source: Source column ID, Type, Risk Score and Risk, Last Updated.
3. Open the Needs review tab. Each row says why the item was not written: no matching counterpart, note text not available, tracker tab or table missing, possible duplicate, or no counterpart message in the thread. Fix the config or the flow, and run again.
4. Read the summary email. Check the sections run in the order in `references/output-formats.md`.

### Step 4: What runs on each schedule

Per run, for every gathered item:

- Messages are grouped into threads. Items with no matching counterpart go to Needs review.
- The four gates run (`references/sync-rules-detail.md`, rule 11). Items dropped at a gate are counted in the summary, not written.
- Cap: 20 threads and notes per run, newest first. The skipped count is in the summary, and the rest are picked up on the next run if still inside the lookback window.
- A Source ID match updates only Latest Update, Risk Score, Risk, Action Pending On and Last Updated. A new item adds a row with all 15 columns, Type from `tblConfig`, and Contract or SLA date for a Vendor. If the table has an optional First committed column, the script copies the ETA into it once (new row, or an updated row whose cell is blank) and never overwrites it. Slippage is not computed by the script.
- Rows with no update for 14 days or more get the stale bump once, with no change to Last Updated.
- If an ETA cannot be found, the row is written with Risk `TBD` and a blank score.
- Changes are written once per tab.

What the script does not do: it makes no AI call, never sets Done or Closed, does not write the weekly Update columns, and does not write the master dashboard. Run an interactive sync for those.

### Step 5: Pausing or closing an initiative

Set `Active` to `N` on its rows in `tblConfig`. The script skips them: no scoring, no writes. Items for that initiative's match keys go to Needs review as "no matching counterpart", so also remove the key from the flow lists if you want a quiet inbox. Set `Active` back to `Y` to restart. Do not delete the config rows.

## 8. Licensing and admin checks (things to confirm, not promises)

Check each of these with your tenant admin before relying on the scheduler. Rules differ by plan and by tenant, and they change.

| Check | Why it matters |
|---|---|
| Is the Run script action in Power Automate available on your licence, and is it a premium connector for your plan? | If it is premium, the flow owner needs a plan that covers it |
| Are Office Scripts turned on for your tenant and for the flow owner? | A tenant admin controls this, and it may need a security group |
| Which of the Outlook, Teams, SharePoint or OneDrive and Excel actions you use count as standard or premium on your plan? | The flow is only as cheap or as costly as its most restricted action |
| Does a data loss prevention policy block mixing these connectors in one flow? | A policy can stop the flow from saving or running |
| Does reading Teams channel or chat messages need tenant admin consent for the flow's connection? | Without consent the Teams step fails |
| Which account runs the flow? | The flow reads mail and chat as that account, and writes the workbook as that account. A shared service account needs its own approval and its own mailbox access |
| Are there request, run time, size or daily run limits that a large initiative could hit? | A long run, a large item list or a busy mailbox can time out |
| Does the flow stop after a period of failures or inactivity? | The PM then stops getting the summary and may not notice. The failure notice in step 9 covers part of this |
| Is the workbook in a cloud library the flow account can edit, with versioning on? | The script writes in place. Versioning lets you undo a bad run |
| Where is this stored data allowed to live? | Mail and chat excerpts are written to the Needs review tab |

> Regulation check: ask your compliance owner whether copying mail and chat text into a workbook, and emailing a summary of it, is allowed for your data. This skill does not state the rule.

## 9. Paste mode fallback

If no Microsoft 365 connector is present, or one source cannot be read, the PM pastes the missing source: mail threads, Teams thread excerpts, meeting notes, or the tracker table copied from the workbook. Apply the efficiency rules, the gates and the scoring in `SKILL.md` and return the sync report with a "Proposed row changes" table in the schema's column order. Say plainly that no workbook was written. The PM pastes the proposed rows into the table, or runs the scheduled flow, which dedups by source ID.

Source prefixes for pasted items: `Mail`, `Chat`, `Notes`, each with the thread or note date as the ID when no real ID exists.

## 10. Save the output (used by SKILL.md, at the end of a sync)

The tracker workbook is the main output. The sync report stays in chat. Offer once at the end to keep a copy of the report as a Word document (.docx). The PM picks the format and the location, and the choice is recorded in one line in the report.

- **Connector route.** If the session can create files in SharePoint or OneDrive, ask for the library and folder (the tracker's own library, so the link sits beside the workbook). Create the file from the report text, never overwrite an existing file (add the date, for example `tracker-sync-[program]-[YYYY-MM-DD].docx`), and return the link with a one line note of what was written. This is a write, so ask first (section 3b).
- **Shell route.** Write the report to a markdown file. If `command -v pandoc` finds it, run `pandoc <file>.md -o <file>.docx`. Tables come out as Word tables, bold markers do not always, so say so.
- **Neither.** Give the report in chat. The PM copies it into Word or Outlook. Say that nothing was saved.

Never email the report from this session unless the PM asks, and then ask first (section 3b). The scheduled flow sends its own summary (section 7, step 2, row 8).
