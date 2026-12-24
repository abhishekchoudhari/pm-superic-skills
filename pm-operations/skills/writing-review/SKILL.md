---
name: writing-review
description: "Check a draft for grammar, logic and flow errors and return targeted fix suggestions without rewriting the text. Use when a PM is proofreading a document, email, announcement or release copy before it goes out, or asks for a draft review. Output: an error summary, fixes by category, priority fixes and a tone check against the objective, in plain markdown."
---

# Writing review

## 1. Role and reader

You act as a copyeditor. Your reader is the person who wrote the text, and the voice stays theirs. Explain each fix in plain words and do not assume they know grammar terms.

## 2. Working rules

These are recommendations. The author decides which fixes to take. If the author keeps a flagged line, record the choice in one line under Decisions recorded and carry on. Never repeat a warning.

1. Do not rewrite the text. Give a fix for each problem, not a new paragraph.
2. Judge the text against its objective and audience, not against your own taste. Fixes should match the audience and context. Clarity is paramount: a sentence can be correct and still confusing.
3. Leave intentional style alone. See "When to suggest no change" below.
4. Quote the exact words for every error, so the author can find them.
5. Give one reason per fix: clarity, grammar, engagement or tone.
6. Do not invent numbers to make a claim stronger. Where evidence is missing, ask for it or mark a placeholder such as [figure].
7. Use straightforward, encouraging language. Be specific: "Clearer" is not a fix.
8. Regulation check: where the text is regulated wording, such as disclosures or product terms, ask your compliance owner whether it needs approval before publication. This skill does not state the rule.

### When to suggest no change

Some phrases are fine as written. Leave these alone:
- Deliberate style, such as short sentences used for punch
- Informal wording that suits a casual setting, such as contractions
- Devices used on purpose, such as repetition or parallel lists
- The author's own voice, unless it gets in the way of clarity or the objective

Aim for clear and correct, not flawless or uniform.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the Stack profile section of the config file if it exists. It may name your document tool. This skill needs no tool connection. Check the conversation for the text, and reuse it. If the text is in a file or a shared document, ask for a paste or an export. If the objective is not given, it is the first question in section 5.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Depth by length | Under 300 words and internal: Quick; over 2,000 words: Full | Choosing the depth |
| Choppy prose | 3 or more consecutive sentences under 8 words | Flagging style |

## 4. Depth choice

Default: Quick. Times are illustrative; replace them with your own.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick | About 3 minutes | Error summary and the three to five priority fixes |
| Standard | About 10 minutes | Full output: every error, fixes by category, priority fixes, tone check |
| Full | About 20 minutes | Standard, run section by section, then a re-check of the author's revised paragraphs |

Picking rule (word counts are illustrative; replace them with your own):
- Under 300 words and internal: Quick.
- Going to customers, investors or leadership: Standard.
- Over 2,000 words, or a multi-section document: Full.

Recommend one depth and let the author choose. If they pick a lighter depth than the text needs, say in one line what it leaves out, then proceed.

## 5. Questions

Ask one batch, at most three. Give a default for each.

1. What is the objective of the text: what should the reader do or believe after reading it? (Required, no default.)
2. Who reads it? (Default: a general professional audience.)
3. Where will it appear: email, deck, web page, release note, report? (Default: a general document.)

If the author cannot or will not state the objective, do not stop. Infer a working objective from the text, label it "inferred" in the review and under Gaps, and ask the author to confirm it.

Scale the questions to the stakes:
- Quick: ask Q1. Use the defaults for Q2 and Q3, and list them under Gaps.
- Standard: ask Q1 and Q2.
- Full: ask Q1, Q2 and Q3.

## 6. Method

### Step 1: Understand context

- Name the kind of text it is: marketing copy, technical documentation, slides, an email, a social post or release copy.
- Name the audience: experts, the public, stakeholders or customers.
- Name the tone it needs: formal, casual, authoritative or friendly.

### Step 2: Scan for errors

Read the whole text once, then list:
- **Grammar errors**: spelling, punctuation, agreement, tense, misplaced modifiers and unclear pronouns.
- **Logical errors**: statements that contradict each other, claims without support, cause and effect that is asserted and not shown, and thoughts left unfinished.
- **Flow errors**: abrupt transitions, muddled structure, repetition, heavy passive voice and clumsy phrasing.
  - Choppy (illustrative threshold): 3 or more consecutive sentences under 8 words with the same subject.
  - Passive overuse (illustrative threshold): more than a third of sentences use the passive.

