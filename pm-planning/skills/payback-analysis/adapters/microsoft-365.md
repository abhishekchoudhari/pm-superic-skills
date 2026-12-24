# Adapter: Microsoft 365 (payback-analysis)

Use this file when your stack profile names Microsoft 365 or one of its apps (Excel, Power BI, SQL Server, Azure SQL, Fabric, SharePoint, Word) for customer cost and revenue data. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can run a read-only query on SQL Server, Azure SQL or a Fabric warehouse, read a Power BI dataset, or read an Excel workbook in SharePoint or OneDrive. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading is fine without asking. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. If there is no connector, or the account has no access, use the paste or upload route in section 3. A missing connector never stops the skill.

## 2. Tool steps (SKILL.md Steps 1 to 8; references/data-and-queries.md)

**Read the data (Steps 1 to 4).** Take the two tables in `references/data-and-queries.md` (customers, events) from whichever source the PM names.

| Source | How to read it |
|---|---|
| SQL Server, Azure SQL, Fabric warehouse | Run the template in the reference file, read only. Show the query first if it touches a large table (illustrative: over 1 million rows). Never write to the source. |
| Power BI dataset | Read cost and value by cohort month, by segment, if the dataset exposes them. Say which measures were used. |
| Excel workbook | Read the sheets the PM names, with the header row. Billing, marketing spend, support and provider invoices are often separate sheets: join them on customer ID. |

The template is plain ANSI SQL. For T-SQL: use `DATEDIFF(month, created_date, event_date)` for the cohort month, `TOP (n)` in place of `LIMIT n`, and `SUM(x) OVER (PARTITION BY customer_id ORDER BY cohort_month ROWS UNBOUNDED PRECEDING)` for the running net. Aggregate in the query: return cohort rows, not raw events, unless the PM needs the raw rows. Report the share of rows removed by the Step 4 checks.

**Compute in Excel (Steps 3, 6, 8; reference section 3).** Formulas use English function names and commas; if the PM's regional settings use semicolons, swap them. Keep each illustrative default in its own labelled cell so the PM can replace it.

| Column | Formula (row 2, rows sorted by customer then cohort month) |
|---|---|
| cohort_month | `=(YEAR(event_date)-YEAR(created_date))*12+MONTH(event_date)-MONTH(created_date)` |
| cost_in_month, value_in_month | `=SUMIFS(amount, customer_id, A2, cohort_month, B2, event_type, "cost")`, and the same with "value" |
| cumulative_net (E) | `=IF(A2=A1,E1,0)+D2-C2` |
| paid_back_flag (F) | `=IF(E2>=0,"Yes","No")` |
| payback_month (G) | `=IF(COUNTIFS($A:$A,A2,$F:$F,"Yes")=0,"",MINIFS($B:$B,$A:$A,A2,$F:$F,"Yes"))` |

One row per customer for the summary (Remove Duplicates, or `=UNIQUE(A2:A5000)` where available). Median payback `=MEDIAN(range)` (blanks are ignored). Share paid back by month m `=COUNTIFS(range,"<="&m)/ROWS(range)`. Step 5 splits are PivotTables on channel, market or product path.

Step 8 table (A month, B cost, C contribution, D cumulative net): `D2: =C2-B2`, `D3: =D2+C3-B3`, then break-even month `=IFERROR(INDEX(A2:A61,MATCH(TRUE,INDEX(D2:D61>=0,0),0)),"not in window")`. Run low, base and high as three columns, and flex each input by 20% (illustrative) with a Data Table (What-If Analysis) or copied columns.

## 3. If there is no connector or no access (paste or upload)

- Ask for the two tables as an uploaded .xlsx or .csv, or a pasted table of cohort-month totals (cost, value, customers).
- With estimates only, run the Step 8 table in chat and label every figure an estimate.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document)

Offer once at the end. Recommend a Word document (.docx) saved beside the source files if there are any. The PM picks the format and the location, and the choice is recorded in one line in the output.

- **Connector:** if the session can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library is the usual home; a personal OneDrive folder suits drafts). Create the .docx from the markdown, never overwrite an existing file (add the date, for example `payback-analysis-[scope]-[YYYY-MM-DD].docx`), and return the link with a one-line note of what was written.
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
