# Adapter: Microsoft 365 (market-segments)

Use this file when your stack profile names Microsoft 365 or one of its apps (Excel, Forms, Power BI, SQL Server, Azure SQL, Fabric, Word, OneNote, SharePoint) for customer, usage, support and survey data. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can read an Excel workbook or Forms response sheet, read a Power BI dataset, run a read-only query on SQL Server, Azure SQL or a Fabric warehouse, and read Word or OneNote files. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading is fine without asking. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. If there is no connector, or the account has no access, use the paste or upload route in section 3. A missing connector never stops the skill.

## 2. Tool steps (SKILL.md Steps 1 to 4)

**Read the inputs (Setup).** Customer data, usage logs, support tickets, survey results and interview notes come from the places the PM names. Return aggregates: counts and shares per candidate segment. For T-SQL, `SELECT segment, COUNT(DISTINCT customer_id) ... GROUP BY segment`. Survey answers come from the Forms response sheet in Excel. Interview notes come from the Word or OneNote pages the PM names. Customer data holds personal fields: do not copy names or contact details into the output. Name each source in the output.

**Segment and score in Excel (Steps 2 to 4).** Formulas use English function names and commas; if the PM's regional settings use semicolons, swap them. Keep each illustrative default in its own labelled cell so the PM can replace it.

| Item | Formula |
|---|---|
| Assign a segment by rule | `=IFS(AND(Job="a",Usage>=5),"Segment 1",Job="b","Segment 2",TRUE,"Other")`, with the rule written in the output |
| Size of a segment | `=COUNTIFS(Segment,x)`, share `=COUNTIFS(Segment,x)/COUNTA(Segment)`, or a PivotTable |
| No customer in two segments | `=IF(COUNTIF(ids,id)>1,"In two segments","OK")` on the combined list |
| Size score (5, 4, 3, 2, 1) | `=IF(s>=0.4,5,IF(s>=0.25,4,IF(s>=0.2,3,IF(s>=0.15,2,1))))` |
| Total, or needs research | `=IF(COUNTBLANK(B2:F2)>0,"Needs research",SUM(B2:F2))` |
| Rank (numbers only) | `=RANK.EQ(G2,G$2:G$10)` |

The other criterion bands in Step 4 (growth, reach) take the same nested `IF`, using the limits in SKILL.md. A segment marked "needs research" stays out of the ranking unless the PM overrules it, and the choice is recorded.

## 3. If there is no connector or no access (paste or upload)

- Ask for counts per candidate segment, the survey summary and interview themes as pasted text or an uploaded .xlsx or .docx.
- Mark each segment without data a hypothesis, as SKILL.md says.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document)

Offer once at the end. Recommend a Word document (.docx) saved beside the source files if there are any. The PM picks the format and the location, and the choice is recorded in one line in the output.

- **Connector:** if the session can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library is the usual home; a personal OneDrive folder suits drafts). Create the .docx from the markdown, never overwrite an existing file (add the date, for example `market-segments-[market]-[YYYY-MM-DD].docx`), and return the link with a one-line note of what was written.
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
