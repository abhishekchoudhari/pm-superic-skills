# Worked example (illustrative)

The company, the product and every number in this example are invented. The thresholds (2 days, 14 days, the 30 and 7 day deadline bands, the 0.2 internal-team signal) are the skill defaults and are illustrative. Replace them with the team's own figures.

Archetype: a payments team runs a settlement API upgrade. It depends on a vendor (a compliance document), an internal team (risk sign-off on limits) and one individual owner (a data extract), with a deadline in 20 days. Today is Monday 30 Nov 2026.

## 1. The prompt

> Sync PaymentGateway. What's open? The risk team chat is in the channel, and I pasted my notes from last Thursday's meeting.

## 2. Depth chosen

The PM asked for a sync of one initiative, so the picking rule in the Depth choice section gives **Standard** (Path B, incremental). The request names the path, so the Phase 1 menu is skipped. The config file exists, so no setup wizard runs. The Standard stakes block asks Q1, Q2 and Q3, and the config already answers the rest. The stack profile names an email tool and a chat tool. The meeting notes are pasted.

## 3. The questions

| # | Question | PM's answer |
|---|---|---|
| 1 | Which initiative and counterpart? | PaymentGateway: VendorA (Vendor), Risk team (Internal team), Owner C (Person). |
| 2 | How far back should the scan look? | Default used: 30 days. |
| 3 | Focus keywords, contacts or channels? | Keywords: security, settlement API, limits. Channel: the risk team channel. |
| 4 | Target deadline? (not asked at this depth; default used) | 20 December 2026, from config. |
| 5 | Existing tracker sheet? (not asked at this depth; default used) | Yes, connected, from config. |

## 4. Sync mode and gate

The sheet exists and `last_sync` is set in config, so the agent runs **incremental mode** (Phase 3 Step 3). Four items come back since the last sync: one email thread, two chat threads and one meeting note (pasted). The cap is 20 across all sources, so nothing is skipped.

Gate check (rule 11):

| Item | Source | Counterpart and type | Gate result |
|---|---|---|---|
| T1 security compliance doc | Email | VendorA, Vendor | Passes. The vendor sent the first message. |
| C1 limit sign-off | Chat | Risk team, Internal team | Passes. Names an owner and a date (4 Dec). |
| C2 lunch plans | Chat | Risk team channel | Dropped. Substantive counterpart gate: no owner, no date, no ask. |
| M1 meeting note, 26 Nov | Meeting notes | Owner C, Person | Passes. One action line: Owner C delivers the reconciliation extract by 3 Dec. |

Three items go to scoring. The agent reads only the last message of each thread (rule 1) and only the action lines of the note.

## 5. Risk scoring

Formula: Score = (0.30 x time) + (0.25 x ETA) + (0.25 x tone) + (0.20 x velocity). Then add the internal-team signal if it applies, then the deadline modifier. Cap at 3.00. The bands are defaults (illustrative).

**T1, security compliance doc (Vendor)**

| Factor | Evidence | Band | Points |
|---|---|---|---|
| Time since last counterpart reply | Six days (24 Nov; over 5 days is High) | High | 3 |
| ETA proximity | ETA 2 Dec, two days away (under 3 days is High) | High | 3 |
| Tone | "We will try to send this by end of month" with no specific date | Medium | 2 |
| Velocity | Replies slowing | Medium | 2 |

Score: (0.30 x 3) + (0.25 x 3) + (0.25 x 2) + (0.20 x 2) = 0.90 + 0.75 + 0.50 + 0.40 = **2.55**.

Internal-team signal: does not apply to a Vendor. Deadline modifier: 20 days to the deadline is in the 8 to 30 day band, so add 0.2. Final: 2.55 + 0.2 = **2.75**. Level: 2.33 or more is **HIGH**.

Checks: the time factor adjustment does not apply, because our last reply (22 Nov, eight days ago) is older than the vendor's last reply (24 Nov, six days ago). The stale bump does not apply, because Last Updated is six days old (under 14). The vendor's contract or SLA date (15 Dec 2026) is stored in the optional field and is not scored.

**C1, limit sign-off (Internal team)**

| Factor | Evidence | Band | Points |
|---|---|---|---|
| Time since last counterpart reply | Risk team replied 27 Nov, three days ago (2 to 5 days is Medium). Our 28 and 29 Nov messages were nudges, which never lower the score, so no reduction | Medium | 2 |
| ETA proximity | ETA 4 Dec, four days away (3 to 14 days is Medium) | Medium | 2 |
| Tone | "Will look at it this week" with no date | Medium | 2 |
| Velocity | Two nudges (28 and 29 Nov), no reply: one-sided | High | 3 |

Score: (0.30 x 2) + (0.25 x 2) + (0.25 x 2) + (0.20 x 3) = 0.60 + 0.50 + 0.50 + 0.60 = **2.20**.

Internal-team signal: no reply after two nudges, so add 0.2 (once): 2.20 + 0.2 = 2.40. Deadline modifier: add 0.2. Final: 2.40 + 0.2 = **2.60**. Level: 2.33 or more is **HIGH**.

**M1, reconciliation extract (Person)**

