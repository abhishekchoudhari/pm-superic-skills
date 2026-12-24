# Operations

Run the team rhythm and the communication around it. This plugin helps with ten jobs: designing and auditing meetings, writing meeting notes, writing updates for a manager, leadership or a board, mapping stakeholders, running a retrospective, tracking vendor and internal dependencies in one sheet, and a few everyday utilities: a draft non-disclosure agreement, a draft privacy policy, a resume review and a proofread. Every skill asks at most five questions, each with a default, and finishes in plain markdown you can paste anywhere. You decide what to send, sign or change.

## Install

In Claude Code:

```
/plugin install pm-operations@pm-superic-skills
```

For Copilot, ChatGPT and other tools, see `HARNESSES.md` at the repository root.

## Which skill do I need?

| If you need to... | Use |
|---|---|
| Set up a team's meetings, run one meeting, or cut meeting load | `team-meeting-rhythm` |
| Turn a transcript or rough notes into decisions, owned actions and open questions | `meeting-notes` |
| Write a weekly, monthly or board update calibrated to the reader | `executive-stakeholder-update` |
| Work out who can help or hurt an initiative and how to talk to each person | `stakeholder-map` |
| Run a sprint retrospective and leave with two or three owned actions | `sprint-retro` |
| Chase vendors and internal teams and keep one tracker sheet current | `project-management-tracker` |
| Draft a non-disclosure agreement before sharing confidential material | `draft-nda` |
| Draft a privacy policy for a product that collects data | `privacy-policy` |
| Get a PM resume reviewed against ten checks | `review-resume` |
| Proofread a draft for grammar, logic and flow without rewriting it | `writing-review` |

Not sure? Run `/pm-operations:start` and say what you are trying to do.

## Skills

### `team-meeting-rhythm`

**What it does.** Designs and runs a product team's operating rhythm: which meetings exist, why, how often and what each one decides.
**Use it when** you are setting up a new team's cadence, cutting meeting load, preparing a weekly leadership, business review or all-hands agenda, or decisions keep slipping.
**Give it.** The mode you want, team size and shape, current recurring meetings, the biggest problem (decisions slipping, low visibility, too many meetings, misalignment) and any fixed company rituals.
**You get.** Run a meeting: an agenda and pre-read list, or minutes with decisions and actions. Design the rhythm: the full cadence from daily to quarterly with purpose, owner, inputs and outputs. Audit the load: current meetings scored, what to cut, merge or make asynchronous, and hours saved.
**Depth.** Three modes: Run a meeting, Design the rhythm, Audit the load. The skill infers the mode and says which it chose. Design starts with a short audit when meetings already exist.
**Example.** "We are a 25 person product group with four squads. Decisions slip and nobody sees what others are doing. Design the rhythm, and fit it around quarterly planning."
**Hands on to.** `quarterly-planning` (Planning), `meeting-notes` (Operations), `executive-stakeholder-update` (Operations), `sprint-retro` (Operations).

### `meeting-notes`

**What it does.** Turns a transcript or rough notes into a clear record: date, participants, topic, key points, decisions, action items with owners and dates, and open questions.
**Use it when** a meeting has just finished, you are processing a recording, or you need a recap for people who were not there.
**Give it.** The transcript or notes (required), date, time and participants if the transcript does not say, who will read the summary, a proposed date for actions with none, and anything off the record.
**You get.** The filled summary, saved as `Meeting-Summary-[date]-[topic].md`. Actions with no date get a proposed date marked "proposed" (default: five working days after the meeting).
**Depth.** Quick summary (points, actions, decisions, open questions), Standard summary (adds an action check on owner, verb and date, topic grouping and a roadmap or strategy tag), Full summary (adds a Different views section and a short recap for people who were absent). Default: Quick summary. A meeting under 30 minutes or with no decisions gets Quick.
**Example.** "Here is the transcript of today's 45 minute planning call. Standard summary. Leave out the last five minutes, which were off the record."
**Hands on to.** `team-meeting-rhythm` (Operations), `executive-stakeholder-update` (Operations), `sprint-plan` (Build).

### `executive-stakeholder-update`

