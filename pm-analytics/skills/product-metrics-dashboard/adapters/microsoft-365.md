# Adapter: Microsoft 365 (product-metrics-dashboard)

Use this file when your stack profile names Microsoft 365 or one of its apps (Power BI, Excel, SQL Server, Azure SQL, Fabric, SharePoint, Teams, Power Automate) for the dashboard and metric tools. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can open a Power BI report, read a semantic model or open an Excel workbook. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading is fine without asking. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. If there is no connector, or the account has no access, use the paste or upload route in section 3. A missing connector never stops the skill.

## 2. Read what exists and hand the design to a Power BI builder

This skill designs the dashboard and does not build it. The steps below read what exists and turn the design into a build list. Build only if the PM asks.

| Need | Microsoft 365 step |
|---|---|
| Existing metrics and dashboards (Question 5) | Read the page names, visuals and measure names of the Power BI report the PM names. List them as the current state. |
| Metric inputs | Read only the columns for the metrics in the hierarchy, from a semantic model, a T-SQL source or an Excel table. |
| Owners, thresholds, runbooks | Keep them in a SharePoint list or an Excel table: metric, owner, threshold, runbook link, review date. |
| Alert rules | Absolute thresholds can use a data alert on a card visual in the Power BI service. Relative and anomaly rules need a scheduled Power Automate flow that reads the measure and posts to the owner in Teams or Outlook. |
| Refresh | Set the scheduled refresh of the semantic model to the cadence in the view spec. |

**Build list.** One report page per view (real-time ops, weekly product, monthly leadership). The North Star is a card at the top, L2 metrics sit in a card row, and L3 diagnostics sit on a drill-through page. One measure per metric, with the definition in the measure description.

**DAX for the common metrics.** Table and column names are examples. The model needs a date table marked as the date table, related to `Events[event_date]` (a date column) and `Revenue[revenue_date]`. `Users` holds one row per activated user (`user_id`, `activation_date`) and relates one to many to `Events[user_id]`. Add this calculated column on `Events`: `days_since_activation = DATEDIFF ( RELATED ( Users[activation_date] ), Events[event_date], DAY )`.

Every window ends on the last date that has events, not on the last date of the date table. A date table that runs into next year then does not empty the cards.

```
DAU = DISTINCTCOUNT ( Events[user_id] )
Period users = DISTINCTCOUNT ( Events[user_id] )
Avg DAU = AVERAGEX ( VALUES ( Events[event_date] ), [DAU] )
DAU to MAU ratio = DIVIDE ( [Avg DAU], [Period users] )
MAU =
VAR LastDate = MAX ( Events[event_date] )
RETURN CALCULATE ( DISTINCTCOUNT ( Events[user_id] ), DATESINPERIOD ( 'Date'[Date], LastDate, -30, DAY ) )
MAU last month = CALCULATE ( [MAU], DATEADD ( 'Date'[Date], -1, MONTH ) )
MAU growth % = DIVIDE ( [MAU] - [MAU last month], [MAU last month] )
DAU vs same day last week = DIVIDE ( [DAU] - CALCULATE ( [DAU], DATEADD ( 'Date'[Date], -7, DAY ) ), CALCULATE ( [DAU], DATEADD ( 'Date'[Date], -7, DAY ) ) )
Last data date = CALCULATE ( MAX ( Events[event_date] ), REMOVEFILTERS ( 'Date' ), REMOVEFILTERS ( Users ) )
D7 cohort = VAR LastData = [Last data date] RETURN CALCULATE ( COUNTROWS ( Users ), Users[activation_date] <= LastData - 7 )
D7 retained = CALCULATE ( DISTINCTCOUNT ( Events[user_id] ), Events[days_since_activation] = 7, REMOVEFILTERS ( 'Date' ) )
D7 retention = DIVIDE ( [D7 retained], [D7 cohort] )
D30 cohort = VAR LastData = [Last data date] RETURN CALCULATE ( COUNTROWS ( Users ), Users[activation_date] <= LastData - 30 )
D30 retained = CALCULATE ( DISTINCTCOUNT ( Events[user_id] ), Events[days_since_activation] = 30, REMOVEFILTERS ( 'Date' ) )
D30 retention = DIVIDE ( [D30 retained], [D30 cohort] )
Revenue = SUM ( Revenue[amount] )
ARPU = DIVIDE ( [Revenue], [MAU] )
NRR =
VAR BaseUsers = CALCULATETABLE ( VALUES ( Revenue[user_id] ), DATEADD ( 'Date'[Date], -12, MONTH ) )
VAR BaseRevenue = CALCULATE ( [Revenue], DATEADD ( 'Date'[Date], -12, MONTH ) )
RETURN DIVIDE ( CALCULATE ( [Revenue], BaseUsers ), BaseRevenue )
```

