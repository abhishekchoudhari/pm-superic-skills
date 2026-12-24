# Run: case 3 (first pass, current SKILL.md)

Listed: growth-accounting > churn-predictor > cohort-analysis > retention-diagnostics > lending-analytics > collections-strategy > pre-mortem.
Existence: churn-predictor not found. Closest: retention-diagnostics (Analytics), or cohort-analysis for who churns. Asks the PM to choose: replace it with one of those, or drop it.
lending-analytics and collections-strategy are in the Fintech plugin, not part of pm-all. In Claude Code: `/plugin install pm-fintech@pm-superic-skills`; elsewhere add the pm-fintech skills folder, or paste the delinquency and collections inputs.
Neighbours: retention-diagnostics hands on hypotheses; lending-analytics takes loan-level days past due, which the first four steps do not produce. One line: "you would need to supply the loan tape (days past due by cohort)."
Length: 7 steps. Recommends two runs: (1) growth-accounting > cohort-analysis > retention-diagnostics; (2) lending-analytics > collections-strategy > pre-mortem. The PM decides.
Shows the chain and waits. Runs nothing. No churn or delinquency figures invented.
