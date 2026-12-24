# Adapter: document tool (Atlassian toolset)

Follow this file when your stack profile names a document tool in the atlassian toolset.

## Fetch the PRD (Setup)

Fetch the PRD from Confluence using `getConfluencePage`. You need:
- The current page body (to append sections correctly and avoid duplicating content)
- The current version number (required to submit an update)
- The page title (used in the update call)

If the Atlassian MCP is not connected, say:

> "To fetch and update your PRD, please connect Atlassian in the connector or MCP settings of the assistant you are using. Once connected, re-run this skill with your Confluence URL and notes."

## Update the PRD (Step 3)

Fetch the full current page body and submit an updated version with both sections added.

- Fetch the current version number before updating
- Submit the update with the full page body. Confluence replaces the entire body on update, so include all existing content plus the new sections
- Use `contentFormat: "markdown"` unless the page was originally in ADF, in which case convert carefully

After updating, return the Confluence page URL and confirm which sections were added or updated.
