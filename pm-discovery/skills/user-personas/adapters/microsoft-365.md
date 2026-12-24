# Adapter: Microsoft 365 (user-personas)

Use this file when your stack profile names Microsoft 365 or one of its apps (Excel, Forms, Teams, Word, Power BI, SQL Server, Azure SQL, Fabric, Planner, Azure Boards, SharePoint) for research and usage data. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can open Excel workbooks and Forms results, read Word pages and Teams transcripts, read work items or tasks, read a Power BI report table, and create files in SharePoint or OneDrive. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading needs no confirmation. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. With no connector or no access, use section 3. A missing connector never stops the skill.

## 2. Read the research and place the personas

SKILL.md asks for research as a connected data source, a pasted table or an uploaded file. Read what the PM names and fill the sources table in SKILL.md.

| Research | How to read it |
|---|---|
| Interview transcripts or notes | Teams meeting transcripts, or Word, OneNote and Loop pages. For a recording only, ask the PM to export the transcript. |
| Survey export | Ask the PM to open the Forms results and use "Open in Excel", then read the workbook. |
| Support tickets | Azure Boards work items or Planner tasks the PM names, or an Excel export. |
| Usage counts | Read the table or visual the PM names from a Power BI report. For a database table in SQL Server, Azure SQL or Fabric, use `sql-queries` (Analytics plugin) for the T-SQL, or paste the result. |

Count participants once, not once per source. Keep a participant ID column when you combine sources. If usage data cannot be read, build the personas from the research alone and say so under Gaps.

> Privacy check: ask your privacy owner whether the research may be used for persona work. Do not carry names or email addresses into the personas.

## 3. If there is no connector or no access (paste or upload)

- Ask for pasted notes, or an uploaded .xlsx, .csv, .docx or .txt file for each source.
- Ask for the number of participants per source, so the sources table is right.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document or PowerPoint outline)

Offer once at the end. Recommend a Word document (.docx) beside the source files if there are any. The PM picks the format and the place, and the choice is recorded in one line in the output.

**Connector.** If the session can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library for team work, a personal OneDrive folder for drafts). Create the file from the markdown, never overwrite an existing one (put the date in the name, for example `personas-[YYYY-MM-DD].docx`), and return the link.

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
