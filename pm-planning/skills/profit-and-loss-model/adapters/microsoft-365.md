# Adapter: Microsoft 365 (profit-and-loss-model)

Use this file when your stack profile names Microsoft 365 or one of its apps (Excel, Power BI, SQL Server, Azure SQL, Fabric, SharePoint, Word) for revenue, cost and headcount data. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can read an Excel workbook, a Power BI dataset or a SQL Server, Azure SQL or Fabric table. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading is fine without asking. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. If there is no connector, or the account has no access, use the paste or upload route in section 3. A missing connector never stops the skill.

## 2. Tool steps (SKILL.md Steps 1 to 11)

**Read the inputs (Steps 1 to 5).** Revenue drivers and volumes by line come from the data source the PM names (a Power BI dataset, a SQL table or a workbook). Headcount and loaded cost per head come from the finance workbook the PM names. Read average loaded cost per team, not named salaries, and do not copy individual pay into the output. Say which figures came from a source and which are the PM's estimates.

**Build the model in Excel (Steps 2 to 11).** Formulas use English function names and commas; if the PM's regional settings use semicolons, swap them. Keep each illustrative default in its own labelled cell so the PM can replace it.

Layout: an inputs block (one cell per driver), then columns Low, Base and High, then the results rows. Fixed costs stay equal across the three columns unless the plan states a change.

| Item | Formula |
|---|---|
| Closing subscribers | `=Opening+Adds-Churn` |
| Revenue, subscription line | `=(Opening+Closing)/2*Price*12` (average, not closing) |
| Revenue, commission line | `=SalesValue*CommissionRate` |
| Net of pass-through | `=Gross-PassThrough`, with the gross on a memo row |
| Contribution, margin % | `=Revenue-Variable`, `=IF(Revenue=0,0,Contribution/Revenue)` |
| Operating profit, margin % | `=Contribution-Fixed`, `=IF(Revenue=0,0,OpProfit/Revenue)` |
| Break-even volume | `=IF(ContribPerUnit<=0,"no break-even",Fixed/ContribPerUnit)` |
| Headroom over break-even | `=BaseVolume/BreakEvenVolume-1` |
| Payback in months (Step 11) | `=AcquisitionCost/MonthlyContribPerUnit` |

Sensitivity (Step 8): copy the Base column once per driver, move that one driver by the same step, and record `=OpProfit_shocked-OpProfit_base`. Rank with a helper column of absolute values and `=RANK.EQ(helper,helper_range)`. Flag a driver under 5% of base with `=IF(ABS(delta)<0.05*ABS(base),"Not a priority","")`. A Data Table (What-If Analysis) also works. Line ranking (Step 10): share of contribution `=LineContribution/TotalContribution`.

## 3. If there is no connector or no access (paste or upload)

- Ask for the drivers as a pasted table or an uploaded .xlsx: volume, price or rate, unit variable cost, fixed cost lines, headcount and loaded cost per team.
- With nothing pasted, build the model in chat from the question 5 defaults, labelled illustrative.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document)

Offer once at the end. Recommend a Word document (.docx) saved beside the source files if there are any. The PM picks the format and the location, and the choice is recorded in one line in the output.

- **Connector:** if the session can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library is the usual home; a personal OneDrive folder suits drafts). Create the .docx from the markdown, never overwrite an existing file (add the date, for example `pl-model-[line]-[YYYY-MM-DD].docx`), and return the link with a one-line note of what was written.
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

Offer the model itself as an Excel workbook (.xlsx) saved beside the document, with the inputs block on the first sheet.
