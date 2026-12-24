# Adapter: Microsoft 365 (monetization-strategy)

Use this file when your stack profile names Microsoft 365 or one of its apps (Excel, Power BI, SQL Server, Azure SQL, Fabric, SharePoint, Word) for pricing, cohort and revenue data. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can read an Excel workbook, a Power BI dataset, or a SQL Server, Azure SQL or Fabric table. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading is fine without asking. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. If there is no connector, or the account has no access, use the paste or upload route in section 3. A missing connector never stops the skill.

## 2. Tool steps (SKILL.md Steps 3, 4 and 5)

**Read the inputs (Setup).** Pricing pages, competitor prices and sales notes come from files the PM uploads from SharePoint or OneDrive, or from pasted text. Cohort retention, revenue per user and usage by behaviour come from the Power BI report, warehouse table or workbook the PM names. Return aggregates by cohort or segment, not user rows. Name each source and its date. A figure that cannot be read stays an assumption, labelled in the output.

**Revenue sequencing checks in Excel (Step 5).** Formulas use English function names and commas; if the PM's regional settings use semicolons, swap them. Keep each illustrative default in its own labelled cell so the PM can replace it.

Use one row per stream test, with the control group's churn and the test group's churn in labelled cells.

| Item | Formula |
|---|---|
| Churn against control (relative) | `=TestChurn/ControlChurn-1` |
| Adoption | `=IFERROR(Adopters/TestUsers,0)` |
| Recommendation | `=IF(OR(Rel>0.2,Adopt<0.02),"Pause and diagnose",IF(AND(Rel<=0,Adopt>0.05),"Roll out to 50%","Hold one more period"))` |
| Start signal met | `=IF(Metric>=Signal,"Met","Not yet")`, for example 30-day retention against the team's own baseline |

The 20%, 2% and 5% limits are illustrative: keep them in labelled cells and replace them with the team's own. The relative churn is against the control group, not percentage points, as the skill says. The owner decides when to resume after a pause.

**Experiments (Step 4).** For each validation method (survey, landing page, pilot, trial, waitlist), name where the response data will land (Forms responses in Excel, a Power BI report, a workbook), so the success metric is read from one place. Creating a form, a report or a sheet is the PM's to ask for.

## 3. If there is no connector or no access (paste or upload)

- Ask for pricing, cohort retention and revenue per user as a pasted table or an uploaded .xlsx.
- Without data, mark each strategy's economics as an assumption, as SKILL.md says.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document)

Offer once at the end. Recommend a Word document (.docx) saved beside the source files if there are any. The PM picks the format and the location, and the choice is recorded in one line in the output.

- **Connector:** if the session can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library is the usual home; a personal OneDrive folder suits drafts). Create the .docx from the markdown, never overwrite an existing file (add the date, for example `monetization-strategy-[product]-[YYYY-MM-DD].docx`), and return the link with a one-line note of what was written.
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
