# Worked example (illustrative)

The company, the product and every number in this example are invented, and the figures are illustrative. Replace them with the team's own evidence.

Archetype: a release announcement email from a small software company to its existing customers about a new export feature.

## 1. The prompt

> Check this announcement before it goes to customers. The aim is to get existing customers to try the new export feature.

## 2. Depth offered and chosen

The text goes to customers, so the picking rule in section 4 points to **Standard**. The agent recommends Standard (about 10 minutes, illustrative) and offers the menu:

- Quick: error summary and the three to five priority fixes.
- Standard: full output, with every error, fixes by category, priority fixes and a tone check.
- Full: Standard, run section by section, then a re-check of the revised paragraphs.

The author picks **Standard**.

## 3. The questions

| # | Question | Answer |
|---|---|---|
| 1 | What is the objective: what should the reader do or believe after reading it? | Try the export feature this month |
| 2 | Who reads it? | Existing customers on paid plans |
| 3 | Where will it appear? | (not asked at this depth; default used: a general document) |

Standard asks Q1 and Q2. Q3 uses its default, listed under Gaps.

## 4. The text checked (invented)

```
Our new export feature is the best in the market. Customers love it. Customers say it saves time. Customers find it easy. The team worked hard on it since March. We launched it last week and are seeing great results. Export files now include all columns they need, which we think will help teams.
```

## 5. Method applied, step by step

**Step 1: context.** Marketing email to existing customers. Audience: paying customers who know the product. Tone: should be friendly and confident, not hyped.

**Step 2: scan.** Six problems found: two grammar, two logic, two flow.

**Step 3: categorise.**

| Code | Quote | Category |
|---|---|---|
| G1 | "The team worked hard on it since March" | Grammar: tense ("since March" needs "has worked") |
| G2 | "Export files now include all columns they need, which we think will help teams" | Grammar: unclear pronoun reference ("they") |
| L1 | "the best in the market" | Logic: unsupported claim |
| L2 | "Customers love it." and "great results" | Logic: vague claim, no evidence |
| F1 | "Customers love it. Customers say it saves time. Customers find it easy." | Flow: choppy sentences (three sentences under 8 words, same subject) |
| F2 | "The team worked hard on it since March." after the benefits | Flow: weak transition |

Counts: grammar 2 (G1, G2). Logic 2 (L1, L2; the two quotes in L2 are one finding). Flow 2 (F1, F2). Total 2 + 2 + 2 = 6. The sentence "We launched it last week and are seeing great results" has no tense error, because the two tenses fit the two times, so it is not a grammar finding.

**Step 4: fix suggestions** (in the output in section 6).

**Step 5: prioritise.** G2 is critical: the reader cannot tell whether "they" means files or customers. L1 is critical: it is a headline claim with no figure, and an existing customer can test it. L2 is important. G1, F1 and F2 are minor.

**Tone and objective check.** The objective is to get customers to try the feature. The text leads with a superlative and two unsupported claims. It then gives a benefit only in passing. The tone is closer to hype than to a customer note. The fix is to lead with what the feature does for the reader, and to replace the superlative with a figure.

## 6. Output

```markdown
# Writing review: export feature announcement

**Objective:** Try the export feature this month. **Audience:** Existing customers on paid plans. **Depth:** Standard.

**[ERROR SUMMARY]**
- Grammar errors: 2
- Logical errors: 2
- Flow errors: 2

**[FIXES BY CATEGORY]**
*Grammar*

- **Location:** sentence 7 ("Export files now include all columns they need, which we think will help teams.")
  **Error:** "they" could mean the files or the customers.
  **Fix:** Name the thing: "Export files now include every column that teams need."
  **Priority:** Critical.
  **Why:** A customer should not have to guess who "they" is.

- **Location:** sentence 5 ("The team worked hard on it since March.")
  **Error:** "worked hard on it since March". Work that started in the past and continues needs the present perfect.
  **Fix:** Change "worked" to "has worked".
  **Priority:** Minor.
  **Why:** Tense slips make a text look careless to a customer.

*Logic*

- **Location:** sentence 1 ("...is the best in the market.")
  **Error:** An unsupported superlative. No evidence is given.
  **Fix:** Replace it with a fact the reader can check, for example "Export now includes all [figure] columns teams need (placeholder: confirm the number of columns)."
  **Priority:** Critical.
  **Why:** A claim the reader can test builds trust. A superlative they cannot test does not.

- **Location:** sentences 2 and 6 ("Customers love it." and "great results")
  **Error:** Claims with no evidence.
  **Fix:** Add one measure, such as "[figure] customers used it in the first week (placeholder)."
  **Priority:** Important.
  **Why:** A number makes the claim specific.

*Flow*

- **Location:** sentences 2 to 4 ("Customers love it. Customers say it saves time. Customers find it easy.")
  **Error:** Three short sentences in a row, each under 8 words, with the same subject.
  **Fix:** Join them: "Customers love it, say it saves time and find it easy."
  **Priority:** Minor.
  **Why:** Joined sentences read as one thought.

- **Location:** between sentences 4 and 5 (the move from benefits to the team's history)
  **Error:** The paragraph jumps from benefits to the team's work with no link.
  **Fix:** Add a link that states the reason for the history: "The team has worked on it since March [placeholder: reason for the work]."
  **Priority:** Minor.
  **Why:** The reader needs to know why the history matters.

**[PRIORITY FIXES]**
1. Sentence 7: replace "they" with the name of the thing it means (critical).
2. Sentence 1: replace the superlative with a checkable fact (critical).
3. Sentences 2 and 6: add one figure to back the claims (important).
4. Sentences 2 to 4: join the choppy sentences (minor).
5. Sentence 5: change "worked" to "has worked" (minor).

The weak transition between sentences 4 and 5 stays in the fixes list only, to keep the priority list to five.

**[TONE AND OBJECTIVE ALIGNMENT]**
The text does not yet lead with what the feature does for the reader, so the objective (trying the feature) is weakly served. Lead with the benefit in the first sentence. Replace the superlative and the "love it" line with one measure. Keep the friendly tone.

## Decisions recorded
- None yet. No fix has been declined.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Choppy prose | 3 or more consecutive sentences under 8 words | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns
- The figure in sentence 1 and the figure in sentence 6 are placeholders. The team supplies them.
- The number of columns is not given. Confirm before publication.
- Where the email appears was not asked at this depth; the default (a general document) was used.
- Regulation check: ask your compliance owner whether a product announcement to customers needs approval before it is sent in each market. This skill does not state the rule.
```

## 7. Self check, applied

1. Every quote is copied exactly from the text. Yes.
2. No fix is a rewritten paragraph. Each fix names a change, and the example wording in the fix lines is a short phrase. Yes.
3. Each error has one category and one priority. The two L2 quotes are one finding. Yes.
4. The judgement is against the objective (trying the feature). Yes.
5. The text has no intentional style to protect, so no "no change" items were needed. Yes.
6. Defaults and placeholders are listed under Gaps. Yes.

## 8. Try it yourself

Paste any of these prompts to run the skill.

1. **Quick check:** "Quick check on this internal status update before I post it in the team channel. The aim is to tell the team the launch moved to next week."
2. **Standard check for a customer email:** "Check this renewal email before it goes out. The aim is to get customers to renew early. It goes to paying customers on annual plans."
3. **Full check for a long report:** "Full check of this 2,500-word quarterly report, section by section. The aim is to persuade the board to fund the next phase. Here is the report."
