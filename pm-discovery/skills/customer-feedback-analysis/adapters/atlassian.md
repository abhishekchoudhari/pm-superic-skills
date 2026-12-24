# Adapter: ticket system (Atlassian toolset)

Use this file when the stack profile names the ticket system as Atlassian. It holds the tool steps that SKILL.md leaves out. Follow the method in SKILL.md; use these steps for the connection, the fetches and the publishing.

## Connectivity

Silently attempt to connect to the Atlassian MCP connector. Report the status with the other sources:

> - Ticket system (Atlassian MCP): [Connected / Not connected]

## Project keys and filter

Use the ticket project keys and the optional JQL filter from the config. Blank filter means all tickets in those projects.

## Pass 1: metadata only

Fetch all tickets in the date range with only these fields:

`["summary", "status", "priority", "created", "issuetype"]`

Paginate using `nextPageToken` until `isLast` is true, or until 20 pages (2,000 tickets) have been fetched, whichever comes first. If the 20-page cap is reached before `isLast`, note in the report header that the dataset is capped and the actual ticket volume is higher.

For the Layer 1 ops signal, treat tickets with status "To Do" as unresolved (open) volume.

## Pass 2: deep content

For each provisional cluster, fetch up to 20 tickets with these fields:

`["summary", "description", "comment", "created", "priority"]`

Fetch clusters one at a time, not all at once. Full-content pages are 500KB to 1MB each, so a single paginated pull with full content will exhaust the token budget before analysis starts.

## Publishing

If the Atlassian MCP connector is connected:

1. Ask: "Which Confluence space should I publish this report to? (e.g. VoC, Product Insights, CX, or paste a space URL)"
2. Use `createConfluencePage` to publish the full report in markdown format.
3. Return the Confluence page URL to the user.
4. Put that URL in the run log field `report_link`.

If the Atlassian MCP connector is not connected, tell the user:

> "Confluence MCP is not connected. The report has been saved locally at `voc-reports/voc-[YYYY-MM-DD]-[topic].md`. To publish, connect Atlassian MCP and rerun this step."
