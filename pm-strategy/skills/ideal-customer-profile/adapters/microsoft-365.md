# Adapter: Microsoft 365 (ideal-customer-profile)

Use this file when your stack profile names Microsoft 365 or one of its apps (Excel, Forms, Power BI, SQL Server, Azure SQL, Fabric, Word, OneNote, SharePoint) for survey, usage, sales and customer data. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can read an Excel workbook or Forms response sheet, read a Power BI dataset, run a read-only query on SQL Server, Azure SQL or a Fabric warehouse, and read Word or OneNote files. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading is fine without asking. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. If there is no connector, or the account has no access, use the paste or upload route in section 3. A missing connector never stops the skill.

## 2. Tool steps (SKILL.md Steps 1 to 5)

**Read the inputs (Step 1).** Survey results come from the Forms response sheet in Excel. Interview transcripts come from the Word or OneNote files the PM names. Usage, sales and win and loss data and the customer list come from the Power BI report, warehouse table or workbook the PM names. For each source record the population and its size, as Step 1 asks (respondents, active users, closed deals). Customer lists hold personal data: read only the columns the profile needs, return counts, and do not copy names, emails or phone numbers into the output.

**Profile in Excel (Steps 2 to 5).** Formulas use English function names and commas; if the PM's regional settings use semicolons, swap them. Keep each illustrative default in its own labelled cell so the PM can replace it.

| Item | Formula |
|---|---|
| Core group (very disappointed, from the survey) | `=COUNTIFS(Answer,"Very disappointed")`, share `=core/COUNTA(Answer)` |
| Core minimum | `=IF(AND(core>=30,core/base>=0.1),"Meets minimum","Widen or label a hypothesis")` (illustrative limits) |
| A trait in the core | `=COUNTIFS(Answer,"Very disappointed",Trait,x)/core`, and it is a pattern at 0.5 or more |
| Disqualifier test | `=IF(AND(n>=10,ShareInChurned>=2*ShareInCore),"Disqualifier","")` |
| Ideal-of-the-ideal | `=IF(COUNTIFS(...)>=10,"Name it","Not identified")` |

PivotTables on firmographic fields give the trait counts quickly. With T-SQL, `COUNT(*)` with `GROUP BY trait`. Show each count with its base.

**Quarterly revisit.** The revisit rule can be an Outlook calendar entry for the owner. Propose it, and create it only after a yes.

## 3. If there is no connector or no access (paste or upload)

- Ask for the survey summary (counts per answer and per trait), interview notes and sales counts as pasted text or an uploaded .xlsx.
- A profile built on less than the minimum is labelled a hypothesis, as SKILL.md says.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document)

Offer once at the end. Recommend a Word document (.docx) saved beside the source files if there are any. The PM picks the format and the location, and the choice is recorded in one line in the output.

- **Connector:** if the session can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library is the usual home; a personal OneDrive folder suits drafts). Create the .docx from the markdown, never overwrite an existing file (add the date, for example `ICP-[product]-[YYYY-MM-DD].docx`), and return the link with a one-line note of what was written.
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