**What it does.** Drafts the update itself, weekly, monthly or milestone-based, for a manager, a leadership team or a board, at the right altitude for the reader.
**Use it when** someone asks for a status update, leadership update, exec update or board update.
**Give it.** Who is writing to whom and how often, the period and two or three headline events, what is held up or at risk, the decision or support you need, and for leadership and board updates the key metrics and anything sensitive such as a miss.
**You get.** MODE A: under 400 words, scannable in two minutes. MODE B: one page with a scorecard, initiatives and decisions needed. MODE C: two pages for the main body with an optional appendix. Missing metrics appear as `[insert current value]`, never invented. Optional sections cover team health and staffing and incidents and support load, using only what you give it. A metric that moved because tracking or a flow changed is labelled "tracking changed" instead of reported as performance. A recurring-meeting mode keeps a rolling action log that carries every open action forward with its owner and due date. For products that move money, hold balances or extend credit, a financial services reference adds fraud and loss trend, partner or treasury changes, and comms and compliance sign-off.
**Depth.** MODE A Team (Quick check), MODE B Leadership (Standard), MODE C Board (Full pack). Default: MODE A. A PM writing to a manager gets A, a VP or CPO writing to leadership gets B, and anyone writing to a board gets C.
**Example.** "Draft my monthly update to the CEO. I run the lending P&L. Originations missed plan by 8% (illustrative), two vendor deals closed, and I need a decision on a hiring freeze exception."
**Hands on to.** `stakeholder-map` (Operations) before sending, `pre-mortem` (Launch) if the plan has not shipped, `quarterly-planning` (Planning) if gaps need a planning refresh.
**You send it.** The skill does not check numbers or send anything. The metric owner checks the figures.

### `stakeholder-map`

**What it does.** Maps who can help or hurt an initiative, scores each person on power and interest, sorts them into four groups, flags conflicts and writes a communication plan with frequency, channel and key message.
**Use it when** you are about to launch, asking who to keep close, aligning cross-functional teams or planning engagement.
**Give it.** The initiative and what you need (approval, budget, people, adoption), the sponsor and final decision maker, an org chart or roster if you have one, anyone known to oppose it or be overloaded, and the phase and next milestone.
**You get.** A scored list, the four group grid, and at higher depth a communication plan, a load check and conflicts.
**Depth.** Quick map (list with scores and the grid), Standard plan (adds the communication plan, load check, conflicts), Full plan (adds the stance of each Manage Closely stakeholder and a dated 30 day calendar). Default: Quick map. An opponent named in your answers suggests Full.
**Example.** "Map stakeholders for moving our card controls into the main app. We need engineering capacity and a sign-off from risk. The head of operations is wary. Standard plan."
**Hands on to.** `executive-stakeholder-update` (Operations), `team-meeting-rhythm` (Operations), `pre-mortem` (Launch), and a recheck date about six weeks out (illustrative).

### `sprint-retro`

**What it does.** Runs a sprint retrospective: turns raw feedback, sprint numbers and the last retro's actions into themes, a blameless summary and a short action table.
**Use it when** you are about to run a retro, ask what went wrong, are sorting sticky notes or survey answers, or checking whether last retro's actions got done.
**Give it.** The sprint and its feedback, the goal and committed against completed work, the last retro's actions and their status, and any velocity history.
**You get.** A format suggestion, themes, a blameless summary and two or three owned actions. Higher depths add sprint performance and carry-over, then a three sprint trend.
**Depth.** Quick check (format, themes, two actions), Standard retro (adds sprint performance, blockers and carry-over), Full retro (adds a trend across three sprints and a view on changing the format). Default: Quick check. A missed goal or open actions suggests Standard, and two missed sprints in a row suggests Full.
**Example.** "Sprint 14 missed its goal: 21 points committed, 13 done. Here are the team's sticky notes and last retro's three actions. Standard retro."
**Hands on to.** `sprint-plan` (Build), `executive-stakeholder-update` (Operations), `pre-mortem` (Launch), and a review of the actions at the next retro.

### `project-management-tracker`

**What it does.** Tracks vendor and internal dependencies from email, chat and meeting notes into one tracker sheet with owner, ETA, status and risk score, plus a daily summary. It records and scores. You decide who to nudge.
**Use it when** you are chasing a vendor or an internal team, syncing updates to a tracker, reviewing open initiatives or setting up a scheduled sync.
**Give it.** The initiative and counterpart, how far back to scan (default: 30 days), any focus keywords, contacts or channels, a target deadline, and an existing tracker sheet or a request to create one. Counterparts are Vendor, Internal team or Person.
**You get.** Updated rows in a 15 column tracker with seven statuses and a risk score, a sync summary and new counterparts found. An optional First committed date, set once when a row first has an ETA, lets the tracker show slippage in days against the current ETA. Without connected tools it runs in paste mode: paste threads, chat and notes with the tracker table and get a sync report with proposed row changes.
**Depth.** Quick (open items sorted by risk and deadline alerts, no sync), Standard (incremental sync for one initiative), Full (sync of all initiatives with new counterpart detection). Default: Quick. A new initiative always runs the bootstrap first.
**Example.** "Sync the payments gateway initiative. The counterpart is the processor on its email domain, plus our risk team. Look back 45 days and show what is at high risk. Standard."
**Hands on to.** `executive-stakeholder-update` (Operations), `pre-mortem` (Launch) on the top high risks, `meeting-notes` (Operations) to log an offline call, `stakeholder-map` (Operations).