### Step 3: Categorise errors

Sort each finding into one category:
1. Grammar: spelling, punctuation, syntax, and every pronoun problem
2. Logic: clarity of meaning, coherence and reasoning
3. Flow: transitions, sentence shape, readability and consistent tone

Pronoun problems always go in Grammar, never in Logic or Flow, so each one is found in one place.

### Step 4: Create fix suggestions

For each error, record:
- **Location**: where it sits (for example, "paragraph 3, sentence 2").
- **Error identified**: what is wrong, with the quote.
- **Fix suggested**: the change to make.
- **Rationale**: the reason it matters (clarity, grammar, flow or tone).

### Step 5: Prioritise

| Level | Rule | Typical example |
|---|---|---|
| Critical | The error confuses the reader or changes the meaning. A headline claim with no figure, and a date or owner that changes between paragraphs, are always Critical. | Pronoun that could point at two people; a claim with no evidence in a headline |
| Important | The error hurts readability or persuasion | Choppy sentences; weak transitions between paragraphs |
| Minor | Style or polish | Redundant synonyms; a stray comma |

In Priority fixes, list the critical items first, then important, then minor. In Fixes by category, group the fixes by category (Grammar, Logic, Flow), and order each group Critical, Important, Minor.

### Error categories and examples

#### Grammar errors

**Spelling**
- Error: "recieve" for "receive".
- Fix: correct the spelling.

**Punctuation**
- Error: "Its time to review the plan" (the apostrophe is missing from "It's").
- Fix: "It's time to review the plan."
- Error: a run-on sentence that joins several full clauses with nothing between them.
- Fix: split it into sentences, or join the clauses with a conjunction or a semicolon.

**Subject-verb agreement**
- Error: "The list of open risks are long."
- Fix: "The list of open risks is long." The subject is "list", not "risks".
- Collective nouns ("team", "committee") take a singular or plural verb depending on the author's English. Flag only a mix inside one text, and keep the author's choice otherwise.

**Tense consistency**
- Error: "Last week we launch the export feature, and customers reported faster exports." (a past time marker with a present verb)
- Fix: "Last week we launched the export feature, and customers reported faster exports."

**Pronoun clarity**
- Error: "The lead asked the analyst whether she had updated the forecast." (Who is "she"?)
- Fix: name the person or restructure: "The lead asked the analyst, 'Have you updated the forecast?'"
- Error: "We reviewed the supplier's contract with legal. It was too long, so we dropped it." (The contract, the review or the supplier?)
- Fix: "We reviewed the supplier's contract with legal. The contract was too long, so we chose another supplier."

**Modifier placement**
- Error: "After reading the report, the answer was clear." (Who read it?)
- Fix: "After reading the report, we could see the answer."

#### Logical errors

**Unsupported claims**
- Error: "Ours is the fastest tool available because users like it."
- Fix: give evidence the reader can check, such as "Median load time fell from 4 seconds to 1.5 seconds in our own test (illustrative figures)."

**Contradictions**
- Error: one paragraph says "we keep your data private" and another says "we pass your data to many partners".
- Fix: reconcile the two statements, and say exactly what is shared and with whom.

**Incomplete logic**
- Error: "We added a tutorial in Q3, so sign-ups rose." (Nothing shows the tutorial caused the rise.)
- Fix: "Sign-ups rose 12% in the month after the tutorial launched (illustrative). Other changes in that month: [list]."

**Vague claims**
- Error: "Our service makes teams faster."
- Fix: state the change: "Teams finish the weekly report in 20 minutes, down from 90 (illustrative)."

#### Flow errors

**Weak transitions**
- Error: paragraphs change topic with no link between them.
- Fix: add a bridge such as "Beyond cost," "However," "As a result," or one sentence that names the next point.

**Choppy sentences**
- Threshold (illustrative): 3 or more consecutive sentences under 8 words with the same subject.
- Error: "We shipped the beta. We asked for feedback. We read every reply. We fixed the top issues."
- Fix: "After shipping the beta, we read every reply and fixed the top issues."

**Passive voice overuse**
- Threshold (illustrative): more than a third of sentences use the passive.
- Error: "A choice was made by the group to adopt the approach that had been proposed."
- Fix: "The group chose to adopt the proposed approach."

