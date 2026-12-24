# Scheduler options (Path E)

Use this when the PM asks to set up a scheduled sync. Read the stack profile, then recommend one option; the PM decides.

**Scheduler options**

| Stack profile | Option | How |
|---|---|---|
| Stack of `adapters/google-workspace.md` | The script in `adapters/apps-script/` | Follow the scheduler section of `adapters/google-workspace.md` |
| Stack of `adapters/microsoft-365.md` | A scheduled flow plus the script in `office-scripts/` | Follow the scheduler section of the adapter at `adapters/microsoft-365.md`: the flow gathers mail, chat and note items, the script scores and writes, the flow emails the summary |
| Any stack with connectors | A recurring scheduled task in the assistant | Create a task that runs Path C (Phase 4) on the PM's schedule and posts the daily summary (layout in `references/output-formats.md`) to the PM's chosen destination. The task starts a fresh session each time, so its prompt must be complete and the initiative config must sit where the task can read it (the config tab or sheet, not a local file). Check that the connectors are available to scheduled runs, and that the task's approval setting lets it write the tracker |
| No automation | On demand | The PM says "sync everything" or "morning review" (Path C), or "what's open" (Path D). Offer a reminder only if the stack has one |

Rules for every option:
- The same 15 column schema, scoring, dedup and status list apply. A script option may cover less than the interactive sync (for example no chat, or no weekly Update columns): read the "does not do" lines in its adapter and list them under gaps in the report.
- Items a script cannot parse go to a review list, not into the tracker. Offer to work through that list in an interactive run.
- Keys and secrets go in the scheduler's own secret store, never in chat. A script option with no AI step needs none.
- If the stack profile names no stack, ask once which option fits (default: no automation).

To pause or close an initiative, set `Active` to `N` in its config tab row. The next sync skips it: no mail scan, no AI calls, no writes. Set it back to `Y` to restart. Do not delete the config row, which would orphan the master row and the tracker data.

The daily summary email layout is in `references/output-formats.md`.

## Scheduler script templates

- `adapters/apps-script/pm-tracker.template.gs`: scheduler script template for the stack of its adapter file. Fill in the values at the top of the file and the `_Counterparts` tab. The script reads email, optional chat and meeting notes by rule, writes columns 1 to 15, and sends items it cannot parse to a Needs review tab. Finish those interactively: read the tab, ask for the missing field, add the row and mark the review row Resolved.
- `office-scripts/pm-tracker.template.ts`: scheduler script template for the stack of its adapter file. It reads the config and settings tabs described in its adapter, and returns the summary the flow emails.
