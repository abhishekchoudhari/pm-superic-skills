---
description: "Turn a feature into backlog stories with acceptance criteria, in the user story, job story or WWA format"
argument-hint: "[user-stories|job-stories|wwas] <feature description or PRD>"
---

# /pm-build:write-stories: Backlog Item Generator

Split a feature into backlog items that are ready for a team to pick up. Pick the format your team prefers from three options. Each one comes with acceptance criteria.

## Invocation

```
/pm-build:write-stories user-stories Allow users to export reports as PDF and CSV
/pm-build:write-stories job-stories Notification system for task deadlines
/pm-build:write-stories wwas Dark mode for the mobile app
/pm-build:write-stories [upload a PRD or feature spec]      # asks format preference
/pm-build:write-stories                                      # asks for feature and format
```

## Formats

### User Stories
**Form**: "As a [user role], I want [capability], so that [benefit]"
Run the **user-stories** skill (Build plugin) in user-stories mode:
- Use the 3 C's: Card (a short title and line), Conversation (the context the team discusses), Confirmation (acceptance criteria)
- Check each story with INVEST: Independent, Negotiable, Valuable, Estimable, Small, Testable
- Put the design link in every story. If there is none, write "design link needed" and list it as a gap

### Job Stories
**Form**: "When [situation], I want to [motivation], so I can [outcome]"
Run the **user-stories** skill (Build plugin) in job-stories mode:
- Start from the situation and its context, not the user's role
- Base each story on real scenarios seen in research
- A good fit for teams that think in jobs to be done

### WWA (Why-What-Acceptance)
**Form**: Why [the strategic reason] → What [the deliverable] → Acceptance [the outcomes to observe]
Run the **user-stories** skill (Build plugin) in wwas mode:
- States the strategic reason the work exists
- Gives items that are independent, valuable and testable
- A good fit for cross-functional teams that need the business context

## Workflow

### Step 1: Take in the Feature

Any form works: a PRD, a feature description, a research finding or a spoken idea. With a PRD, pull out the requirements to break down.

### Step 2: Choose the Format

If the format is not given, infer the mode from the request. A user role or INVEST points to user-stories. A situation, motivation or job points to job-stories. A strategic why or business goal points to wwas. Default: user-stories. Say which mode you recommend in one line, and the PM picks.

### Step 3: Break the Feature Down

- Split the feature into independent stories, each small enough for one sprint. Split by workflow step, by role, by data variation, or by happy path first and edge cases after
- Each story should deliver user value by itself
- Order the stories by dependency and priority
- Write acceptance criteria someone can observe: 4 to 6 for user-stories, 6 to 8 for job-stories, no fixed number for wwas (illustrative)
- Mark any story that needs design input or a technical spike

### Step 4: Write the Stories

```
## Backlog: [Feature Name]

**Mode:** [user-stories / job-stories / wwas]. Chosen by [PM / skill].

**Story form**: [User Stories / Job Stories / WWA]
**Number of stories**: [number]

### Stories

#### Story 1: [Short title]
**[Story text in the chosen form]**

Acceptance criteria:
- [ ] [Observable outcome]
- [ ] [Observable outcome]
- [ ] [Observable outcome]

**Design:** [design link, or "design link needed"]

---
[Repeat for each remaining story]

### Order
[Order by dependency, as given by the PM's priorities]

### Technical Notes
[Shared concerns such as API changes, data migration and infrastructure]

### Open Questions
[Questions the team must settle before building]

### Gaps and unknowns
- [each default, count or design link not replaced]
- [each missing input]
```

Save the result as markdown.

### Step 5: Offer Next Steps

- Test scenarios for these stories: `test-scenarios` (Build plugin)
- Dummy data for development and testing: `test-dataset` (Build plugin)
- A ranking of the stories: `prioritization-frameworks` (Planning plugin)
- The same stories in another format (user-stories, job-stories, wwas)

## Notes

- A story is one deployable unit of value. If it only helps once another story ships, merge the two
- QA should be able to test each acceptance criterion with no extra interpretation
- Give error handling and edge cases their own stories instead of burying them as bullets in a happy-path story
- For a large feature, suggest grouping the stories into epics with `prd-to-epics` (Build plugin)
- Mark any story that needs a spike, meaning a technical investigation before the team can estimate it

If the Planning plugin is not installed: `/plugin install pm-planning@pm-superic-skills`, or paste what you have.
