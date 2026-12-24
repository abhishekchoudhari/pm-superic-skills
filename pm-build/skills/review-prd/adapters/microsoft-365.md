# Adapter: Microsoft 365 (review-prd)

Use this file when your stack profile names Microsoft 365 or one of its apps (Word, Loop, SharePoint, OneDrive, Teams, Planner, Azure Boards) for the PRD and the documents it cites. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can read Word documents and Loop pages from a link, read comments in a document, read work items or tasks, and create files in SharePoint or OneDrive. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading needs no confirmation. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. With no connector or no access, use section 3. A missing connector never stops the skill.

## 2. Read the PRD and place the review

**PRD (Setup, Step 1 and Step B0).** If the PM gives a link to a Word document in SharePoint or OneDrive, or a Loop page, read it: headings, paragraphs, tables and the version or last modified time. Read the whole document before judging, as SKILL.md says. If the link cannot be read, say so once and ask for the text or a file.

**Reviewer comments.** If the Word document has comments, read them as extra input and label them as such. Do not count a reviewer's view as evidence.

**Cited material.** SKILL.md reuses any research, sizing or test plan the PRD cites. Read the linked Word, Excel or Loop files the PM names. For a sizing model in Excel, read the inputs and the result cells, and list a figure as "Stated only" if the workbook cannot be read.

**Tickets.** If the PRD links an epic, read the epic and its child items from Azure Boards, or the bucket and tasks from Planner, to check scope against the PRD.

**Where the review goes.** Save it as a Word document beside the PRD (section 4). Do not add comments to the PRD itself, and do not edit it. The PM-facing short summary in SKILL.md can be a draft Teams message: show it in chat and send nothing without a yes.

## 3. If there is no connector or no access (paste or upload)

- Ask for the PRD pasted as text, or uploaded as .docx or .pdf.
- Ask for any cited research or sizing as pasted text. Unread claims stay "Stated only", as SKILL.md says.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document or PowerPoint outline)

Offer once at the end. Recommend a Word document (.docx) beside the source files if there are any. The PM picks the format and the place, and the choice is recorded in one line in the output.

**Connector.** If the session can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library for team work, a personal OneDrive folder for drafts). Create the file from the markdown, never overwrite an existing one (put the date in the name, for example `prd-review-[YYYY-MM-DD].docx`), and return the link.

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
