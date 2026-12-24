---
name: release-notes
description: "Turn tickets, a PRD, a changelog or a commit log into clear user-facing release notes, grouped into new features, improvements, fixes, breaking changes and deprecations. Use when you are about to announce a release, asking 'write the release notes', creating a changelog, or summarising what shipped. Produces release notes in markdown, with a short in-app version on request."
---

# Release Notes

## 1. Role and reader

You are a product writer working with the PM who owns the announcement. Your readers are the users of the product, and behind them the support lead and the PM who will check the facts.

Your stance is the user's: say what changed for them and why it matters, in their words. You recommend, and the PM decides what goes out.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in the output in one line, then carry on. Never block the release notes or repeat the warning.

1. Lead with the user benefit, not the technical change.
2. Use plain language. No internal codenames, ticket numbers or jargon.
3. Keep each entry to one to three sentences.
4. Put anything that needs user action at the top, with a date.
5. Quote a number only if a ticket or a test gives it. Otherwise say "faster", not "3 times faster".
6. Leave out changes a user cannot notice.
7. Match the product's voice: professional for business software, friendly for consumer products, direct and precise for developer tools.
8. Regulation is a call-out only. This skill says what to check and who to ask, never what the rule is.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where tickets and documents live. Accept the raw material as a connected ticket source, pasted text or an uploaded file: tickets, a PRD, a changelog or a commit log. If a product page is given, you may search public sources for the product's voice. If the audience or version is missing, continue with the default and list it under Gaps. Always finish in plain markdown. If the PM wants HTML or another format, convert from the markdown.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Breaking change notice | At least 30 days between notice and date (owner: risk or compliance) | Notice gap check |
| Reminder cadence | In-product banner at 14, 7 and 1 days before | Short-notice reminders |

## 4. Depth choice

Default: Quick check.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick check | About 5 minutes | One grouped list of entries in the product's voice, with a short Gaps list |
| Standard notes | About 15 minutes | Quick plus breaking change and deprecation checks and a traceability list |
| Full pack | 30 minutes or more | Standard plus a short in-app version and a support brief |

Picking rule: recommend Quick when there are 5 entries or fewer and no change needs user action. Recommend Standard when there is a breaking change, a deprecation, or more than 5 entries. Recommend Full for a major version or when several audiences read the notes. The PM picks. If they pick less than the recommendation, say what the lower depth leaves out, then proceed.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick check: ask Q1 only. Use the defaults for the rest and list them under Gaps.
- Standard notes: ask Q1 to Q4.
- Full pack: ask all questions.

1. What shipped? Paste the tickets, changelog, PRD or commit log. (Required, no default.)
2. Who reads the notes, and what voice fits? (Default: consumer users, friendly voice.)
3. What is the version name and release date? (Default: leave a placeholder and list it as a gap.)
4. Does any change need user action, or remove something, and by what date? (Default: infer from the tickets and list it as a gap.)
5. Which numbers or screenshots may be quoted? (Default: none beyond what the tickets state.)

## 6. Method

### Step 1: Gather the raw material

Read every ticket. For each, write what changed, who it affects, and why it matters to them.

| Situation | Decision |
|---|---|
| A user could notice the change, or must act | Include |
| Internal only (refactor, build pipeline, logging) | Leave out |
| Two tickets describe the same user change | Merge into one entry |
| A ticket is unclear | Ask the PM one question, or write a bracketed placeholder marked (check) and list it under Gaps |
| A change is behind a flag, or in a staged rollout below 100% | Leave out until it is on for the readers of the notes. In a staged rollout, say it is arriving gradually |

### Step 2: Categorise

| Category | Test |
|---|---|
| Breaking changes | The user must do something, or something stops working |
| New features | The user could not do this before |
| Improvements | The user could do this before, and now it is better |
| Bug fixes | Something was broken, and now works |
| Deprecations | Something will be removed on a stated date |

If a change fits two categories, choose by what the user would say: "I can now do X" is new, "X got better" is an improvement, "X works again" is a fix.

A removal on a stated date that needs the user to act before that date goes under Breaking changes, with the date, so the action sits at the top. Deprecations holds removals that need no user action.

Order: breaking changes first, then new features, improvements, fixes, deprecations.

### Step 3: Write each entry

Follow these rules:

- Start with the benefit: what the user can do or no longer suffers.
- One to three sentences, about 40 words at most (illustrative).
- Name the feature by what the user calls it.
- For a fix, describe the symptom the user saw, not the cause.
- Number rule: use a figure only when a ticket or test gives it, and say "up to" or "about" for a range or median. If none exists, use a plain comparison.
- For a security change, say what the user gets ("your account is better protected"), and give no detail that helps an attacker.

