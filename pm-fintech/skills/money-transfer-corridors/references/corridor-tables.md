# Corridor tables

Detail tables for this skill. Every figure is illustrative. Replace it with your own.

## Corridor scoring dimensions

Used in Step 1.

| Dimension | What to answer | Scoring note |
|---|---|---|
| Volume | Monthly sent volume of the corridor in the market you can reach. This is market size, not your own volume | Bands (illustrative): 10 for 10M units a month or more, 6 for 3M to under 10M, 3 for under 3M. Set the bands from your own volume data |
| Fee gap | Incumbent total cost to the sender (fee plus the FX spread against the reference rate) minus your total price | Bands (illustrative), gap in percentage points: 10 for 3.0 or more, 8 for 2.5 to under 3.0, 7 for 2.0 to under 2.5, 6 for 1.0 to under 2.0, 3 for under 1.0. A larger gap scores higher |
| Regulatory ease | How hard licensing and checks are, as your compliance owner describes them | 10 is easiest. 4 or lower triggers a deferral rule below. |
| Banking partners | Partners with an API and a payout route | Count of usable partners (illustrative): 1 partner 3, 2 partners 5, 3 partners 7, 4 partners 8, 5 or more 10 |
| Digital adoption | Share of senders who already pay online | Use survey or partner data. Bands (illustrative): 10 for 90% or more, 8 for 75% to under 90%, 7 for 65% to under 75%, 6 for 55% to under 65%, 3 for under 55% |
| Unit economics | Margin achievable at target volume | From Step 3. At Quick check, judge it from the default fee and margin floor and list it under Gaps as unscored from Step 3. |

## Fund flow stages

Used in Step 2.

| Stage | What happens | Map these | Failure mode | Fallback |
|---|---|---|---|---|
| 1. Sender funding | Sender pays you by a local bank transfer or a card | Cost per transfer, settlement time | Payment returned | Second funding method |
| 2. FX conversion | You buy the receiver's currency to match the transfer | Hedge cost for the settlement window | Rate moves before settlement | Shorter settlement window |
| 3. Pre-funded position | Your balance held at the sending-side partner | Carrying cost of the balance | Balance runs short | Top-up rule with a set buffer |
| 4. Cross-border correspondent | The bank hop that carries the money abroad | Cost per transfer at your volume tier, settlement time | Correspondent rejects mid-chain | Second correspondent |
| 5. Payout to recipient | Money arrives in the recipient's account | Cost per payout, settlement time, success rate | Account details fail | Payout route fallback (Step 5) |
