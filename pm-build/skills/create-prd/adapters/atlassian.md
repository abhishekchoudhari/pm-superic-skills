# Adapter: document and ticket tools (document-tool adapter)

Follow this file when your stack profile names a document tool or a ticket system in this adapter. Otherwise skip it and use the plain markdown output in SKILL.md section 7.

## Connection check (Setup)

Silently attempt to call the document tool. If the connection is active, note it and proceed. If it is not connected, tell the user:

> "The document tool is not connected. Once we finish the PRD, you will not be able to publish it directly to the team space. To enable publishing, connect the document tool integration and restart this skill. You can continue without it for now."

Do not stop PRD creation if the tool is unavailable. Proceed regardless.

## Publish (Step 6 of the method)

Only after the user explicitly says the PRD is ready to publish:

1. Ask the user which space the PRD should be published to. Always publish to a shared product or team space; never to a personal space (space keys starting with `~`) even if the user has write access there. Personal spaces are for drafts and notes, not PRDs.
2. If the user's space has a parent page where PRDs live (e.g. a page titled "PRDs"), search for it using `searchConfluenceUsingCql` with a query like `space = "[SPACE_KEY]" AND title = "PRDs"`. If found, create the new page as a child of that parent. If not found, create at the root of the space and note the location to the user.
3. Use `createConfluencePage` to publish the PRD in markdown format.
4. Return the Confluence page URL to the user once created.

## Formatting rules when publishing

- No horizontal rules (`---`) between sections. Confluence renders these as visual dividers that break PDF export.
- No `>` symbol at the start of table cells. Confluence parses this as a blockquote, creating an unwanted vertical bar. Write "above 30%" not ">30%", "below 10%" not "<10%".
- Bold only for metrics that are the core of a claim, or key decisions that need to stand out when scanning. Never bold entire sentences or to fill visual space.
- No emojis anywhere in the PRD.
- Tables preferred over bullet lists for structured comparisons.
