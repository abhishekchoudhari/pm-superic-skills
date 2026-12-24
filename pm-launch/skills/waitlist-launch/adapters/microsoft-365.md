# Adapter: Microsoft 365 (waitlist-launch)

Use this file when your stack profile names Microsoft 365 or one of its apps (Forms, Excel, Power BI, SQL Server, Azure SQL, Fabric, Outlook, Word) for sign-ups, invites, support and analytics. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can read Forms results and Excel sheets, read a Power BI dataset or a SQL Server, Azure SQL or Fabric table, and read a shared mailbox the PM names. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading is fine without asking. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. If there is no connector, or the account has no access, use the paste or upload route in section 3. A missing connector never stops the skill.

## 2. Tool steps (SKILL.md Steps 2, 4, 5 and 7)

**Read the inputs (Setup, Steps 4 and 7).** Sign-ups come from the Forms response sheet or the table the PM names. Invites sent, activations, support replies and error rates come from the Power BI report or warehouse table the PM names. Support replies inside target can be counted from a shared mailbox export. Read counts and rates. A waitlist holds personal data: do not copy names or email addresses into the output, and say that only aggregates were read.

**Sign-up page (Step 2).** The skill writes the page copy and the fields. The PM builds the form (a Forms form is one option). Offer to list the fields; do not create the form unless the PM asks and says yes.

**Waves and metrics in Excel (Steps 4 and 7).** Formulas use English function names and commas; if the PM's regional settings use semicolons, swap them. Keep each illustrative default in its own labelled cell so the PM can replace it.

| Item | Formula |
|---|---|
| Weekly capacity | `=MIN(ConversationCapacity,SystemLoadCapacity)` |
| First wave (40%, illustrative) | `=ROUNDDOWN(0.4*Capacity,0)` |
| Gate to release the next wave | `=IF(AND(Activation7d>=0.4,SupportInTarget>=0.9,Defects=0,ErrRate<=BaseErr),"Recommend release","Recommend hold")` (all four thresholds illustrative) |
| Pause flag | `=IF(OR(Activation7d<0.25,SupportInTarget<0.75,Defects>0,ErrRate>2*BaseErr),"Recommend pause","")` |
| Sign-up rate | `=IFERROR(SignUps/Visitors,0)` |
| K-factor (share who invite, times invites per inviter, times invite conversion) | `=IFERROR((Referrers/LetInFromList)*(InvitesSent/Referrers)*(ReferralSignUps/InvitesSent),0)` |
| Referral rate | `=IFERROR(Referrers/LetInFromList,0)` |
| Abuse hold rate | `=IFERROR(HeldReferrals/ReferralSignUps,0)` |
| Waitlist to active | `=IFERROR(Activated7d/Invited,0)` |
| Quality gap | `=Retention30_referred-Retention30_organic` |

Read a wave only after its 7 days have passed. Keep the date of each read next to each wave.

**Invites (Steps 4 and 5).** Draft the invite and the wait-period messages as text in the chat. Sending through Outlook or any mail tool is a send to many people, so show the text, the audience size and the wave, and wait for a yes.

## 3. If there is no connector or no access (paste or upload)

- Ask for counts as pasted text or an uploaded .xlsx: sign-ups, invited, activated in 7 days, support replies in target, open critical defects.
- Without counts, set the gates and leave the actuals blank.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document)

Offer once at the end. Recommend a Word document (.docx) saved beside the source files if there are any. The PM picks the format and the location, and the choice is recorded in one line in the output.

- **Connector:** if the session can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library is the usual home; a personal OneDrive folder suits drafts). Create the .docx from the markdown, never overwrite an existing file (add the date, for example `waitlist-plan-[product]-[YYYY-MM-DD].docx`), and return the link with a one-line note of what was written.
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
