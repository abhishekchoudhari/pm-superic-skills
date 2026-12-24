# Adapter: Microsoft 365 (release-management)

Use this file when your stack profile names Microsoft 365 or one of its apps (Azure Boards, Planner, Power BI, Power Automate, Outlook, Teams, Word, SharePoint) for the release plan, tickets and monitoring. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can read work items from Azure Boards or tasks from Planner, read Word files in SharePoint, and read a Power BI report. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading is fine without asking. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. If there is no connector, or the account has no access, use the paste or upload route in section 3. A missing connector never stops the skill.

## 2. Tool steps (SKILL.md Steps 4, 6, 7 and 8)

**Read the inputs (Setup, Step 6).** The PRD, test plan and sizing forecast come from the files the PM names. For the readiness checklist, read the state of the linked work items in Azure Boards or Planner (open, blocked, done) and report counts and titles, not the full item text. Say which checklist rows were checked against a ticket and which rest on the PM's word.

**Mission control view (Step 4).** The skill writes a specification. It does not build the report. For each measure give: family (adoption, impact, side effects, business outcome), baseline (the control group's rate in the same period where one exists), go, pause and rollback thresholds, data lag, source. Write it so the data team can build one Power BI report page per family. If a report already exists, read its measures and baselines from it and name the report. Alerts: describe each rule (measure, threshold, who is told). Creating a data alert or a Power Automate flow changes a live system and notifies people, so show the rule and wait for a yes.

Sample size per arm in Excel, rounded up: `=ROUNDUP(16*p*(1-p)/d^2,0)`, with the control group's rate p and the smallest change d in two labelled cells (illustrative rule of thumb). Pause flag `=IF(OR(err>2*base_err,contacts>1.5*base_contacts),"Recommend pause","Go")` (the multiples are illustrative).

**Communication handoff (Step 7).** Draft the internal note, the support briefing, the status line and the incident note as text in the chat. A Teams channel post, an Outlook message or a calendar invite goes out only after the PM says yes, to the recipients the PM names. Draft the status line for the team channel once, then reuse it.

**After the release (Step 8).** The 30 and 90 day reviews and the quarterly flag review can be Outlook calendar entries. Flag clean-up can be one Planner task or Azure Boards item per flag, with an owner and a due date. Propose the list, and create nothing until the PM says yes. Flag settings themselves stay with engineering.

## 3. If there is no connector or no access (paste or upload)

- Ask the PM to paste the PRD summary, the checklist status and the baselines, or upload the files.
- The mission control specification and the communication drafts work from pasted baselines.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document)

Offer once at the end. Recommend a Word document (.docx) saved beside the source files if there are any. The PM picks the format and the location, and the choice is recorded in one line in the output.

- **Connector:** if the session can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library is the usual home; a personal OneDrive folder suits drafts). Create the .docx from the markdown, never overwrite an existing file (add the date, for example `release-plan-[release]-[YYYY-MM-DD].docx`), and return the link with a one-line note of what was written.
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
