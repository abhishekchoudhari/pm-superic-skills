# Adapter: Microsoft 365 (quarterly-planning)

Use this file when your stack profile names Microsoft 365 or one of its apps (Azure Boards, Planner, Excel, Word, PowerPoint, Power BI, Outlook, SharePoint) for the backlog, last quarter's plan and the metrics. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can read work items from Azure Boards, tasks from Planner, Excel, Word and PowerPoint files in SharePoint or OneDrive, and a Power BI dataset. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading is fine without asking. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. If there is no connector, or the account has no access, use the paste or upload route in section 3. A missing connector never stops the skill.

## 2. Tool steps (SKILL.md Steps 1 to 7; references/mode-a.md, mode-b.md, mode-c.md)

**Read the inputs (Setup, Steps 2 and 3).** Last quarter's plan, scorecard or review come from the Word, Excel or PowerPoint files the PM names. The initiative list for P0, P1 and P2 comes from Azure Boards (the area and iteration the PM names), a Planner plan, or an Excel list: title, owner, effort, linked key result. Key result baselines come from the Power BI report or Excel sheet the PM names, with the figure's date and source. Cap the read at a number the PM can review (illustrative: 100 items).

**Checks in Excel (Steps 2 to 5, Mode B4).** Formulas use English function names and commas; if the PM's regional settings use semicolons, swap them. Keep each illustrative default in its own labelled cell so the PM can replace it.

| Check | Formula |
|---|---|
| Capacity percentages total 100% | `=IF(ROUND(SUM(cap_range),4)=1,"OK","Does not total 100%")` |
| Floor for keep-the-lights-on work | `=IF(SUMIFS(cap_range,cat_range,"[category]")<0.2,"Below floor","OK")` (20% is illustrative) |
| Headcount ties to the team total | `=IF(SUM(fte_range)=TeamTotal,"OK","Check")` |
| Share of capacity in P0 | `=SUMIFS(Effort,Priority,"P0")/Capacity` |
| Key result has all four parts | `=IF(COUNTBLANK(B2:E2)=0,"Complete","Gap")` for baseline, target, date and source |

**Mode C, the QBR deck.** Write the narrative first, then one slide per narrative point, so every slide traces to the narrative. Save as a PowerPoint outline (section 4). Charts are the PM's to build from the sources named.

**Planning cadence (Step 6).** The kickoff, alignment, soft commit, retrospective, commit and check-in steps can become Outlook calendar entries. Propose the dates and the invitee list. Creating invites sends mail, so wait for a yes. Never invite people the PM has not named.

## 3. If there is no connector or no access (paste or upload)

- Ask for last quarter's plan, the initiative list and the key result figures as pasted text or uploaded files.
- The mode is chosen from the PM's answer in Step 1, with or without a connector.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document or PowerPoint outline)

Offer once at the end. Recommend a Word document (.docx) for the full output, and a PowerPoint outline (.pptx) if the PM needs slides, saved beside the source files if there are any. The PM picks the format and the location, and the choice is recorded in one line in the output.

- **Connector:** if the session can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library is the usual home; a personal OneDrive folder suits drafts). Create the .docx or .pptx from the markdown, never overwrite an existing file (add the date, for example `quarterly-plan-[team]-[quarter]-[YYYY-MM-DD].docx`), and return the link with a one-line note of what was written.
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
