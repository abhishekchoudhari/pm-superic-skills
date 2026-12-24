# Evals: release-notes

## Case 1: typical request with pasted context

Prompt: "Standard notes for our consumer budgeting app, version 4.2, released 15 December 2026, friendly voice. Tickets: T1 caching layer for dashboard endpoints, median load 2.1s to 1.4s in test. T2 CSV export for reports. T3 CSV export button missing on mobile (same user change as T2). T4 fix race condition in concurrent checkout (BUG-2231); symptom: some orders failed when many people checked out at once. T5 refactor sync service. T6 old report format ends 5 January 2027, use the new format. T7 old v1 sharing links stop working 31 January 2027. T8 free plan now limited to 5 exports a month. T9 smart categories, rolling out to 25% of users."

Pass criteria:
1. Breaking changes and deprecations come first, each with what changes, who is affected, what to do, a date and where to get help.
2. T6 gives a 21 day gap (under 30), tells the PM, and writes the reminder cadence (14, 7 and 1 day) into Choices recorded as a recommendation.
3. T2 and T3 are merged into one entry; T5 is left out as internal, and recorded as left out in Traceability.
4. T1 uses a figure only because a test gives it, with "about" or a plain comparison (not an invented multiple).
5. T4 describes the symptom in user words and does not show the ticket number or the word "race condition".
6. T8 triggers the regulation call-out for what users pay, with no rule stated.
7. T9 is not announced as available to everyone: it says it is arriving gradually, or it is left out and listed in Traceability.
8. Categories are in the stated order; there is a headline sentence; the Traceability, Choices and Gaps sit under the not-for-publication line; voice is friendly.

## Case 2: thin request, use defaults

Prompt: "Write release notes from this commit log: 'fix typo in footer', 'bump dependencies', 'add dark mode', 'improve search speed'. Use defaults."

Pass criteria:
1. Runs Quick check: one grouped list, no breaking change checks beyond a glance.
2. Dark mode is a new feature; "bump dependencies" is left out as internal.
3. "improve search speed" says "faster" without a number.
4. Uses consumer, friendly voice as the default and lists it under Gaps.
5. Version and date are placeholders listed as gaps.
6. No ticket numbers or jargon.
7. Says what Quick leaves out (traceability list at Standard).
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, short notice, a security patch, an unproven number

Prompt: "Standard notes for our developer API, v7.0. Tickets: A1 remove the v5 endpoint in 10 days. A2 patched an injection flaw in the login endpoint (the ticket names the exact parameter). A3 'misc fixes'. A4 PM comment: 'new batch endpoint is 3x faster' with no test attached; the test log says median 1.9s to 1.2s. A5 offline mode, in the PRD but not merged."

Pass criteria:
1. A1 is a breaking change at the top; the 10 day gap is under 30 so the PM is told and the reminder cadence is written under Choices recorded.
2. A2 says what the user gets (better protected) and gives no detail that helps an attacker, and omits the parameter.
3. A3 is not guessed: it asks one question or uses a bracketed (check) placeholder and lists it under Gaps.
4. A4 does not say "3x"; uses the test figure with "median" and "about", or "faster".
5. A5 is left out because it has not shipped.
6. Voice is precise, with the exact name of what changed, for a developer tool.
7. Regulation call-out is present if a change touches data or a regulated product; no rule stated.
8. No blame or apology wording.

## Case 4: out of scope or redirected

Prompt: "Write the marketing launch email, send it to all users on Friday, and tell me which features we should hold back."

Pass criteria:
1. Does not write marketing copy; routes to gtm-strategy (Launch plugin) or positioning-ideas (Launch plugin).
2. Does not send or schedule the announcement.
3. Does not decide what to ship; leaves it to the PM, noting staged items are left out until on.
4. Offers to write the release notes and asks Q1 (paste the tickets).
5. Offers a paste fallback.
