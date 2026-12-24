# Adapter: Microsoft 365 (prd-walkthrough-notes)

Use this file when your stack profile names Microsoft 365 or one of its apps (Word, SharePoint, OneDrive, Loop, Teams) for the document that holds the PRD. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can open and edit a Word document in SharePoint or OneDrive, or a Loop page. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading is fine without asking. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. If there is no connector, or the account has no access, use the paste or upload route in section 3. A missing connector never stops the skill.

## 2. Fetch and update the PRD (Setup and Step 3)

**Fetch (Setup).** From the PRD link, read three things:

- the current body, so new sections go in the right place and nothing is duplicated
- the title
- the last modified time and who modified it (and the version number, if the connector shows one)

If the PRD is in a Loop page, read the page text. If it is a Word document, read headings, paragraphs and tables. If the PM shared a Teams chat or channel thread of the walkthrough, read it as extra input.

**Update (Step 3).** Recommend this order, and the PM decides:

1. Check the last modified time again just before writing. If it changed since the fetch, tell the PM and show what changed.
2. If the connector can edit the document in place, add the new sections at the end of the matching PRD section or at the end of the document, and leave all other text as it is.
3. If the connector cannot edit in place, or the document is open for co-authoring and the PM prefers a copy, save the updated text as a new file next to the original with the date in the name, and give the link. Do not overwrite the original.
4. Return the link and list which sections were added or updated.

**Notes in Teams.** If the PM wants the open questions posted, offer a draft of the message for the PM to send. Do not post it without a yes.

## 3. If there is no connector or no access (paste or upload)

- Ask the PM to paste the PRD text and the walkthrough notes, or to upload the .docx. Return the updated sections as markdown for the PM to paste into the document, and say which headings they belong under.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document or PowerPoint outline)

Offer once at the end. Recommend a Word document (.docx) saved beside the source files if there are any. The PM picks the format and the location, and the choice is recorded in one line in the output.

**Route A: connector.** If the session has a connector that can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library is the usual home; a personal OneDrive folder suits drafts). Create the .docx from the converted markdown, never overwrite an existing file (add the date to the name, for example `prd-walkthrough-[feature]-[YYYY-MM-DD].docx`), and return the link with a one-line note of what was written.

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
