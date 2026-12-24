# Adapter: Microsoft 365 (retro)

Use this file when your stack profile names Microsoft 365 or one of its apps (Azure Boards, Planner, Excel, Forms, Teams, Whiteboard, Loop, OneNote, Word, SharePoint) for sprint data, feedback and earlier actions. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can read work items or tasks and iteration data, open Excel workbooks and Forms results, read Teams messages, read Whiteboard, Loop, OneNote or Word pages, and create files in SharePoint or OneDrive. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading needs no confirmation. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. With no connector or no access, use section 3. A missing connector never stops the skill.

## 2. Read the sprint and place the retro

| Input | How to read it |
|---|---|
| Sprint goal, committed and completed work | Azure Boards: the items of the iteration the PM names, with state and estimate. Planner: tasks of the plan by bucket and completion date; Planner has no points, so count tasks or ask the PM for points. |
| Velocity history | Completed work per past iteration (Azure Boards), or an Excel table of sprint, planned and completed. |
| Team feedback | Notes from a Whiteboard, Loop or OneNote page (read the text), Forms answers opened in Excel, or the Teams channel messages of the retro thread. |
| Last retro's actions | The Word or Loop page of the last retro. Read the actions and their status. |

Read only the iteration, plan, channel and pages the PM names. Take any rate from ticket data, as SKILL.md says, and never from a count of notes.

> Privacy check: SKILL.md keeps the retro blameless. Remove names from the feedback before you cluster it, and quote only what the team agrees can be shared.

**Where the retro goes.** Save it as a Word document, or add it to the team's Loop page of retros. The skill does not create tasks or change the backlog. If the PM wants the agreed actions as Planner tasks or Azure Boards items, list title, owner and due date first and wait for a yes.

## 3. If there is no connector or no access (paste or upload)

- Ask for the sprint numbers and the feedback as pasted text, or an uploaded .xlsx, .csv or .docx.
- If sprint data or last retro's actions are missing, state it once under Gaps, as SKILL.md says.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document or PowerPoint outline)

Offer once at the end. Recommend a Word document (.docx) beside the source files if there are any. The PM picks the format and the place, and the choice is recorded in one line in the output.

**Connector.** If the session can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library for team work, a personal OneDrive folder for drafts). Create the file from the markdown, never overwrite an existing one (put the date in the name, for example `retro-[YYYY-MM-DD].docx`), and return the link.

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
