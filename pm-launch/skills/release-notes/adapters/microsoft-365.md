# Adapter: Microsoft 365 (release-notes)

Use this file when your stack profile names Microsoft 365 or one of its apps (Azure Boards, Planner, Word, SharePoint, Teams, Outlook) for tickets and the changelog. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can read work items from Azure Boards or tasks from Planner, and read Word files in SharePoint. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading is fine without asking. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. If there is no connector, or the account has no access, use the paste or upload route in section 3. A missing connector never stops the skill.

## 2. Tool steps (SKILL.md Steps 1 to 6)

**Read the raw material (Step 1).**

| Where it lives | How to read it |
|---|---|
| Azure Boards | Work items closed in the release, by iteration, area or query the PM names: ID, title, type, description, state, tags, linked PRD. |
| Planner | Completed tasks of the plan: title, bucket, notes. |
| Word or Excel changelog | The rows or list the PM names. |
| Commit log | Ask the PM to paste it. Microsoft 365 does not hold it. |

Read every item in the set, and say if you read fewer than the set holds (illustrative cap: 150 items). Work items often hold internal wording and codenames. Rewrite them in the user's words, as Steps 3 and 5 say. Never copy internal wording, IDs or codenames into the notes.

**Traceability.** Keep the entry to ID list in the Traceability section of the output only. Use the work item ID or the Planner task title as the key.

**Publish.** The skill produces text. Posting the notes to a Teams channel, an Outlook message to customers or a SharePoint news item is a send, so show the final text and wait for a yes, with the audience the PM names.

## 3. If there is no connector or no access (paste or upload)

- Ask the PM to paste the ticket titles and descriptions, or upload an .xlsx or .csv export, and the version and audience.
- A ticket that is unclear gets a bracketed (check) placeholder, as in Step 1.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document)

Offer once at the end. Recommend a Word document (.docx) saved beside the source files if there are any. The PM picks the format and the location, and the choice is recorded in one line in the output.

- **Connector:** if the session can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library is the usual home; a personal OneDrive folder suits drafts). Create the .docx from the markdown, never overwrite an existing file (add the date, for example `release-notes-[version]-[YYYY-MM-DD].docx`), and return the link with a one-line note of what was written.
- **Shell available:** write the markdown to a file. If `command -v pandoc` finds it, run `pandoc <file>.md -o <file>.docx`: pipe tables become Word tables and `#` headings become heading styles. Otherwise, if python-docx is installed (`python3 -c "import docx"`), save the script below as `md2docx.py` and run `python3 md2docx.py <file>.md <file>.docx`. Bold markers and fenced blocks come out as plain text, so say so.
- **Neither:** give the markdown in chat. Tell the PM to paste it into a new Word document, apply heading styles, and turn each table with Insert, Table, Convert Text to Table using the pipe character as the separator.

```python
import re, sys
from docx import Document
d, L, i = Document(), open(sys.argv[1], encoding="utf-8").read().splitlines(), 0
while i < len(L):
    s = L[i]; i += 1
    if s.startswith("#"): d.add_heading(s.lstrip("#").strip(), min(len(s) - len(s.lstrip("#")), 4))
    elif s.startswith("|"):
        rows = [s]
        while i < len(L) and L[i].startswith("|"): rows.append(L[i]); i += 1
        rows = [[c.strip() for c in r.strip().strip("|").split("|")] for r in rows if not set(r) <= set("|-: ")]
        t = d.add_table(rows=len(rows), cols=len(rows[0])); t.style = "Table Grid"
        for r, row in enumerate(rows):
            for c, v in enumerate(row[:len(rows[0])]): t.cell(r, c).text = v
    elif re.match(r"\s*[-*] ", s): d.add_paragraph(re.sub(r"^\s*[-*] ", "", s), style="List Bullet")
    elif s.strip(): d.add_paragraph(s)
d.save(sys.argv[2])
```
