# Adapter: Microsoft 365 (prd-to-epics)

Use this file when your stack profile names Microsoft 365 or one of its apps (Azure Boards, Planner, Word, SharePoint, Loop) for the ticket system and the PRD source. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can read and create work items in Azure Boards, create tasks in Planner, or open a Word or Loop document. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading is fine without asking. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. If there is no connector, or the account has no access, use the paste or upload route in section 3. A missing connector never stops the skill.

## 2. Ticket and document steps

**PRD source (Step 0).** If the PM gives a link to a Word document in SharePoint or OneDrive, or a Loop page, read it. If the link cannot be read, say so once and ask for the text.

**Design link (Step 0).** Design files are often kept outside Microsoft 365. If the link is a PowerPoint deck or a Whiteboard, read the slide or board text for screen names and states, and use them in the acceptance criteria. Otherwise ask for the screen list, a PDF export or screenshots. With none, write "TBD" in each story's design line, as SKILL.md says.

**Overlapping work check (Step 0).** Before creating anything, look for existing items that overlap with the initiative. Run one or two searches with the most distinctive words from the PRD (feature name, user problem, component name).

- Azure Boards: search work items of the epic type in the target project by title words, newest first.
- Planner: search the tasks and bucket names of the target plan.

**Ticket system setup check (Step 0).** Do not assume the item types exist.

| Ticket system | Check, then map |
|---|---|
| Azure Boards | Read the work item types of the project. They depend on its process: for example Epic, Feature and User Story in one process, Epic, Feature and Product Backlog Item in another, Epic, Issue and Task in a basic one. Use the names the project returns. Ask for the area path and iteration if the PM has not named them. |
| Planner | Planner has plans, buckets and tasks, with checklists inside a task. It has no epic type. Recommend one bucket per epic, one task per story, and the acceptance criteria as the task checklist. The PM decides the mapping. |

If no project or plan was named, ask: "Which project or plan should I create these in?"

**Create (Step 6, option 1).** Option 1 needs a connector that can create items, and the PM's yes after seeing the full list. Create epics first, then stories (or tasks under structure C) linked to their epic or bucket. In Azure Boards, add each child with a parent link to its epic. At close-out (Step 7), write the Actual impact line to the epic after the PM's yes. Report each item created with its link, and list anything that failed. Never retry in a loop.

## 3. If there is no connector or no access (paste or upload)

- Give the backlog as a markdown table, plus a CSV block with one row per item (type, title, parent, description, acceptance criteria, priority) that can be imported into the ticket system or opened in Excel.
- For the PRD, ask the PM to paste the text or upload the .docx.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document or PowerPoint outline)

Offer once at the end. Recommend a Word document (.docx) saved beside the source files if there are any. The PM picks the format and the location, and the choice is recorded in one line in the output.

**Route A: connector.** If the session has a connector that can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library is the usual home; a personal OneDrive folder suits drafts). Create the .docx from the converted markdown, never overwrite an existing file (add the date to the name, for example `backlog-[feature]-[YYYY-MM-DD].docx`), and return the link with a one-line note of what was written.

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
