# Adapter: ticket system and document tool (Atlassian toolset)

Follow this file only when the stack profile names the team's ticket system or document tool as an Atlassian product. Otherwise use the capability steps in SKILL.md.

## Overlapping epic check (SKILL.md, Step 0)

Before creating anything in Jira, search the board for existing epics that might overlap with this initiative. Use `searchJiraIssuesUsingJql` with a query like:

```
project = [PROJECT_KEY] AND issuetype = Epic AND summary ~ "[key initiative keywords]" ORDER BY created DESC
```

Run 1-2 searches using the most distinctive keywords from the PRD (feature name, user problem, component name).

## Ticket system setup check (SKILL.md, Step 0)

Before creating anything in Jira, run `getJiraProjectIssueTypesMetadata` for the target project. Use the correct issue type names and IDs returned. Never assume "Story" or "Epic" exist. Record:
- The issue type for epics (usually "Epic")
- The issue type for child work items (may be "Task", "Story", or "Sub-task" depending on the project)

If no Jira project has been specified, ask: "Which Jira project and board should I create these in?"

## Document source (SKILL.md, Step 0, PRD source check)

3. **If the user provides a Confluence URL or mentions "Confluence"**: check if the Atlassian MCP is connected:
   - If Atlassian MCP is available: use `getConfluencePage` or `searchConfluenceUsingCql` to fetch the page.
   - If Atlassian MCP is NOT connected, say:

     > "To pull your PRD from Confluence, please connect Atlassian in the connector or MCP settings of the assistant you are using. Once connected, run this skill again with your Confluence page URL. Alternatively, paste your PRD content directly here and I'll proceed immediately."

## Create (SKILL.md, Step 6, option 1)

Option 1 requires the Atlassian MCP connection, the issue types from the setup check, and the PM's yes after seeing the full list of items.

1. Create the epic first with `createJiraIssue`, using the epic issue type returned by the setup check. Put the goal, success metrics, the OKR or initiative link, the engineering sizing line and the blank Actual impact line in the description. Record the returned key (for example `PROJ-123`).
2. Create each child item (a story, or a task under structure C) with `createJiraIssue`, using the child issue type from the setup check, and set the `parent` field to the epic key: `"parent": {"key": "PROJ-123"}`. Do not use the legacy Epic Link custom field; on current Jira Cloud projects it is unreliable.
3. Put the acceptance criteria (or the task's Done when line) in the description.
4. Report each item created with its key and link, and list anything that failed. Never retry in a loop.
5. Suggested tasks under structure C are not created unless the PM says yes to each.

## Close-out (SKILL.md, Step 7)

After the PM's yes, write the Actual impact line to the epic with `editJiraIssue` (description) or `addCommentToJiraIssue`. Do not transition the epic to done; the PM does that.
