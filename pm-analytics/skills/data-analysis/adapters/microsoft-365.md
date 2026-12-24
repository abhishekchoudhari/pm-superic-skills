# Adapter: Microsoft 365 (data-analysis)

Use this file when your stack profile names Microsoft 365 or one of its apps (Power BI, Excel, SQL Server, Azure SQL, Fabric, SharePoint, OneDrive) for the data source. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can run read-only queries against a Power BI semantic model or a SQL source, or open an Excel workbook. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading is fine without asking. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. If there is no connector, or the account has no access, use the paste or upload route in section 3. A missing connector never stops the skill.

## 2. Read the data

**Pick the source from the stack profile.**

| Source | How to read it |
|---|---|
| Power BI semantic model | Ask which model and table. Query only the columns you need, grouped as far as the model allows. |
| SQL Server, Azure SQL, Synapse or Fabric warehouse | Write the query in T-SQL (see the `sql-queries` skill, Analytics plugin, and its Microsoft 365 adapter). Show it to the PM and run it read-only. |
| Excel workbook in SharePoint or OneDrive | Read the table or sheet the PM names. Check the header row and the date columns. |

**What this skill needs.** The data that answers the question the PM translated in Step 1: the metric, the dimensions to split by and the time range.

| Input | Fields |
|---|---|
| Metric table | date, metric value, the dimensions to split by |
| Data dictionary (if one exists) | field names and meanings |

Rules for every read:

- Ask for aggregates when the source allows it. Do not pull raw event rows into the chat when a grouped table answers the question.
- Cap the pull (illustrative: 50,000 rows) and say so if the cap is hit. The PM can raise it.
- Record the source name, the filter and the last refresh date in the Gaps list.
- If a number from the source disagrees with a number the PM quotes, show both and say which source each came from. The PM decides which to use.

**Checks and statistics.** The quality checks in SKILL.md (null count, duplicate id, latest timestamp) are standard SQL and run in T-SQL as written. Put square brackets around `[table]` or `[column]` if a real name is a reserved word. Excel equivalents:

| Need | Excel | T-SQL |
|---|---|---|
| Nulls in a column | `=COUNTBLANK(range)` | `COUNT(*) - COUNT(col)` |
| Duplicate ids | `=ROWS(range) - ROWS(UNIQUE(range))` (Excel 365) | `GROUP BY id HAVING COUNT(*) > 1` |
| Correlation | `=CORREL(x, y)`; for rank correlation, use `RANK.AVG` columns first | `(AVG(x*y) - AVG(x)*AVG(y)) / (STDEVP(x)*STDEVP(y))` |
| 7-day average | `=AVERAGE(B2:B8)`, filled down | `AVG(v) OVER (ORDER BY d ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)` |
| Two-rate test | `z = (p2-p1)/SQRT(p*(1-p)*(1/n1+1/n2))`, `=2*(1-NORM.S.DIST(ABS(z), TRUE))` | Compute counts in SQL, test in Excel |

Cast one side to decimal before dividing in T-SQL. Compute a confidence interval in Excel as `=diff ± NORM.S.INV(0.975)*SQRT(p1*(1-p1)/n1 + p2*(1-p2)/n2)`.

## 3. If there is no connector or no access (paste or upload)

- In Power BI, the PM can export a visual or table with "Export data", which gives an .xlsx or .csv. Ask for that file, or for a pasted table.
- In Excel, ask the PM to upload the workbook or paste the range with its header row.
- If only a chart image exists, ask for the numbers behind it. Do not read values off a picture without saying they are estimates.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document or PowerPoint outline)

Offer once at the end. Recommend a Word document (.docx) saved beside the source files if there are any. The PM picks the format and the location, and the choice is recorded in one line in the output.

**Route A: connector.** If the session has a connector that can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library is the usual home; a personal OneDrive folder suits drafts). Create the .docx from the converted markdown, never overwrite an existing file (add the date to the name, for example `data-analysis-[question]-[YYYY-MM-DD].docx`), and return the link with a one-line note of what was written.

**Route B: a shell is available.** Write the markdown to a file, then convert it. Keep headings and tables.

1. If `command -v pandoc` finds it: `pandoc <file>.md -o <file>.docx`. Pipe tables become Word tables and `#` headings become heading styles.
2. Otherwise, if python-docx is installed (`python3 -c "import docx"`), save this script as `md2docx.py` and run `python3 md2docx.py <file>.md <file>.docx`. Bold markers and fenced blocks come out as plain text, so say so.

```python
import re, sys
from docx import Document
d = Document(); L = open(sys.argv[1], encoding="utf-8").read().splitlines(); i = 0
while i < len(L):
    t = L[i]
    if t.startswith("#"):
        n = len(t) - len(t.lstrip("#")); d.add_heading(t[n:].strip(), min(n, 4))
    elif t.startswith("|") and i + 1 < len(L) and set(L[i + 1].replace("|", "").strip()) <= set("-: "):
        h = [c.strip() for c in t.strip("|").split("|")]; i += 2
        tb = d.add_table(rows=1, cols=len(h)); tb.style = "Table Grid"
        for j, c in enumerate(h): tb.rows[0].cells[j].text = c
        while i < len(L) and L[i].startswith("|"):
            r = tb.add_row().cells
            for j, c in enumerate(L[i].strip("|").split("|")[:len(h)]): r[j].text = c.strip()
            i += 1
        continue
    elif re.match(r"\s*[-*] ", t): d.add_paragraph(re.sub(r"^\s*[-*] ", "", t), style="List Bullet")
    elif t.strip(): d.add_paragraph(t)
    i += 1
d.save(sys.argv[2])
```

3. If neither tool exists, say so once and give the markdown in chat.

**Route C: no connector and no shell.** Give the markdown in chat. Tell the PM to paste it into a new Word document, apply heading styles, and turn each table with Insert, Table, Convert Text to Table using the pipe character as the separator.
