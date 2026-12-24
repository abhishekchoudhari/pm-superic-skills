# Adapter: Microsoft 365 (stories)

Use this file when your stack profile names Microsoft 365 or one of its apps (Word, Loop, PowerPoint, Whiteboard, Planner, Azure Boards, Excel, SharePoint) for the PRD, the design link and the backlog. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can read Word documents and Loop pages, read slides or whiteboard text, read work items or tasks, and create files in SharePoint or OneDrive. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading needs no confirmation. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. With no connector or no access, use section 3. A missing connector never stops the skill.

## 2. Read the inputs and place the stories

**PRD and notes (Setup).** If the PM gives a link to a Word document or a Loop page, read it. Reuse existing backlog items the PM names: Azure Boards work items (title, description, acceptance criteria) or Planner tasks (title, notes, checklist).

**Design file (question 3).** Design files are often kept outside Microsoft 365. If the design is a PowerPoint deck or a Whiteboard, read the slides or board text for screen names and states. Otherwise ask for the screen list, a PDF export or screenshots. With none, write "design link needed" and list it as a gap, as SKILL.md says.

**Where the stories go.** The skill writes stories and does not create items. If the PM wants them in the backlog, recommend `prd-to-epics` (Build plugin), which creates items after a yes. Otherwise show how a story maps:

| Story part | Azure Boards | Planner |
|---|---|---|
| Title | Title | Task title |
| Story text (role, situation or why) | Description | Task notes |
| Acceptance criteria | Acceptance criteria field | Checklist, one item per criterion |
| Design link | Link in the description | Link in the notes |

Names of fields and work item types depend on the project process. Read them from the project and do not assume them. For a bulk upload, offer an Excel table with one row per story (title, description, criteria) and let the PM import it with their own tool.

## 3. If there is no connector or no access (paste or upload)

- Ask for the feature as pasted text, or the PRD section as an uploaded .docx.
- Ask for the design link or screen list as text.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document or PowerPoint outline)

Offer once at the end. Recommend a Word document (.docx) beside the source files if there are any. The PM picks the format and the place, and the choice is recorded in one line in the output.

**Connector.** If the session can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library for team work, a personal OneDrive folder for drafts). Create the file from the markdown, never overwrite an existing one (put the date in the name, for example `stories-[YYYY-MM-DD].docx`), and return the link.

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
