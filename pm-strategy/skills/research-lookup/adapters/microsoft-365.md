# Adapter: Microsoft 365 (research-lookup)

Use this file when your stack profile names Microsoft 365 or one of its apps (SharePoint, OneDrive, Word, PowerPoint) for the research library. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can list folders and read files in SharePoint or OneDrive. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading is fine without asking. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. If there is no connector, or the account has no access, use the paste or upload route in section 3. A missing connector never stops the skill.

## 2. Library steps (SKILL.md, library route)

The research library is a SharePoint document library or a OneDrive folder. In the config, the folder link goes in the `Library` line.

**Prerequisite check.** Try to list the top level of the primary library. If the call fails or returns a sign-in or permission error, say:

> "I cannot reach your research library with the current connection. Connect it, or paste the study names and report text and I will work from those."

Then use the pasted-list route in SKILL.md.

**Phase 2: list the library.** List the top-level folders of each configured library. Skip the folders named in the `Skip these folders` line of the config.

**Phase 3: read reports.**

| Layout | What to read |
|---|---|
| Structured (numbered subfolders per study) | Open the report file in each study folder. |
| Flat (reports at the study folder root) | Open each report file directly. |
| Word document (.docx) | Read the text, keeping headings and tables. |
| PowerPoint deck (.pptx) | Read slide titles and body text. Add speaker notes only if the PM asks. |
| PDF | Read the text layer. If a PDF is long and the read stops early, say the read may be partial. |
| Excel workbook (.xlsx) or .csv | Skip them, as SKILL.md says: they are raw data. |

When both a document and a deck exist for one study, prefer the document, as SKILL.md says.

Do not read raw data folders (Survey Responses, Raw Data, Session Recordings), and read no more than six report files per run (illustrative cap, as SKILL.md says). If the query matches more, ask the PM to narrow it.

**Inaccessible folders.** If a folder returns "not found" or a permission error, say:

> "Note: [library name] is not accessible with the current account. Results will only cover the accessible libraries. To fix this, ask the folder owner to share it with the account in use [owner contact from config, if one is set]."

## 3. If there is no connector or no access (paste or upload)

- Ask the PM to paste study names, dates, methods, sample sizes and report text, or to upload the report files (.docx, .pptx, .pdf). Work from what was pasted.
- A OneDrive sync folder on a machine with a shell can be searched as local files if the PM names the path.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document)

Offer once at the end. Recommend a Word document (.docx) saved beside the source files if there are any. The PM picks the format and the location, and the choice is recorded in one line in the output.

- **Connector:** if the session can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library is the usual home; a personal OneDrive folder suits drafts). Create the .docx from the markdown, never overwrite an existing file (add the date, for example `research-lookup-[topic]-[YYYY-MM-DD].docx`), and return the link with a one-line note of what was written.
- **Shell available:** write the markdown to a file. If `command -v pandoc` finds it, run `pandoc <file>.md -o <file>.docx`: pipe tables become Word tables and `#` headings become heading styles. Otherwise, if python-docx is installed (`python3 -c "import docx"`), save the script below as `md2docx.py` and run `python3 md2docx.py <file>.md <file>.docx`. Bold markers and fenced blocks come out as plain text, so say so.
- **Neither:** give the markdown in chat. Tell the PM to paste it into a new Word document, apply heading styles, and turn each table with Insert, Table, Convert Text to Table using the pipe character as the separator.

```python
import re, sys
from docx import Document
d, L, i = Document(), open(sys.argv[1], encoding="utf-8").read().splitlines(), 0
while i < len(L):
    s = L[i]; i += 1
    if s.startswith("#"): d.add_heading(s.lstrip("#").strip(), min(len(s) - len(s.lstrip("#")), 4))
    elif s.startswith("|"):
        rows = [s]
        while i < len(L) and L[i].startswith("|"): rows.append(L[i]); i += 1
        rows = [[c.strip() for c in r.strip().strip("|").split("|")] for r in rows if not set(r) <= set("|-: ")]
        t = d.add_table(rows=len(rows), cols=len(rows[0])); t.style = "Table Grid"
        for r, row in enumerate(rows):
            for c, v in enumerate(row[:len(rows[0])]): t.cell(r, c).text = v
    elif re.match(r"\s*[-*] ", s): d.add_paragraph(re.sub(r"^\s*[-*] ", "", s), style="List Bullet")
    elif s.strip(): d.add_paragraph(s)
d.save(sys.argv[2])
```
