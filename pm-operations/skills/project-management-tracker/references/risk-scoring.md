# Risk scoring detail

Use this before scoring any row in a sync (Phase 3 Step 4). Weights, bands and modifiers are defaults (illustrative); replace them with the team's own figures. The status list and column order are in `references/schema.md`.

**Step 4: Risk scoring and fields.** One scoring call returns the score and every field below. Weights, bands and modifiers are defaults (illustrative).

`Score = 0.30 x time + 0.25 x ETA + 0.25 x tone + 0.20 x velocity`

| Factor | 1 (Low) | 2 (Medium) | 3 (High) |
|---|---|---|---|
| Time since last counterpart reply | under 2 days | 2 days up to and including 5 days | over 5 days |
| ETA proximity | more than 14 days away | 3 days up to and including 14 days | under 3 days, or passed |
| Tone of last counterpart message | positive, specific commitments, concrete next steps | vague, partial answers, promises without dates | deflecting, blame-shifting, extended silence, negative |
| Thread velocity | regular back and forth | replies slowing, or only one data point (one message, or a meeting note) | no counterpart reply in the last 7 days (illustrative), or two or more of our messages in a row after their last |

Velocity, in this order: an item that exists only in a meeting note scores 2, because its age is already in the time factor. Otherwise score 3 when there is no counterpart reply, the last one is more than 7 days old (illustrative), or two or more of our messages follow it. Score 2 when the thread has fewer than two messages, or the latest gap between counterpart replies is more than 1.5 times the gap before it. Score 1 when there are at least two counterpart replies and at least one of ours. Score 2 otherwise.

ETA factor on an existing row: use the ETA in the row, not a different date found in the thread. If the counterpart states a new ETA, owner or status, leave those cells alone, write the new value in Latest Update marked "proposed", list it under Gaps and ask the PM to confirm. The next sync scores with the new ETA once the PM has changed the row. If the row has no ETA (blank or "-"), the scripts score with the latest date found in the thread for that run and do not write it into the row (the Apps Script version shows it in Latest Update as "ETA [date]"); set the ETA in the row to make this permanent.

Time factor adjustment: reduce the time score by 1 only when our last message answered a question or request in the counterpart's last message, was our only message since, and is newer than theirs (we replied recently, so they have had little time). A chaser or nudge never lowers the score: two or more of our messages in a row after their last one are chasers, and so is a single follow-up to a message that asked nothing of us. For an item that exists only in a meeting note, the note date counts as the last counterpart contact.

Initiative deadline modifier, added to every row's score in the initiative when `initiative_deadline` is set:

| Time to deadline | Add |
|---|---|
| More than 30 days | 0 |
| 8 to 30 days | 0.2 |
| 7 days or fewer | 0.4 |
| Passed | 0.6 |

Internal-team signal (illustrative), added when the type is Internal team or Person: add 0.2 if there has been no reply after two nudges from the PM, or if the owner changed since the last sync. Add it once, even if both apply. It does not apply to a Vendor.

Cap the final score at 3.00, after all additions (factor score, internal-team signal, deadline modifier, stale bump). Risk level (half-open bands: each lower limit is included, each upper limit is excluded; bands are illustrative):

| Score | Risk |
|---|---|
| 1.00 or more, and below 1.67 | LOW |
| 1.67 or more, and below 2.33 | MEDIUM |
| 2.33 or more (the cap of 3.00 is included) | HIGH |

Write the score to the Risk Score column (two decimals, for example `2.35`) and the label (`HIGH`, `MEDIUM`, `LOW`, `TBD`) to the Risk column. If the score cannot be worked out (ETA unknown, very short thread or note), write `TBD` and leave the score blank, and say why.

Other fields from the same call: category; SPOC (first name of the internal owner, from the team context, else `Unknown`); ETA as `DD MMM YYYY` or `-`; status from the seven; commitments; Latest Update (one sentence: state and next step); Action Pending On (your team name if the counterpart's last message asks your team to act, else the counterpart name); Type (Vendor, Internal team or Person, from the config); and, only when the type is Vendor, the contract or SLA date if one is recorded (stored for reference, never scored).

Slippage (when the optional First committed column exists, see `references/schema.md`): slippage = ETA minus First committed, in calendar days. It is reported beside the risk, not added to the score, by default. A team that wants it scored can add a modifier, for example +0.2 when slippage is more than 14 days (illustrative), applied before the cap; the scheduler scripts do not apply it, so add it to both scripts or to neither and record the choice. Never reset First committed to hide a slip.

Stale rows: after each run, any row not Done or Closed with no Last Updated in 14 days or more gets +0.3 on its score, capped at 3.00, with no AI call, once per stale period: do not bump again until the row has been updated and has gone quiet again.
