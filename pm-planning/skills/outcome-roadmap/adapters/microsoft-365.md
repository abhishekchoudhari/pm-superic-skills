# Adapter: Microsoft 365 (outcome-roadmap)

Use this file when your stack profile names Microsoft 365 or one of its apps (Azure Boards, Planner, Excel, PowerPoint, Word, Power BI, SharePoint) for the current roadmap and the baselines. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can read work items from Azure Boards, tasks from Planner, an Excel roadmap sheet, a PowerPoint roadmap slide or a Word roadmap, and read Power BI or Excel metrics. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading is fine without asking. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. If there is no connector, or the account has no access, use the paste or upload route in section 3. A missing connector never stops the skill.

## 2. Tool steps (SKILL.md Steps 1, 5 and 7)

**Read the current roadmap (Step 1).**

| Where it lives | How to read it |
|---|---|
| Azure Boards | Epics and features of the area the PM names: title, state, iteration or target date, tags. Treat each as one item to classify. |
| Planner | Tasks of the plan: title, bucket (often Now, Next, Later), labels, due date. |
| Excel or Word roadmap | The rows or list the PM names. |
| PowerPoint roadmap slide, or a screenshot | Read the slide text. For an image, read what is visible and ask the PM to confirm items that are unclear. |

Cap the read at a number the PM can review (illustrative: 100 items). Keep the original wording in an "as written" column so the PM can trace each outcome back to an item.

**Read the baselines (Step 5).** For each outcome metric, read the current value from the Power BI report, dataset or Excel sheet the PM names. Record the figure, its date and its source. If the metric cannot be read, set a learning milestone, as SKILL.md says, and do not guess a baseline.

**Quarter windows (Step 7).** Use the iteration or target dates in Azure Boards or Planner only as a hint for which window an item sits in. The window is the PM's call.

The skill writes outcomes. It never changes a work item, a bucket or a label. If the PM wants the outcome names written back (for example as a tag on each item), show the list of changes first and wait for a yes.

## 3. If there is no connector or no access (paste or upload)

- Ask for the roadmap as pasted text, a list, or an uploaded .xlsx, .docx, .pptx or image. Ask for baselines as pasted figures with dates.
- No baseline means a learning milestone, as in SKILL.md.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document or PowerPoint outline)

Offer once at the end. Recommend a Word document (.docx) for the full output, and a PowerPoint outline (.pptx) if the PM needs slides, saved beside the source files if there are any. The PM picks the format and the location, and the choice is recorded in one line in the output.

- **Connector:** if the session can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library is the usual home; a personal OneDrive folder suits drafts). Create the .docx or .pptx from the markdown, never overwrite an existing file (add the date, for example `outcome-roadmap-[period]-[YYYY-MM-DD].docx`), and return the link with a one-line note of what was written.
- **Shell available:** write the markdown to a file. If `command -v pandoc` finds it, run `pandoc <file>.md -o <file>.docx`: pipe tables become Word tables and `#` headings become heading styles. Otherwise, if python-docx is installed (`python3 -c "import docx"`), save the script below as `md2docx.py` and run `python3 md2docx.py <file>.md <file>.docx`. Bold markers and fenced blocks come out as plain text, so say so. For slides, if `command -v pandoc` finds it, run `pandoc <file>.md -o <file>.pptx`: level 2 headings become slides and bullet lists stay as bullets. Otherwise, if python-pptx is installed, build one slide per heading with the bullets as body text, and put tables in a table shape.
- **Neither:** give the markdown in chat. Tell the PM to paste it into a new Word document, apply heading styles, and turn each table with Insert, Table, Convert Text to Table using the pipe character as the separator. For slides: tell the PM to paste it into PowerPoint in Outline view, with one line per slide title and indented lines for the bullets, and to rebuild each table with Insert, Table.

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

A one-page view suits PowerPoint: one slide, outcomes by quarter window, with the metric, baseline and target on each card.
