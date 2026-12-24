# Adapter: design tool (other toolset)

Follow this file when your stack profile names a design tool in a supported toolset. Otherwise paste the design link or the screen list into the conversation.

## Design link refresh (Step 5 of the method)

Design is rarely ready before a PRD is written. When the user shares a design link after the PRD already exists, do NOT rewrite the whole PRD. Run a targeted refresh instead:

1. Call `get_design_context` with the design node ID to extract screens, flows, and component states
2. Identify only what has changed or is newly visible:
   - New entry points not in the original PRD
   - User story acceptance criteria that can now reference specific screen names or states
   - Edge cases made visible by the design (error states, empty states, loading states)
   - Any flows or interactions that contradict the PRD's current spec
3. Present only the sections that need updating; do not re-output the whole PRD
4. Ask the user to confirm the changes before applying them
