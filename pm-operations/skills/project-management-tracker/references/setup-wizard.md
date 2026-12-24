# First run setup wizard

Runs once, when the config file does not exist, after the stack profile is read, the matching adapter is loaded (`SKILL.md`, Phase 0, Step 0) and the email tool and the sheet tool pass the Phase 0 check. The chat tool and meeting notes are optional: without them the wizard notes "paste mode for chat" and carries on. The scripts below are what to say. Everything is optional: the PM can skip any item.

The wizard follows the stakes block in `SKILL.md`:

| Depth | What runs |
|---|---|
| Quick | No wizard. Use the defaults (30 day window, one summary address from the mailbox). Create the config file only if the PM asks for a sync later |
| Standard | Round 1, then questions 1, 2 and 4 of round 2. Defaults for the rest |
| Full, or a new initiative | Round 1 and all five questions of round 2 |

## Step 0: stack

Take the stack from the stack profile. If the profile names none, ask one line: "Which stack holds your mail, chat, meeting notes and tracker? (default: none, paste mode)". Store the answer as `adapter`, the path of the adapter file, or `none`. This is not one of the five questions in round 2. The scheduler option is chosen later, in Phase 6 of `SKILL.md`, from the same stack.

Tell the PM first:

> "This looks like your first run. I will scan your email to see who you already talk to, then ask a few questions to set up your tracker. Skip anything you are unsure about."

## Round 1: silent discovery

Scan window: use the default of 30 days. The PM may say 60 or 90 instead (30 is for active projects, 60 catches slower threads, 90 gives the full picture). Store the value as `scan_lookback_days`. It is also the window for every first sync of a new initiative.

Scan the mailbox for threads from external domains in that window. If a chat tool is connected, also list the channels and people you chat with most in that window (names and counts only, never message text). Read subject lines and sender metadata only, never bodies. Group by sender domain. Exclude the company domain, `noreply@`, `newsletter@`, `notifications@`, `support@`, `donotreply@` and any domain that appears only in automated digests. For each remaining domain keep: vendor domain, thread count, most recent subject, most recent date. Show up to 10, newest activity first:

> "Here is who you have emailed externally in the last [N] days:
> 1. vendora.example: 4 threads, last: 'Compliance doc request' (18 Mar)
> 2. vendorb.example: 2 threads, last: 'Settlement API timeline' (15 Mar)
> 3. vendorc.example: 3 threads, last: 'Framework review' (20 Mar)
> 4. Risk team (chat): 5 threads, last: 'Limit sign-off' (21 Mar)"

## Round 2: one batch, at most five questions

Each has a default.

1. **Which of these are active dependencies to track, and what type is each (Vendor, Internal team or Person)?** Reply with numbers or names, and add any not listed, including internal teams and people you chase in meetings. (Default: none selected. Required for a sync.)
2. **How should I group them into initiatives?** An initiative is a goal you drive with help from others. Example: 'PaymentGateway' with VendorA, VendorB and the Risk team; 'ComplianceAudit' with VendorC. (Default: one initiative per counterpart, named after it.)
3. **Per initiative: what do you want from each counterpart, and are there focus keywords, contacts or channels to watch, or a target deadline?** Store as `focus_context`, `focus_keywords`, `focus_contacts`, `initiative_deadline`. Keywords, contacts and channels narrow the scan. The deadline raises risk scores as it approaches. (Default: scan all threads from the counterpart, no deadline.)
4. **Do you have existing tracker data, meeting notes, or an existing tracker sheet to connect?** Options: a sheet link (connect it), pasted rows, rough notes or meeting notes, or nothing. (Default: create a new sheet per initiative and start from email.) Import rules are in `references/new-initiative.md`, Step 3. Sheet rules are in Step 4 of the same file.
5. **Which address should the daily 10am summary go to?** (Default: the connected mailbox address.)

## Scheduler secrets

Do not ask for an AI service key in the wizard or anywhere in chat. A key typed into a chat stays in the conversation. The scheduler scripts in `adapters/` work by rule and need no AI key. If a team later adds a scheduler that does call an AI service, its key goes in that scheduler's own secret store. The interactive assistant needs no key.

## Config file

Create the config file (see config-template.md in the library). Keep it out of any shared folder or version control. The scheduler keeps its own copy of the initiative data in a config tab, laid out as its adapter describes. The scheduler scripts in `adapters/` read email, chat and meeting notes and hold all three counterpart types (Vendor, Internal team, Person) in a counterparts tab.

```json
{
  "adapter": "<path of the adapter file, or none>",
  "company_domain": "<derived from the mailbox address>",
  "summary_email_recipient": "<email address>",
  "scan_lookback_days": 30,
  "initiatives": {
    "PaymentGateway": {
      "sheet_url": "<tracker sheet link>",
      "counterparts": {
        "VendorA": { "type": "Vendor", "domain": "vendora.example", "contract_or_sla_date": "2026-12-15" },
        "VendorB": { "type": "Vendor", "domain": "vendorb.example" },
        "Risk team": { "type": "Internal team", "channel": "<chat channel name>" },
        "Owner C": { "type": "Person", "handle": "<name or chat handle>" }
      },
      "focus_context": "API integration and compliance docs",
      "focus_keywords": ["compliance", "settlement API", "integration doc"],
      "focus_contacts": ["<contact address>"],
      "initiative_deadline": "2026-04-15",
      "teamContext": "Owner A: compliance; Owner B: tech and API"
    }
  },
  "last_sync": {},
  "suggested_counterparts": [],
  "config_sheet_url": ""
}
```

## Confirmation

> "All set:
> - [N] initiative(s): [names and counterpart counts by type]
> - Tracker sheets: [created or connected, with links]
> - Scan window: [N] days
> - Summary email: [address]
> - Scheduler: [not set up yet. Choose Path E when ready]
>
> Ready to run your first sync? (Y / N)"
