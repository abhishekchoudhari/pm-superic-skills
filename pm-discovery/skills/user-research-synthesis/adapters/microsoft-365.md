# Adapter: Microsoft 365 (user-research-synthesis)

Use this file when your stack profile names Microsoft 365 or one of its apps (Teams, Forms, Excel, Word, OneNote, Loop, Planner, Azure Boards, SharePoint, OneDrive) for interview transcripts, survey answers, notes and tickets. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can read Teams meeting transcripts, read Word, OneNote or Loop pages, open Excel workbooks and Forms results, read work items or tasks, and create files in SharePoint or OneDrive. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading needs no confirmation. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. With no connector or no access, use section 3. A missing connector never stops the skill.

## 2. Read the sources and place the report

Question 2 in SKILL.md asks what sources exist. Read each source the PM names, and keep a count per source type, because the confidence rules in SKILL.md depend on those counts.

| Source type | How to read it |
|---|---|
| Interview transcripts | Teams meeting transcripts, or Word, OneNote and Loop pages of notes. If only a recording exists, ask the PM to export the transcript from the meeting recap. Do not read video files. |
| Survey answers and satisfaction verbatims | Ask the PM to open the Forms results and use "Open in Excel", then read the workbook. Keep the score, comment and date columns. |
| Usability session notes | Read the Word, OneNote or Loop pages the PM names. |
| Support tickets | Azure Boards work items or Planner tasks the PM names (title, description, comments, created date), or an Excel export. |
| App reviews and other exports | Read the Excel or CSV file from SharePoint or OneDrive. |

Read the whole corpus the PM names, not a sample, and list every file read and every file skipped. If a cap is needed, say what was left out. Keep one participant ID per person across sources, so the "count each data point once" rule in SKILL.md holds. If the team keeps research in a SharePoint library, read only the folder the PM names.

> Privacy check: ask your privacy owner whether the research may be used for synthesis and whether quotes can leave the team. Use participant IDs, not names, in the output.

## 3. If there is no connector or no access (paste or upload)

- Ask for pasted transcripts or notes, or uploaded .txt, .docx, .vtt, .xlsx or .csv files.
- For survey data, ask for the score, comment and date columns.
- If one source type is missing, list it under research gaps. It lowers confidence under SKILL.md rules.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document or PowerPoint outline)

Offer once at the end. Recommend a Word document (.docx) beside the source files if there are any. The PM picks the format and the place, and the choice is recorded in one line in the output.

For the "Slide outline" format in SKILL.md, save a PowerPoint outline (one slide per top level heading).

**Connector.** If the session can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library for team work, a personal OneDrive folder for drafts). Create the file from the markdown, never overwrite an existing one (put the date in the name, for example `research-synthesis-[YYYY-MM-DD].docx`), and return the link.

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
