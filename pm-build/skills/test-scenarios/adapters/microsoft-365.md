# Adapter: Microsoft 365 (test-scenarios)

Use this file when your stack profile names Microsoft 365 or one of its apps (Word, SharePoint, Loop, Azure Boards, Planner, Excel) for the PRD, the epics and the test case list. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can read Word or Loop documents and work items or tasks, and create files in SharePoint or OneDrive. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading is fine without asking. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. If there is no connector, or the account has no access, use the paste or upload route in section 3. A missing connector never stops the skill.

## 2. Read the inputs and write the cases

| Input from SKILL.md | How to read it |
|---|---|
| PRD | Read the Word document or Loop page from the link. Keep headings, acceptance criteria and tables. |
| Ticket epics and stories | Azure Boards: read the epic and its child items with description, acceptance criteria and discussion comments (known risks and open questions live there). Planner: read the bucket and its tasks with checklists and notes. |
| Design file | Design files are often kept outside Microsoft 365. If the design is a PowerPoint deck or a Whiteboard, read the slides or board text. Otherwise ask for the screen list, a PDF export or screenshots. Without a design, mark UI assertions `[SPEC GAP]` as SKILL.md says. |

State which inputs were read and which are missing before generating any case, as SKILL.md asks.

**Test case table in Excel.** Test cases are rows, so offer an Excel version as well as the Word document. One row per case with the columns of the output template. With a shell, `pandas` (`DataFrame.to_excel`) or openpyxl writes it. With a connector, create the workbook in SharePoint or OneDrive. Without either, the markdown table pastes into Excel as columns when the PM uses Data, Text to Columns with the pipe character.

The skill does not create test items in the ticket system. If the PM wants that, show the list first and wait for a yes.

## 3. If there is no connector or no access (paste or upload)

- Ask the PM to paste the PRD, the acceptance criteria and the screen list, or to upload the .docx and a PDF of the designs.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document or PowerPoint outline)

Offer once at the end. Recommend a Word document (.docx) saved beside the source files if there are any. The PM picks the format and the location, and the choice is recorded in one line in the output.

**Route A: connector.** If the session has a connector that can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library is the usual home; a personal OneDrive folder suits drafts). Create the .docx from the converted markdown, never overwrite an existing file (add the date to the name, for example `test-plan-[feature]-[YYYY-MM-DD].docx`), and return the link with a one-line note of what was written.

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
