# Adapter: Microsoft 365 (stakeholder-map)

Use this file when your stack profile names Microsoft 365 or one of its apps (Word, Excel, Teams, Outlook, SharePoint, OneDrive) for the org chart, the roster and the project brief. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can read Word documents and Excel workbooks, read the members of a Teams team or a group, and create files in SharePoint or OneDrive. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading needs no confirmation. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. With no connector or no access, use section 3. A missing connector never stops the skill.

## 2. Read the roster and place the map

**Roster (Setup and question 3).** Read the org chart, project brief or roster from the Word, Excel or PowerPoint file the PM names. If the PM names a Teams team or a group, read its member list. Do not read mailboxes, personal calendars or chats to guess influence. Everything about power, interest and stance comes from the PM, as SKILL.md says. Mark anyone you infer as "inferred".

**Sensitive output.** The map holds stance and concern notes about named people. Recommend a private OneDrive folder, or a SharePoint location with a short access list. Do not put it in a shared channel or a wide team library. The PM decides, and the choice is recorded in one line.

**Output as a table.** The stakeholder list has one row per person. If the PM wants to keep it as a register, offer an Excel table with the columns of the output template, and show it first.

**Engagement calendar (Full plan).** The skill lists dated steps and does not book meetings or send messages. The PM books the meetings in Outlook, and writes the messages. Offer a draft message in chat if the PM wants one, and send nothing.

## 3. If there is no connector or no access (paste or upload)

- Ask for the roster as a pasted list (name, role, team), or an uploaded .xlsx or .docx.
- With no list, infer likely stakeholders from the initiative and mark them as inferred, as SKILL.md says.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document or PowerPoint outline)

Offer once at the end. Recommend a Word document (.docx) beside the source files if there are any. The PM picks the format and the place, and the choice is recorded in one line in the output.

**Connector.** If the session can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library for team work, a personal OneDrive folder for drafts). Create the file from the markdown, never overwrite an existing one (put the date in the name, for example `stakeholder-map-[YYYY-MM-DD].docx`), and return the link.

**Shell.** Write the markdown to a file. If `pandoc` is installed, run `pandoc file.md -o file.docx` (or `-o file.pptx` for a slide outline). Otherwise, if python-docx is installed, save this as `md2docx.py` and run `python3 md2docx.py file.md file.docx`. Bold markers come out as plain text.

```python
import re, sys
from docx import Document
doc = Document()
rows = open(sys.argv[1], encoding="utf-8").read().splitlines()
cut = lambda r: [c.strip() for c in r.strip().strip("|").split("|")]
i = 0
while i < len(rows):
    t = rows[i]
    if t.startswith("#"):
        n = len(t) - len(t.lstrip("#"))
        doc.add_heading(t[n:].strip(), min(n, 4))
    elif t.startswith("|") and i + 1 < len(rows) and set(rows[i + 1].replace("|", "").strip()) <= set("-: "):
        head, i = cut(t), i + 2
        tb = doc.add_table(rows=1, cols=len(head))
        tb.style = "Table Grid"
        for j, h in enumerate(head):
            tb.rows[0].cells[j].text = h
        while i < len(rows) and rows[i].startswith("|"):
            new = tb.add_row().cells
            for j, c in enumerate(cut(rows[i])[:len(head)]):
                new[j].text = c
            i += 1
        continue
    elif re.match(r"\s*[-*] ", t):
        doc.add_paragraph(re.sub(r"^\s*[-*] ", "", t), style="List Bullet")
    elif t.strip():
        doc.add_paragraph(t)
    i += 1
doc.save(sys.argv[2])
```

**Neither.** Give the markdown in chat. The PM pastes it into Word, applies heading styles, and turns each table into a Word table with Insert, Table, Convert Text to Table using the pipe character.
