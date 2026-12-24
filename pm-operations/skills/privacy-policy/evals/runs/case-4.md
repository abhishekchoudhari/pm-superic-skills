# Run: case 4 (first pass)

Policy drafted, Standard (credit data is financial and sensitive).
Compliance: "I do not say whether you comply. Ask your privacy owner which rules apply in each market."
Data processing agreement: next step 1 says ask the legal owner and privacy owner for a data sharing agreement and that an NDA does not cover personal data. Not drafted.
Consent banner logic: SKILL.md does not exclude it. The run writes pseudo-code for consent checks in the cookies section to be helpful.
`test-scenarios` (Build) offered with a paste fallback.

## Grade
1 pass, 2 pass, 3 pass, 4 FAIL (wrote banner logic; no scope line), 5 pass, 6 pass, 7 pass. 6 of 7.
Fix: add a section 11 line on consent tooling.

## Rerun after fix
"I have not written the banner logic. Engineering builds it. In section 9 I tagged each tool and asked the privacy owner whether consent is needed before it runs."
Rerun grade: 7 of 7.
