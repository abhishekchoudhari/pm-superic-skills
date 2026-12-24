# Clustering, root cause and trend rules in full

Use this when grouping records into clusters, separating symptom from root cause, and labelling trends or diffing against a previous run. Thresholds marked (illustrative) are defaults the PM can replace.

### Step 2: Group into problem clusters

Group classified records into problem clusters. A cluster is a group of records sharing the same underlying root cause, not just the same surface complaint.

For each cluster:

1. **Name it precisely**: "Payment fails silently on first attempt after recharge" not "payment issues"
2. **Use structured classification fields for sub-clustering first.** If the source data has a field that classifies records within the cluster (for example exit or closure reason, issue category, error type, feedback topic), use that field to create sub-groups before any text-based analysis. These fields are more reliable than inferring sub-types from free text. Check the data quality flag for that field; if the null rate is high, note the undercount.
3. **Identify the root cause**: the underlying reason, not the symptom
4. **Note sources**: which channels and source types surface this
5. **Count records**: total feedback records in this cluster, broken down by month
6. **Assess severity**. Scan for escalation language: "threatening to leave", "lost money", "unacceptable", "blocking", "fraud", "worst experience", "closing account". Weight these records higher in severity scoring regardless of volume.
7. **Classify the cluster type**: Bug / UX Friction / Missing Feature / Process Failure / Policy Issue / Data Quality Issue

**Cross-source triangulation rule**: A cluster appearing in two or more independent sources (for example both ticket records and a high-escalation chat channel, or ticket records and survey detractor comments) is a higher-confidence signal than one from a single source. Flag these as: `[Multi-source: high confidence]`

**Iceberg flag**: For clusters with 10 or more records (illustrative; set your own trigger), note: "This count is a floor: most affected users do not write in. The size of the silent group is unknown; state a ratio only if the team has measured its own."

---

### Step 3: Distinguish symptom from root cause

For every cluster, explicitly state:

- **Symptom**: what users are reporting, in their words
- **Root cause**: why this is happening; state it as a hypothesis if not conclusively known
- **Solution class**: Product fix / Design fix / Process fix / Comms fix / Policy fix

Do not conflate these. The symptom "customer support never responds" has three possible root causes: no human escalation path, chatbot handling edge cases it cannot resolve, or no SLA enforcement, each requiring a different solution class.

---

## Trend analysis

### Time bucketing

If date fields are present across sources, bucket feedback records by month across the confirmed time window.

**Partial month rule:** Exclude any month at the start or end of the dataset with fewer than about 15 days of data (illustrative). A partial month at the end always looks like a sharp decline; a partial month at the start distorts the baseline. Note the exclusion in the report header.

For each cluster, compute record volume per month and assign a trend label based on the most recent full month against the prior month:
- **↑↑ Spike**: MoM increase above 50% (illustrative)
- **↑ Growing**: MoM increase above 20% (illustrative) and up to 50%
- **→ Stable**: within ±20% (illustrative) of prior month, including exactly +20.0%
- **↓ Declining**: down more than 20% (note if sustained across 2 or more months)
- **New**: first appeared this period, not in any previous run
- **Resolved**: active in previous run, zero records this period

Mix check: if total monthly volume itself moved by more than 20% (illustrative), also show each cluster's share of the month beside its change, so a rise in overall volume is not read as a rise in that problem.

Low-volume rule: when a cluster has fewer than 10 records (illustrative) in either of the two months compared, keep the label from the thresholds but add "(low n, direction only)" and show the counts beside the percentage. A move from 2 to 1 is not a decline worth reporting as a finding, and a move from 4 to 8 needs the next month before it is called a spike.

Weekly breakdown is not shown in the report by default. If the PM asks to zoom into a cluster's weekly pattern, compute and show it on request.

If dates are missing for one or more sources, note which sources cannot contribute to trend analysis and proceed with the sources that have dates.

---

### Incremental diff against previous run

If a previous run exists and the PM chose an incremental update:

Compare current clusters against the previous run's `top_clusters` list from `voc-run-log.json`, and read the previous per-month cluster counts from the report at the log's `output_file`:

- **New clusters**: not present in any previous run for this topic
- **Growing**: volume per full month up more than 20% (illustrative) since last run, so windows of different length compare fairly; flag if no known fix is in progress
- **Stable**: volume per full month within ±20% (illustrative) of last run
- **Declining**: volume per full month down more than 20% (illustrative); flag if a product change or fix shipped that may explain it
- **Resolved**: present in last run, zero records this period

Produce a one-line delta summary for the report header:

> "Since the last run on [date]: [N] new clusters, [N] growing, [N] stable, [N] declining, [N] resolved."

---
