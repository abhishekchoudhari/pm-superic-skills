# Adapter: Microsoft 365 (sprint-plan)

Use this file when your stack profile names Microsoft 365 or one of its apps (Azure Boards, Planner, Teams, Outlook, Excel, Word) for the backlog, velocity history and team roster. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can read work items and iterations from Azure Boards, tasks from Planner, or an Excel workbook. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading is fine without asking. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. If there is no connector, or the account has no access, use the paste or upload route in section 3. A missing connector never stops the skill.

## 2. Read the inputs

| Input | Azure Boards | Planner | Excel or SharePoint list |
|---|---|---|---|
| Backlog | Open items of the project, in backlog order, with estimate, state and parent | Tasks of the plan, by bucket and priority | The rows the PM names |
| Velocity history | Completed work per past iteration, from the iteration and the estimate fields | Planner has no velocity. Count tasks completed per week, or ask the PM for points. | A table of sprint, planned, completed |
| Team roster | The team members of the project | Members of the plan | A table of person, role, days available |

**Capacity.** Leave and holidays change capacity. Do not read personal calendars. Ask the PM for days off, or for permission to read a shared team calendar the PM names.

**Dependencies.** Read links between items (predecessor and successor, or parent) if the source has them, and use them for the critical path.

If an input is missing, carry on with the SKILL.md default and list it under Gaps. The skill writes a plan. It does not move items into an iteration. If the PM wants that, show the list of moves and wait for a yes.

## 3. If there is no connector or no access (paste or upload)

- Ask for a pasted backlog table, the last three sprints of planned and completed points, and the roster with days available.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document or PowerPoint outline)

Offer once at the end. Recommend a Word document (.docx) saved beside the source files if there are any. The PM picks the format and the location, and the choice is recorded in one line in the output.

**Route A: connector.** If the session has a connector that can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library is the usual home; a personal OneDrive folder suits drafts). Create the .docx from the converted markdown, never overwrite an existing file (add the date to the name, for example `sprint-plan-[sprint]-[YYYY-MM-DD].docx`), and return the link with a one-line note of what was written.

**Route B: a shell is available.** Write the markdown to a file, then convert it. Keep headings and tables.

1. If `command -v pandoc` finds it: `pandoc <file>.md -o <file>.docx`. Pipe tables become Word tables and `#` headings become heading styles.
2. Otherwise, if python-docx is installed (`python3 -c "import docx"`), save this script as `md2docx.py` and run `python3 md2docx.py <file>.md <file>.docx`. Bold markers and fenced blocks come out as plain text, so say so.

```python
import re, sys
from docx import Document

lines = open(sys.argv[1], encoding="utf-8").read().splitlines()
doc = Document()
i = 0
while i < len(lines):
    line = lines[i]
    if line.startswith("#"):
        level = len(line), len(line.lstrip("#"))
        doc.add_heading(line[level:].strip(), min(level, 4))
    elif line.startswith("|") and i + 1 < len(lines) and set(lines[i + 1].replace("|", "").strip()) <= set("-: "):
        head = [c.strip() for c in line.strip().strip("|").split("|")]
        i += 2
        table = doc.add_table(rows=1, cols=len(head))
        table.style = "Table Grid"
        for j, h in enumerate(head):
            table.rows[0].cells[j].text = h
        while i < len(lines) and lines[i].startswith("|"):
            cells = table.add_row().cells
            for j, c in enumerate(lines[i].strip().strip("|").split("|")[: len(head)]):
                cells[j].text = c.strip()
            i += 1
        continue
    elif re.match(r"\s*[-*] ", line):
        doc.add_paragraph(re.sub(r"^\s*[-*] ", "", line), style="List Bullet")
    elif line.strip():
        doc.add_paragraph(line)
    i += 1
doc.save(sys.argv[2])
```

3. If neither tool exists, say so once and give the markdown in chat.

**Route C: no connector and no shell.** Give the markdown in chat. Tell the PM to paste it into a new Word document, apply heading styles, and turn each table with Insert, Table, Convert Text to Table using the pipe character as the separator.
