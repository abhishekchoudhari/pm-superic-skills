# Adapter: Microsoft 365 (growth-accounting)

Use this file when your stack profile names Microsoft 365 or one of its apps (SQL Server, Azure SQL, Synapse, Fabric, Power BI, Excel) for the user and revenue data. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can read a Power BI semantic model, an Excel workbook or a SQL source. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading is fine without asking. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. If there is no connector, or the account has no access, use the paste or upload route in section 3. A missing connector never stops the skill.

## 2. Data steps and T-SQL for Part 6

**Pick the source from the stack profile.**

| Source | How to read it |
|---|---|
| SQL Server, Azure SQL, Synapse or a Fabric warehouse | Run the monthly query from Part 6 in the T-SQL form below, read-only, after showing it to the PM. |
| Power BI semantic model | Ask for one table: user id, activity month, revenue. Query only those columns, grouped by month if the model allows it. |
| Excel workbook in SharePoint or OneDrive | Read the table or sheet the PM names. Check that it has one row per user and month, or one row per event. |

Pull monthly user activity, not raw events, whenever the source allows it. Record the source name and the date of the last refresh in the Gaps list.

**T-SQL replacements for the monthly query in Part 6.**

| Default dialect syntax | T-SQL replacement |
|---|---|
| `DATE_TRUNC(event_date, MONTH)` | `DATETRUNC(month, event_date)` (SQL Server 2022 and later, Azure SQL, Fabric). On older versions use `DATEADD(month, DATEDIFF(month, 0, event_date), 0)` or `DATEFROMPARTS(YEAR(event_date), MONTH(event_date), 1)` |
| `DATE_SUB(activity_month, INTERVAL 1 MONTH)` | `DATEADD(month, -1, activity_month)` |
| `DATE_ADD(activity_month, INTERVAL 1 MONTH)` | `DATEADD(month, 1, activity_month)` |
| `DATE_DIFF(activity_month, prev_active_month, MONTH)` | `DATEDIFF(month, prev_active_month, activity_month)` |
| `GROUP BY 1, 2` | `GROUP BY user_id, DATETRUNC(month, event_date)`. Ordinals are not allowed in `GROUP BY`. `ORDER BY 1, 2` is allowed. |
| Weekly run: `DATE_TRUNC(d, WEEK)`, `INTERVAL 1 WEEK`, `DATE_DIFF(a, b, WEEK)` | `DATETRUNC(week, d)` (SQL Server 2022 and later; check the first day of the week; older versions: `DATEADD(day, 1 - DATEPART(weekday, d), CAST(d AS date))`), `DATEADD(week, 1, d)`, `DATEDIFF(week, b, a)` |
| Ratio columns (quick ratio, net revenue retention, churn rate) | `CAST(new_users AS decimal(18, 4)) / NULLIF(churned_users, 0)`. Without the cast, 14,000 / 19,000 returns 0 instead of 0.74. |

A CTE must follow a statement that ends with a semicolon: start with `;WITH`.

**Dormancy threshold.** This is the PM's choice in SKILL.md. Write it as a named value at the top of the query so the PM can change it in one place.

## 3. If there is no connector or no access (paste or upload)

- Ask for an exported monthly table (user id, activity month, revenue) as .xlsx or .csv, or a pasted summary of new, retained, resurrected and churned users per month.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document or PowerPoint outline)

Offer once at the end. Recommend a Word document (.docx) saved beside the source files if there are any. The PM picks the format and the location, and the choice is recorded in one line in the output.

**Route A: connector.** If the session has a connector that can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library is the usual home; a personal OneDrive folder suits drafts). Create the .docx from the converted markdown, never overwrite an existing file (add the date to the name, for example `growth-accounting-[period]-[YYYY-MM-DD].docx`), and return the link with a one-line note of what was written.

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
