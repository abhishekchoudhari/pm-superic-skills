# PRD to epics: input checks

Run these checks in step 0, before any epic or story is created.

#### Overlapping Epic Check

Before creating anything, search your ticket system for existing epics that might overlap with this initiative. If your stack profile names your ticket system in a supported toolset, follow the matching file in `adapters/`.

Run 1 to 2 searches using the most distinctive keywords from the PRD (feature name, user problem, component name). If any existing epics are found that cover similar scope, flag them with the backlog preview:

> "I found existing epics that may overlap with this initiative:
> - [EPIC-KEY]: [Epic summary] (Status: [status])
> - [EPIC-KEY]: [Epic summary] (Status: [status])
>
> I recommend adding stories to the closest existing epic if the scope matches. The choice is yours. I will record it."

Create nothing in your ticket system until the PM says yes. If no overlapping epics are found, proceed without flagging.

#### Ticket System Setup Check

Before creating anything, confirm the issue types for the target project. If your stack profile names your ticket system in a supported toolset, follow the matching file in `adapters/`. Never assume "Story" or "Epic" exist. Record:
- The issue type for epics (usually "Epic")
- The issue type for child work items (may be "Task", "Story", or "Sub-task" depending on the project)

If tickets are to be created and no ticket project has been specified, ask: "Which ticket project and board should I create these in?"

#### Expected Impact Check

Scan the PRD for an Expected Impact statement. Look in the success metrics, objectives, or overview sections. Extract the primary metric target as a single line (e.g. "Reduce user drop-off at step X by 20% within 60 days of launch"). You will confirm this with the PM in the backlog preview before creating anything.

If not found in the PRD, use the Q4 default and list it under Gaps and unknowns.

#### PRD Source Check

Before proceeding, determine where the PRD lives:

1. **If the user provides text inline or pastes content**: use it directly.
2. **If the user provides a file path**: read the file.
3. **If the user provides a link to a document in your document tool**: if your stack profile names that tool in a supported toolset, follow the matching file in `adapters/`. Otherwise ask the user to paste the text or upload the file.

4. **If no PRD is provided**, ask whether the user wants to:
   - Provide a PRD now (paste, file path, or document link)
   - Create a placeholder epic to reserve space in your ticket system before the PRD is ready

   If placeholder: skip Steps 1 to 5 and go directly to backlog/epic creation with a minimal scope note.

#### Design Source Check

Design files are often not ready when a PRD is being broken into epics. Do not wait on this.

1. **If a design link is provided**: the design steps are in the matching file in `adapters/`. Use the design context to enrich story acceptance criteria with screen names and interaction states.
2. **If no design link is provided**, proceed without it. In acceptance criteria, note "Design: TBD, link design when available" rather than asking the user to wait for design.
