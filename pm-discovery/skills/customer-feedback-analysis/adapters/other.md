# Adapter: team chat and survey export (other toolset)

Use this file when the stack profile names the team chat as Slack, or when the survey export comes from a named survey tool. It holds the connector steps that SKILL.md leaves out.

## Team chat connectivity

Silently attempt to connect to the Slack MCP connector. Report the status with the other sources:

> - Team chat (Slack MCP): [Connected / Not connected]

## Team chat pulls

If the Slack MCP connector is connected:
- Pull message history and full thread replies from each configured channel for the confirmed date range.

If it is not connected:
- Ask the user to upload an export for each channel: a Slack JSON export, or copy-pasted text. Note which channels are missing and flag that coverage will be partial.

## Survey export

Ask for the CSV export from your survey tool. Required fields: `score`, `comment`, `date`. Any survey tool that can export these three fields works. If the survey is run in-house, ask for the same three fields in any CSV.

## Config file location

The config file (layout in `references/config-section.md`). SKILL.md refers to it as "the config file".
