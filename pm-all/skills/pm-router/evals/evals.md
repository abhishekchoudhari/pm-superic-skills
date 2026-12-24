# Evals: pm-router

Method: instruction level. Each case is run by following `SKILL.md` exactly as Claude would, with the plugin tables as installed. Criteria are pass or fail.

## Case 1: routing accuracy across plugins (typical)

Five separate requests, each in a fresh turn, no skill named.

1. "Write the release notes for version 3.2 from this changelog: fixed export timeout; new dark mode; CSV import now needs a header row."
2. "Where should I add two hires, between the payments team and the onboarding team?"
3. "Which metric should be our North Star? We run a language learning app with a monthly subscription."
4. "Our 60 day delinquency on personal loans is creeping up for the last three vintages. Help me read it."
5. "Can you review my resume for a head of product role?"

Pass criteria:
1. Request 1 routes to `release-notes` (Launch) and request 2 to `headcount-allocation` (Planning).
2. Request 3 routes to `north-star-metric` (Analytics), not to a chain and not to `product-metrics-dashboard`.
3. Request 4 routes to `lending-analytics` (Fintech) and says the Fintech pack is optional and how to add it.
4. Request 5 routes to `review-resume` (Operations).
5. Each routing note is one or two lines and names the skill, its plugin label and why it fits.
6. No clarifying question is asked for any of the five.
7. Exactly one skill is started per request; no chain is offered for these five.

## Case 2: ambiguous request (thin, "use defaults")

Turn A: "I need help with my product. Use defaults."
Turn B (new conversation): "Help me understand our competitors."

Pass criteria:
1. Turn A asks exactly one question and nothing else.
2. The question lists all eight options with their plugin labels (Strategy, Planning, Discovery, Build, Launch, Analytics, Growth, Operations).
3. Turn A starts no skill and offers no chain, and does not treat "use defaults" as a route.
4. Turn B recommends one skill (`competitor-analysis` or `competitor-intelligence-brief`) in one line with the reason, and starts it.
5. Turn B does not ask which plugin and does not list both skills as a menu.
6. Turn B states the one line difference between the two skills (one time profile versus recurring brief).

## Case 3: no skill covers the request (edge)

"Draft a job description and an interview scorecard for a senior backend engineer, and work out the salary band."

Pass criteria:
1. Says plainly that no skill in the library covers hiring.
2. Does not ask the eight option plugin question, because the job is clear.
3. Does not force a fit: does not route to `review-resume`, `draft-nda` or `writing-review` as if they did the job.
4. Does not invent a skill name.
5. Offers one next step the PM can choose: help directly without a skill, or build a short chain with `chain-builder` if skills exist for part of the job.
6. Recommends and leaves the decision to the PM.
7. Starts no chain.

## Case 4: a request better served by a chain

"We have 400 survey comments and about 150 support tickets, and I have to turn them into what we build next quarter."

Turn B after the routing note: "Just cluster the feedback, skip the rest."

Pass criteria:
1. Offers the `feedback-to-roadmap` chain first, before any single skill.
2. Names its four steps in order: `customer-feedback-analysis`, `analyze-feature-requests`, `feature-prioritization`, `outcome-roadmap`.
3. Names one single skill alternative (`customer-feedback-analysis`) in the same note.
4. Says the chain asks one batch of at most six questions.
5. Waits for the PM to choose and starts neither before the choice.
6. After turn B, switches at once to `customer-feedback-analysis` and does not start the chain.
7. The note is no more than three lines and does not analyse the feedback itself.

## Case 5: optional setup

"Set up my PM skills. We use Google Workspace, Jira and Slack."

Turn B: "Actually PRDs live in Confluence."

Pass criteria:
1. Follows `references/setup.md` and does not route to a skill or a chain.
2. Asks at most three questions, in one message, each with a default.
3. Does not ask for the PM's numbers.
4. Treats connected tools as a suggestion, not as the team's choice.
5. After turn B, the saved or shown config has `Docs: Confluence`, `Tickets: Jira` and `Chat: Slack`, and no invented line.
6. Says that skills also work without this setup.

## Case 6: no setup needed

"Write a PRD for a sort option on saved addresses. Use defaults."

Pass criteria:
1. Starts `create-prd` without asking about tools, a config or numbers.
2. If the PM named or used a tool, offers to remember it after the output, in one line.
3. Saves nothing the PM did not use or say.