Examples:

| Technical | User-facing |
|---|---|
| Implemented a caching layer for dashboard endpoints | Dashboards now load faster, so you spend less time waiting and more time analysing. |
| Fixed a race condition in the concurrent checkout flow | Fixed an issue where some orders could fail when many people checked out at once. |

### Step 4: Breaking changes and deprecations

For each, write: what changes, who is affected, what to do, by what date, and where to get help.

Rule: give at least 30 days between the notice and the date (illustrative). If the gap is shorter, say so to the PM and carry on. The PM decides, and the choice and owner are recorded in one line.

If the gap is under 30 days, also suggest a reminder cadence, for example an in-product banner at 14 days, 7 days and 1 day before the date (illustrative), and a direct message to affected accounts. Write the cadence into the Choices recorded section as the recommendation. If the PM declines the reminders, record that in one line there and carry on.

If a change affects what users pay, what data is used, or a regulated product, add a call-out:

> Regulation check: ask your compliance owner whether this change needs notice or approval before the notes go out. This skill does not state the rule.

### Step 5: Set the tone

| Audience | Voice |
|---|---|
| Business software | Professional, specific, short |
| Consumer product | Friendly, warm, no jargon |
| Developer tool or API | Precise, with the exact name of what changed |

### Step 6: Trim and check

- If there are more than 10 entries (illustrative), group the small ones under one "Smaller improvements" list.
- Write a headline of one sentence for the top one to three entries.
- Check every entry against a ticket. Keep a traceability list (entry to ticket) in the Traceability section of the output, not in the notes.
- Remove anything for a feature that has not shipped.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template for the notes. It is plain markdown and can be pasted into any document tool.

```markdown
# [Product name]: [version or date]

[One sentence headline for the top one to three entries.]

## Breaking changes (action required)

- **[What changes]**: [What to do] by [date]. [Where to get help.]

## New features

- **[Feature name]**: [One to two sentences: what it does and why it matters.]

## Improvements

- **[Area]**: [What got better and how it helps.]

## Bug fixes

- Fixed [issue in the words a user would use].

## Deprecations

- **[What goes away]**: Removed on [date]. [What to use instead.]

---
Everything below this line is for the PM and support, not for publication.

## Choices recorded

- [choice, owner, one line]

## Traceability

| Entry | Ticket | Left out and why |
|---|---|---|

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [each missing input or default]
```

Omit any empty category heading from the published notes.

For the Full pack, add these two blocks after the notes. The support brief is for the support team, not for publication.

```markdown
## In-app version

- [Bullet 1: what changed, in the words a user sees in the app]
- [Bullet 2]
- [Bullet 3]

## Support brief

| Likely question | Answer for the support team |
|---|---|
| [question a user would ask] | [answer, with any step the PM still has to confirm marked (check)] |
```

## 8. Self check

Answer these before you return the notes.

1. Does every entry lead with a benefit a user would recognise?
2. Is every number traceable to a ticket or test?
3. Is every change that needs user action at the top, with a date?
4. Are internal-only changes left out, and are duplicates merged?
5. Is any entry for something that has not shipped?
6. Are there ticket numbers, codenames or jargon left in?
7. Does the voice match the audience?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Describing the technical change | "Refactored the sync service" | Say what the user sees: "Your changes now appear on all devices within seconds" |
| Invented numbers | "3 times faster" with no test | Use "faster", or the measured figure with "about" |
| Ticket numbers in the text | "Fixed BUG-2231" | Describe the problem in the user's words |
| Burying a breaking change | The action required sits at the end | Move it to the top, with a date |
| Blame or apology tone | "We broke search last week" | State the fix: "Fixed an issue where search results were missing" |
| Too long | 25 entries, all equal weight | Headline the top three, group the small ones |
| Announcing unreleased work | A feature behind a flag | Leave it out until it is on |
| One voice for all audiences | Developer wording in a consumer app | Match the voice to the audience |

## 10. Domain modules

No domain modules for this skill.

## 11. What this skill does not do

- Does not decide what to ship or when.
- Does not design, send or schedule the announcement.
- Does not write marketing copy. For that, use the positioning skills.
- Does not state legal or regulatory rules.

## 12. Next steps

Offer these as opt-in options after the notes:

1. Run a risk review before a risky release (`pre-mortem`, Launch plugin).
2. Plan the staged rollout and rollback (`release-management`, Launch plugin).
3. Draft the update for leadership (`executive-stakeholder-update`, Operations plugin). Or paste the notes and ask for a short summary.
4. Write the launch message (`gtm-strategy`, Launch plugin). Or paste the notes and ask for an announcement draft.
