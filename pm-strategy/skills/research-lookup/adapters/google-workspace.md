# Adapter: Google Workspace (research-lookup)

Use this file when your stack profile names Google Drive as the document tool. The steps below are the tool-specific steps from the main skill. Everything else in SKILL.md applies unchanged.

## Prerequisite check

Silently attempt to list files from the primary research folder. If the call fails or returns an auth error, tell the user:

> "I cannot reach your research library with the current connection. Connect it, or paste the study names and report text and I will work from those."

Then follow the pasted-list route in SKILL.md section 3.

## Phase 2: list the library

Use `list_files` on each configured library folder to get its top-level contents.

## Phase 3: export reports

- Structured layout: export the Google Doc or Slides file as `text/plain`.
- Flat layout: export using `export_file` with `mimeType: text/plain`. This works for both Office and native Google formats.
- Google Slides presentations: export as `text/plain` and extract slide titles and body text.

## Inaccessible folders

If a configured folder returns "File not found" or a permission error, tell the user:

> "Note: [library name] is not accessible with the current Google account. Results will only cover the accessible libraries. To fix this, ask the folder owner to share it with [owner email from config]."
