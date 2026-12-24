# Collecting and normalising feedback inputs

Use this when collecting data from tickets, team chat, CSV exports or survey files, and when normalising records into one format. The skill's config file (layout in `config-section.md`) holds the ticket project keys, chat channel roles and survey source. Thresholds marked (illustrative) are defaults the PM can replace.

**Ticket records (two-pass ingestion)**

Use the ticket project keys and any filter from the config.

Never fetch full content for all tickets in one pass. Full-content pages are large and will exhaust the token budget before analysis starts. Use two passes.

**Pass 1: Metadata only (all pages).** Fetch every ticket in the date range with lightweight fields only: summary, status, priority, created date, issue type. Stop at 20 pages (2,000 tickets) (illustrative; set your own cap) and note in the report header that the dataset is capped, if the cap is hit.

**Token budget check after Pass 1:** If context usage is above 60% (illustrative; set your own limit), do not run Pass 2. Analyse summaries only and flag in the report: "Pass 2 skipped: token budget exceeded. Cluster analysis based on ticket summaries only. Re-run on a shorter time window for full depth."

From Pass 1, produce:
- Total ticket count and monthly breakdown
- Provisional cluster groupings based on summary text alone

**Pass 2: Deep content (sampled tickets only).** For each provisional cluster, fetch description and comments for a maximum of **20 tickets per cluster** (illustrative; set your own), prioritised by:
1. Tickets with Priority Highest or High
2. Most recent tickets in the cluster

Fetch clusters one at a time. After each cluster's sample, check token usage. If above 75% (illustrative; set your own limit), stop Pass 2 and note which clusters have full evidence and which have summary-only evidence.

The Pass 2 sample is chosen by priority and recency, so it is not random. Use it for wording and severity only, and never extrapolate shares or counts from it.

Strip system-generated text from descriptions and comments before processing: status change logs, auto-assignment messages, workflow transition notes.

If the ticket system is not connected, ask for a CSV export.

**Do not expect a fixed column schema.** Real exports vary by product, team, and ticket configuration. When a CSV is provided:

1. Inspect the actual column headers first.
2. Identify which columns map to: unique ID, summary or title, created date, status, issue or ticket type, any classification or category fields, closure or exit reason fields, and free-text content (description, comments, notes).
3. If a column's purpose is ambiguous, infer from its name and a sample of its values.
4. Report the mapping to the user before proceeding:
   > "Detected columns. Mapping as follows: ID → [col], Date → [col], Issue Type → [col], Closure Reason → [col], Content → [col]. Continue?"

**Large file handling:** If the CSV is larger than about 500KB, do not read it line by line in context. Process it with a short script to extract counts, distributions, and monthly breakdowns before loading individual records for qualitative analysis.

If free-text content columns (description, comments) are missing, flag this:
> "No free-text content columns found. Root cause analysis will be limited to field values and ticket titles only. Continue?"

**Team chat channels**

Use the channel list from the config. For each configured channel, note the role label (for example "general feedback", "score verbatims", "escalations"). The label drives weighting during severity assessment.

Channels with role label "escalations" or a similar high-severity tag are weighted higher during severity assessment in Phase 2. Treat threads in these channels as high-signal regardless of volume.

If the chat source is not connected, ask for an export (JSON or copy-pasted text) for each channel. Note which channels are missing and flag that coverage will be partial.

**Survey comments (always manual)**

Ask the user to upload the survey export.

Required fields: `score`, `comment`, `date`

If `date` is missing, flag: "Trend analysis for survey comments will not be possible without dates. The skill will still classify and cluster the comments but cannot show change over time."

If the user has no survey data, proceed without it and note the gap in the report header.

Classify respondents by score before analysis begins:
- **Detractors**: 0 to 6: active frustration and churn risk signals
- **Passives**: 7 to 8: friction and reliability signals
- **Promoters**: 9 to 10: loved features and what should not regress

## Normalising records

Parse all sources into a unified feedback record format:

```
{
  source: "tickets" | "chat-<channel-name>" | "recommend-score",
  date: ISO date string,
  content: full text,
  recommend_score: integer | null,
  recommend_segment: "detractor" | "passive" | "promoter" | null,
  raw_id: ticket ID or message ID where available
}
```

**Tickets**: For tickets that received a Pass 2 deep fetch, concatenate `description` and all `comments` into a single content field. Preserve comment order. For tickets that are Pass 1 only, use the summary as the content field and mark the record as `depth: "summary"`. Pass 2 records are marked `depth: "full"`. Depth is used during clustering to weight evidence; full-depth records carry stronger root cause signal than summary-only records.

**Chat**: Include full thread replies, not just top-level messages. For channels with role label "escalations" (or similar high-severity), treat each thread as a single unit: the original message plus all replies form one feedback record. These channels carry high-signal escalation content; treat them with higher weight during severity assessment.

**Survey**: Use the verbatim `comment` field only. Tag each record with its segment classification.

After ingestion, run a **data quality check** on every field that will be used for clustering or sub-clustering:

For each classification field (issue type, category, closure reason, exit reason, etc.):
- Count total records, non-null values, and null, empty, "NA" or "Not specified" values.
- Flag any field where the null or empty rate exceeds 30% (illustrative; set your own limit).

Report to the user before proceeding:

> "Ingested **[N]** feedback records:
> - [Source 1]: [N] records
> - [Source 2]: [N] records
> - Survey: [N] responses ([N] detractors, [N] passives, [N] promoters) (if present)
> Covering: [date range]
>
> **Data quality flags:**
> - [Field name]: [X]% of records have no value. Sub-clustering on this field will undercount. [or: No issues found.]"

If a partial month exists at either end of the dataset (fewer than about 15 days of data in the first or last month, illustrative; set your own cut-off), exclude it from trend analysis and note the exclusion:
> "Note: [Month] excluded from trend analysis: partial month ([N] days of data)."
