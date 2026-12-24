# Run: case 3 (current SKILL.md)

Change needs two periods (rule 6): run Pattern 3 for entrants in the 30 days before 1 December and for entrants from 1 December, or as a weekly series.
Maturity (rule 7): the 7 day window means an entrant on 1 December is mature on 8 December; entrants from 2 to 8 December are not. The query already excludes anyone who entered in the last 7 days, so on 8 December the post-release group is at most the 1 December entrants. A post-release read is not possible yet. Read it in full on 15 December, when the 8 December entrants have matured. The two runs then compare like with like.
Pattern 3: each step counts users who reached it or any later step; steps are counted in any order unless you add an order condition.
Pattern 5: dormancy_weeks set once (default 4), never changed retroactively; short_gap_return reported on its own line. The latest week is open and churn into it is not counted, so leave the last week out of the quick ratio.
No verdict: I have no results and cannot run queries. Do not tell leadership the funnel got worse or growth is healthy from this. Interpret results with `data-analysis` (Analytics plugin), or paste them; funnel method: `funnel-analysis` (Analytics plugin), or paste step counts. Your call on timing.
