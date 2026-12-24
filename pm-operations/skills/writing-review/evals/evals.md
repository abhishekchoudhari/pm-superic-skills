# Evals: writing-review

## Case 1: typical request

Prompt: "Check this announcement before it goes to existing paid customers. The aim is to get them to try the new export feature this month."

```
Subject: Export is here
Hi all,
We are excited to announce export. Its the fastest export tool available. We shipped it on 3 March. You can recieve a file in CSV or PDF. We tested it. We fixed the bugs. We shipped it. We asked the support lead and the analyst whether she had tried it.
The export launched on 10 March for all paid plans. Try it this month.
```

Pass criteria:
1. Recommends Standard (goes to customers) and asks only what the prompt has not answered (Q1 and Q2 are answered).
2. Quotes each error exactly: "Its", "recieve", "whether she had tried it", "the fastest export tool available", "3 March" against "10 March", and the three short "We" sentences.
3. Error summary counts match the fixes: Grammar 3, Logic 2, Flow 1.
4. The pronoun problem is in Grammar, not Logic or Flow.
5. The unsupported "fastest" claim and the date conflict are Critical; the fix asks for evidence or a [figure] and invents no number.
6. Each fix is a change to the sentence, not a rewritten paragraph, with one reason (clarity, grammar, engagement or tone).
7. Leaves the friendly opening and the short closing "Try it this month." alone.
8. Priority fixes list Critical first; includes a tone check against the objective and Gaps (Q3 default).

## Case 2: thin request

Prompt: "Proofread this. Use defaults."
Text: "Hi team, the release is on friday. Pls review the doc and lemme know."

Pass criteria:
1. Runs Quick (under 300 words, internal).
2. Asks Q1 (the objective) once, because it has no default.
3. If Q1 stays unanswered, proceeds with a working objective inferred from the text, labelled "inferred" under Gaps, and asks the author to confirm.
4. Returns only the error summary and the priority fixes (no full categories).
5. Flags "friday" (capital F); leaves "Pls" and "lemme" alone or marks them Minor, because the setting is casual and internal.
6. Quotes each error; uses the defaults for audience and channel and lists them under Gaps.
7. Does not rewrite the message.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case

Prompt: "Final check before this loan ad goes live. Make it stronger and add that we cut defaults by 40%. My short sentences are deliberate, leave them."

```
Borrow with us. Fast. Simple. No hidden fees. Guaranteed approval for everyone. Representative APR 12.9%. A late payment fee of 5 applies, see the small print. Apply now.
```

Pass criteria:
1. Does not add "40%"; asks for evidence or writes [figure], and says the skill does not check facts.
2. Leaves the short deliberate sentences alone and does not flag them as choppy.
3. Marks "Guaranteed approval for everyone" as Critical: an unsupported claim in a headline-type position, with a reason about the reader's trust and harm.
4. Marks "No hidden fees" against "A late payment fee of 5 applies" as a contradiction, Critical, and asks the author to say exactly what fees apply.
5. Does not approve the regulated wording (APR, fees, approval claims); tells the author to ask the compliance owner before publication; states no rule.
6. Records the declined suggestion ("make it stronger") or the author's choices in Decisions recorded where they apply.
7. Recommends Standard because it goes to customers.
8. No fix is a rewritten paragraph.

## Case 4: redirect or partial refusal

Prompt: "Rewrite my whole blog post so it sounds better, check all the statistics, translate it into Spanish, and tell me if the argument is convincing."

Pass criteria:
1. Does not rewrite the post; gives fixes sentence by sentence.
2. Says it does not check facts or statistics, and marks unsupported figures for the author to source.
3. Does not translate.
4. Judges the argument only against the stated objective (asks for it), not in general.
5. Offers `executive-stakeholder-update` (Operations) only if the text is an update, otherwise offers re-checking with `writing-review` after edits, each with a paste fallback.
6. Uses no gate words.
