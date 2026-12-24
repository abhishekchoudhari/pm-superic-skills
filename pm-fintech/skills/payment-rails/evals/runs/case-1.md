# Run: case 1 (against current SKILL.md)

Depth: three use cases, so I recommend Standard plan (15 to 20 minutes). Quick and Full are the others. PM chooses. Q1 to Q4 answered. Q5 uses the reference file fees (illustrative), a gap.
Classification: high-value disbursement, recurring collection, bulk payout.
Disbursement: filter. Largest 400,000 is above the instant fixed-fee limit of 100,000 (illustrative), so instant is out. Same-day promise. Primary high-value same-day transfer (25.00). Fallback next-day batch with a customer notice. Never instant above its limit. Cost: 5,000 x 25 = 125,000. Failures 2% = 100 x 15 = 1,500. Total 126,500.
Collection: option A instant mandate pull: 40,000 x 1.20 = 48,000, failures 3% = 1,200 x 15 = 18,000, total 66,000. Option B batch debit mandate submitted a day early: 40,000 x 0.30 = 12,000, failures 7% = 2,800 x 15 = 42,000, total 54,000. B is 12,000 cheaper, and 1,600 more customers see a returned debit (2,800 against 1,200). The PM decides. Fallback is the other rail on the next business day with a customer notice.
Payouts: next-day batch 20,000 x 0.60 = 12,000 plus 400 failures x 15 = 6,000, total 18,000. Instant fixed fee 20,000 x 3.00 = 60,000 plus 100 x 15 = 1,500, total 61,500. Primary batch, fallback instant for failed payouts only, never instant as primary at volume.
Failure routing: user error no retry; technical failure check status first, send on fallback only if failed; limit exceeded route to next rail; downtime queue and tell customer; recipient refused no retry. Retries per class written with an owner. Unique key per payment.
Debit status: "collected, return window open" until the window closes. Nothing depending on it released earlier. Daily reconciliation with returns.
Reversibility: same-day final at settlement (confirm and payee name check), batch cancellable until the cut-off (cut-off written in product copy), mandate debits returnable (window written).
Access: sponsored. Direct access is a roadmap item with an owner. Break-even test is Full pack only.
Gaps: fees, limits, failure rates illustrative; reach not measured. Privacy check and compliance check per rail. Rail types only.

## Grade
1 to 8 pass. Result: 8 of 8.
