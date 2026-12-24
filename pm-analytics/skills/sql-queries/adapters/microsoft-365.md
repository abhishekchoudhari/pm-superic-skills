# Adapter: Microsoft 365 (sql-queries)

Use this file when your stack profile names Microsoft 365 or one of its apps (SQL Server, Azure SQL, Synapse, Fabric, Power BI, Excel) for the data warehouse. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can run read-only queries against a SQL source or a Power BI semantic model. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading is fine without asking. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. If there is no connector, or the account has no access, use the paste or upload route in section 3. A missing connector never stops the skill.

## 2. Dialect notes (T-SQL) and where the query runs

Use these lines when the stack profile names SQL Server, Azure SQL, Synapse or a Fabric warehouse. The patterns in SKILL.md use the default dialect. Replace the syntax below, pattern by pattern. Availability of a few functions depends on the engine version, so check the version once and say which fallback you used.

| Default dialect syntax | T-SQL replacement |
|---|---|
| `DATE_SUB(d, INTERVAL n DAY)` | `DATEADD(day, -n, d)` |
| `DATE_ADD(d, INTERVAL n MONTH)` | `DATEADD(month, n, d)` |
| `DATE_DIFF(a, b, DAY)` | `DATEDIFF(day, b, a)` (the argument order flips) |
| `DATE_DIFF(a, b, MONTH)` | `DATEDIFF(month, b, a)` |
| `DATE_SUB(d, INTERVAL n WEEK)`, `DATE_ADD(d, INTERVAL n WEEK)` | `DATEADD(week, -n, d)`, `DATEADD(week, n, d)` |
| `TIMESTAMP_SUB(ts, INTERVAL n DAY)` | `DATEADD(day, -n, ts)` |
| `DATE_DIFF(a, b, WEEK)` | `DATEDIFF(week, b, a)` |
| `DATE_TRUNC(d, MONTH)` | `DATETRUNC(month, d)` (SQL Server 2022 and later, Azure SQL, Fabric). On older versions use `DATEADD(month, DATEDIFF(month, 0, d), 0)` or `DATEFROMPARTS(YEAR(d), MONTH(d), 1)` |
| `DATE_TRUNC(d, WEEK)` | `DATETRUNC(week, d)` (SQL Server 2022 and later, Azure SQL, Fabric). On older versions use `DATEADD(day, 1 - DATEPART(weekday, d), CAST(d AS date))` when Sunday starts the week. Both forms follow `@@DATEFIRST`, so check it first. |
| `DATE(ts)` | `CAST(ts AS date)` |
| `GREATEST(a, b)` | Same function on SQL Server 2022 and later, Azure SQL and Fabric. Otherwise `(SELECT MAX(v) FROM (VALUES (a), (b)) AS t(v))` |
| `CURRENT_DATE()` | `CAST(GETDATE() AS date)` |
| `CURRENT_TIMESTAMP()` | `SYSDATETIME()` or `GETDATE()` |
| `COUNTIF(cond)` | `SUM(CASE WHEN cond THEN 1 ELSE 0 END)` |
| `SAFE_DIVIDE(a, b)` | `a / NULLIF(b, 0)` |
| `LIMIT n` | `SELECT TOP (n) ...` |
| `QUALIFY` | Put the window function in a subquery or CTE and filter outside |
| `a \|\| b` | `CONCAT(a, b)` |

Other points to check in every pattern:

- `GROUP BY 1, 2` and other ordinals are not allowed in `GROUP BY`. Repeat the column or expression (`ORDER BY 1` is allowed).
- Date spine, `UNNEST(GENERATE_DATE_ARRAY(a, b, INTERVAL 1 DAY))`: use `GENERATE_SERIES(0, DATEDIFF(day, a, b))` with `DATEADD(day, value, a)` where available, or a recursive CTE (`SELECT a AS d UNION ALL SELECT DATEADD(day, 1, d) FROM spine WHERE d < b`, then `OPTION (MAXRECURSION 400)`), or a calendar table where recursion is not supported.
- Integer division truncates. Cast one side before dividing, for example `CAST(new_users AS decimal(18, 4)) / NULLIF(churned_users, 0)`.
- Date-offset window frames (`RANGE BETWEEN INTERVAL ...`) are not supported. Use `ROWS` over one row per day, or a self join on `DATEADD`.
- A CTE must follow a statement that ends with a semicolon. Start with `;WITH` or end the previous statement.
- Use `COUNT(DISTINCT ...)`. For very large tables, `APPROX_COUNT_DISTINCT` is available on recent versions, and the PM decides whether an approximate count is acceptable.
- Quote odd names with square brackets, for example `[order]`.

**Where the query runs.** This skill writes the query and the column meanings. If the session has a connector that can run read-only queries against the SQL source, offer to run it with a row cap (illustrative: 1,000 rows), and show the query before running. Never run anything that writes. If the metric will live in Power BI, the PM can paste the result into a semantic model, or ask an analyst to turn the logic into a measure. Do not write the measure unless asked.

## 3. If there is no connector or no access (paste or upload)

- Give the query as text in a fenced block for the analyst to run. Ask for the result as a pasted table or an exported .xlsx or .csv file.
- If the PM works in Excel only, give the spreadsheet method from the references of the matching analytics skill, and say the SQL is for the analyst.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document or PowerPoint outline)

Offer once at the end. Recommend a Word document (.docx) saved beside the source files if there are any. The PM picks the format and the location, and the choice is recorded in one line in the output.

**Route A: connector.** If the session has a connector that can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library is the usual home; a personal OneDrive folder suits drafts). Create the .docx from the converted markdown, never overwrite an existing file (add the date to the name, for example `sql-queries-[topic]-[YYYY-MM-DD].docx`), and return the link with a one-line note of what was written.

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
