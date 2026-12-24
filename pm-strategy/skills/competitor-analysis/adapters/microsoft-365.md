# Adapter: Microsoft 365 (competitor-analysis)

Use this file when your stack profile names Microsoft 365 or one of its apps (Word, SharePoint, OneDrive, OneNote, Teams, Excel) for internal sources and the saved profile. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can read Word, OneNote and Excel files in SharePoint or OneDrive, and create files in SharePoint or OneDrive. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading is fine without asking. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. If there is no connector, or the account has no access, use the paste or upload route in section 3. A missing connector never stops the skill.

## 2. Tool steps (SKILL.md Steps 2, 3 and 7)

Public research (Step 3) uses web search or pasted pages. It does not need Microsoft 365. This file covers internal sources and the save.

**Internal sources (Steps 2 and 3).** If the PM names internal material, read it and label every claim from it Reported (internal), with the file and date:

- Sales notes, win and loss summaries and earlier profiles in SharePoint or OneDrive (Word, OneNote or Excel).
- A Teams channel or an Outlook thread the PM names. Ask the PM to paste the relevant messages, or read only the named thread. Do not search chats or mail broadly.

Internal material can name customers and individuals. Use roles and segments in the profile. Keep the numbered source list `[n] (T1 to T4) Title, URL, accessed date` as SKILL.md sets it, and add the internal files in the same list with their tier and date.

**Research plan (Step 2).** Add the internal sources the PM named to the plan, with a line on what each can confirm.

**PRD blocks (Step 7).** The five PRD-ready blocks are plain text. If the PRD is a Word document the PM names, give the blocks in chat to paste into it, or offer to add them after a yes. Never edit an existing PRD without a yes.

## 3. If there is no connector or no access (paste or upload)

- Ask the PM to paste the internal notes and any competitor pages, or upload the files.
- Label pasted pages Reported (pasted by the PM), rated no higher than SKILL.md allows.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document)

Offer once at the end. Recommend a Word document (.docx) saved beside the source files if there are any. The PM picks the format and the location, and the choice is recorded in one line in the output.

- **Connector:** if the session can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library is the usual home; a personal OneDrive folder suits drafts). Create the .docx from the markdown, never overwrite an existing file (add the date, for example `[competitor]-[depth]-[YYYY-MM-DD].docx`), and return the link with a one-line note of what was written.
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

The default file name in SKILL.md, `<competitor>-<depth>-<YYYY-MM-DD>`, applies with the .docx extension. Keep the numbered sources list as the last section.
