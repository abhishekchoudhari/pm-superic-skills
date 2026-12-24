# Adapter: Microsoft 365 (create-prd)

Use this file when your stack profile names Microsoft 365 or one of its apps (Word, SharePoint, OneDrive, Loop) for the document tool and the design source. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can create files in SharePoint or OneDrive, or create a Loop page. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading is fine without asking. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. If there is no connector, or the account has no access, use the paste or upload route in section 3. A missing connector never stops the skill.

## 2. Publish the PRD (Step 6) and design refresh (Step 5)

**Publish (Step 6).** Only after the PM says the PRD is ready:

1. Ask which SharePoint site or Loop workspace should hold it. Recommend a shared product or team location, not a personal OneDrive, because a PRD is read by several teams. A personal folder suits drafts.
2. If the location has a folder or page where PRDs live (for example one named "PRDs"), look for it and create the PRD inside it. If not, create it at the top level of the location and say so.
3. Create the PRD as a Word document (.docx) or a Loop page, as the PM prefers. For Word, convert the markdown as in section 4.
4. Return the link.

**Formatting for Word and Loop.**

- No horizontal rules between sections. They print as lines and break page flow.
- Do not start a table cell with a greater-than or less-than sign. Write "above 30%" and "below 10%".
- Bold only a core metric or a key decision. Never bold whole sentences.
- No emojis.
- Prefer tables for structured comparisons. Check that table widths fit the page.

**Design refresh (Step 5).** Design files are often kept outside Microsoft 365. If the design source is a Microsoft tool (a PowerPoint deck or a Whiteboard), read the slides or the board text. Otherwise ask for the screen list, a PDF export or screenshots. Then run the targeted refresh from SKILL.md: change only what the design makes visible (new entry points, screen names in acceptance criteria, error, empty and loading states, any contradiction), and ask the PM to confirm before applying it.

## 3. If there is no connector or no access (paste or upload)

- Give the PRD as markdown and let the PM paste it into a new Word document or Loop page.
- For design, ask for a pasted screen list or an exported PDF.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document or PowerPoint outline)

Offer once at the end. Recommend a Word document (.docx) saved beside the source files if there are any. The PM picks the format and the location, and the choice is recorded in one line in the output.

**Route A: connector.** If the session has a connector that can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library is the usual home; a personal OneDrive folder suits drafts). Create the .docx from the converted markdown, never overwrite an existing file (add the date to the name, for example `PRD-[feature]-[YYYY-MM-DD].docx`), and return the link with a one-line note of what was written.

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
