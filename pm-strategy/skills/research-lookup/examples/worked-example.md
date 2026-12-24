# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. Replace them with your own library and figures.

Archetype: a bill-payment product team with one research library of 14 folders. Two folders are admin and are excluded in the config.

## 1. The prompt

> Find what we have on why invoice reminders don't stop late payments. It's for the PRD.

## 2. Depth offered and chosen

The request names a PRD, so the picking rule in section 4 recommends the PRD evidence block. The PM accepts it. No menu is shown.

## 3. Questions

| # | Question | Answer | Source |
|---|---|---|---|
| 1 | What are you researching? | Why invoice reminders do not stop late payments. | The request |
| 2 | PRD or quick reference? | PRD evidence block. | The request names a PRD |
| 3 | Where does the research live? | The one connected library in the config file. | PM answer |
| 4 | More than five matches: all or top three? | Not asked: five matches, so the token guard does not trigger. | (not asked at this depth; default used) |
| 5 | Product areas for tagging? | Reminders, payments. | (not asked at this depth; default used: the config file list) |

## 4. Method, step by step

**Phase 2, scan.** The library has 14 top-level folders. Two are excluded (`Templates` and `Process`), so 12 study folders are scored.

| Score | Count | Check |
|---|---|---|
| Strong match | 3 | Name contains "reminder", the main term of the query |
| Possible match | 2 | Shares a theme: late payment, invoices |
| No match | 7 | Unrelated |

3 + 2 + 7 = 12. Five studies match.

The agent reports the list before reading anything. The token guard needs more than five matches, so it does not trigger. All five are read.

**Phase 3, extraction.** Each study's `Raw Data` folder is skipped. Only the report is read.

| Study | Score | Method | N | Key finding (from the report) |
|---|---|---|---|---|
| Reminder Timing Study [Mar 2025] | Strong | Survey | 410 | 87 of 150 late payers (58%) said the reminder arrived after the due date. Check: 87 / 150 = 0.58. |
| Reminder Setting Usability Test [Jun 2025] | Strong | Usability test | 12 | 9 of 12 participants (75%) could not find the reminder setting within two minutes. Check: 9 / 12 = 0.75. |
| Late Payment Quantitative Review [Sep 2025] | Possible | Quantitative | 1,850 accounts | Accounts with a reminder paid late at 12%, against 19% without. The gap is 7 points. Check: 19 minus 12 = 7. The split of the 1,850 between groups is not stated. |
| Invoice Follow-up Interviews [Nov 2024] | Possible, promoted to Strong (first paragraph names reminder timing) | Interviews | unknown | Owners said a reminder on the due date felt too late to act on. No counts are given, so this is qualitative. |
| Mobile Reminder Channel Survey [Feb 2026] | Strong | Survey | 300 | 123 of 300 respondents (41%) preferred text messages to email. Check: 123 / 300 = 0.41. |

The Mobile Reminder Channel Survey matches on the name but is a partial match on content. It covers channel, not timing.

Ranking: five studies, all read. The query asks "why", so method fit comes above match score (phase 2, rule 1). Interviews and the Usability Test fit "why". Surveys and the quantitative review do not. Interviews is promoted to Strong because its first paragraph names reminder timing. Within the fit group, both are Strong, so the larger stated N goes first: Usability Test (N=12), then Interviews (N=unknown). The other three follow by match score and then N: Timing Study (Strong, 410), Channel Survey (Strong, 300), Quantitative Review (Possible, 1,850). The studies do not conflict: the timing survey and the interviews both say reminders arrive late. The oldest study (Nov 2024) is 24 months before the Nov 2026 run, which is not over the 24 month line, so none is flagged dated.

## 5. Filled output (PRD evidence block)

```markdown
## Research Evidence: why invoice reminders do not stop late payments

> Evidence for the PRD's problem statement or user insights. Each block is one study.

---

**Reminder Setting Usability Test [Jun 2025]** (Jun 2025 | Usability test | N=12)
**Key finding:** Most participants could not find the reminder setting.
**Supporting data:** 9 of 12 (75%) did not find it within two minutes. Quote: "I didn't know it was there."
**Implication:** This suggests the reminder setting is hard to discover for first-time users.
[link to report]

---

**Invoice Follow-up Interviews [Nov 2024]** (Nov 2024 | Interviews | N=unknown)
**Key finding:** Owners said a due-date reminder gave them too little time to plan.
**Supporting data:** Qualitative. No counts stated.
**Implication:** This suggests due-date reminders may give owners too little time to plan payment.
[link to report]

---

**Reminder Timing Study [Mar 2025]** (Mar 2025 | Survey | N=410)
**Key finding:** Most late payers said the reminder arrived after the due date.
**Supporting data:** 87 of 150 late payers (58%) gave this answer.
**Implication:** This suggests reminder timing has a gap: reminders reach customers after the date they need to act on.
[link to report]

---

**Mobile Reminder Channel Survey [Feb 2026]** (Feb 2026 | Survey | N=300)
**Key finding:** Respondents were split on channel, with a large group preferring text.
**Supporting data:** 123 of 300 (41%) preferred text messages to email.
**Implication:** This suggests channel choice for reminders is an open question for the team.
[link to report]

---

**Late Payment Quantitative Review [Sep 2025]** (Sep 2025 | Quantitative | N=1,850 accounts)
**Key finding:** Accounts with a reminder paid late less often.
**Supporting data:** 12% late with a reminder, 19% without: a gap of 7 points.
**Implication:** This suggests reminders are associated with fewer late payments; the study does not show cause.
[link to report]

---

## Numbers used
| Number | Value | Source |
|---|---|---|
| Dated study flag | Older than 24 months | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns
- The Invoice Follow-up Interviews report does not state a sample size. Written N=unknown. Its finding is qualitative.
- The Late Payment Quantitative Review gives 1,850 accounts in total. The split between the reminder and no-reminder groups is not stated.
- The Reminder Setting Usability Test has 12 participants, a small sample.
- The Mobile Reminder Channel Survey matches on the name but is a partial match on content. It covers channel, not timing.
- No study covers reminders for recurring invoices.
- Excluded folders: `Templates` and `Process`.
- Defaults used: product areas (config file list), questions 4 and 5. No conflicting findings found.
```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **PRD evidence:** "Find research on onboarding drop-off for our PRD."
2. **Quick reference:** "What do we already know about checkout abandonment? A quick reference is fine."
3. **Token guard:** "Find research on search relevance for the PRD." If nine studies match, the skill lists them ranked and asks whether to read the top three or up to six.
