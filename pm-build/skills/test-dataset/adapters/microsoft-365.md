# Adapter: Microsoft 365 (test-dataset)

Use this file when your stack profile names Microsoft 365 or one of its apps (Excel, SQL Server, Azure SQL, Fabric, Word, Loop, SharePoint, OneDrive) for the schema and the dataset files. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can read a PRD from Word or Loop, read an Excel header row, read table and column definitions from a database, and create files in SharePoint or OneDrive. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading needs no confirmation. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. With no connector or no access, use section 3. A missing connector never stops the skill.

## 2. Read the schema and deliver the files

**Schema (Setup and question 2).** Take the column list from the PRD (Word or Loop), from the header row of an Excel workbook the PM names, or from the column definitions of a table in SQL Server, Azure SQL or Fabric (names, types, nullability, keys). Read definitions only. Never read rows from a live table: SKILL.md uses fake values only.

**Where the data goes.** Recommend a test or non-production location, and say so in the output header. Never load generated rows into a production database.

| Format | Microsoft 365 notes |
|---|---|
| CSV | Write it with encoding `utf-8-sig`, so Excel shows accents. Excel drops leading zeros and may turn ids or dates into other types, so open it with Data, From Text/CSV and set those columns to Text. |
| JSON | Pass it to the engineer. Excel can open it through Data, Get Data, From JSON. |
| SQL file | Write T-SQL for SQL Server and Azure SQL. A single INSERT with a VALUES list takes at most 1,000 rows, so start a new INSERT every 1,000 rows. Use 1 and 0 for bit columns, an `N` prefix on text that has non-English characters, and `SET IDENTITY_INSERT <table> ON` when you supply ids for an identity column. Keep ISO 8601 dates. |
| Python script | Save it as a file. Run it where Python is installed. Check the date and number formats in the CSV it writes. |

For Fabric or another warehouse, ask the PM which load route their data owner uses, and offer the CSV as the safest input.

**Save the files.** Put the dataset, the validation report and the quick-start guide in a SharePoint folder or OneDrive folder the PM names, with the seed and anchor date in the file names.

## 3. If there is no connector or no access (paste or upload)

- Ask for the column list as pasted text, or the PRD section.
- Give the dataset in chat for small row counts. For a large one, give the Python script and the PM runs it.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document or PowerPoint outline)

Offer once at the end. Recommend a Word document (.docx) beside the source files if there are any. The PM picks the format and the place, and the choice is recorded in one line in the output.

**Connector.** If the session can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library for team work, a personal OneDrive folder for drafts). Create the file from the markdown, never overwrite an existing one (put the date in the name, for example `test-dataset-[YYYY-MM-DD].docx`), and return the link.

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
        n = len(t), len(t.lstrip("#"))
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
