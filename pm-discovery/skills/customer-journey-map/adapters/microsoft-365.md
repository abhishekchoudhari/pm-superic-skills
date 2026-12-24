# Adapter: Microsoft 365 (customer-journey-map)

Use this file when your stack profile names Microsoft 365 or one of its apps (Power BI, SQL Server, Azure SQL, Fabric, Excel, Teams, Planner, Azure Boards, PowerPoint, Whiteboard, Word) for stage counts, tickets and research. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can read a Power BI report table, read an Excel workbook, read Teams transcripts, read work items or tasks, and create files in SharePoint or OneDrive. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading needs no confirmation. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. With no connector or no access, use section 3. A missing connector never stops the skill.

## 2. Read the stage data and place the map

**Stage counts.** SKILL.md needs the number of users at each stage and the period. Read them from the table or visual the PM names in a Power BI report, or from an Excel table. For a database table in SQL Server, Azure SQL or Fabric, use `sql-queries` (Analytics plugin) for the T-SQL, or ask the PM to paste the result. Write the source and the period in the Data line of the output.

**Evidence for emotions and pains.** Read interview transcripts (Teams meeting transcripts, or Word, OneNote and Loop pages), support tickets (Azure Boards work items, Planner tasks, or an Excel export) and survey answers (Forms results opened in Excel). SKILL.md scores an emotion only from evidence, so keep the short source for each quote or ticket.

**An existing map.** If it is a Word page, a PowerPoint deck or a Whiteboard, read its text. Reuse the stage names unless the PM changes them.

**Visual version.** SKILL.md says to paste the table into a whiteboard or slide tool. With Microsoft 365, recommend one PowerPoint slide with the stage table, or a Whiteboard with one column per stage. Create it only after the PM says yes, and put the "assumed" labels on the slide too.

## 3. If there is no connector or no access (paste or upload)

- Ask for the stage counts and period as a pasted table, or an uploaded .xlsx or .csv.
- Ask for pasted quotes, ticket lines or survey rows for the evidence.
- With no data, build the map from the PM's description and mark every emotion "assumed", as SKILL.md says.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document or PowerPoint outline)

Offer once at the end. Recommend a Word document (.docx) beside the source files if there are any. The PM picks the format and the place, and the choice is recorded in one line in the output.

**Connector.** If the session can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library for team work, a personal OneDrive folder for drafts). Create the file from the markdown, never overwrite an existing one (put the date in the name, for example `journey-map-[YYYY-MM-DD].docx`), and return the link.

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
