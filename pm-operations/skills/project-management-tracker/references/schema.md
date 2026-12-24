# Schema: tracker sheet and master dashboard

One schema for every initiative sheet. `SKILL.md` points here whenever it needs a column, a status or a scheduler index.

## 1. Tracker sheet: 15 columns

One sheet per initiative. The first tab is named `Open Items` (or the `sheetTab` value in the config tab). The sheet name is the initiative name.

| Col | # | Header | Description | Written by |
|---|---|---|---|---|
| A | 1 | Task | One-line task description, extracted from the subject | Sync |
| B | 2 | Category | Ops / Feature / Compliance / Tech / Process / Testing / Certification / Risk / CX | Sync |
| C | 3 | Internal SPOC | Your-team-side person responsible, from email context and the team context string | Sync |
| D | 4 | ETA | Full date `DD MMM YYYY`, never `DD MMM` | Sync |
| E | 5 | Status | One of the seven statuses in section 2 | Sync, PM |
| F | 6 | Latest Update | One sentence: current state and what happens next | Sync |
| G | 7 | Commitments | Explicit promise with a date, for example "Counterpart to share spec by 28 Mar", else blank | Sync |
| H | 8 | Risk Score | Number with two decimals, for example `2.35` | Sync |
| I | 9 | Risk | `HIGH`, `MEDIUM`, `LOW` or `TBD` | Sync |
| J | 10 | Counterpart | Who owes you the item: the vendor name or sender domain, the internal team name, or the person's name | Sync |
| K | 11 | Source | `<source>:<id> (DD MMM YYYY)`: `<mail source>:<threadId>` for email, `<chat source>:<threadId>` for chat, `<notes source>:<noteId>` for a meeting note. The ID is the dedup key. `manual_import` or `manual_offline` for rows the PM supplied. The source prefixes are set in `adapters/` | Sync |
| L | 12 | Action Pending On | Your team name, or the vendor name, whoever must act next | Sync |
| M | 13 | Last Updated | `DD MMM YYYY HH:MM` in the account time zone. Written only when a row is added or changed | Sync |
| N | 14 | Type | `Vendor`, `Internal team` or `Person`. Set from the config when the row is added | Sync |
| O | 15 | Contract or SLA date | Optional, `DD MMM YYYY`. Used only when Type is Vendor, left blank otherwise. Stored for reference, never scored | PM, Sync |

Weekly progress columns (`Update DD-Mon`, headed with that week's Monday) start at column 16, to the right of Contract or SLA date. Old ones are never deleted or hidden.

### Optional column: First committed

| Header | Description | Written by |
|---|---|---|
| First committed | `DD MMM YYYY`. The ETA as first agreed. Set once, when the row first has an ETA, and never overwritten, even when the ETA moves. A PM edit is the only change | Sync (once), PM |

Recommended for initiatives where dates slip. Insert it at column 16, so the weekly Update columns start at 17; the scripts find it and the Update columns by header, not by position. Slippage = current ETA minus First committed, in calendar days: 0 on plan, positive when late, blank when either date is missing. For a row that existed before the column was added, the first value is the ETA on the day it was filled, so earlier slips are not counted; say so under Gaps.

### Scheduler column indices

`statusCol: 5`, `updateCol: 6`, `commitCol: 7`, `riskScoreCol: 8`, `riskCol: 9`, `counterpartCol: 10`, `sourceCol: 11`, `actionCol: 12`, `totalCols: 12`. Last Updated is column `totalCols + 1` (13) and is not counted in `totalCols`. Type (14) and Contract or SLA date (15) sit after it. Which columns and which sources a scheduler script writes is stated in its adapter. A blank Type on a row is read as Vendor. The scheduler scripts write columns 1 to 15 plus the current weekly Update column.

### Schema rules

- `riskScoreCol` is always `riskCol - 1`: Risk Score sits immediately left of Risk.
- ETA and First committed are always full dates. Risk Score has no dropdown.
- Risk and Status have a dropdown and a text colour only (no cell fill). Colours are in `formatting.md`.
- Time zone comes from the account settings, never hardcoded.
- Existing sheets: read the structure, show the column mapping, and ask before adding a missing column. Never delete or move the PM's columns.

### Counterpart types

| Type | Found by | Risk scoring |
|---|---|---|
| Vendor | Email domain | Standard scale. Optional Contract or SLA date field |
| Internal team | Team name, channel or alias | Standard scale plus the internal-team signal |
| Person | Name, address or chat handle | Standard scale plus the internal-team signal |

## 2. Status list (the only vocabulary)

`Open`, `To be Picked`, `Solutionizing`, `In Progress`, `In Review`, `Done`, `Closed`.

| Status | Meaning |
|---|---|
| Open | Raised, no owner or action yet |
| To be Picked | Agreed, waiting for someone to pick it up |
| Solutionizing | Options or design being worked out |
| In Progress | Work under way |
| In Review | Delivered, being checked |
| Done | Complete, shipped or accepted. Rolls up to delivery metrics |
| Closed | No further action: deferred indefinitely, won't fix, duplicate or superseded. Does not roll up |

Paused or blocked work keeps its current status, with the reason in Latest Update. Do not add a status. If one is truly needed, remove the one it replaces and change the scoring prompt, the dropdown and the colour rule together. The same seven values appear in the sheet dropdown, the scoring prompt, the summary email and the colour rules.

## 3. Master dashboard: one row per initiative

| Col | Header | Description | Written by |
|---|---|---|---|
| A | Initiative | Display name | Manual |
| B | Tracker Link | Link to the initiative sheet (link format in `adapters/`) | Manual |
| C | Counterparts | Comma-separated counterpart names (vendors, internal teams, people) | Manual |
| D | Open HIGH | Count of open HIGH items | Sync |
| E | Open MEDIUM | Count of open MEDIUM items | Sync |
| F | Open LOW | Count of open LOW items | Sync |
| G | Last Synced | Date of last manual review | Manual |
| H | Last Sync (Script) | Timestamp of the last automated or interactive sync. One shared column | Scheduler and interactive sync |
| I | Sheet ID | Tracker sheet ID. The lookup key, set once | Set once |
| K | New (Last Run) | Rows added in the last run | Scheduler |
| L | Updated (Last Run) | Rows updated in the last run | Scheduler |

Rules:
- Match an initiative row by Sheet ID (exact string), never by display name.
- When adding an initiative, fill A, B, C, I and set D, E, F to 0. Leave G, H, K, L blank. The scheduler fills them on the first sync. If the row is skipped, the scheduler creates it on the first run but cannot fill the display name or link.
- After an interactive sync, find the row by Sheet ID and write the timestamp to `Last Sync (Script)`.
