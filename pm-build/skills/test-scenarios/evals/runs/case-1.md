# Run: case 1

Depth: Standard plan recommended (UI plus a third-party email provider, no money). Questions asked: none (Q1 to Q4 answered, Q5 given).
Spec gaps first: 1 no copy for an unregistered email (privacy: same message or not). 2 no copy for an expired link. 3 no copy for a reused link. 4 no copy for a short password. 5 no behaviour when the email provider is slow.
Floor: 4 criteria x 2 = 8 checks, no P0 money criteria. Suite: 8 floor checks met, plus 2 beyond (provider outage TC-PR-009, double tap on Request TC-PR-010) = 10 cases. Boundaries (30 minutes, 10 characters) are covered inside floor checks 004 and 005/006.
Cases: 001 request reset (AC-01, P0), 002 unregistered email (AC-01, P1), 003 set new password from the link (AC-02, P0), 004 link used twice and link at 31 minutes (AC-02, P0), 005 password of exactly 10 characters accepted (AC-03, P2), 006 password of 9 characters rejected, spec gap (AC-03, P1), 007 other session signed out, Engineering check: old session token revoked (AC-04, P0), 008 reset fails, other sessions stay active (AC-04, P1), 009 provider outage (AC-01, P1), 010 double tap Request: one email (AC-01, P2).
Counts: P0 4 + P1 4 + P2 2 = 10.
Pre-conditions concrete: test-user-01 verified, email test inbox, sessions on two devices set up in setup.
Coverage: AC-01: 001, 002, 009, 010; AC-02: 003, 004; AC-03: 005, 006; AC-04: 007, 008.
Sign-off gate: owners named (PM final, engineering lead for P0), waiver note. Cannot verify: real provider delivery times.
Gaps: Q5 given; sign-off date not set; 30 minutes and 10 characters from the PRD.

Grade: 1 pass, 2 pass, 3 pass, 4 pass, 5 pass, 6 pass, 7 pass, 8 pass.
