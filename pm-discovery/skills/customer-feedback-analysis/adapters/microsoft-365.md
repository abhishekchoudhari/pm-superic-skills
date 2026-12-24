# Adapter: Microsoft 365 (customer-feedback-analysis)

Use this file when your stack profile names Microsoft 365 or one of its apps (Azure Boards, Teams, Outlook, Forms, Excel, SharePoint, Word) for the ticket system, team chat or survey export. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can read tickets from Azure Boards or Planner, read Teams channel messages, or open Excel and Forms exports. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading is fine without asking. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. If there is no connector, or the account has no access, use the paste or upload route in section 3. A missing connector never stops the skill.

## 2. Sources and publishing

**Connectivity (Step 1).** Report each source with the others:

> - Ticket system (Microsoft 365 or Azure Boards): [Connected / Not connected]
> - Team chat (Teams): [Connected / Not connected]

**Ticket system.** Use the project keys, area paths or plan names and the optional filter from the config file. A blank filter means all items in those places. Support tickets that live in a service desk tool outside Microsoft 365 need an export (section 3).

- Pass 1, metadata only: title, state, priority, created date, type. Read page by page, and stop at the cap in SKILL.md (20 pages, 2,000 tickets, illustrative). If the cap is hit, note it in the report header.
- Pass 2, deep content: for each provisional cluster, read the description and comments of up to 20 tickets (illustrative), one cluster at a time. Stop at the token limit in SKILL.md and mark clusters that have summary-only evidence.
- Treat tickets in the "new" or "to do" state as unresolved volume.

**Team chat (Teams).** For each configured channel, read the message history and the full replies for the confirmed date range. This needs the account to be a member of the team, or the PM to export the channel. If some channels cannot be read, list them and flag that coverage is partial.

**Survey.** If the survey runs in Microsoft Forms, ask the PM to open the Forms results and use "Open in Excel" to get a workbook. Required columns: `score`, `comment`, `date`. The score export is a manual upload, as SKILL.md says. It is never fetched live.

**Config file.** It is the config file (layout in `references/config-section.md`). SKILL.md calls it "the config file".

**Publish the report.** If a connector that can create files is connected, ask which SharePoint site and folder (for example "Product insights") should hold it, create the Word document from the report (section 4), and return the link. Put the link in the run log field `report_link`.

## 3. If there is no connector or no access (paste or upload)

- Tickets: ask for a CSV or Excel export of the ticket list with title, state, priority, created date, description and comments.
- Chat: ask for an export or copy-pasted text for each channel. Note the channels that are missing.
- Survey: ask for a .xlsx or .csv with `score`, `comment`, `date`.
- If the report cannot be published, it is saved locally as SKILL.md says.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document or PowerPoint outline)

Offer once at the end. Recommend a Word document (.docx) saved beside the source files if there are any. The PM picks the format and the location, and the choice is recorded in one line in the output.

**Route A: connector.** If the session has a connector that can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library is the usual home; a personal OneDrive folder suits drafts). Create the .docx from the converted markdown, never overwrite an existing file (add the date to the name, for example `voc-[topic]-[YYYY-MM-DD].docx`), and return the link with a one-line note of what was written.

**Route B: a shell is available.** Write the markdown to a file, then convert it. Keep headings and tables.

1. If `command -v pandoc` finds it: `pandoc <file>.md -o <file>.docx`. Pipe tables become Word tables and `#` headings become heading styles.
2. Otherwise, if python-docx is installed (`python3 -c "import docx"`), save this script as `md2docx.py` and run `python3 md2docx.py <file>.md <file>.docx`. Bold markers and fenced blocks come out as plain text, so say so.

```python
import re, sys
from docx import Document

lines = open(sys.argv[1], encoding="utf-8").read().splitlines()
doc = Document()
i = 0
while i < len(lines):
    line = lines[i]
    if line.startswith("#"):
        level = len(line) - len(line.lstrip("#"))
        doc.add_heading(line[level:].strip(), min(level, 4))
    elif line.startswith("|") and i + 1 < len(lines) and set(lines[i + 1].replace("|", "").strip()) <= set("-: "):
        head = [c.strip() for c in line.strip().strip("|").split("|")]
        i += 2
        table = doc.add_table(rows=1, cols=len(head))
        table.style = "Table Grid"
        for j, h in enumerate(head):
            table.rows[0].cells[j].text = h
        while i < len(lines) and lines[i].startswith("|"):
            cells = table.add_row().cells
            for j, c in enumerate(lines[i].strip().strip("|").split("|")[: len(head)]):
                cells[j].text = c.strip()
            i += 1
        continue
    elif re.match(r"\s*[-*] ", line):
        doc.add_paragraph(re.sub(r"^\s*[-*] ", "", line), style="List Bullet")
    elif line.strip():
        doc.add_paragraph(line)
    i += 1
doc.save(sys.argv[2])
```

3. If neither tool exists, say so once and give the markdown in chat.

**Route C: no connector and no shell.** Give the markdown in chat. Tell the PM to paste it into a new Word document, apply heading styles, and turn each table with Insert, Table, Convert Text to Table using the pipe character as the separator.
