# Adapter: Microsoft 365 (spending-insights-design)

Use this file when your stack profile names Microsoft 365 or one of its apps (Power BI, Excel, SQL Server, Azure SQL, Fabric, SharePoint, OneDrive) for the transaction and category data. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can run read-only queries against a Power BI semantic model or a SQL source, or open an Excel workbook. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading is fine without asking. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. If there is no connector, or the account has no access, use the paste or upload route in section 3. A missing connector never stops the skill.

## 2. Read the data and test the anomaly rule

| Source | How to read it |
|---|---|
| Power BI semantic model | Ask which model and table. Query only the columns you need, grouped as far as the model allows. |
| SQL Server, Azure SQL, Synapse or Fabric warehouse | Write the query in T-SQL (see the `sql-queries` skill, Analytics plugin, and its Microsoft 365 adapter). Show it to the PM and run it read-only. |
| Excel workbook in SharePoint or OneDrive | Read the table or sheet the PM names. Check the header row and the date columns. |

**What this skill needs.** A sample of transactions with the category, not the raw personal records: user id (hashed or a test key), date, amount, category, merchant name. Ask the data owner which fields may be shared. Use grouped counts where they answer the question.

**T-SQL for the unusual-charge rule** (Step 7: mean plus 2 population standard deviations over the last six months; the window and multiplier are illustrative):

```sql
DECLARE @check_date date = '[YYYY-MM-DD]';
WITH hist AS (
  SELECT user_id, category, COUNT(*) AS n, AVG(amount) AS mean_amt, STDEVP(amount) AS sd_amt
  FROM transactions
  WHERE txn_date >= DATEADD(month, -6, @check_date) AND txn_date < @check_date
  GROUP BY user_id, category)
SELECT t.txn_id, t.amount, h.mean_amt, h.sd_amt
FROM transactions t JOIN hist h ON h.user_id = t.user_id AND h.category = t.category
WHERE t.txn_date = @check_date AND h.n >= 6 AND t.amount > h.mean_amt + 2 * h.sd_amt;
```

For 3 to 5 earlier transactions the skill uses the median plus 3 MAD. Compute the median with `PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY amount) OVER (PARTITION BY user_id, category)`, then the median of the absolute deviations the same way in a second step. With fewer than 3 earlier transactions, do not flag. The `n >= 6` filter above is the cut implied between the two rules, so state it. Excel: `=AVERAGE(range) + 2 * STDEV.P(range)` and `=MEDIAN(range) + 3 * MEDIAN(ABS(range - MEDIAN(range)))` entered as an array formula.

**Measures** (Step 9). Click rate per nudge type: `=Clicks / Impressions`. Check the weekly cap with `COUNTIFS(user_col, A2, week_col, B2)`. In Power BI use `DIVIDE ( [Clicks], [Impressions] )`.

Rules for every read: ask for aggregates when the source allows it and do not pull raw rows into the chat. Cap the pull (illustrative: 50,000 rows) and say so if the cap is hit. Record the source name, the filter and the last refresh date in the Gaps list.

## 3. If there is no connector or no access (paste or upload)

- In Power BI, the PM can export a visual or table with "Export data", which gives an .xlsx or .csv. Ask for that file, or for a pasted table.
- In Excel, ask the PM to upload the workbook or paste the range with its header row. If only a chart image exists, ask for the numbers behind it, and label any value read off a picture as an estimate.
- Ask for a hand-made sample of 50 to 100 transactions with categories, and say which rule results are only illustrations.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document or PowerPoint outline)

Offer once at the end. Recommend a Word document (.docx) saved beside the source files if there are any. A slide outline goes to PowerPoint and a table to Excel. The PM picks the format and the location, and the choice is recorded in one line in the output.

**Route A: connector.** If the session has a connector that can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library for team work, a personal OneDrive folder for drafts). Create the file from the converted markdown, never overwrite an existing file (add the date, for example `spending-insights-design-[topic]-[YYYY-MM-DD].docx`), and return the link with a one-line note of what was written.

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
