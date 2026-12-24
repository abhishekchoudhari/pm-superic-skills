---
description: Use when you need to know why customers are unhappy. Returns root-cause pain point clusters from ticket records, recommend score comments and team chat feedback, with monthly trends.
argument-hint: "[topic or 'general'] [optional: time window e.g. '3 months' or 'Jan 2026 to Mar 2026']"
---

# /pm-discovery:analyze-customer-feedback: Voice of Customer Analysis

Ingest feedback from your configured ticket system records, recommend score comments, and team chat channels. Cluster by root cause. Surface what the data shows, not a summary of what users felt.

Configurable per team. On first run, the skill walks you through a 1-minute setup (brand, feedback sources, product context) and saves it locally for future runs.

## Invocation

```
/pm-discovery:analyze-customer-feedback                                    # prompts for topic and time window
/pm-discovery:analyze-customer-feedback general                            # all feedback, last 3 months
/pm-discovery:analyze-customer-feedback checkout                           # topic-specific, last 3 months
/pm-discovery:analyze-customer-feedback checkout Jan 2026 to Mar 2026      # topic + custom time window
```

## Workflow

Apply the **customer-feedback-analysis** skill (Discovery plugin) at the depth set below.

The skill runs in six phases:

0. **Setup**: reuse anything saved in the config file, ask only what is still unknown, check data source connectivity (ticket system connector, team chat connector), confirm topic and time window, check for previous runs
1. **Ingestion and normalisation**: collect data from configured sources; run data quality check on classification fields; exclude partial months
2. **Classification and clustering**: classify every record using the (configurable) taxonomy, group into root-cause clusters using structured fields first, then free text
3. **Trend analysis**: monthly breakdown per cluster, trend labels, incremental diff against prior run if one exists
4. **Output**: save the markdown report; offer HTML, raw CSV or publishing
5. **Publish and log**: publish if chosen and append the run to `voc-reports/voc-run-log.json`

Depth: Quick scan is the default (summaries only, trend table and cluster headlines). Recommend Standard for a periodic review that sets priorities, and Full when the report goes to another team or raw data is needed. The PM picks.

The skill asks at most five questions with defaults: focus (general), window (last 3 months), survey export (none), previous run handling (incremental update), what comes after the report (markdown only). Quick scan asks focus only; Standard asks focus, window and survey export; Full asks all five.

## Setup

None needed. Paste or upload feedback, or name your sources. On a first run the skill asks a few questions with defaults (brand, sources, product context), then offers to remember the answers so later runs skip them.

To write it yourself, use the layout in `skills/customer-feedback-analysis/references/config-section.md`.

## Output files

```
voc-reports/voc-[YYYY-MM-DD]-[topic].md         # always generated
voc-reports/voc-run-log.json                     # updated after every run
voc-reports/voc-[YYYY-MM-DD]-[topic].html        # Full depth, or on request
voc-reports/voc-[YYYY-MM-DD]-[topic]-raw.csv     # Full depth, or on request
```

## Notes

- At least one source is needed: the ticket system or team chat, by connector or by uploaded export
- CSV exports from a ticket system do not follow a fixed column schema; the skill inspects actual headers and maps them
- CSV files larger than ~500KB are processed programmatically (a script) to avoid token budget exhaustion
- The survey export of likelihood to recommend scores is optional; the report notes when it is absent
- Partial months at the start or end of the dataset are excluded from trend analysis automatically
- Raw data export (one row per feedback record with cluster, sub-cluster, classification tags, and all source fields) is available on request for further analysis in a spreadsheet or notebook
- Brand name, feedback channels, product context, taxonomy overrides, and business-impact priority order can all be saved per team in the config file
