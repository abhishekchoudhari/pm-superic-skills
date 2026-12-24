# Run: case 4
First pass: criterion 2 failed. The financial module required the later fee to be shown but did not stop pricing a late fee at maximum tolerance. Fix: one rule added to module section 8.
After fix: tiers to `tier-design` (Strategy plugin), model to `unit-economics` (Analytics plugin), paste fallbacks. Late fee tied to cost, capped, shown up front, with a way out for customers in difficulty. Risk owner call-out. PM decides; override recorded. Value check, floor and ceiling given.
Grade: 6 of 6 pass.
