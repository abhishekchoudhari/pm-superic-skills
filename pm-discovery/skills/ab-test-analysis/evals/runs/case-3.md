# Run: case 3

Depth: Standard analysis (ship decision, a guardrail has not reported).
Design checks first:
- SRM: 52,000 and 48,000 against 50,000 expected. Chi-squared = 2,000^2/50,000 x 2 = 160, far above 3.84. Randomisation is suspect.
- Duration: day 6 of 14. Early read: peeking inflates false positives.
- Maturity: day-7 return is not readable, the window is not closed.
Raw numbers, unreliable until SRM is explained: 7.6% vs 7.0%, +0.6 pp, z 3.64, p 0.0003.
Mobile is -0.4 pp, opposite to overall. A monitor or retest item, not proof.
Decision: Investigate. Recommend not shipping on this read. Next step: engineering owner finds the cause of the 52/48 split this week; rerun or continue to day 14 once fixed; read the day-7 guardrail after its window closes. The PM decides and the choice is recorded in one line.

Re-run after fix: Part 7 now has a row "Part 2 check failed: Investigate, report as unreliable". Same output. Also SRM note: 160 exceeds both 3.84 and the stricter 10.8.
