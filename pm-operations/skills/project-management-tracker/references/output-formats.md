# Output layouts

Layouts for the on-demand summary, the multi-initiative sync summary and the daily summary email. The sync report template stays in `SKILL.md`. Risk labels use words, not colour icons, so the layouts work in any tool.

## 1. On-demand summary (Phase 5)

Read the sheets only. Do not scan the mailbox.

```
Open items as of 16 Mar 2026: 5 items across 3 initiatives

VENDOR (3)
[HIGH 2.80] PaymentGateway / VendorA: security compliance doc. Open 9 days. Last reply vague, no ETA given
[HIGH 2.50] ComplianceAudit / VendorC: framework sign-off. ETA passed 3 days ago. No response since 12 Mar
[LOW 1.20]  PaymentGateway / VendorA: webhook retry spec. Open 1 day. Acknowledged, in progress

INTERNAL TEAM (1)
[MED 2.10]  PaymentGateway / Risk team: limit sign-off. Open 5 days. No reply after two nudges

PERSON (1)
[MED 1.80]  OnboardingPartner / Owner C: data extract. ETA in 4 days. Replies slowing
```

Deadline line, one per initiative whose deadline is near:

```
DEADLINE: PaymentGateway deadline in 30 days (15 Apr). 3 open items, 1 HIGH
```

## 2. Consolidated sync summary (Path C)

```
Sync complete: 3 initiatives updated

PaymentGateway     4 items scanned, 2 rows updated, 1 new row
ComplianceAudit    2 items scanned, 2 rows updated, 0 new rows
OnboardingPartner  6 items scanned, 3 rows updated, 2 new rows

High: 3   Medium: 4   Low: 7

New untracked counterparts detected: 2 (Path G reviews them)
```

## 3. Daily summary email

Subject: `Progress Tracker 2026-03-16 | 6 open items`

Body (HTML, risk shown by text colour). Items are grouped by counterpart type, then by risk within each type:

```
Progress Tracker: 16 March 2026
6 open items across 3 initiatives

DEADLINE ALERTS
PaymentGateway: deadline in 30 days (15 Apr), 4 open items

VENDOR (3 items)
HIGH
- PaymentGateway / VendorA: security compliance doc
  Open 9 days | ETA passed | Last reply 7 Mar, vague, no concrete next step
- ComplianceAudit / VendorC: framework sign-off
  Open 12 days | ETA passed 3 days ago | No reply since 12 Mar
LOW
- PaymentGateway / VendorA: webhook retry spec
  Open 1 day | ETA 22 Mar | Acknowledged, work in progress

INTERNAL TEAM (2 items)
MEDIUM
- PaymentGateway / Risk team: limit sign-off
  Open 5 days | ETA 20 Mar | No reply after two nudges
- PaymentGateway / Data team: reconciliation extract
  Open 3 days | ETA 24 Mar | Active chat thread, asked for 2 more days

PERSON (1 item)
MEDIUM
- OnboardingPartner / Owner C: data extract
  Open 4 days | ETA 20 Mar | Meeting note only, no reply since
```

Sections run in this order: deadline alerts, then Vendor, Internal team, Person. Inside each type: HIGH, MEDIUM, LOW. Omit an empty section.

## 4. New counterparts message

```
I also spotted counterparts not currently tracked:

1. newvendor.example (Vendor): 3 threads, last: "Contract terms discussion" (21 Mar)
2. Legal team (Internal team): 2 chat threads, last: "Terms review" (20 Mar)
3. Owner E (Person): 1 meeting note, last: "Action items" (19 Mar)

Add any to tracking? Reply with numbers, names, or "skip". Correct the type if my guess is wrong.
```
