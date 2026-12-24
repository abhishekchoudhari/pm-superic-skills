# Adapter: Microsoft 365 (market-roadmap)

Use this file when your stack profile names Microsoft 365 or one of its apps (SharePoint, OneDrive, Word, Excel, Power BI, Forms, Planner, Teams) for research, satisfaction data and the intake queue. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can read files in SharePoint or OneDrive, read an Excel workbook or Power BI dataset, and read a SharePoint list or a Planner plan. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading is fine without asking. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. If there is no connector, or the account has no access, use the paste or upload route in section 3. A missing connector never stops the skill.

## 2. Tool steps (SKILL.md Steps 1 to 6; references/intake-and-living-roadmap.md)

**Read the seven-part inputs (Step 1).** Look in the places the PM names, and read only what the market needs.

| Part | Where to read it |
|---|---|
| 1 Who we build for, sizing | A sizing note in Word or Excel in the team library. |
| 2 Research and feedback | Reports in the research library (see the `research-lookup` skill, Strategy plugin), Forms results in Excel, support contact counts from a Power BI report or an Excel export. |
| Other parts | The documents the PM names: strategy notes, the current roadmap, the intake queue. |

Name each source in the output. A part with no source goes under Gaps.

**Keep it alive (Step 5).** The reference file describes one intake queue and one living roadmap per market. On Microsoft 365:

- The intake queue is a SharePoint list with the five fields (requester, problem, customer evidence, market, urgency), or an Excel table if there is no list. Show the PM the columns before creating anything.
- The living roadmap is one Word document or Loop page per market in the shared library. Merge duplicates and retire the extra one only after the PM says yes.
- The monthly refresh and the quarterly steps in the reference file can be calendar entries in Outlook. Propose the list. Creating invites sends mail to others, so wait for a yes.

**Portfolio view (Step 6).** For several markets, one Excel sheet with a row per market and stage keeps the shared-capability count honest: `=COUNTIF(request_range,capability)>1` flags a capability requested by more than one market.

## 3. If there is no connector or no access (paste or upload)

- Ask the PM to paste or upload the sizing note, the research summary, the support and satisfaction figures and the current roadmap.
- Ask for the intake requests as a pasted list with the five fields.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document)

Offer once at the end. Recommend a Word document (.docx) saved beside the source files if there are any. The PM picks the format and the location, and the choice is recorded in one line in the output.

- **Connector:** if the session can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library is the usual home; a personal OneDrive folder suits drafts). Create the .docx from the markdown, never overwrite an existing file (add the date, for example `market-roadmap-[market]-[YYYY-MM-DD].docx`), and return the link with a one-line note of what was written.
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