### `draft-nda`

**What it does.** Drafts a non-disclosure agreement for a partnership, vendor evaluation or product discussion, with clauses marked for legal review.
**Use it when** you need to share information with an outside party and want an agreement ready before the meeting or data exchange.
**Give it.** Both parties with legal names, addresses and signatories, the types of information to be shared, one-way or mutual, the sharing period and how long confidentiality lasts after it, and the governing jurisdiction.
**You get.** A short summary, the agreement in sections, and legal owner tags. Full draft adds notes on each key clause and customisation notes. Defaults such as a two year sharing period and three year survival are illustrative.
**Depth.** Quick draft (summary and agreement), Full draft (adds clause notes and customisation notes). Default: Quick draft. A mutual agreement, a partnership, or anything involving source code, pricing, customer data or personal data suggests Full draft.
**Example.** "Draft a mutual NDA between our company and a payments vendor. We will share the product roadmap and pricing. Full draft. Governing jurisdiction to be confirmed by legal."
**Hands on to.** `privacy-policy` (Operations) for personal data in the share, `stakeholder-map` (Operations), `executive-stakeholder-update` (Operations).
**Check with your legal owner.** The skill does not give legal advice or state governing law. Your legal owner reviews and signs.

### `privacy-policy`

**What it does.** Drafts a privacy policy covering data types, purposes, sharing, retention, user choices and the clauses that need review.
**Use it when** you launch a feature that collects data, update a policy, or need a draft before the privacy owner reviews it.
**Give it.** The product, the company's legal name and a privacy contact, the data collected, the markets, who data is shared with and why, and retention for each data type.
**You get.** A summary, the policy in 14 sections with privacy owner tags, and compliance notes. Unconfirmed claims, such as "no analytics", become placeholders.
**Depth.** Quick draft (summary and sections 1 to 8), Standard draft (all 14 sections and compliance notes). Default: Standard draft. A feature that adds one data type to an existing policy suits Quick.
**Example.** "Draft a privacy policy for our budgeting app. It collects name, email, linked account transactions and device identifiers. Live in two markets. Standard draft."
**Hands on to.** `draft-nda` (Operations) for other confidential material, `stakeholder-map` (Operations), `test-scenarios` (Build) for data access and deletion requests, `executive-stakeholder-update` (Operations).
**Check with your privacy owner.** Rules differ by market. The skill does not state them, and an agreement for sharing personal data needs your legal owner.

### `review-resume`

**What it does.** Reviews a PM resume against ten checks and returns a feedback report with suggested bullet edits. It needs no tool connection.
**Use it when** you are preparing an application or tailoring a resume to a posting.
**Give it.** The resume as text or a file, the role and level you are targeting, a job posting if you have one, and years of full-time product work.
**You get.** A status for each of ten checks (summary, pronouns, length, bullet structure, contact details, job fit, product skills, section order, early-career gaps, standard titles) and priority edits. It suggests edits for the weakest bullets only, not a full rewrite.
**Depth.** Quick review (a line per check, three top changes), Standard review (all ten checks with quotes and edits), Full review (adds a posting-tailored pass and edits for the next five weakest bullets). Default: Quick review.
**Example.** "Review my resume for a senior PM role in payments. Here is the posting. I have seven years of product experience. Full review."
**Hands on to.** `review-resume` again with a posting, `writing-review` (Operations) on the edited bullets, and a second pass to compare check statuses.

### `writing-review`

**What it does.** Checks a draft for grammar, logic and flow errors and returns targeted fixes without rewriting your text.
**Use it when** you are proofreading a document, email, announcement or release copy before it goes out.
**Give it.** The text, its objective (what the reader should do or believe, required), the reader and where it will appear.
**You get.** An error summary, fixes by category, priority fixes and a tone check against your objective. It does not check facts or approve regulated wording.
**Depth.** Quick (error summary and three to five priority fixes), Standard (every error, fixes by category, priority fixes, tone check), Full (section by section, then a re-check of your revised paragraphs). Default: Quick. Text going to customers, investors or leadership suits Standard, and over 2,000 words suits Full (illustrative).
**Example.** "Proofread this customer announcement. The aim is for customers to switch on two-step sign-in this week. Standard."
**Hands on to.** `writing-review` again after you revise, `release-notes` (Launch) for release copy, `executive-stakeholder-update` (Operations) for a leadership update.

