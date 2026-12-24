# Adapter: Microsoft 365 (brainstorm-okrs)

Use this file when your stack profile names Microsoft 365 or one of its apps (Word, Excel, PowerPoint, Power BI, SQL Server, Azure SQL, Fabric, SharePoint) for company objectives, past OKRs and metric baselines. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can read Word, Excel and PowerPoint files in SharePoint or OneDrive, and read a Power BI dataset or a SQL Server, Azure SQL or Fabric table. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading is fine without asking. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. If there is no connector, or the account has no access, use the paste or upload route in section 3. A missing connector never stops the skill.

## 2. Tool steps (SKILL.md Steps 1 to 7)

**Read the context (Setup and Step 1).** Read the company objectives, strategy note and last quarter's OKRs from the files the PM names (Word, Excel or PowerPoint). Read the metrics table or north star from the Power BI report, dataset or Excel sheet the PM names.

**Read baselines (Step 5).** Each key result needs a baseline, a target and a date. Read the baseline from the named source and record the figure, its date and its source in the output. If the metric cannot be read, tag the key result as a learning milestone, as SKILL.md says. Do not guess a baseline. For a warehouse, return one figure per metric, not raw rows.

**Tracking sheet (optional, after the PM says yes).** Offer an Excel table with one row per key result: Objective, Key result, Baseline, Target, Date, Owner, Source, Confidence, Current, Progress. Progress formula, guarded for a zero gap and held between 0 and 1:

`=IF(Target=Baseline,0,MAX(0,MIN(1,(Current-Baseline)/(Target-Baseline))))`

Works for a target below the baseline too (a metric you want to fall). Do not create the sheet or write to a shared one without a yes. The skill does not track progress by itself.

## 3. If there is no connector or no access (paste or upload)

- Ask for the company objectives, last quarter's OKRs and the metrics table as pasted text or uploaded files.
- A missing baseline becomes a learning milestone, listed under Gaps.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document)

Offer once at the end. Recommend a Word document (.docx) saved beside the source files if there are any. The PM picks the format and the location, and the choice is recorded in one line in the output.

- **Connector:** if the session can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library is the usual home; a personal OneDrive folder suits drafts). Create the .docx from the markdown, never overwrite an existing file (add the date, for example `OKRs-[team]-[quarter]-[YYYY-MM-DD].docx`), and return the link with a one-line note of what was written.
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
