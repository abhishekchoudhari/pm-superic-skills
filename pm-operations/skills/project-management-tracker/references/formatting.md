# Formatting: dropdowns, colours, number formats

All formatting is applied by the scheduler's format step, on demand, never inside a sync (see `adapters/`). The sheet tool writes values only. Colours are text colours only, with no cell fill. Hex values are defaults (illustrative): change them to fit the team.

## Risk column (`riskCol`)

Dropdown: `HIGH / MEDIUM / LOW / TBD`.

| Value | Text colour | Weight |
|---|---|---|
| HIGH | red `#cc0000` | bold |
| MEDIUM | amber `#ca8a04` | bold |
| LOW | green `#274e13` | bold |
| TBD | grey `#888888` | normal |

## Risk Score column (`riskScoreCol`)

Number format `0.00`, right-aligned, no dropdown.

## Status column (`statusCol`)

Dropdown: `Open / To be Picked / Solutionizing / In Progress / In Review / Done / Closed`.

| Value | Text colour | Weight |
|---|---|---|
| Open | orange `#b45309` | bold |
| To be Picked, Solutionizing | grey `#555555` | normal |
| In Progress | amber `#ca8a04` | normal |
| In Review | purple `#6d28d9` | bold |
| Done, Closed | green `#274e13` | bold |

## Action Pending On column (`actionCol`)

Dropdown built from the counterpart names, your team name and `Unknown`. Typing an unlisted name is allowed. The team name shows in orange `#b45309`, bold: you need to act.

## Type column

Dropdown: `Vendor / Internal team / Person`. Plain text, no colour.

## Contract or SLA date column

Number format `DD MMM YYYY`, right-aligned, no dropdown. Filled only on Vendor rows.

## Last Updated column

Plain text, `DD MMM YYYY HH:MM`, account time zone. Written only when a row is added or changed, never on a no-op pass.

## Header row

Dark blue fill with white bold text, frozen first row and first column, wrapped text. Column widths are in the scheduler script.
