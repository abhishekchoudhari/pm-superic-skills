# Adapter: Microsoft 365 (pre-mortem)

Use this file when your stack profile names Microsoft 365 or one of its apps (Word, Excel, Forms, Teams, Planner, Azure Boards, Outlook, SharePoint) for the launch documents and the risk actions. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can read Word, Excel and PowerPoint files in SharePoint or OneDrive, read Forms results, and create tasks in Planner or work items in Azure Boards. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading is fine without asking. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. If there is no connector, or the account has no access, use the paste or upload route in section 3. A missing connector never stops the skill.

## 2. Tool steps (SKILL.md Steps 1 to 8)

**Read the inputs (Setup).** Read the PRD, launch plan, test results and beta feedback from the files the PM names. For beta feedback in Forms, read the response sheet in Excel and report counts, not individual answers. Name each source in the output. Anything not read goes under Gaps.

**Team round (Step 2a, Full workshop).** Collect the failure stories before the meeting: a Forms form with one question ("It is [date plus 30 days] and the launch failed because ...") and a function field, or a thread in the Teams channel the PM names. The PM creates and shares the form or posts in the channel. Do not post for them. Pool the answers by function before Step 3.

**Score in Excel (Steps 3 and 4).** Formulas use English function names and commas; if the PM's regional settings use semicolons, swap them. Keep each illustrative default in its own labelled cell so the PM can replace it.

| Item | Formula |
|---|---|
| Score | `=Likelihood*Effect` (each 1 to 3, illustrative) |
| Class | `=IF(Override="Yes","Fix before launch (override)",IF(S>=6,"Fix before launch",IF(S>=3,"Fast follow","Track")))` |
| Order | sort by score, then irreversibility, then days to fix |
| Days before launch | `=LaunchDate-ActionDate`, flag `=IF(days<3,"Review date","OK")` (3 days is illustrative) |

**Action plans (Step 5).** For each fix-before-launch risk the output has risk, mitigation, owner, date and done-when. Offer to create one Planner task or Azure Boards work item per row, with the owner and the date. Show the list first. Creating tasks assigns work to people, so wait for a yes. Never assign to someone the PM did not name.

**Revisit (Step 8).** Offer Outlook calendar entries 2 to 3 weeks and 3 days before launch (illustrative). Wait for a yes before inviting anyone.

## 3. If there is no connector or no access (paste or upload)

- Ask the PM to paste the PRD summary, launch plan and any test or beta results, or upload the files.
- Run the team round live in a meeting, or by pasted answers. The method does not change.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document)

Offer once at the end. Recommend a Word document (.docx) saved beside the source files if there are any. The PM picks the format and the location, and the choice is recorded in one line in the output.

- **Connector:** if the session can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library is the usual home; a personal OneDrive folder suits drafts). Create the .docx from the markdown, never overwrite an existing file (add the date, for example `pre-mortem-[launch]-[YYYY-MM-DD].docx`), and return the link with a one-line note of what was written.
- **Shell available:** write the markdown to a file. If `command -v pandoc` finds it, run `pandoc <file>.md -o <file>.docx`: pipe tables become Word tables and `#` headings become heading styles. Otherwise, if python-docx is installed (`python3 -c "import docx"`), save the script below as `md2docx.py` and run `python3 md2docx.py <file>.md <file>.docx`. Bold markers and fenced blocks come out as plain text, so say so.
- **Neither:** give the markdown in chat. Tell the PM to paste it into a new Word document, apply heading styles, and turn each table with Insert, Table, Convert Text to Table using the pipe character as the separator.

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