How each one is defined, as the dashboard reference defines it:

| Measure | Definition | How to use it |
|---|---|---|
| DAU to MAU ratio | Average of the daily distinct users over the period, divided by the distinct users in the period | Put it on a month or last-30-days filter. On a single day it returns 1, so do not use it at day grain |
| MAU | Distinct users in the 30 days that end on the last date with events in the filter | Works on a card, a month slicer and a day axis |
| D7 and D30 retention | Users with an event exactly 7 (or 30) days after activation, divided by users activated at least 7 (or 30) days before the last data date | Put `Users[activation_date]` (a week or month column of it) on the axis. The page date slicer is ignored on purpose |
| ARPU | Revenue in the filter divided by MAU | Use at month grain, so revenue and the 30-day MAU cover about the same days |
| NRR | Revenue now from users who paid in the base period, divided by what those users paid in the base period. New users are left out | Pick a full month or year. The base period is 12 months earlier (illustrative: change `-12` to `-1` for a monthly view) |

Use `DIVIDE` so a zero denominator returns blank. For a relative alert, compare the last measure with the threshold in the owner table. Review thresholds each quarter, as the skill recommends.

Rules for every read: ask for aggregates when the source allows it and do not pull raw rows into the chat. Cap the pull (illustrative: 50,000 rows) and say so if the cap is hit. Record the source name, the filter and the last refresh date in the Gaps list.

## 3. If there is no connector or no access (paste or upload)

- In Power BI, the PM can export a visual or table with "Export data", which gives an .xlsx or .csv. Ask for that file, or for a pasted table.
- In Excel, ask the PM to upload the workbook or paste the range with its header row. If only a chart image exists, ask for the numbers behind it, and label any value read off a picture as an estimate.
- Give the metric definition table with the formula in words and the DAX above, so an analyst can build it. Ask for the current numbers as a pasted table.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document or PowerPoint outline)

Offer once at the end. Recommend a Word document (.docx) saved beside the source files if there are any. A slide outline goes to PowerPoint and a table to Excel. The PM picks the format and the location, and the choice is recorded in one line in the output.

**Route A: connector.** If the session has a connector that can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library for team work, a personal OneDrive folder for drafts). Create the file from the converted markdown, never overwrite an existing file (add the date, for example `product-metrics-dashboard-[topic]-[YYYY-MM-DD].docx`), and return the link with a one-line note of what was written.

**Route B: a shell is available.** Write the markdown to a file. If `command -v pandoc` finds it, run `pandoc <file>.md -o <file>.docx` (use `-o <file>.pptx` for a slide outline). Otherwise, if python-docx is installed, save this as `md2docx.py` and run `python3 md2docx.py <file>.md <file>.docx`. Bold markers and fenced blocks come out as plain text, so say so.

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

If neither tool exists, or there is no connector and no shell, give the markdown in chat. Tell the PM to paste it into a new Word document, apply heading styles, and turn each table with Insert, Table, Convert Text to Table using the pipe character as the separator.