## Commands (Claude Code shortcuts)

| Command | What it runs |
|---|---|
| `/pm-operations:start` | Front door. Asks what you are trying to do and starts the right skill. |
| `/pm-operations:write-meeting-notes` | `meeting-notes` |
| `/pm-operations:write-stakeholder-update` | `executive-stakeholder-update`. Detects the level, recommends a mode and drafts the update. |
| `/pm-operations:draft-async-update` | Turns rough notes into a ready-to-send update for team chat, a shared doc, email or a written standup. Uses the `executive-stakeholder-update` modes for leadership and board readers. |
| `/pm-operations:map-stakeholders` | `stakeholder-map` |
| `/pm-operations:track-projects` | `project-management-tracker` (also `new`, `sync all`, `summary`, `setup scheduler`, `log a call`) |
| `/pm-operations:draft-nda` | `draft-nda` |
| `/pm-operations:draft-privacy-policy` | `privacy-policy` |
| `/pm-operations:review-resume` | `review-resume` |
| `/pm-operations:review-resume-fit` | `review-resume` at Full review with a job posting supplied |
| `/pm-operations:review-writing` | `writing-review` |

`team-meeting-rhythm` and `sprint-retro` have no command. Ask for them in plain words or through `/pm-operations:start`.

## Chains that use this plugin's skills

| Chain | Operations step |
|---|---|
| `/pm-all:weekly-update` | `product-metrics-dashboard` and `growth-accounting` (Analytics, the latter only when the headline metric is an active-user count), then `executive-stakeholder-update` as the final step, at MODE A, or MODE B if the readers are leadership |

You can add Operations skills to your own chain with `/pm-all:chain`, for example `/pm-all:chain meeting-notes > executive-stakeholder-update`.

## Works with your stack

Four skills have adapters: `meeting-notes`, `sprint-retro` and `stakeholder-map` have Microsoft 365, and `project-management-tracker` has Microsoft 365 and Google Workspace. The other six work from paste or upload and finish in markdown.

The tracker also has scheduled options, so syncs run without the assistant open. The skill recommends one and you choose:

| Your stack | Scheduler option |
|---|---|
| Microsoft 365 | A scheduled Power Automate flow plus the script in `office-scripts/`. The flow gathers mail, Teams and note items, the script scores and writes the workbook, and the flow emails the summary. |
| Google Workspace | The Apps Script template in `adapters/apps-script/`, which runs on Google's side with no AI step. Items it cannot parse go to a Needs review tab. |
| Any stack with connectors | A recurring scheduled task in your assistant, where it has one, that runs the full sync on your schedule and posts the daily summary. The task starts fresh each run, so its prompt needs to be complete and its config needs to live in the tracker sheet. |
| No automation | On demand: say "sync everything", "morning review" or "what's open". |

Keep keys and secrets in the scheduler's own secret store, never in chat. Check scheduler limits with your tenant or workspace admin. See `STACKS.md` for the full list of skills and adapters.

## Tips: getting good results

1. Say who the reader is. Updates, notes and meeting rhythms change a lot with the audience, and each skill picks its mode from that.
2. Give real numbers or leave a placeholder. Updates never invent a prior value, and missing metrics stay as `[insert current value]` until you fill them in.
3. Ask for one depth up. If the skill recommends Standard and you pick Quick, it tells you what is left out.
4. Name one owner and one date for every action. The notes and retro skills mark proposed dates so you can confirm them.
5. Treat drafts of legal and policy documents as starting points. The NDA and privacy policy carry owner tags for your legal and privacy owners, and the skills state no rules.
6. Keep people out of performance talk. Retros stay blameless, and meeting notes do not assess individuals.
7. Check before you send. The skills never send an update, a message or an agreement for you.
8. For the tracker, start with `summary` to see open items, then run a sync on one initiative, then all of them once the sheet looks right.
9. Your numbers, when you have them. Every skill starts with labelled placeholder numbers (risk score weights, caps, bands), then offers to swap in and remember yours. Each output ends with a "Numbers used" table that marks placeholders with a warning mark.
