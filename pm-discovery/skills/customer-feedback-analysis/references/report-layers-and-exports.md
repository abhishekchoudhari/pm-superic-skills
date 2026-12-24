# Report layers, exports, publishing and run log

Use this when building the Phase 4 report in detail, when the PM asks for HTML, raw CSV or publishing, and when updating the run log. Thresholds marked (illustrative) are defaults the PM can replace.

## Layer details

#### Layer 1: Trend Dashboard

A monthly breakdown of all active clusters. Do not show totals only: show volume per month so trends are visible. Apply the trend labels defined in Phase 3.

**Ops signal (if present):** Lead with a one-line banner if unresolved (open) ticket volume has risen against the prior period. Use the same thresholds as the trend labels. This signals the resolution rate is not keeping up with inbound volume.

---

#### Layer 2: Problem Clusters

One section per cluster, ordered by business impact tier (the business impact priority order in SKILL.md and analysis-principles.md). Use the cluster layout in the SKILL.md output template, including the sub-type table where a cluster has meaningful sub-categories (show monthly numbers, not just totals). Each cluster uses numbered findings with concrete evidence and inline RCA. Each finding has a specific number, a bolded fact, one or two sentences of context, and an RCA. Skip the RCA only if the cause is self-evident from the data. No narrative sub-headers, no bullet summaries.

---

Tone rules for cluster findings:
- State what happened, not what it means emotionally. "[Brand] acquired users but did not convert them to transacting users" not "this is an activation failure that signals retention risk."
- Name the specific journey, feature, or failure mode. Never write "users are unhappy with X."
- If a finding in one cluster links to another cluster (same users, same root cause), call it out inline: "Same users appear in Cluster N as [closure reason / exit trigger]."
- Every finding has a specific ticket ID or data point as evidence. No finding without a number or reference.

---

#### Layer 3: Period Delta

Present this layer only if a previous run exists. Four sub-sections:

**New this period**
Clusters not present in any previous run. Flag urgency if any are in the top two business impact tiers.

**Watch list: growing**
Clusters where volume increased more than 20% (illustrative). For each: note whether a fix is known to be in progress. If not, flag as unaddressed.

**Declining: potential signal a fix worked**
Clusters where volume dropped more than 20% (illustrative). Note any related shipped features or process changes if known to the PM. If nothing shipped, flag the decline as unexplained; it may be a data gap rather than an improvement.

**Resolved**
Clusters with zero records this period that were active previously. Confirm with the PM whether a fix shipped or whether this reflects a data gap.

---

#### Layer 4: Evidence Appendix

Raw quotes and source references per cluster for deeper investigation. Kept out of the main body to keep Layers 1 to 3 scannable.

Format per cluster as in the SKILL.md output template, with one line per quote: the source type, the ID or channel from the config, and the date.

Do not attribute quotes to individuals. Source type and date are sufficient.

## Saving and next-step menu

#### Default output

Always save the report as markdown: `voc-reports/voc-[YYYY-MM-DD]-[topic].md`

After saving, ask the PM:

> "Report saved to `voc-reports/voc-[YYYY-MM-DD]-[topic].md`. What next?
> 1. Publish report to your document tool
> 2. Generate HTML report for sharing
> 3. Export raw data as CSV (for further deep-dive analysis)
> 4. Done"

**If the PM chooses publishing:** follow the publish step in Phase 5.

**If the PM chooses HTML:** generate `voc-reports/voc-[YYYY-MM-DD]-[topic].html` with:
- All four layers with clean, readable CSS
- Layer 1 trend dashboard as a styled table with colour-coded trend badges (red for spike, green for declining, amber for growing or stable)
- Layer 2 cluster findings as numbered blocks with left-border severity coding and visually distinct RCA callouts
- Sub-type breakdown tables with highlighted spike cells
- Evidence appendix with styled quote blocks
- Printable layout (print-friendly via `@media print`)

**If the PM chooses raw data export:** generate `voc-reports/voc-[YYYY-MM-DD]-[topic]-raw.csv` with one row per normalised feedback record.

Required columns (always present):

| Column | Description |
|---|---|
| `record_id` | Unique identifier: ticket ID, message ID, or generated ID |
| `source` | Source system: `tickets`, `chat-[channel]`, `recommend-score`, etc. |
| `date` | ISO date (YYYY-MM-DD) |
| `month` | YYYY-MM (for easy pivot or groupby) |
| `cluster` | Assigned cluster name from this analysis |
| `sub_cluster` | Sub-type within the cluster, if identified |
| `classification_tags` | Pipe-separated taxonomy tags (e.g. `Complaint\|Bug\|Activation Friction`) |
| `severity_signal` | `high` if escalation language detected, `normal` otherwise |
| `content_summary` | Ticket title or first 200 characters of content, stripped of system-generated text |
| `recommend_score` | Integer or empty |
| `recommend_segment` | `detractor`, `passive`, `promoter`, or empty |

Dynamic columns: for each structured classification field detected during ingestion (for example `issue_type`, `closure_reason`, `error_code`, `category`), add it as a column using its original field name. Preserve source values as-is; do not rename or normalise them.

The file is meant to be usable in a spreadsheet, a script or SQL without reading the report.

## Publish and run log

#### Publish

If your document tool is connected, follow the publishing part of the matching file in adapters/ (see the Tools line in section 3). Otherwise, tell the PM:

> "The document tool is not connected. The report has been saved locally at `voc-reports/voc-[YYYY-MM-DD]-[topic].md`. To publish, connect your document tool and rerun this step."

#### Update the run log

After publishing, update `voc-reports/voc-run-log.json`. Append the new run; do not overwrite existing entries:

```json
{
  "runs": [
    {
      "run_id": "[generate a short unique ID: YYYYMMDD-topic]",
      "date": "[today ISO date]",
      "topic": "[general | topic name]",
      "sources": ["tickets", "chat-<channel>", "recommend-score"],
      "time_window": {
        "from": "[start date]",
        "to": "[end date]"
      },
      "record_count": "[N]",
      "top_clusters": ["[cluster name 1]", "[cluster name 2]", "[cluster name 3]"],
      "report_link": "[URL or null]",
      "output_file": "voc-reports/voc-[YYYY-MM-DD]-[topic].md"
    }
  ]
}
```
