# Adapter: Microsoft 365 (ab-test-analysis)

Use this file when your stack profile names Microsoft 365 or one of its apps (Excel, Power BI, SQL Server, Azure SQL, Fabric, Word, Loop, SharePoint) for the results export, the test plan and the segment data. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can open Excel workbooks and CSV files, read a Power BI report table, read a Word or Loop page, and create files in SharePoint or OneDrive. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading needs no confirmation. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. With no connector or no access, use section 3. A missing connector never stops the skill.

## 2. Read the results and check the numbers

**Results (Setup).** Read the export the PM names from SharePoint or OneDrive (.xlsx or .csv), or the table or visual in a Power BI report. Ask for these per variant: users or exposures, the count of conversions for the primary metric, and the guardrail counts. The sample ratio check needs the exposure counts alone, so ask for them first.

**Test plan.** Read the hypothesis, metric definitions and dates from the Word document or Loop page the PM names, and reuse them.

**Segment cuts (next steps).** For a database table in SQL Server, Azure SQL or Fabric, use `sql-queries` (Analytics plugin) for the T-SQL, or ask the PM to paste the table.

**Checks in Excel.** If the PM wants to re-check a number in a workbook, give the formula, and mark it as a check, not as a replacement for the method in SKILL.md.

| Check | Excel formula (cells are examples) |
|---|---|
| Sample size per variant | `=(1.96+0.84)^2*2*B1*(1-B1)/B2^2` with baseline in B1, absolute MDE in B2 |
| Sample ratio check | `=CHISQ.TEST(actual_range, expected_range)`, which returns a p-value |
| Two-proportion z | `=(p2-p1)/SQRT(pool*(1-pool)*(1/n1+1/n2))`, with `pool=(x1+x2)/(n1+n2)` |
| Two-sided p-value | `=2*(1-NORM.S.DIST(ABS(z),TRUE))` |

If the PM wants the decision posted in Teams, show the draft in chat and send nothing without a yes.

## 3. If there is no connector or no access (paste or upload)

- Ask for a pasted table or an uploaded .xlsx or .csv with variant, users and conversions, and the dates.
- Ask for the test plan as pasted text. If it is missing, list the missing items under Gaps, as SKILL.md says.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document or PowerPoint outline)

Offer once at the end. Recommend a Word document (.docx) beside the source files if there are any. The PM picks the format and the place, and the choice is recorded in one line in the output.

**Connector.** If the session can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library for team work, a personal OneDrive folder for drafts). Create the file from the markdown, never overwrite an existing one (put the date in the name, for example `ab-test-decision-[YYYY-MM-DD].docx`), and return the link.

**Shell.** Write the markdown to a file. If `pandoc` is installed, run `pandoc file.md -o file.docx` (or `-o file.pptx` for a slide outline). Otherwise, if python-docx is installed, save this as `md2docx.py` and run `python3 md2docx.py file.md file.docx`. Bold markers come out as plain text.

```python
import re, sys
from docx import Document
doc = Document()
rows = open(sys.argv[1], encoding="utf-8").read().splitlines()
cut = lambda r: [c.strip() for c in r.strip().strip("|").split("|")]
i = 0
while i < len(rows):
    t = rows[i]
    if t.startswith("#"):
        n = len(t) - len(t.lstrip("#"))
        doc.add_heading(t[n:].strip(), min(n, 4))
    elif t.startswith("|") and i + 1 < len(rows) and set(rows[i + 1].replace("|", "").strip()) <= set("-: "):
        head, i = cut(t), i + 2
        tb = doc.add_table(rows=1, cols=len(head))
        tb.style = "Table Grid"
        for j, h in enumerate(head):
            tb.rows[0].cells[j].text = h
        while i < len(rows) and rows[i].startswith("|"):
            new = tb.add_row().cells
            for j, c in enumerate(cut(rows[i])[:len(head)]):
                new[j].text = c
            i += 1
        continue
    elif re.match(r"\s*[-*] ", t):
        doc.add_paragraph(re.sub(r"^\s*[-*] ", "", t), style="List Bullet")
    elif t.strip():
        doc.add_paragraph(t)
    i += 1
doc.save(sys.argv[2])
```

**Neither.** Give the markdown in chat. The PM pastes it into Word, applies heading styles, and turns each table into a Word table with Insert, Table, Convert Text to Table using the pipe character.
