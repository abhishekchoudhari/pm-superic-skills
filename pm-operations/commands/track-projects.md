---
description: Use when you track vendor and internal dependencies for an initiative. Reads email, chat and meeting notes, scores risk, updates the tracker sheet and sends a daily summary.
argument-hint: "[initiative name or 'new' to start fresh]"
---

# /pm-operations:track-projects

Project management tracker. Sync vendor and internal dependencies from email, chat and meeting notes into one tracker sheet with owner, ETA, status and risk, and get a daily summary at a time you set (illustrative default: 10am).

A counterpart is whoever owes you something. Each one has a type: Vendor, Internal team (engineering, design, risk, legal, data, ops) or Person.

Depth: Quick by default (open items by risk, deadline alerts, no sync). Standard syncs one initiative. Full syncs all initiatives and detects new counterparts.

## Invocation

```
/pm-operations:track-projects                        # prompts for intent
/pm-operations:track-projects new                    # start a new initiative
/pm-operations:track-projects PaymentGateway         # sync a specific initiative
/pm-operations:track-projects sync all               # update all initiatives
/pm-operations:track-projects summary                # view open items now
/pm-operations:track-projects setup scheduler        # generate a scheduler script for scheduled sync
/pm-operations:track-projects log a call             # record an offline update or paste meeting notes
/pm-operations:track-projects new counterparts       # list counterparts not yet tracked
```

## What it does

1. Checks the email tool, the tracker sheet tool, the chat tool and the document tool for meeting notes. If email or the sheet tool is missing, says which one and offers paste mode (paste the threads and the tracker table; no sheet is written). If no chat tool is in your stack profile, chat uses paste mode
2. Reads email, chat and meeting notes to find items owed to you. Vendors are found by email domain, internal teams by team name or channel, people by name
3. Matches each item to an initiative tracker in the spreadsheet: one sheet per initiative, one row per item, with a Type column
4. Scores each task on a weighted risk rubric (time, ETA, tone, velocity), plus one internal-team signal (no reply after two nudges, or owner changed)
5. Risk labels HIGH, MEDIUM and LOW get red, amber and green text colours when the format step is run (never during a sync)
6. Handles offline conversations: checks before overwriting manual tracker updates
7. Offers a scheduler script that runs without the assistant open (illustrative default: 10am sync with the summary email, 5pm sync only). The script scans vendor email only; chat, meeting notes and internal counterparts sync interactively
8. Sends one daily summary email at the time you set (illustrative default: 10am), grouped by counterpart type: subject `Progress Tracker <date> | <n> open items`

## Notes

- Live sync needs an email tool and a spreadsheet tool; without them it runs in paste mode
- Settings (initiatives, counterparts and their types, vendor domains, channels, sheet links) are stored in the config file (see config-template.md in the library), kept out of shared folders and version control. No key or credential goes in chat or in this file
- Scheduler secrets stored in the scheduler's secret store, never hardcoded
- One sheet per initiative; counterpart and type are columns within the sheet. A contract or SLA date is optional and used only for vendors
- Weekly update columns: same column for 7 days, new column each week, old columns stay visible
