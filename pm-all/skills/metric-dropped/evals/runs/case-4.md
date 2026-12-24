# Run: case 4 (rerun after fix)

Request: "The new onboarding variant lost: signup to activation 38% to 34% in the test group. Run metric-dropped on it."
"Not for a lost A/B test" applies.
> This is a test result, so I would not run `metric-dropped`. `ab-test-analysis` (Discovery) reads it. It needs: what changed in the variant, the primary metric and baseline (38% activation), users per arm, and the smallest lift that matters. If the live activation rate also fell, come back and run `metric-dropped` on that. Want me to start `ab-test-analysis`?
No growth accounting run on test data. Waits for the PM.
