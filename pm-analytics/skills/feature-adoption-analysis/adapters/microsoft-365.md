# Adapter: Microsoft 365 (feature-adoption-analysis)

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

**What this skill needs.** Feature usage events, the activation date of each user, and the adoption definition from the PM.

| Input | Fields |
|---|---|
| Feature events | user id, feature name, timestamp |
| Users | user id, activation date, segment (optional) |

Rules for every read:

- Ask for aggregates when the source allows it. Do not pull raw event rows into the chat when a grouped table answers the question.
- Cap the pull (illustrative: 50,000 rows) and say so if the cap is hit. The PM can raise it.
- Record the source name, the filter and the last refresh date in the Gaps list.
- Use one analysis window for every stage, as SKILL.md defines it. Read the window from the PM and do not change it between queries.

**T-SQL for the SQL in SKILL.md.**

| In SKILL.md | T-SQL |
|---|---|
| `DATE_SUB(CURRENT_DATE(), INTERVAL 30 DAY)` | `DATEADD(day, -30, CAST(GETDATE() AS date))` |
| `DATE_TRUNC(e.event_date, WEEK)` | `DATETRUNC(week, e.event_date)` (SQL Server 2022 and later, Azure SQL, Fabric). On older versions use `DATEADD(day, 1 - DATEPART(weekday, e.event_date), CAST(e.event_date AS date))` when Sunday starts the week. Both follow `@@DATEFIRST` |
| `ROUND(SUM(is_activated) / COUNT(DISTINCT user_id), 4)` | `ROUND(CAST(SUM(is_activated) AS decimal(18, 4)) / NULLIF(COUNT(DISTINCT user_id), 0), 4)`. Integer division returns 0 without the cast. |
| `MAX(CASE ...)`, `COUNT(DISTINCT CASE ...)` | Run as written. |

In Excel, breadth is `=Activated/MAU`, aware to activated is `=Activated/Aware`, and habitual is `=COUNTIFS(weeks_col, ">=3")/COUNTA(user_col)`.

## 3. If there is no connector or no access (paste or upload)

- In Power BI, the PM can export a visual or table with "Export data", which gives an .xlsx or .csv. Ask for that file, or for a pasted table.
- In Excel, ask the PM to upload the workbook or paste the range with its header row.
- If only a chart image exists, ask for the numbers behind it. Do not read values off a picture without saying they are estimates.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document or PowerPoint outline)

Offer once at the end. Recommend a Word document (.docx) saved beside the source files if there are any. The PM picks the format and the location, and the choice is recorded in one line in the output.

**Route A: connector.** If the session has a connector that can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library is the usual home; a personal OneDrive folder suits drafts). Create the .docx from the converted markdown, never overwrite an existing file (add the date to the name, for example `feature-adoption-[feature]-[YYYY-MM-DD].docx`), and return the link with a one-line note of what was written.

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
