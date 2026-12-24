# Run: case 1 (first pass, current SKILL.md)

Request 1. Clear job (write release notes). No chain fits (the chain table has no release-notes-only moment). Route by the Launch front door row "Plan a staged release, run a pre-mortem, write release notes".
> Routing: `release-notes` (Launch). You gave a changelog and want customer-facing notes, which this skill writes. It asks who reads them and the version name next.
Starts `release-notes`.

Request 2. Clear job. Planning row "Decide where to add or hold headcount", also named in step 2.
> Routing: `headcount-allocation` (Planning). You are splitting two hires across two teams, which this ranks by the output each hire adds. Next it asks which teams and which output measure.
Stack check (step 6): skill reads cost figures a PM pastes, no tool named, so no stack question needed.

Request 3. Clear job. Step 2 names this case.
> Routing: `north-star-metric` (Analytics). You need to pick one metric for a subscription app. It asks what the product does and the moment a customer gets value.

Request 4. Clear job, financial services. Table row Fintech: `lending-analytics`.
> Routing: `lending-analytics` (Fintech, optional pack). It reads delinquency by vintage. If it is not installed: in Claude Code `/plugin install pm-fintech@pm-superic-skills`, elsewhere add the pm-fintech skills folder, or paste the vintage table.

Request 5. Clear job. Operations utilities row.
> Routing: `review-resume` (Operations). You want a resume reviewed for one role. It asks for the resume text and the target role.

No questions asked in any of the five. One skill started per request. No chain offered (none matches).
