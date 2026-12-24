# Worked example outline: pricing-change

All figures are illustrative; defaults are taken from the skill.

Change: add a middle tier. Today: free and one paid plan at 20 per month (in your currency). 50,000 users, 2,000 paying (4%). Cost to serve 5 per paying customer per month; acquisition cost 60.

1. `pricing-strategy` (Full pack, as existing payers are affected). Value metric: seats. Competitor band 15 to 35. Recommended: keep 20, add a middle tier at 32. PM decides.
2. `tier-design` (Full pack). Free, Plus 20, Pro 32; gates on exports and permissions; existing payers stay on Plus; test plan on 10% of new sign-ups. PM decides.
3. `payback-analysis` (Quick estimate). Contribution on Plus: 20 - 5 = 15 per month; payback 60 / 15 = 4 months. On Pro: 32 - 5 = 27; payback about 2.2 months. Ranges and assumptions marked.
   Variant, if existing Plus payers could move: replace payback with a revenue migration table. Assume 10% of the 2,000 move up to Pro and 2% drop to free.

   | Line | Before | After |
   |---|---|---|
   | Plus payers x 20 | 2,000 x 20 = 40,000 | 1,760 x 20 = 35,200 |
   | Pro payers x 32 | 0 | 200 x 32 = 6,400 |
   | Export add-on at 5 (300 Plus buyers; the 30 who move to Pro get exports included) | 300 x 5 = 1,500 | 270 x 5 = 1,350 |
   | Total | 41,500 | 42,950 (+1,450) |

   None of the 40 who drop to free bought the add-on (assumed). The move rates are assumptions, marked as gaps until a test or the tier-design migration counts replace them.
4. `pre-mortem` (Quick check). 6 risks; top: upgrade confusion, support load. Action plans for the top 2. PM decides which to accept.

Combined pack: summary, 4 sections, decisions (approach, tiers, risks; owner role, date), gaps (willingness to pay is an assumption).
Stop rule shown: if cost inputs were missing, stop and ask.
