# Adapter: Microsoft 365 (opportunity-solution-tree)

Use this file when your stack profile names Microsoft 365 or one of its apps (Word, Loop, OneNote, Excel, Forms, Power BI, SharePoint, Whiteboard) for interviews, survey results and analytics. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can read Word, Loop or OneNote pages, open Excel workbooks and Forms results, read a Power BI report table, and create files or pages in SharePoint, OneDrive or Loop. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading needs no confirmation. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. With no connector or no access, use section 3. A missing connector never stops the skill.

## 2. Read the research and place the tree

**Inputs.** Read what the PM names for question 2: interview summaries (Word, Loop or OneNote pages; `summarize-interview` (Discovery plugin) output saved as Word), survey results (Forms opened in Excel, or an Excel table), analytics (a table or visual in a Power BI report, or an Excel table), and an earlier tree. For a data pull from SQL Server, Azure SQL or Fabric, use `sql-queries` (Analytics plugin) for the T-SQL, or ask the PM to paste the result.

**Evidence table (Full depth).** Keep the quote, the source and the date for each opportunity. Cite the file or page name as the source.

**Where the tree lives.** SKILL.md says to update the tree weekly. Recommend a Loop page the team can edit for a living tree, and a Word document for a one-off review. For a live workshop, draw the tree in a PowerPoint slide (one box per outcome, opportunity, solution and test), or share an indented list in a Loop or Word page and edit it together. The PM decides, and the choice is recorded in one line.

If an earlier tree exists as a Loop page or Word document, ask before writing into it. Recommend adding a dated copy, not overwriting.

## 3. If there is no connector or no access (paste or upload)

- Ask for pasted summaries, or uploaded .docx, .xlsx or .csv files.
- With no research, mark every opportunity "assumed", as SKILL.md says.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document or PowerPoint outline)

Offer once at the end. Recommend a Word document (.docx) beside the source files if there are any. The PM picks the format and the place, and the choice is recorded in one line in the output.

**Connector.** If the session can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library for team work, a personal OneDrive folder for drafts). Create the file from the markdown, never overwrite an existing one (put the date in the name, for example `opportunity-tree-[YYYY-MM-DD].docx`), and return the link.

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