| Factor | Evidence | Band | Points |
|---|---|---|---|
| Time since last counterpart reply | The meeting note is the last contact: 26 Nov, four days ago (2 to 5 days) | Medium | 2 |
| ETA proximity | ETA 3 Dec, three days away (3 to 14 days is Medium) | Medium | 2 |
| Tone | Owner C gave a specific date in the meeting | Low | 1 |
| Velocity | A meeting note is one data point (its age is already in the time factor) | Medium | 2 |

Score: (0.30 x 2) + (0.25 x 2) + (0.25 x 1) + (0.20 x 2) = 0.60 + 0.50 + 0.25 + 0.40 = **1.75**.

Internal-team signal: no nudges sent and the owner has not changed, so add 0. Deadline modifier: add 0.2. Final: 1.75 + 0.2 = **1.95**. Level: 1.67 or more and below 2.33 is **MEDIUM**.

## 6. Row writes

Matching uses the source ID in the Source column (rule 12).

| Row | Match | What changes |
|---|---|---|
| security compliance doc | Existing row, T1 | Latest Update, Risk Score 2.75, Risk HIGH, Action Pending On: VendorA, Last Updated. Task, Category, SPOC, ETA and Status are not touched. First committed already holds 25 Nov 2026 and is not touched. Slip: 02 Dec minus 25 Nov = 7 days. |
| limit sign-off | No match, new row | Source `<chat source>:C1 (27 Nov 2026)`, Type Internal team, Counterpart Risk team, SPOC Owner A, ETA 04 Dec 2026, First committed 04 Dec 2026 (set once), Status To be Picked, Risk Score 2.60, Risk HIGH, Action Pending On: Risk team. |
| reconciliation extract | No match, new row | Source `<notes source>:M1 (26 Nov 2026)`, Type Person, Counterpart Owner C, SPOC Owner B, ETA 03 Dec 2026, First committed 03 Dec 2026 (set once), Status In Progress, Risk Score 1.95, Risk MEDIUM, Action Pending On: Owner C. |
| lunch plans | Dropped at the gate | Nothing written. |

All changes go in one batch write (rule 4). This week's column `Update 30-Nov` gets one line per touched row. Master row for PaymentGateway: Open HIGH 2, Open MEDIUM 1, Open LOW 0. Open rows: 3, split 2 HIGH, 1 MEDIUM, 0 LOW (2 + 1 + 0 = 3).

## 7. The filled sync report

```markdown
# Tracker sync report: PaymentGateway, 30 Nov 2026

**Mode:** incremental. **Items scanned:** 4 (1 email thread, 2 chat threads, 1 meeting note). **Rows updated:** 1. **New rows:** 2.

## Open items by risk

| Risk | Initiative / counterpart | Type | Task | Status | ETA | Slip (days) | Action pending on |
|---|---|---|---|---|---|---|---|
| HIGH 2.75 | PaymentGateway / VendorA | Vendor | security compliance doc | Open | 02 Dec 2026 | 7 | VendorA |
| HIGH 2.60 | PaymentGateway / Risk team | Internal team | limit sign-off | To be Picked | 04 Dec 2026 | 0 | Risk team |
| MEDIUM 1.95 | PaymentGateway / Owner C | Person | reconciliation extract | In Progress | 03 Dec 2026 | 0 | Owner C |

## Deadline alerts

- PaymentGateway: deadline 20 Dec 2026, 20 days away. 3 open items, 2 HIGH.

## New counterparts detected

- None in this run.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Scan lookback | 30 days | Placeholder ⚠ |
| Risk score weights | 0.30 time, 0.25 ETA, 0.25 tone, 0.20 velocity | Placeholder ⚠ |
| Risk bands | LOW 1.00 to below 1.67; MEDIUM 1.67 to below 2.33; HIGH 2.33 and above | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- Thresholds (2 days, 14 days, deadline bands, the 0.2 internal-team signal, the 0.3 stale bump) are illustrative defaults. Replace with the team's figures.
- Chat was read from a connected chat tool; the meeting note was pasted.
- limit sign-off is HIGH at 2.60 because two nudges went unanswered. The PM may want to escalate to the risk team lead now.
- VendorA's ETA for the security compliance doc is "by end of month" in the email, but the ETA column holds 02 Dec, and the score uses the row's date. The email date is written in Latest Update as proposed. The PM should confirm which date is right.
- The security compliance doc has slipped 7 days from its first committed date (25 Nov). Slip is reported, not scored, by default.
- C2 (lunch plans) was dropped at the gate. If it holds a real commitment, check it by hand.
- Owner C's extract has one touchpoint (the meeting). Its velocity score is a default of Medium until a written reply exists.
```

## Try it yourself

1. **Quick summary:** "What's open across all initiatives? Group it by vendor, internal team and person, and keep it to the top three risks."
2. **Full sync with new counterparts:** "Sync everything and tell me about any vendors, teams or people I am chasing who are not tracked yet."
3. **Offline update:** "I just got off a call with the data team. Owner C will send the reconciliation extract on Wednesday, and the owner of the limits review changed from Owner A to Owner D. Log it."
4. **Paste mode, no tools:** "Here is one email thread, one chat thread, my meeting notes and my tracker table, pasted below. Score the risk and give me the sync report. Do not write to any sheet."
