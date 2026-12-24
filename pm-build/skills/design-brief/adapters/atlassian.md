# Adapter: document and ticket tools (Atlassian toolset)

Follow this file when your stack profile names a document tool or a ticket system in the atlassian toolset.

## Fetch the PRD (Setup)

If the PRD is a Confluence URL, fetch it with `getConfluencePage`.

## Post the brief (Step 3)

If the PM chooses to post: post to the Design Task using `editJiraIssue` with `contentFormat: "markdown"`. Use the design task key if the PM gave one, or ask for the key. Do not include horizontal line separators in the Jira version.