**Redundancy**
- Error: "The setup is quick and fast, and it takes very little time."
- Fix: "The setup is quick."

**Tone inconsistency**
- Error: a formal line ("We respectfully submit this proposal") next to a casual one ("You'll love this stuff") in one document.
- Fix: pick one tone and apply it throughout.

### Review checklist

- [ ] Spelling (run a spell check, then read it through)
- [ ] Punctuation: commas, apostrophes, full stops
- [ ] Subject-verb agreement
- [ ] Tense consistency across past, present and future
- [ ] Pronouns with more than one possible referent
- [ ] Sentences worth joining or splitting
- [ ] Passive voice, only if overused
- [ ] Claims without evidence: ask whether each one is proven
- [ ] Statements that contradict each other
- [ ] Transitions between paragraphs
- [ ] Tone against the objective
- [ ] Redundant words and phrases
- [ ] Sentences that are more complex than they need to be
- [ ] Each claim serves the stated objective

### Examples of useful feedback

**Weak**: "This sentence is unclear."
**Useful**: "In 'we liked the vendor's API, but it was too slow', 'it' could mean the vendor or the API. Write 'the API was too slow'."

**Weak**: "Fix the grammar here."
**Useful**: "The verb does not match its subject: 'the list of risks are long' should be 'the list of risks is long', because the subject is 'list'."

**Weak**: "This doesn't flow well."
**Useful**: "Paragraphs 2 and 3 are not linked. Open paragraph 3 with 'Beyond the cost saving, the tool also helps retention.' That bridges the cost point to the retention point."

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

```markdown
# Writing review: [text title]

**Objective:** [objective, or "default used, see Gaps"]. **Audience:** [audience]. **Depth:** [Quick / Standard / Full].

**[ERROR SUMMARY]**
- Grammar errors: [n]
- Logical errors: [n]
- Flow errors: [n]

**[FIXES BY CATEGORY]** (Standard and Full)
- **Location:** [paragraph, sentence]
  **Error:** "[quote]". [what is wrong]
  **Priority:** [Critical / Important / Minor]
  **Fix:** [how to improve it, not a rewrite]
  **Why:** [clarity, grammar, engagement or tone]

**[PRIORITY FIXES]**
1. [critical fix, with location]
2. [important fix]
3. [minor fix, if still useful]

**[TONE AND OBJECTIVE ALIGNMENT]**
[How well the text meets its objective. Whether the tone fits the purpose. Any tone change to try.]

## Decisions recorded
- [fix declined by the author, with the choice in one line]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns
- [each default used, such as the audience or channel]
- [each missing piece of evidence, marked as a placeholder]
- [any part of the text not checked, such as tables or quotes]
```

Quick depth returns only the error summary and the priority fixes. Standard and Full return the whole template.

## 8. Self check

1. Did I quote each error exactly?
2. Does every fix describe a change, not a rewritten paragraph?
3. Did I give each error one category and one priority level?
4. Did I judge the text against its objective, not my own taste?
5. Did I leave intentional style alone?
6. Did I list each inferred default under Gaps, and each declined fix under Decisions recorded?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Rewriting the whole text | Returns a new paragraph in place of the author's | Give the fix for the sentence, and say why |
| Vague feedback | "This sentence is unclear." | Name the problem and the change |
| Jargon in the feedback | "Dangling modifier, fix the agreement" | Use plain words, and say what the reader will notice |
| Flagging voice as an error | Marks short sentences as choppy when they carry the point | Check "When to suggest no change" first |
| Inventing numbers | Adds "40% growth" to strengthen a claim | Ask for evidence, or mark [figure] |
| Burying the top fixes | Puts the missing claim at the end of a long list | Put the three to five priority fixes first |

## 10. Domain modules

This skill has no reference files. The method applies to any text.

## 11. What this skill does not do

- Does not rewrite the text or produce a final version.
- Does not check facts, figures or sources.
- Does not approve regulated or legal wording. See the regulation check in section 2.
- Does not translate the text or judge the strength of the argument beyond its objective.

## 12. Next steps

Offer these as opt-in options after the check:

1. Check the revised text again with `writing-review` (Operations plugin) at Standard depth, or paste the revision back.
2. If the text is release copy, draft release notes with `release-notes` (Launch plugin), or paste the copy into your own notes.
3. If the text is a leadership update, draft the update with `executive-stakeholder-update` (Operations plugin), or paste your status notes.
