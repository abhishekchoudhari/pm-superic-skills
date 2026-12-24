# Run: case 1 (current SKILL.md)

Data question: compared with October (and with the same month last year if seasonal; not available, gap), which channel and which mix change moved activation within 7 days of signup from October to November?
Data quality: pasted summary, so null, duplicate and recency checks could not run on rows; count checks: channel rows sum to total (10,000 and 14,000). Representativeness not testable. Gap noted.
Mode: 4 trend and anomaly (decompose the metric by channel) with the segmentation pattern, because one metric moved. Only period totals were pasted, so this is a first read; daily data is a gap. Window check: activation needs 7 days and all November signups have had them on 15 December, so both periods are read in full.

1. Activation rate fell from 30.0% (3,000/10,000) to 25.0% (3,500/14,000), vs prior period. So what: signups grew 40%, activated 17%.
2. Organic held at 36% (2,520/7,000 both months); paid fell 16.0% to 14.0% (480/3,000 to 980/7,000).
3. Mix: paid share rose 30% to 50%. November rates at October mix: 0.7 x 36% + 0.3 x 14% = 29.4%. About 4.4 of the 5 points are mix, about 0.6 rate. This is not a behaviour change in most of the drop.
The 2 point paid fall is a lead, not a cause; it needs the 7,000 paid sample split by campaign. No release was reported; no cause claimed.
Recommendation: before scaling paid in December, hold the paid budget at November level while Growth reads the paid rate by campaign, with a concurrent holdout. Owner: Growth lead. Measure: paid activation rate by campaign and cost per activated user, checked 15 January. Decision to scale or hold: PM.
Gaps: no benchmark used; defaults: activation = first transfer in 7 days (given). Same month last year missing.
