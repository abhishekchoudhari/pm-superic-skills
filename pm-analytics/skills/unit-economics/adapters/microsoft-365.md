# Adapter: Microsoft 365 (unit-economics)

Use this file when your stack profile names Microsoft 365 or one of its apps (Excel, Power BI, SQL Server, Azure SQL, Fabric, SharePoint, OneDrive) for the spend, customer and cost data. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can open an Excel workbook, or run read-only queries against a Power BI semantic model or a SQL source. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading is fine without asking. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. If there is no connector, or the account has no access, use the paste or upload route in section 3. A missing connector never stops the skill.

## 2. Read the inputs and build the model in Excel

**Read the inputs.** Ask the PM which workbook, model or table holds each input, and read only those cells or columns.

| Input | Where it usually lives | Fields |
|---|---|---|
| Acquisition spend by channel | Finance workbook or marketing table | period, channel, spend, referral incentives, onboarding cost |
| New customers by channel | Customer table or Power BI model | period, channel, new customers |
| Retention and churn | Cohort table | cohort month, age in months, active customers |
| ARPU and variable cost | Billing and cost tables | period, revenue per customer, hosting, support, commission |

In T-SQL, aggregate spend and customers in separate steps and join the results, so spend is not repeated for every customer row. Use `SUM(spend)` per channel in one CTE and `COUNT(DISTINCT customer_id)` per channel in the other, then divide with `/ NULLIF(new_customers, 0)`. Cast one side to decimal first.

**Excel formulas** (one row per channel, inputs in named cells):

| Measure | Formula |
|---|---|
| Channel CAC | `=Spend / NewCustomers` |
| Fully loaded CAC | `=(Spend + Incentives + OnboardCost * NewCustomers) / NewCustomers` |
| Blended CAC | `=SUM(Spend_col) / SUM(New_col)` |
| Contribution per month | `=ARPU * (1 - VarShare) - VarCostPerCustomer` |
| LTV, method A | `=Contribution * (1 - (1 - Churn) ^ N) / Churn` |
| LTV, method B | `=SUMPRODUCT(Contribution_range, Retention_range)` with retention weighted by surviving customers |
| LTV to CAC, payback | `=LTV / CAC` and `=CAC / Contribution` |
| Stop-scaling line | `=LTV / TargetRatio` |

For the sensitivity table (Step 10), put each lever at 80%, 100% and 120% in three columns and recompute the ratio from contribution, not by scaling. A What-If data table works. For churn, show `=1/(Churn*0.8)` and `=1/(Churn*1.2)` against `=1/Churn`, because the swing is not symmetric.

Rules for every read: ask for aggregates when the source allows it and do not pull raw rows into the chat. Cap the pull (illustrative: 50,000 rows) and say so if the cap is hit. Record the source name, the filter and the last refresh date in the Gaps list.

## 3. If there is no connector or no access (paste or upload)

- In Power BI, the PM can export a visual or table with "Export data", which gives an .xlsx or .csv. Ask for that file, or for a pasted table.
- In Excel, ask the PM to upload the workbook or paste the range with its header row. If only a chart image exists, ask for the numbers behind it, and label any value read off a picture as an estimate.
- If there is no workbook, ask for the inputs as a pasted table (spend, new customers, ARPU, variable cost, churn) and compute in chat. Offer the formulas above so the PM can rebuild the model in Excel.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document or PowerPoint outline)

Offer once at the end. Recommend a Word document (.docx) saved beside the source files if there are any. A slide outline goes to PowerPoint and a table to Excel. The PM picks the format and the location, and the choice is recorded in one line in the output.

**Route A: connector.** If the session has a connector that can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library for team work, a personal OneDrive folder for drafts). Create the file from the converted markdown, never overwrite an existing file (add the date, for example `unit-economics-[topic]-[YYYY-MM-DD].docx`), and return the link with a one-line note of what was written.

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
