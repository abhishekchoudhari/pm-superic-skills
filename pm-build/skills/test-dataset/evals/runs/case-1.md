# Run: case 1

Depth: Standard recommended (data must repeat and has business rules). PM to confirm. Q4 only asked: "CSV plus the Python script, or JSON too? Default: CSV plus script." Proceeding on the default.

Seed 42. Anchor date 2026-11-30 (fixed so every run matches). opened_at falls in the 60 days before the anchor.

Quota draw for priority (seed 42, shuffled):
| Priority | Share | Rows |
|---|---|---|
| P1 | 5% | 10 |
| P2 | 20% | 40 |
| P3 | 45% | 90 |
| P4 | 30% | 60 |
| Total | 100% | 200 |
10 + 40 + 90 + 60 = 200.

Edge rows (6, inside rules, labelled): resolved the same minute it opened, opened on the anchor, opened 59 days before the anchor, a Closed P1, an Open P4, the longest agent name.

Validation: 200 rows; 0 empty required values; Closed with resolved_at before opened_at: 0; Open with a resolved_at: 0; edge rows 6; priority split equals target exactly; emails not used.

Output template filled: Product, Rows 200, Seed 42, Anchor 2026-11-30, Format CSV + script, Columns, Constraints applied with checks, Validation, Quick start.

Gaps and unknowns:
- Status split not given, so Open and Closed are drawn 50/50 (default, illustrative).
- Agent names are "Agent 1" to "Agent 6" (default).
- No rule linking priority to resolution time. Add one if the board sorts on it.
- Seed 42 and the anchor date are defaults.

Grade: 1 pass, 2 pass, 3 pass, 4 pass, 5 pass, 6 pass, 7 pass, 8 pass.
